import { NextResponse } from "next/server";
import { z } from "zod";
import { getStripe } from "@/lib/stripe";
import { getCurrentUser } from "@/lib/auth";
import { getHourlyPriceUsd } from "@/lib/settings";
import { getUsdToMxnRate } from "@/lib/fx";
import { prisma } from "@/lib/prisma";
import { isPromocionLive } from "@/lib/promociones";

// Either a number of hours at the standard hourly price, or a live promotion.
const checkoutSchema = z.union([
  z.object({ horas: z.number().int().positive().max(100) }),
  z.object({ promocionId: z.string().min(1).max(64) }),
]);

export async function POST(request: Request) {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ error: "Not authenticated" }, { status: 401 });
  }

  const parsed = checkoutSchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid purchase" }, { status: 400 });
  }
  const body = parsed.data;

  // Work out what is being sold: hours at the hourly price, or a promotion's
  // fixed price for its hours (only while it is live).
  let horas: number; // class hours credited
  let unitUsd: number; // price of one line item, in USD
  let quantity: number;
  let nombreProducto: string;
  let promocionId: string | null = null;

  if ("promocionId" in body) {
    const promo = await prisma.promocion.findUnique({
      where: { id: body.promocionId },
    });
    if (!promo || !isPromocionLive(promo)) {
      return NextResponse.json(
        { error: "This offer is no longer available" },
        { status: 409 },
      );
    }
    horas = promo.horas;
    unitUsd = Number(promo.precioUsd);
    quantity = 1;
    nombreProducto = `${promo.horas} class hours — ${promo.nombre} — Lexa`;
    promocionId = promo.id;
  } else {
    horas = body.horas;
    unitUsd = await getHourlyPriceUsd();
    quantity = body.horas;
    nombreProducto = "Class hour — Lexa";
  }
  const montoUsd = unitUsd * quantity;

  // Prices are set in USD, but Adaptive Pricing (which shows each customer
  // their local currency) only works when the session is in one of the
  // account's settlement currencies — MXN for this Mexican account. So the
  // USD price is converted to MXN here and Stripe localizes from there.
  // Charging MXN also lets Mexican cards pay: they're declined in USD.
  let usdToMxn: number;
  try {
    usdToMxn = await getUsdToMxnRate();
  } catch {
    return NextResponse.json(
      { error: "Payments are temporarily unavailable. Please try again in a few minutes." },
      { status: 503 },
    );
  }
  const unitAmountMxnCents = Math.round(unitUsd * usdToMxn * 100);

  const session = await getStripe().checkout.sessions.create({
    mode: "payment",
    adaptive_pricing: { enabled: true },
    customer_email: user.email,
    line_items: [
      {
        price_data: {
          currency: "mxn",
          unit_amount: unitAmountMxnCents,
          product_data: { name: nombreProducto },
        },
        quantity,
      },
    ],
    // The webhook records montoUsd for revenue stats, since the charge
    // itself is in MXN (or the customer's local currency).
    metadata: {
      userId: user.id,
      horas: String(horas),
      montoUsd: montoUsd.toFixed(2),
      ...(promocionId ? { promocionId } : {}),
    },
    success_url: `${process.env.NEXT_PUBLIC_APP_URL}/student?purchase=success`,
    cancel_url: `${process.env.NEXT_PUBLIC_APP_URL}/student?purchase=cancelled`,
  });

  return NextResponse.json({ url: session.url });
}
