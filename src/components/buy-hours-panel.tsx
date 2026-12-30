"use client";

import { useState } from "react";
import { useT } from "@/components/i18n-provider";

// Kept outside the component so the lint rule on mutating globals in render stays quiet.
function redirectTo(url: string) {
  window.location.href = url;
}

export type PromocionForClient = {
  id: string;
  nombre: string;
  horas: number;
  precioUsd: number;
};

export function BuyHoursPanel({
  pricePerHourUsd,
  promociones = [],
}: {
  pricePerHourUsd: number;
  promociones?: PromocionForClient[];
}) {
  const { t } = useT();
  const [horas, setHoras] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Sends either the hours at the standard price or a live promotion id.
  async function startCheckout(body: { horas: number } | { promocionId: string }) {
    setLoading(true);
    setError(null);

    const res = await fetch("/api/stripe/checkout", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
    const data = await res.json();

    if (!res.ok || !data.url) {
      setLoading(false);
      setError(data.error ?? t("buy.checkoutFailed"));
      return;
    }

    redirectTo(data.url);
  }

  return (
    <div className="flex flex-col gap-6">
      {promociones.length > 0 && (
        <div className="flex flex-col gap-2">
          <h3 className="text-sm font-medium">{t("promo.title")}</h3>
          <ul className="grid gap-3 sm:grid-cols-2">
            {promociones.map((promo) => (
              <li
                key={promo.id}
                className="flex items-center justify-between gap-3 rounded border border-brand-200 bg-brand-50 px-4 py-3 dark:border-brand-800 dark:bg-brand-950"
              >
                <div>
                  <p className="font-medium">{promo.nombre}</p>
                  <p className="text-sm text-neutral-600 dark:text-neutral-300">
                    {t("promo.hoursFor", { horas: promo.horas, price: `$${promo.precioUsd.toFixed(2)}` })}
                  </p>
                </div>
                <button
                  onClick={() => startCheckout({ promocionId: promo.id })}
                  disabled={loading}
                  className="shrink-0 rounded bg-brand-600 px-3 py-1.5 text-sm text-white transition-all hover:scale-[1.03] hover:bg-brand-700 active:scale-95 disabled:opacity-50"
                >
                  {t("promo.buy")}
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
      <div className="flex flex-wrap items-end gap-3">
        <div className="flex flex-col gap-1">
          <label htmlFor="buy-hours-input" className="text-xs text-neutral-600">
            {t("common.hours")}
          </label>
          <input
            id="buy-hours-input"
            type="number"
            min={1}
            max={100}
            value={horas}
            onChange={(e) => setHoras(Math.max(1, Number(e.target.value)))}
            className="w-24 rounded border px-3 py-2 outline-none transition-colors focus:border-brand-500 focus:ring-2 focus:ring-brand-500/30"
          />
      </div>
      <p className="pb-2 text-sm text-neutral-600">
        {t("buy.total", { total: `$${(horas * pricePerHourUsd).toFixed(2)}` })}
      </p>
      <button
        onClick={() => startCheckout({ horas })}
        disabled={loading}
        className="rounded bg-brand-600 px-4 py-2 text-sm text-white transition-all hover:scale-[1.03] hover:bg-brand-700 hover:shadow-md active:scale-95 disabled:opacity-50 disabled:hover:scale-100 disabled:hover:shadow-none"
      >
        {loading ? t("buy.redirecting") : t("buy.buy")}
      </button>
      <p className="w-full text-xs text-neutral-500">{t("buy.localCurrency")}</p>
      {error && <p role="alert" className="w-full text-sm text-red-600">{error}</p>}
      </div>
    </div>
  );
}
