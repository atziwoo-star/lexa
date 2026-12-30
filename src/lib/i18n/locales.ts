export const LOCALES = ["es", "en", "ko", "ja"] as const;
export type Locale = (typeof LOCALES)[number];

export const DEFAULT_LOCALE: Locale = "en";
export const LOCALE_COOKIE = "lexa-locale";

export const LOCALE_NAMES: Record<Locale, string> = {
  es: "Español",
  en: "English",
  ko: "한국어",
  ja: "日本語",
};

export function isLocale(value: string | undefined | null): value is Locale {
  return !!value && (LOCALES as readonly string[]).includes(value);
}
