"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { DateTime } from "luxon";
import { useT } from "@/components/i18n-provider";
import { idiomaLabel } from "@/lib/i18n/translate";
import { idiomaLabels } from "@/lib/labels";

type Slot = {
  id: string;
  idioma: string;
  inicioUtc: string;
  finUtc: string;
  capacidadMax: number;
  bookings: unknown[];
  teacher: { user: { nombre: string } };
};

export function BookClassPanel() {
  const router = useRouter();
  const { t, locale } = useT();
  const [idioma, setIdioma] = useState("INGLES");
  const [slots, setSlots] = useState<Slot[]>([]);
  const [loading, setLoading] = useState(false);
  const [bookingId, setBookingId] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    async function loadSlots() {
      setLoading(true);
      try {
        const res = await fetch(`/api/availability?idioma=${idioma}`);
        const data = await res.json();
        if (!cancelled) setSlots(data);
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    loadSlots();
    return () => {
      cancelled = true;
    };
  }, [idioma]);

  async function handleBook(slotId: string) {
    setBookingId(slotId);
    setMessage(null);

    const res = await fetch("/api/bookings", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ slotId }),
    });
    const data = await res.json();
    setBookingId(null);

    if (!res.ok) {
      setMessage(data.error ?? t("book.failed"));
      return;
    }

    setSlots((prev) => prev.filter((s) => s.id !== slotId));
    setMessage(t("book.booked"));
    router.refresh();
  }

  return (
    <div className="flex flex-col gap-3">
      <select
        aria-label={t("common.language")}
        value={idioma}
        onChange={(e) => setIdioma(e.target.value)}
        className="w-fit rounded border px-3 py-2 outline-none transition-colors focus:border-brand-500 focus:ring-2 focus:ring-brand-500/30"
      >
        {Object.keys(idiomaLabels).map((value) => (
          <option key={value} value={value}>
            {idiomaLabel(t, value)}
          </option>
        ))}
      </select>

      {message && <p className="text-sm text-brand-700">{message}</p>}
      {loading && <p className="text-sm text-neutral-600">{t("common.loading")}</p>}
      {!loading && slots.length === 0 && (
        <p className="text-sm text-neutral-600">{t("book.noOpen")}</p>
      )}

      <div className="flex flex-col gap-2">
        {slots.map((slot) => {
          const start = DateTime.fromISO(slot.inicioUtc).toLocal().setLocale(locale);
          const end = DateTime.fromISO(slot.finUtc).toLocal().setLocale(locale);
          const spotsLeft = slot.capacidadMax - slot.bookings.length;

          return (
            <div
              key={slot.id}
              className="flex items-center justify-between rounded border px-3 py-2 transition-colors hover:bg-neutral-50 dark:hover:bg-neutral-900"
            >
              <div>
                <p className="text-sm font-medium">
                  {start.toFormat("EEE dd LLL, HH:mm")}–{end.toFormat("HH:mm")}
                </p>
                <p className="text-xs text-neutral-600">
                  {slot.teacher.user.nombre} · {spotsLeft === 1
                    ? t("book.spotsOne", { count: spotsLeft })
                    : t("book.spotsMany", { count: spotsLeft })}
                </p>
              </div>
              <button
                onClick={() => handleBook(slot.id)}
                disabled={bookingId === slot.id}
                className="rounded bg-brand-600 px-3 py-1.5 text-sm text-white transition-all hover:scale-[1.03] hover:bg-brand-700 hover:shadow-md active:scale-95 disabled:opacity-50 disabled:hover:scale-100 disabled:hover:shadow-none"
              >
                {bookingId === slot.id ? t("book.booking") : t("book.book")}
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}
