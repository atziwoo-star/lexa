"use client";

import { useState } from "react";
import { AuthShell } from "@/components/auth-shell";
import { useT } from "@/components/i18n-provider";
import { createClient } from "@/lib/supabase/client";

export function RegisterForm() {
  const { t } = useT();
  const [nombre, setNombre] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);

    const supabase = createClient();
    const { error } = await supabase.auth.signUp({
      email,
      password,
      options: { data: { nombre } },
    });

    setLoading(false);
    if (error) {
      setError(error.message);
      return;
    }

    setDone(true);
  }

  if (done) {
    return (
      <AuthShell title={t("auth.checkEmailTitle")}>
        <p className="text-sm text-neutral-600">
          {t("auth.registerSent", { email })}
        </p>
      </AuthShell>
    );
  }

  return (
    <AuthShell title={t("auth.registerTitle")}>
      <form onSubmit={handleSubmit} className="flex flex-col gap-3">
        <label className="flex flex-col gap-1 text-sm font-medium">
          <span>{t("common.name")}</span>
          <input
            autoComplete="name"
            type="text"
            required
            value={nombre}
            onChange={(e) => setNombre(e.target.value)}
            className="rounded border px-3 py-2 outline-none transition-colors focus:border-brand-500 focus:ring-2 focus:ring-brand-500/30"
          />
        </label>
        <label className="flex flex-col gap-1 text-sm font-medium">
          <span>{t("common.email")}</span>
          <input
            autoComplete="email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="rounded border px-3 py-2 outline-none transition-colors focus:border-brand-500 focus:ring-2 focus:ring-brand-500/30"
          />
        </label>
        <label className="flex flex-col gap-1 text-sm font-medium">
          <span>{t("common.password")}</span>
          <input
            autoComplete="new-password"
            type="password"
            required
            minLength={8}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="rounded border px-3 py-2 outline-none transition-colors focus:border-brand-500 focus:ring-2 focus:ring-brand-500/30"
          />
        </label>
        {error && <p role="alert" className="text-sm text-red-600">{error}</p>}
        <button
          type="submit"
          disabled={loading}
          className="rounded bg-brand-600 px-3 py-2 text-white transition-all hover:scale-[1.02] hover:bg-brand-700 hover:shadow-md active:scale-95 disabled:opacity-50 disabled:hover:scale-100 disabled:hover:shadow-none"
        >
          {loading ? t("auth.creating") : t("auth.createAccount")}
        </button>
      </form>
    </AuthShell>
  );
}
