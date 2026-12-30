"use client";

import { useEffect, useState } from "react";
import { AuthShell } from "@/components/auth-shell";
import { useT } from "@/components/i18n-provider";
import type { Translator } from "@/lib/i18n/translate";
import { createClient } from "@/lib/supabase/client";

// Turns Supabase's PKCE error into an instruction the user can act on.
function friendlyLinkError(message: string, t: Translator) {
  if (/code verifier/i.test(message)) {
    return t("auth.verifierError");
  }
  return message;
}

export function ResetPasswordForm() {
  const { t } = useT();
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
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

      // Preferred: a one-time token in the link. It works in any browser, because
      // it does not need the PKCE verifier stored where the reset was requested.
      const query = new URLSearchParams(window.location.search);
      const tokenHash = query.get("token_hash");
      if (tokenHash && query.get("type") === "recovery") {
        const { error } = await supabase.auth.verifyOtp({
          token_hash: tokenHash,
          type: "recovery",
        });
        if (error) setError(friendlyLinkError(error.message, t));
        setReady(true);
        return;
      }

      // PKCE link: needs the verifier cookie from the browser that requested the reset.
      const code = query.get("code");
      if (code) {
        const { error } = await supabase.auth.exchangeCodeForSession(code);
        if (error) setError(friendlyLinkError(error.message, t));
        setReady(true);
        return;
      }

      setError(t("auth.linkInvalid"));
      setReady(true);
    }

    establishSession();
  }, [t]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (password !== confirmPassword) {
      setError(t("auth.passwordsDontMatch"));
      return;
    }

    setLoading(true);
    setError(null);

    const supabase = createClient();
    const { error } = await supabase.auth.updateUser({ password });

    setLoading(false);
    if (error) {
      setError(error.message);
      return;
    }

    window.location.href = "/";
  }

  // The hint has a {link} slot where the "forgot password" link goes.
  const [hintBefore, hintAfter = ""] = t("auth.expiredHint").split("{link}");

  return (
    <AuthShell title={t("auth.resetTitle")} subtitle={t("auth.resetSubtitle")}>
      {!ready ? (
        <p className="text-sm text-neutral-600">{t("auth.verifyingLink")}</p>
      ) : (
        <form onSubmit={handleSubmit} className="flex flex-col gap-3">
          <label className="flex flex-col gap-1 text-sm font-medium">
            <span>{t("auth.newPassword")}</span>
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
          <label className="flex flex-col gap-1 text-sm font-medium">
            <span>{t("auth.confirmNewPassword")}</span>
            <input
              autoComplete="new-password"
              type="password"
              required
              minLength={8}
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              className="rounded border px-3 py-2 outline-none transition-colors focus:border-brand-500 focus:ring-2 focus:ring-brand-500/30"
            />
          </label>
          {error && (
            <p role="alert" className="text-sm text-red-600">
              {error} — {hintBefore}
              <a href="/forgot-password" className="underline">
                {t("auth.forgotLink")}
              </a>
              {hintAfter}
            </p>
          )}
          <button
            type="submit"
            disabled={loading}
            className="rounded bg-brand-600 px-3 py-2 text-white transition-all hover:scale-[1.02] hover:bg-brand-700 hover:shadow-md active:scale-95 disabled:opacity-50 disabled:hover:scale-100 disabled:hover:shadow-none"
          >
            {loading ? t("common.saving") : t("auth.saveNewPassword")}
          </button>
        </form>
      )}
    </AuthShell>
  );
}
