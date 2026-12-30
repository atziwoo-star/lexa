"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useT } from "@/components/i18n-provider";

export function MakeAdminButton({
  userId,
  nombre,
}: {
  userId: string;
  nombre: string;
}) {
  const router = useRouter();
  const { t } = useT();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleClick() {
    if (!window.confirm(t("admin.makeAdminConfirm", { name: nombre }))) {
      return;
    }

    setLoading(true);
    setError(null);

    const res = await fetch("/api/admin/admins/promote", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ userId }),
    });

    if (!res.ok) {
      const data = await res.json().catch(() => ({}));
      setLoading(false);
      setError(data.error ?? t("admin.makeAdminFailed"));
      return;
    }

    router.refresh();
  }

  return (
    <div className="flex flex-col items-start gap-1">
      <button
        onClick={handleClick}
        disabled={loading}
        className="text-xs text-brand-600 underline transition-colors hover:text-brand-700 dark:hover:text-brand-300 disabled:opacity-50"
      >
        {loading ? t("common.saving") : t("admin.makeAdmin")}
      </button>
      {error && <p role="alert" className="text-xs text-red-600">{error}</p>}
    </div>
  );
}
