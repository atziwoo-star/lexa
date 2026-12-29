import { getAnalyticsSummary } from "@/lib/analytics";

export async function AnalyticsSummary() {
  const summary = await getAnalyticsSummary();

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-4">
        <div className="rounded-lg border p-4">
          <p className="text-sm text-neutral-500">Active users, last 7 days</p>
          <p className="mt-1 text-2xl font-semibold">{summary.activeUsers7}</p>
        </div>
        <div className="rounded-lg border p-4">
          <p className="text-sm text-neutral-500">Active users, last 30 days</p>
          <p className="mt-1 text-2xl font-semibold">{summary.activeUsers30}</p>
        </div>
      </div>

      <div className="overflow-x-auto rounded-lg border">
        <table className="w-full text-left text-sm">
          <thead className="bg-neutral-50 text-neutral-500">
            <tr>
              <th scope="col" className="px-4 py-2 font-medium">Interaction</th>
              <th scope="col" className="px-4 py-2 font-medium">Last 7 days</th>
              <th scope="col" className="px-4 py-2 font-medium">Last 30 days</th>
            </tr>
          </thead>
          <tbody>
            {summary.rows.map((row) => (
              <tr key={row.nombre} className="border-t">
                <td className="px-4 py-2">{row.label}</td>
                <td className="px-4 py-2">{row.last7}</td>
                <td className="px-4 py-2">{row.last30}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="text-xs text-neutral-500">
        Page views and visitors are in the Vercel Analytics dashboard.
      </p>
    </div>
  );
}
