"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useT } from "@/components/i18n-provider";
import { idiomaLabel } from "@/lib/i18n/translate";
import { idiomaLabels } from "@/lib/labels";

const idiomaOptions = Object.keys(idiomaLabels) as (keyof typeof idiomaLabels)[];
const timezones =
  typeof Intl.supportedValuesOf === "function"
    ? Intl.supportedValuesOf("timeZone")
    : ["UTC"];
const browserTimezone = Intl.DateTimeFormat().resolvedOptions().timeZone;

export function InviteTeacherForm() {
  const router = useRouter();
  const { t } = useT();
  const [nombre, setNombre] = useState("");
  const [email, setEmail] = useState("");
  const [idiomas, setIdiomas] = useState<string[]>([]);
  const [zonaHoraria, setZonaHoraria] = useState(browserTimezone);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  function toggleIdioma(idioma: string) {
    setIdiomas((prev) =>
      prev.includes(idioma) ? prev.filter((i) => i !== idioma) : [...prev, idioma],
    );
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setMessage(null);

    const res = await fetch("/api/admin/teachers/invite", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ nombre, email, idiomas, zonaHoraria }),
    });
    const data = await res.json();
    setLoading(false);

    if (!res.ok) {
      setError(data.error ?? t("admin.inviteFailed"));
      return;
    }

    setMessage(t("admin.inviteSent", { email }));
    setNombre("");
    setEmail("");
    setIdiomas([]);
    router.refresh();
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-col gap-3 rounded border p-4 transition-colors focus-within:border-brand-300"
    >
      <div className="grid gap-3 sm:grid-cols-2">
        <label className="flex flex-col gap-1 text-sm font-medium">
          <span>{t("common.name")}</span>
          <input
            autoComplete="off"
            type="text"
            required
            value={nombre}
            onChange={(e) => setNombre(e.target.value)}
            className="rounded border px-3 py-2 text-sm outline-none transition-colors focus:border-brand-500 focus:ring-2 focus:ring-brand-500/30"
          />
        </label>
        <label className="flex flex-col gap-1 text-sm font-medium">
          <span>{t("common.email")}</span>
          <input
            autoComplete="off"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="rounded border px-3 py-2 text-sm outline-none transition-colors focus:border-brand-500 focus:ring-2 focus:ring-brand-500/30"
          />
        </label>
      </div>

      <fieldset className="flex flex-wrap gap-3 text-sm">
        <legend className="sr-only">{t("common.language")}</legend>
        {idiomaOptions.map((idioma) => (
          <label key={idioma} className="flex items-center gap-1.5">
            <input
              type="checkbox"
              checked={idiomas.includes(idioma)}
              onChange={() => toggleIdioma(idioma)}
            />
            {idiomaLabel(t, idioma)}
          </label>
        ))}
      </fieldset>

      <label className="sr-only" htmlFor="invite-timezone">
        {t("common.timezone")}
      </label>
      <select
        id="invite-timezone"
        value={zonaHoraria}
        onChange={(e) => setZonaHoraria(e.target.value)}
        className="rounded border px-3 py-2 text-sm"
      >
        {timezones.map((tz) => (
          <option key={tz} value={tz}>
            {tz}
          </option>
        ))}
      </select>

      {error && <p role="alert" className="text-sm text-red-600">{error}</p>}
      {message && <p role="status" className="text-sm text-green-700">{message}</p>}

      <button
        type="submit"
        disabled={loading || idiomas.length === 0}
        className="self-start rounded bg-brand-600 px-3 py-1.5 text-sm text-white transition-all hover:scale-[1.03] hover:bg-brand-700 hover:shadow-md active:scale-95 disabled:opacity-50 disabled:hover:scale-100 disabled:hover:shadow-none"
      >
        {loading ? t("common.sending") : t("admin.sendInvite")}
      </button>
    </form>
  );
}
