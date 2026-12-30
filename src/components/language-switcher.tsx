"use client";

import { useRouter } from "next/navigation";
import { useTransition } from "react";
import { FlagIcon } from "@/components/flags";
import { useSetLocale, useT } from "@/components/i18n-provider";
import { LOCALES, LOCALE_NAMES, type Locale } from "@/lib/i18n/locales";

// Four flag buttons. Choosing one saves the language in a cookie and
// re-renders the server components so the whole page changes language.
export function LanguageSwitcher({ className = "" }: { className?: string }) {
  const { locale, t } = useT();
  const setLocale = useSetLocale();
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  function choose(next: Locale) {
    if (next === locale) return;
    setLocale(next);
    startTransition(() => router.refresh());
  }

  return (
    <div
      role="group"
      aria-label={t("switcher.label")}
      className={`inline-flex items-center gap-1 ${className}`}
    >
      {LOCALES.map((code) => {
        const active = code === locale;
        return (
          <button
            key={code}
            type="button"
            onClick={() => choose(code)}
            aria-pressed={active}
            aria-label={LOCALE_NAMES[code]}
            title={LOCALE_NAMES[code]}
            disabled={isPending}
            className={`inline-flex h-8 w-9 items-center justify-center rounded-md transition-all ${
              active
                ? "bg-neutral-100 ring-2 ring-brand-500 dark:bg-neutral-800"
                : "opacity-70 hover:bg-neutral-100 hover:opacity-100 dark:hover:bg-neutral-800"
            }`}
          >
            <FlagIcon locale={code} />
          </button>
        );
      })}
    </div>
  );
}
