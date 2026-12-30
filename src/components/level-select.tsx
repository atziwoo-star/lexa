"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useT } from "@/components/i18n-provider";

export const STUDENT_LEVELS = ["A1", "A2", "B1", "B2", "C1", "C2"] as const;

// Saves the student's CEFR level as soon as it changes.
export function LevelSelect({
  userId,
  nombre,
  nivel,
}: {
  userId: string;
  nombre: string;
  nivel: string | null;
}) {
  const router = useRouter();
  const { t } = useT();
  const [value, setValue] = useState(nivel ?? "");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleChange(next: string) {
    const previous = value;
    setValue(next);
    setSaving(true);
    setError(null);

    const res = await fetch(`/api/admin/users/${userId}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ nivel: next === "" ? null : next }),
    });
    setSaving(false);

    if (!res.ok) {
      const data = await res.json().catch(() => ({}));
      setValue(previous);
      setError(data.error ?? t("admin.saveFailed"));
      return;
    }

    router.refresh();
  }

  return (
    <div className="flex flex-col items-start gap-1">
      <select
        aria-label={`${t("admin.colLevel")}: ${nombre}`}
        value={value}
        disabled={saving}
        onChange={(e) => handleChange(e.target.value)}
        className="rounded border px-2 py-1 text-sm outline-none transition-colors focus:border-brand-500 focus:ring-2 focus:ring-brand-500/30 disabled:opacity-50"
      >
        <option value="">{t("admin.levelNone")}</option>
        {STUDENT_LEVELS.map((level) => (
          <option key={level} value={level}>
            {level}
          </option>
        ))}
      </select>
      {error && <p role="alert" className="text-xs text-red-600">{error}</p>}
    </div>
  );
}
