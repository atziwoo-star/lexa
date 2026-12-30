"use client";

import { useState } from "react";
import { useT } from "@/components/i18n-provider";
import { createClient } from "@/lib/supabase/client";

export function LoginForm() {
  const { t } = useT();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);

    const supabase = createClient();
    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    setLoading(false);
    if (error) {
      setError(error.message);
      return;
    }

    window.location.href = "/";
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-3">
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
          autoComplete="current-password"
          type="password"
          required
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="rounded border px-3 py-2 outline-none transition-colors focus:border-brand-500 focus:ring-2 focus:ring-brand-500/30"
        />
      </label>
      {error && <p role="alert" className="text-sm text-red-600">{error}</p>}
      <a
        href="/forgot-password"
        className="self-end text-sm text-neutral-600 underline transition-colors hover:text-foreground"
      >
        {t("auth.forgotPassword")}
      </a>
      <button
        type="submit"
        disabled={loading}
        className="rounded bg-brand-600 px-3 py-2 text-white transition-all hover:scale-[1.02] hover:bg-brand-700 hover:shadow-md active:scale-95 disabled:opacity-50 disabled:hover:scale-100 disabled:hover:shadow-none"
      >
        {loading ? t("auth.loggingIn") : t("common.logIn")}
      </button>
    </form>
  );
}
