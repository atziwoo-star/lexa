"use client";

import { useState } from "react";
import { useT } from "@/components/i18n-provider";
import { createClient } from "@/lib/supabase/client";

export function ChangePasswordForm({ email }: { email: string }) {
  const { t } = useT();
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setSuccess(false);

    if (newPassword !== confirmPassword) {
      setError(t("settings.newPasswordsDontMatch"));
      return;
    }

    setLoading(true);
    const supabase = createClient();

    // Re-authenticate with the current password before allowing the change,
    // since an active session alone would otherwise let anyone at an
    // unlocked device change the password without knowing it.
    const { error: signInError } = await supabase.auth.signInWithPassword({
      email,
      password: currentPassword,
    });
    if (signInError) {
      setLoading(false);
      setError(t("settings.currentIncorrect"));
      return;
    }

    const { error: updateError } = await supabase.auth.updateUser({
      password: newPassword,
    });

    setLoading(false);
    if (updateError) {
      setError(updateError.message);
      return;
    }

    setCurrentPassword("");
    setNewPassword("");
    setConfirmPassword("");
    setSuccess(true);
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-3">
      <label className="flex flex-col gap-1 text-sm font-medium">
        <span>{t("settings.currentPassword")}</span>
        <input
          autoComplete="current-password"
          type="password"
          required
          value={currentPassword}
          onChange={(e) => setCurrentPassword(e.target.value)}
          className="rounded border px-3 py-2 outline-none transition-colors focus:border-brand-500 focus:ring-2 focus:ring-brand-500/30"
        />
      </label>
      <label className="flex flex-col gap-1 text-sm font-medium">
        <span>{t("auth.newPassword")}</span>
        <input
          autoComplete="new-password"
          type="password"
          required
          minLength={8}
          value={newPassword}
          onChange={(e) => setNewPassword(e.target.value)}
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
      {error && <p role="alert" className="text-sm text-red-600">{error}</p>}
      {success && (
        <p role="status" className="text-sm text-green-700 dark:text-green-500">
          {t("settings.passwordUpdated")}
        </p>
      )}
      <button
        type="submit"
        disabled={loading}
        className="self-start rounded bg-brand-600 px-3 py-2 text-white transition-all hover:scale-[1.02] hover:bg-brand-700 hover:shadow-md active:scale-95 disabled:opacity-50 disabled:hover:scale-100 disabled:hover:shadow-none"
      >
        {loading ? t("common.saving") : t("settings.updatePassword")}
      </button>
    </form>
  );
}
