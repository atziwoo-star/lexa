import { NextResponse } from "next/server";
import { z } from "zod";
import { getCurrentUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

const createSchema = z
  .object({
    nombre: z.string().trim().min(1).max(80),
    horas: z.number().int().positive().max(100),
    precioUsd: z.number().positive().max(10000),
    activa: z.boolean(),
    desde: z.string().datetime().nullable(),
    hasta: z.string().datetime().nullable(),
  })
  .refine(
    (v) => !v.desde || !v.hasta || new Date(v.desde) <= new Date(v.hasta),
    { message: "End date must be after the start date", path: ["hasta"] },
  );

export async function POST(request: Request) {
  const admin = await getCurrentUser();
  if (!admin || admin.rol !== "ADMIN") {
    return NextResponse.json({ error: "Not authorized" }, { status: 403 });
  }

  const parsed = createSchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message ?? "Invalid promotion" },
      { status: 400 },
    );
  }

  const v = parsed.data;
  const promo = await prisma.promocion.create({
    data: {
      nombre: v.nombre,
      horas: v.horas,
      precioUsd: v.precioUsd,
      activa: v.activa,
      desde: v.desde ? new Date(v.desde) : null,
      hasta: v.hasta ? new Date(v.hasta) : null,
    },
  });

  return NextResponse.json({ ok: true, id: promo.id });
}
