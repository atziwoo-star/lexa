import { strings, type StringKey } from "@/lib/i18n/strings";
// (idiomaLabel and makeTranslator are used by server and client components)
import { DEFAULT_LOCALE, type Locale } from "@/lib/i18n/locales";

// Replaces {name} placeholders, e.g. t("x", { n: 3 }) with "You have {n} classes".
export function translate(
  locale: Locale,
  key: StringKey,
  vars?: Record<string, string | number>,
): string {
  const entry = strings[key];
  let text: string = entry[locale] ?? entry[DEFAULT_LOCALE];
  if (vars) {
    for (const [name, value] of Object.entries(vars)) {
      text = text.replaceAll(`{${name}}`, String(value));
    }
  }
  return text;
}

// Language names used in the data (INGLES, ESPANOL, COREANO) in the visitor's language.
export function idiomaLabel(t: Translator, idioma: string): string {
  const key = `lang.${idioma}`;
  return key in strings ? t(key as StringKey) : idioma;
}

// Server components: const t = await getT(); t("login.title")
export type Translator = (
  key: StringKey,
  vars?: Record<string, string | number>,
) => string;

export function makeTranslator(locale: Locale): Translator {
  return (key, vars) => translate(locale, key, vars);
}
