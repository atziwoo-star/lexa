"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { useT } from "@/components/i18n-provider";
import { idiomaLabel } from "@/lib/i18n/translate";
import { idiomaLabels } from "@/lib/labels";

const idiomaOptions = Object.keys(idiomaLabels) as (keyof typeof idiomaLabels)[];
const timezones =
  typeof Intl.supportedValuesOf === "function"
    ? Intl.supportedValuesOf("timeZone")
    : ["UTC"];

export function EditTeacherButton({
  teacherId,
  idiomas: initialIdiomas,
  zonaHoraria: initialZonaHoraria,
}: {
  teacherId: string;
  idiomas: string[];
  zonaHoraria: string;
}) {
  const router = useRouter();
  const { t } = useT();
  const [open, setOpen] = useState(false);
  const [idiomas, setIdiomas] = useState<string[]>(initialIdiomas);
  const [zonaHoraria, setZonaHoraria] = useState(initialZonaHoraria);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const firstFieldRef = useRef<HTMLInputElement>(null);
  const restoreFocus = useRef(false);

  // Move focus into the editor when it opens, and back to its trigger button
  // when it is cancelled, so keyboard users never lose their place.
  useEffect(() => {
    if (open) {
      firstFieldRef.current?.focus();
    } else if (restoreFocus.current) {
      restoreFocus.current = false;
      triggerRef.current?.focus();
    }
  }, [open]);

  function closeEditor() {
    restoreFocus.current = true;
    setOpen(false);
  }

  // Existing teachers can have a stored zonaHoraria (e.g. "UTC") that
  // Intl.supportedValuesOf("timeZone") doesn't list — without this the
  // <select> would silently fall back to its first option instead of
  // showing what's actually saved.
  const timezoneOptions = timezones.includes(initialZonaHoraria)
    ? timezones
    : [initialZonaHoraria, ...timezones];

  function toggleIdioma(idioma: string) {
    setIdiomas((prev) =>
      prev.includes(idioma) ? prev.filter((i) => i !== idioma) : [...prev, idioma],
    );
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);

    const res = await fetch(`/api/admin/teachers/${teacherId}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ idiomas, zonaHoraria }),
    });
    const data = await res.json();
    setLoading(false);

    if (!res.ok) {
      setError(data.error ?? t("admin.saveFailed"));
      return;
    }

    setOpen(false);
    router.refresh();
  }

  if (!open) {
    return (
      <button
        ref={triggerRef}
        onClick={() => setOpen(true)}
        className="text-xs text-brand-600 underline transition-colors hover:text-brand-700 dark:hover:text-brand-300"
      >
        {t("common.edit")}
      </button>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      onKeyDown={(e) => {
        if (e.key === "Escape") closeEditor();
      }}
      className="flex flex-col gap-2 text-xs"
    >
      <fieldset className="flex flex-wrap gap-2">
        <legend className="sr-only">{t("common.language")}</legend>
        {idiomaOptions.map((idioma, i) => (
          <label key={idioma} className="flex items-center gap-1">
            <input
              ref={i === 0 ? firstFieldRef : undefined}
              type="checkbox"
              checked={idiomas.includes(idioma)}
              onChange={() => toggleIdioma(idioma)}
            />
            {idiomaLabel(t, idioma)}
          </label>
        ))}
      </fieldset>
      <label className="sr-only" htmlFor={`edit-tz-${teacherId}`}>
        {t("common.timezone")}
      </label>
      <select
        id={`edit-tz-${teacherId}`}
        value={zonaHoraria}
        onChange={(e) => setZonaHoraria(e.target.value)}
        className="rounded border px-2 py-1 outline-none transition-colors focus:border-brand-500 focus:ring-2 focus:ring-brand-500/30"
      >
        {timezoneOptions.map((tz) => (
          <option key={tz} value={tz}>
            {tz}
          </option>
        ))}
      </select>
      {error && <p role="alert" className="text-red-600">{error}</p>}
      <div className="flex gap-2">
        <button
          type="submit"
          disabled={loading || idiomas.length === 0}
          className="rounded bg-brand-600 px-2 py-1 text-white transition-all hover:scale-105 hover:bg-brand-700 active:scale-95 disabled:opacity-50 disabled:hover:scale-100"
        >
          {loading ? t("common.saving") : t("common.save")}
        </button>
        <button
          type="button"
          onClick={closeEditor}
          className="underline transition-colors hover:text-neutral-600"
        >
          {t("common.cancel")}
        </button>
      </div>
    </form>
  );
}
