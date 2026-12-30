"use client";

import { useEffect, useState } from "react";
import { AuthShell } from "@/components/auth-shell";
import { useT } from "@/components/i18n-provider";
import { createClient } from "@/lib/supabase/client";

export function AcceptInviteForm() {
  const { t } = useT();
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    async function establishSession() {
      const supabase = createClient();

      const hashParams = new URLSearchParams(window.location.hash.slice(1));
      const hashError = hashParams.get("error_description");
      if (hashError) {
        setError(hashError.replace(/\+/g, " "));
        setReady(true);
        return;
      }

      const accessToken = hashParams.get("access_token");
      const refreshToken = hashParams.get("refresh_token");
      if (accessToken && refreshToken) {
        const { error } = await supabase.auth.setSession({
          access_token: accessToken,
          refresh_token: refreshToken,
        });
        if (error) setError(error.message);
        setReady(true);
        return;
      }

      const code = new URLSearchParams(window.location.search).get("code");
      if (code) {
        const { error } = await supabase.auth.exchangeCodeForSession(code);
        if (error) setError(error.message);
        setReady(true);
        return;
      }

      setReady(true);
    }

    establishSession();
  }, []);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);

    const supabase = createClient();
    const { error } = await supabase.auth.updateUser({ password });

    setLoading(false);
    if (error) {
      setError(error.message);
      return;
    }

    window.location.href = "/dashboard";
  }

  return (
    <AuthShell title={t("auth.welcomeTitle")} subtitle={t("auth.inviteSubtitle")}>
      {!ready ? (
        <p className="text-sm text-neutral-600">{t("auth.verifyingInvite")}</p>
      ) : (
        <form onSubmit={handleSubmit} className="flex flex-col gap-3">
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
          {error && (
            <p role="alert" className="text-sm text-red-600">
              {error} — {t("auth.inviteExpiredHint")}
            </p>
          )}
          <button
            type="submit"
            disabled={loading}
            className="rounded bg-brand-600 px-3 py-2 text-white transition-all hover:scale-[1.02] hover:bg-brand-700 hover:shadow-md active:scale-95 disabled:opacity-50 disabled:hover:scale-100 disabled:hover:shadow-none"
          >
            {loading ? t("common.saving") : t("auth.setPasswordContinue")}
          </button>
        </form>
      )}
    </AuthShell>
  );
}
