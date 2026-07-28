/**
 * Translation lookup shared by Server and Client Components.
 *
 * Keeping one implementation here means a Server Component (see `app/page.tsx`)
 * and the client-side `useLanguage()` hook resolve keys identically — the
 * server-rendered HTML and the hydrated UI cannot drift apart.
 */

import en from "@/locales/en.json";
import type { Language, TranslationValue, Translations } from "@/types/i18n";

const dictionaries: Record<Language, Translations> = { en };

/**
 * Walks a dot-notation path (e.g. `"footer.links.title"`) through a dictionary.
 * Returns `undefined` if any segment is missing or the path runs into a leaf early.
 */
function resolve(dictionary: Translations, path: string): TranslationValue | undefined {
  let current: TranslationValue | undefined = dictionary;

  for (const key of path.split(".")) {
    if (typeof current !== "object" || current === null || Array.isArray(current)) {
      return undefined;
    }
    current = current[key];
  }

  return current;
}

/**
 * Resolves a dot-notation key to translated text.
 * Falls back to the key itself so missing translations are obvious in the UI.
 */
export function translate(language: Language, key: string): string {
  const value = resolve(dictionaries[language], key);
  return typeof value === "string" ? value : key;
}

/**
 * Resolves a dot-notation key to a list of translated strings.
 * Returns an empty array when the key is missing or is not a list.
 */
export function translateList(language: Language, key: string): string[] {
  const value = resolve(dictionaries[language], key);
  return Array.isArray(value) ? value : [];
}
