import Link from "next/link";
import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { BookingsList, type BookingForClient } from "@/components/bookings-list";
import { BookClassPanel } from "@/components/book-class-panel";
import { BuyHoursPanel } from "@/components/buy-hours-panel";
import { SignOutButton } from "@/components/sign-out-button";
import { ThemeToggle } from "@/components/theme-toggle";
import { LanguageSwitcher } from "@/components/language-switcher";
import { getT } from "@/lib/i18n/server";
import { PastClassesList, type PastClassForClient } from "@/components/past-classes-list";
import { getHourlyPriceUsd } from "@/lib/settings";
import { getLivePromociones } from "@/lib/promociones";

export default async function StudentPage({
  searchParams,
}: {
  searchParams: Promise<{ purchase?: string }>;
}) {
  const user = await getCurrentUser();
  if (!user || user.rol !== "ALUMNO") redirect("/login");

  const { purchase } = await searchParams;
  const { t } = await getT();

  const [hourPackages, bookings, pastBookings, pricePerHourUsd] = await Promise.all([
    prisma.hourPackage.findMany({
      where: { userId: user.id, fechaVencimiento: { gte: new Date() } },
    }),
    prisma.booking.findMany({
      where: { userId: user.id, estado: "CONFIRMADA", slot: { finUtc: { gte: new Date() } } },
      include: { slot: { include: { teacher: { include: { user: true } } } } },
      orderBy: { slot: { inicioUtc: "asc" } },
    }),
    prisma.booking.findMany({
      where: { userId: user.id, estado: "CONFIRMADA", slot: { finUtc: { lt: new Date() } } },
      include: {
        slot: { include: { teacher: { include: { user: true } }, classSession: true } },
      },
      orderBy: { slot: { inicioUtc: "desc" } },
    }),
    getHourlyPriceUsd(),
  ]);
  const promociones = await getLivePromociones();

  const hoursBalance = hourPackages.reduce(
    (total, pkg) =>
      total + Number(pkg.horasCompradas) - Number(pkg.horasConsumidas),
    0,
  );

  const bookingsForClient: BookingForClient[] = bookings.map((booking) => ({
    id: booking.id,
    slotId: booking.slotId,
    idioma: booking.slot.idioma,
    inicioUtc: booking.slot.inicioUtc.toISOString(),
    finUtc: booking.slot.finUtc.toISOString(),
    fechaLimiteCancelacion: booking.fechaLimiteCancelacion.toISOString(),
    teacherName: booking.slot.teacher.user.nombre,
  }));

  const pastClassesForClient: PastClassForClient[] = pastBookings.map((booking) => ({
    id: booking.slotId,
    idioma: booking.slot.idioma,
    inicioUtc: booking.slot.inicioUtc.toISOString(),
    withLabel: t("bookings.with", { name: booking.slot.teacher.user.nombre }),
    grabacionEstado: booking.slot.classSession?.grabacionEstado ?? "NO_DISPONIBLE",
    grabacionUrl: booking.slot.classSession?.grabacionUrl ?? null,
  }));

  return (
    <main id="main-content" className="animate-fade-in-up mx-auto flex w-full max-w-2xl flex-1 flex-col gap-8 p-6">
      <header className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-semibold">{t("student.title")}</h1>
          <p className="text-sm text-neutral-600">{user.nombre}</p>
        </div>
        <div className="flex items-center gap-4">
          <Link
            href="/settings"
            className="text-sm text-neutral-600 underline transition-colors hover:text-foreground"
          >
            {t("common.settings")}
          </Link>
          <LanguageSwitcher />
          <ThemeToggle />
          <SignOutButton />
        </div>
      </header>

      {purchase === "success" && (
        <p role="status" className="rounded border border-green-600 bg-green-50 px-3 py-2 text-sm text-green-800 dark:bg-green-950">
          {t("student.purchaseSuccess")}
        </p>
      )}
      {purchase === "cancelled" && (
        <p className="rounded border px-3 py-2 text-sm text-neutral-600">
          {t("student.purchaseCancelled")}
        </p>
      )}

      <section>
        <p className="text-sm text-neutral-600">{t("student.hoursAvailable")}</p>
        <p className="text-3xl font-semibold">{hoursBalance}</p>
        <div className="mt-3">
          <BuyHoursPanel pricePerHourUsd={pricePerHourUsd} promociones={promociones} />
        </div>
      </section>

      <section>
        <h2 className="mb-3 text-lg font-semibold">{t("student.upcoming")}</h2>
        <BookingsList initialBookings={bookingsForClient} />
      </section>

      <section>
        <h2 className="mb-3 text-lg font-semibold">{t("student.bookClass")}</h2>
        <BookClassPanel />
      </section>

      <section>
        <h2 className="mb-3 text-lg font-semibold">{t("student.past")}</h2>
        <PastClassesList classes={pastClassesForClient} />
      </section>
    </main>
  );
}
