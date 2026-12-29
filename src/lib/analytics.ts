import { prisma } from "@/lib/prisma";

type Role = "ALUMNO" | "PROFESOR" | "ADMIN";
type Props = Record<string, string | number | boolean | null>;

// Records one interaction event. Analytics must never break the request that
// triggered it, so failures are logged and swallowed.
export async function trackEvent(
  nombre: string,
  opts: { userId?: string; rol?: Role; props?: Props } = {},
) {
  try {
    await prisma.analyticsEvent.create({
      data: {
        nombre,
        userId: opts.userId ?? null,
        rol: opts.rol ?? null,
        propiedades: opts.props ?? undefined,
      },
    });
  } catch (err) {
    console.error("trackEvent failed:", nombre, err);
  }
}

export const eventLabels: Record<string, string> = {
  booking_created: "Classes booked",
  booking_cancelled: "Classes cancelled",
  class_joined: "Class sessions joined",
  hours_purchased: "Hour packages purchased",
  availability_published: "Availability slots published",
};

export async function getAnalyticsSummary() {
  const now = Date.now();
  const d7 = new Date(now - 7 * 24 * 3600 * 1000);
  const d30 = new Date(now - 30 * 24 * 3600 * 1000);

  const [count7, count30, active7, active30] = await Promise.all([
    prisma.analyticsEvent.groupBy({
      by: ["nombre"],
      where: { createdAt: { gte: d7 } },
      _count: { _all: true },
    }),
    prisma.analyticsEvent.groupBy({
      by: ["nombre"],
      where: { createdAt: { gte: d30 } },
      _count: { _all: true },
    }),
    prisma.analyticsEvent.findMany({
      where: { createdAt: { gte: d7 }, userId: { not: null } },
      distinct: ["userId"],
      select: { userId: true },
    }),
    prisma.analyticsEvent.findMany({
      where: { createdAt: { gte: d30 }, userId: { not: null } },
      distinct: ["userId"],
      select: { userId: true },
    }),
  ]);

  const c7 = Object.fromEntries(count7.map((r) => [r.nombre, r._count._all]));
  const c30 = Object.fromEntries(count30.map((r) => [r.nombre, r._count._all]));

  return {
    activeUsers7: active7.length,
    activeUsers30: active30.length,
    rows: Object.keys(eventLabels).map((nombre) => ({
      nombre,
      label: eventLabels[nombre],
      last7: c7[nombre] ?? 0,
      last30: c30[nombre] ?? 0,
    })),
  };
}
