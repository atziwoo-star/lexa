"use client";

import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { AuthShell } from "@/components/auth-shell";

// Turns Supabase's PKCE error into an instruction the user can act on.
function friendlyLinkError(message: string) {
  if (/code verifier/i.test(message)) {
    return "This link must be opened in the same browser where you requested the reset. Request a new link from this browser and open it there.";
  }
  return message;
}

export function ResetPasswordForm() {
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
        if (error) setError(friendlyLinkError(error.message));
        setReady(true);
        return;
      }

      // PKCE link: needs the verifier cookie from the browser that requested the reset.
      const code = query.get("code");
      if (code) {
        const { error } = await supabase.auth.exchangeCodeForSession(code);
        if (error) setError(friendlyLinkError(error.message));
        setReady(true);
        return;
      }

      setError("This link is invalid or has expired.");
      setReady(true);
    }

    establishSession();
  }, []);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (password !== confirmPassword) {
      setError("Passwords don't match.");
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

  return (
    <AuthShell
      title="Reset your password"
      subtitle="Choose a new password for your account."
    >
      {!ready ? (
        <p className="text-sm text-neutral-600">Verifying your link...</p>
      ) : (
        <form onSubmit={handleSubmit} className="flex flex-col gap-3">
          <label className="flex flex-col gap-1 text-sm font-medium">
            <span>New password</span>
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
            <span>Confirm new password</span>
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
              {error} — if this link expired, request a new one from the{" "}
              <a href="/forgot-password" className="underline">
                forgot password
              </a>{" "}
              page.
            </p>
          )}
          <button
            type="submit"
            disabled={loading}
            className="rounded bg-brand-600 px-3 py-2 text-white transition-all hover:scale-[1.02] hover:bg-brand-700 hover:shadow-md active:scale-95 disabled:opacity-50 disabled:hover:scale-100 disabled:hover:shadow-none"
          >
            {loading ? "Saving..." : "Save new password"}
          </button>
        </form>
      )}
    </AuthShell>
  );
}
