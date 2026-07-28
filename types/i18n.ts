/**
 * Type definitions for internationalization (i18n)
 */

/**
 * The site ships English only. The i18n plumbing is deliberately kept in
 * place — adding a language means adding a locale JSON, widening this union,
 * and listing it in `SUPPORTED_LANGUAGES`; no call site has to change.
 */
export type Language = "en";

/**
 * Any value that can appear in a translation file:
 * - `string` — a single piece of translated text
 * - `string[]` — a list (e.g. bullet points)
 * - object — a nested group of keys
 */
export type TranslationValue =
  | string
  | string[]
  | { readonly [key: string]: TranslationValue };

/** Structure of a translation JSON file. */
export type Translations = { readonly [key: string]: TranslationValue };

/**
 * Resolves a dot-notation key to translated text.
 * Returns the key itself when the lookup fails, so a missing translation shows
 * up in the UI rather than rendering as an empty string.
 */
export type TranslateFunction = (key: string) => string;

/** Resolves a dot-notation key to a list of translated strings. */
export type TranslateListFunction = (key: string) => string[];

/** Value provided by `LanguageProvider` and read via `useLanguage()`. */
export interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  toggleLanguage: () => void;
  t: TranslateFunction;
  tList: TranslateListFunction;
}
