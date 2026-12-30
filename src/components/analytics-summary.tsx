import { getAnalyticsSummary } from "@/lib/analytics";
import { getT } from "@/lib/i18n/server";
import type { StringKey } from "@/lib/i18n/strings";

// Event names stored in the database, mapped to translation keys.
const eventKeys: Record<string, StringKey> = {
  booking_created: "admin.eventBookingCreated",
  booking_cancelled: "admin.eventBookingCancelled",
  class_joined: "admin.eventClassJoined",
  hours_purchased: "admin.eventHoursPurchased",
  availability_published: "admin.eventAvailabilityPublished",
};

export async function AnalyticsSummary() {
  const [summary, { t }] = await Promise.all([getAnalyticsSummary(), getT()]);

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-4">
        <div className="rounded-lg border p-4">
          <p className="text-sm text-neutral-500">{t("admin.analyticsActive7")}</p>
          <p className="mt-1 text-2xl font-semibold">{summary.activeUsers7}</p>
        </div>
        <div className="rounded-lg border p-4">
          <p className="text-sm text-neutral-500">{t("admin.analyticsActive30")}</p>
          <p className="mt-1 text-2xl font-semibold">{summary.activeUsers30}</p>
        </div>
      </div>

      <div className="overflow-x-auto rounded-lg border">
        <table className="w-full text-left text-sm">
          <thead className="bg-neutral-50 text-neutral-500 dark:bg-neutral-900">
            <tr>
              <th scope="col" className="px-4 py-2 font-medium">{t("admin.analyticsInteraction")}</th>
              <th scope="col" className="px-4 py-2 font-medium">{t("admin.analyticsLast7")}</th>
              <th scope="col" className="px-4 py-2 font-medium">{t("admin.analyticsLast30")}</th>
            </tr>
          </thead>
          <tbody>
            {summary.rows.map((row) => (
              <tr key={row.nombre} className="border-t">
                <td className="px-4 py-2">
                  {eventKeys[row.nombre] ? t(eventKeys[row.nombre]) : row.label}
                </td>
                <td className="px-4 py-2">{row.last7}</td>
                <td className="px-4 py-2">{row.last30}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="text-xs text-neutral-500">{t("admin.analyticsNote")}</p>
    </div>
  );
}
