"use client";

import Link from "next/link";
import { DateTime } from "luxon";
import { useT } from "@/components/i18n-provider";
import { idiomaLabel } from "@/lib/i18n/translate";
import { isClassJoinable } from "@/lib/class-join-window";

export type TeacherSlotForClient = {
  id: string;
  idioma: string;
  inicioUtc: string;
  finUtc: string;
  capacidadMax: number;
  studentNames: string[];
};

export function TeacherSlotsList({ slots }: { slots: TeacherSlotForClient[] }) {
  const { t, locale } = useT();

  if (slots.length === 0) {
    return <p className="text-sm text-neutral-600">{t("slots.none")}</p>;
  }

  return (
    <div className="flex flex-col gap-3">
      {slots.map((slot) => {
        const start = DateTime.fromISO(slot.inicioUtc).toLocal().setLocale(locale);
        const end = DateTime.fromISO(slot.finUtc).toLocal().setLocale(locale);
        const joinable = isClassJoinable(slot.inicioUtc, slot.finUtc);

        return (
          <div
            key={slot.id}
            className="flex items-center justify-between rounded border px-3 py-2 transition-colors hover:bg-neutral-50 dark:hover:bg-neutral-900"
          >
            <div>
              <p className="text-sm font-medium">
                {idiomaLabel(t, slot.idioma)} — {start.toFormat("EEE dd LLL, HH:mm")}–
                {end.toFormat("HH:mm")}
              </p>
              <p className="text-xs text-neutral-600">
                {slot.studentNames.length > 0
                  ? t("slots.bookedWith", {
                      count: slot.studentNames.length,
                      max: slot.capacidadMax,
                      names: slot.studentNames.join(", "),
                    })
                  : t("slots.booked", { count: 0, max: slot.capacidadMax })}
              </p>
              {joinable && (
                <p className="mt-1 text-xs font-medium text-amber-700 dark:text-amber-400">
                  {t("slots.recordReminder")}
                </p>
              )}
            </div>
            {joinable && (
              <Link
                href={`/class/${slot.id}`}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded bg-brand-600 px-3 py-1.5 text-sm text-white transition-all hover:scale-[1.03] hover:bg-brand-700 hover:shadow-md active:scale-95"
              >
                {t("bookings.join")}<span className="sr-only"> {t("common.opensNewTab")}</span>
              </Link>
            )}
          </div>
        );
      })}
    </div>
  );
}
