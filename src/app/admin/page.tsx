import Link from "next/link";
import { redirect } from "next/navigation";
import { DateTime } from "luxon";
import { getCurrentUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { SignOutButton } from "@/components/sign-out-button";
import { ThemeToggle } from "@/components/theme-toggle";
import { LanguageSwitcher } from "@/components/language-switcher";
import { idiomaLabel } from "@/lib/i18n/translate";
import { getT } from "@/lib/i18n/server";
import { InviteTeacherForm } from "@/components/invite-teacher-form";
import { PromoteStudentButton } from "@/components/promote-student-button";
import { DeleteUserButton } from "@/components/delete-user-button";
import { EditTeacherButton } from "@/components/edit-teacher-button";
import { EditPricingForm } from "@/components/edit-pricing-form";
import { InviteAdminForm } from "@/components/invite-admin-form";
import { MakeAdminButton } from "@/components/make-admin-button";
import { AnalyticsSummary } from "@/components/analytics-summary";

function formatUsd(amount: number, locale: string) {
  return amount.toLocaleString(locale, {
    style: "currency",
    currency: "USD",
  });
}

export default async function AdminPage() {
  const user = await getCurrentUser();
  if (!user || user.rol !== "ADMIN") redirect("/login");

  const { t, locale } = await getT();
  const monthStart = DateTime.now().startOf("month").toJSDate();
  const now = new Date();

  const [students, teachers, admins, payments, settings] = await Promise.all([
    prisma.user.findMany({
      where: { rol: "ALUMNO" },
      include: { hourPackages: true },
      orderBy: { createdAt: "desc" },
    }),
    prisma.teacher.findMany({
      include: { user: true },
      orderBy: { createdAt: "desc" },
    }),
    prisma.user.findMany({
      where: { rol: "ADMIN" },
      orderBy: { createdAt: "asc" },
    }),
    prisma.payment.findMany({ where: { estado: "COMPLETADO" } }),
    prisma.appSettings.findUniqueOrThrow({ where: { id: "default" } }),
  ]);

  const totalRevenueUsd = payments.reduce(
    (total, p) => total + Number(p.montoUsd),
    0,
  );
  const revenueThisMonthUsd = payments
    .filter((p) => p.fecha >= monthStart)
    .reduce((total, p) => total + Number(p.montoUsd), 0);

  const studentRows = students.map((student) => {
    const activePackages = student.hourPackages.filter(
      (pkg) => pkg.fechaVencimiento >= now,
    );
    const hoursAvailable = activePackages.reduce(
      (total, pkg) =>
        total + Number(pkg.horasCompradas) - Number(pkg.horasConsumidas),
      0,
    );
    const hoursThisMonth = student.hourPackages
      .filter((pkg) => pkg.fechaCompra >= monthStart)
      .reduce((total, pkg) => total + Number(pkg.horasCompradas), 0);
    const totalSpentUsd = student.hourPackages.reduce(
      (total, pkg) => total + Number(pkg.montoUsd),
      0,
    );
    const nextExpiration = activePackages
      .map((pkg) => pkg.fechaVencimiento)
      .sort((a, b) => a.getTime() - b.getTime())[0];

    return {
      id: student.id,
      nombre: student.nombre,
      email: student.email,
      hoursAvailable,
      hoursThisMonth,
      totalSpentUsd,
      nextExpiration,
    };
  });

  const hoursSoldThisMonth = studentRows.reduce(
    (total, row) => total + row.hoursThisMonth,
    0,
  );
  const activeStudentCount = studentRows.filter(
    (row) => row.hoursAvailable > 0,
  ).length;

  return (
    <main id="main-content" className="animate-fade-in-up mx-auto flex w-full max-w-4xl flex-1 flex-col gap-8 p-6">
      <header className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-semibold">{t("admin.title")}</h1>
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

      <section className="grid grid-cols-2 gap-4 sm:grid-cols-4">
        <div className="rounded border px-4 py-3 transition-all hover:-translate-y-0.5 hover:shadow-md">
          <p className="text-xs text-neutral-600">{t("admin.statStudents")}</p>
          <p className="text-2xl font-semibold">{students.length}</p>
          <p className="text-xs text-neutral-500">{t("admin.statWithHours", { count: activeStudentCount })}</p>
        </div>
        <div className="rounded border px-4 py-3 transition-all hover:-translate-y-0.5 hover:shadow-md">
          <p className="text-xs text-neutral-600">{t("admin.statTeachers")}</p>
          <p className="text-2xl font-semibold">{teachers.length}</p>
        </div>
        <div className="rounded border px-4 py-3 transition-all hover:-translate-y-0.5 hover:shadow-md">
          <p className="text-xs text-neutral-600">{t("admin.statHoursMonth")}</p>
          <p className="text-2xl font-semibold">{hoursSoldThisMonth}</p>
        </div>
        <div className="rounded border px-4 py-3 transition-all hover:-translate-y-0.5 hover:shadow-md">
          <p className="text-xs text-neutral-600">{t("admin.statRevenueMonth")}</p>
          <p className="text-2xl font-semibold">
            {formatUsd(revenueThisMonthUsd, locale)}
          </p>
          <p className="text-xs text-neutral-500">
            {t("admin.allTime", { amount: formatUsd(totalRevenueUsd, locale) })}
          </p>
        </div>
      </section>

      <section>
        <h2 className="mb-3 text-lg font-semibold">{t("admin.activity")}</h2>
        <AnalyticsSummary />
      </section>

      <section>
        <h2 className="mb-3 text-lg font-semibold">{t("admin.pricing")}</h2>
        <EditPricingForm precioPorHoraUsd={Number(settings.precioPorHoraUsd)} />
      </section>

      <section>
        <h2 className="mb-3 text-lg font-semibold">{t("admin.studentsTitle")}</h2>
        {studentRows.length === 0 ? (
          <p className="text-sm text-neutral-600">{t("admin.noStudents")}</p>
        ) : (
          <div className="overflow-x-auto rounded border">
            <table className="w-full text-left text-sm">
              <thead className="border-b bg-neutral-50 text-xs text-neutral-600 dark:bg-neutral-900">
                <tr>
                  <th scope="col" className="px-3 py-2 font-medium">{t("admin.colStudent")}</th>
                  <th scope="col" className="px-3 py-2 font-medium">{t("admin.colHoursAvailable")}</th>
                  <th scope="col" className="px-3 py-2 font-medium">{t("admin.colBoughtMonth")}</th>
                  <th scope="col" className="px-3 py-2 font-medium">{t("admin.colSpent")}</th>
                  <th scope="col" className="px-3 py-2 font-medium">{t("admin.colExpiry")}</th>
                  <th scope="col" className="px-3 py-2 font-medium">{t("admin.colActions")}</th>
                </tr>
              </thead>
              <tbody>
                {studentRows.map((row) => (
                  <tr
                    key={row.id}
                    className="border-b transition-colors last:border-0 hover:bg-neutral-50 dark:hover:bg-neutral-900"
                  >
                    <td className="px-3 py-2">
                      <div className="font-medium">{row.nombre}</div>
                      <div className="text-xs text-neutral-500">{row.email}</div>
                    </td>
                    <td className="px-3 py-2">{row.hoursAvailable}</td>
                    <td className="px-3 py-2">{row.hoursThisMonth}</td>
                    <td className="px-3 py-2">{formatUsd(row.totalSpentUsd, locale)}</td>
                    <td className="px-3 py-2">
                      {row.nextExpiration
                        ? DateTime.fromJSDate(row.nextExpiration).setLocale(locale).toFormat(
                            "dd LLL yyyy",
                          )
                        : "—"}
                    </td>
                    <td className="px-3 py-2">
                      <div className="flex flex-col items-start gap-2">
                        <PromoteStudentButton userId={row.id} />
                        <MakeAdminButton userId={row.id} nombre={row.nombre} />
                        <DeleteUserButton userId={row.id} nombre={row.nombre} />
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      <section>
        <h2 className="mb-3 text-lg font-semibold">{t("admin.teachersTitle")}</h2>
        <div className="mb-4">
          <InviteTeacherForm />
        </div>
        {teachers.length === 0 ? (
          <p className="text-sm text-neutral-600">{t("admin.noTeachers")}</p>
        ) : (
          <div className="overflow-x-auto rounded border">
            <table className="w-full text-left text-sm">
              <thead className="border-b bg-neutral-50 text-xs text-neutral-600 dark:bg-neutral-900">
                <tr>
                  <th scope="col" className="px-3 py-2 font-medium">{t("admin.colTeacher")}</th>
                  <th scope="col" className="px-3 py-2 font-medium">{t("admin.colLanguages")}</th>
                  <th scope="col" className="px-3 py-2 font-medium">{t("common.timezone")}</th>
                  <th scope="col" className="px-3 py-2 font-medium">{t("admin.colActions")}</th>
                </tr>
              </thead>
              <tbody>
                {teachers.map((teacher) => (
                  <tr
                    key={teacher.id}
                    className="border-b transition-colors last:border-0 hover:bg-neutral-50 dark:hover:bg-neutral-900"
                  >
                    <td className="px-3 py-2">
                      <div className="font-medium">{teacher.user.nombre}</div>
                      <div className="text-xs text-neutral-500">{teacher.user.email}</div>
                    </td>
                    <td className="px-3 py-2">
                      {teacher.idiomas.map((i) => idiomaLabel(t, i)).join(", ")}
                    </td>
                    <td className="px-3 py-2">{teacher.zonaHoraria}</td>
                    <td className="px-3 py-2">
                      <div className="flex flex-col items-start gap-2">
                        <EditTeacherButton
                          teacherId={teacher.id}
                          idiomas={teacher.idiomas}
                          zonaHoraria={teacher.zonaHoraria}
                        />
                        <DeleteUserButton
                          userId={teacher.user.id}
                          nombre={teacher.user.nombre}
                        />
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      <section>
        <h2 className="mb-3 text-lg font-semibold">{t("admin.adminsTitle")}</h2>
        <div className="mb-4">
          <InviteAdminForm />
        </div>
        <div className="overflow-x-auto rounded border">
          <table className="w-full text-left text-sm">
            <thead className="border-b bg-neutral-50 text-xs text-neutral-600 dark:bg-neutral-900">
              <tr>
                <th scope="col" className="px-3 py-2 font-medium">{t("admin.colAdmin")}</th>
                <th scope="col" className="px-3 py-2 font-medium">{t("admin.colSince")}</th>
                <th scope="col" className="px-3 py-2 font-medium">{t("admin.colActions")}</th>
              </tr>
            </thead>
            <tbody>
              {admins.map((a) => (
                <tr
                  key={a.id}
                  className="border-b transition-colors last:border-0 hover:bg-neutral-50 dark:hover:bg-neutral-900"
                >
                  <td className="px-3 py-2">
                    <div className="font-medium">{a.nombre}</div>
                    <div className="text-xs text-neutral-500">{a.email}</div>
                  </td>
                  <td className="px-3 py-2">
                    {DateTime.fromJSDate(a.createdAt).setLocale(locale).toFormat("dd LLL yyyy")}
                  </td>
                  <td className="px-3 py-2">
                    {a.id === user.id ? (
                      <span className="text-xs text-neutral-500">{t("admin.you")}</span>
                    ) : (
                      <DeleteUserButton userId={a.id} nombre={a.nombre} />
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </main>
  );
}
