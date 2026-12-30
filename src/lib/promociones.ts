import { prisma } from "@/lib/prisma";

// A promotion is live when it is switched on and "now" is inside its
// optional window. Students only ever see live promotions.
export function isPromocionLive(
  promo: { activa: boolean; desde: Date | null; hasta: Date | null },
  now = new Date(),
) {
  if (!promo.activa) return false;
  if (promo.desde && promo.desde > now) return false;
  if (promo.hasta && promo.hasta < now) return false;
  return true;
}

export async function getLivePromociones() {
  const now = new Date();
  const promos = await prisma.promocion.findMany({
    where: {
      activa: true,
      OR: [{ desde: null }, { desde: { lte: now } }],
      AND: [{ OR: [{ hasta: null }, { hasta: { gte: now } }] }],
    },
    orderBy: { precioUsd: "asc" },
  });
  return promos.map((p) => ({
    id: p.id,
    nombre: p.nombre,
    horas: p.horas,
    precioUsd: Number(p.precioUsd),
  }));
}

export type PromocionEstado = "live" | "hidden" | "scheduled" | "expired";

// Status shown to admins for each offer.
export function promocionEstado(
  promo: { activa: boolean; desde: Date | null; hasta: Date | null },
  now = new Date(),
): PromocionEstado {
  if (!promo.activa) return "hidden";
  if (promo.desde && promo.desde > now) return "scheduled";
  if (promo.hasta && promo.hasta < now) return "expired";
  return "live";
}
