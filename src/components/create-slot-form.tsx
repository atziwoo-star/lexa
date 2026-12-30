"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { DateTime } from "luxon";
import { useT } from "@/components/i18n-provider";
import { idiomaLabel } from "@/lib/i18n/translate";

export function CreateSlotForm({ idiomas }: { idiomas: string[] }) {
  const router = useRouter();
  const { t } = useT();
  const [idioma, setIdioma] = useState(idiomas[0] ?? "INGLES");
  const [date, setDate] = useState("");
  const [startTime, setStartTime] = useState("");
  const [endTime, setEndTime] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);

    const inicioLocal = DateTime.fromISO(`${date}T${startTime}`);
    const finLocal = DateTime.fromISO(`${date}T${endTime}`);

    if (!inicioLocal.isValid || !finLocal.isValid) {
      setError(t("slot.invalid"));
      return;
    }

    setLoading(true);
    const res = await fetch("/api/availability", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        idioma,
        inicioUtc: inicioLocal.toUTC().toISO(),
        finUtc: finLocal.toUTC().toISO(),
      }),
    });
    const data = await res.json();
    setLoading(false);

    if (!res.ok) {
      setError(data.error ?? t("slot.failed"));
      return;
    }

    setDate("");
    setStartTime("");
    setEndTime("");
    router.refresh();
  }

  const fieldClass =
    "w-full rounded border px-3 py-2 outline-none transition-colors focus:border-brand-500 focus:ring-2 focus:ring-brand-500/30 sm:w-auto";

  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-end"
    >
      <div className="flex flex-col gap-1">
        <label htmlFor="slot-language" className="text-xs text-neutral-600">
          {t("common.language")}
        </label>
        <select
          id="slot-language"
          value={idioma}
          onChange={(e) => setIdioma(e.target.value)}
          className={fieldClass}
        >
          {idiomas.map((value) => (
            <option key={value} value={value}>
              {idiomaLabel(t, value)}
            </option>
          ))}
        </select>
      </div>
      <div className="flex flex-col gap-1">
        <label htmlFor="slot-date" className="text-xs text-neutral-600">
          {t("common.date")}
        </label>
        <input
          id="slot-date"
          type="date"
          required
          value={date}
          onChange={(e) => setDate(e.target.value)}
          className={fieldClass}
        />
      </div>
      <div className="flex flex-col gap-1">
        <label htmlFor="slot-start" className="text-xs text-neutral-600">
          {t("slot.start")}
        </label>
        <input
          id="slot-start"
          type="time"
          required
          value={startTime}
          onChange={(e) => setStartTime(e.target.value)}
          className={fieldClass}
        />
      </div>
      <div className="flex flex-col gap-1">
        <label htmlFor="slot-end" className="text-xs text-neutral-600">
          {t("slot.end")}
        </label>
        <input
          id="slot-end"
          type="time"
          required
          value={endTime}
          onChange={(e) => setEndTime(e.target.value)}
          className={fieldClass}
        />
      </div>
      <button
        type="submit"
        disabled={loading}
        className="w-full rounded bg-brand-600 px-4 py-2 text-sm text-white transition-all hover:scale-[1.03] hover:bg-brand-700 hover:shadow-md active:scale-95 disabled:opacity-50 disabled:hover:scale-100 disabled:hover:shadow-none sm:w-auto"
      >
        {loading ? t("slot.publishing") : t("slot.publish")}
      </button>
      {error && <p role="alert" className="w-full text-sm text-red-600">{error}</p>}
    </form>
  );
}
