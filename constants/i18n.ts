/**
 * Internationalization constants shared by the server and the client.
 *
 * The site currently ships English only, so the active language is a
 * constant and every route can be statically prerendered. The plumbing is
 * kept because it costs nothing and makes adding a language a content task
 * rather than a refactor: add the locale JSON, widen the `Language` union,
 * list it below, and restore the cookie read in `app/layout.tsx`.
 *
 * The cookie name and `resolveLanguage` guard are retained for that day —
 * `resolveLanguage` is what stops an attacker-controlled cookie value from
 * being used as a dictionary key, and it is covered by `e2e/i18n.spec.ts`.
 */

import type { Language } from "@/types/i18n";

/** Name of the cookie holding the visitor's language preference. */
export const LANGUAGE_COOKIE = "vizmon-language";

/** Language used when no valid preference has been stored. */
export const DEFAULT_LANGUAGE: Language = "en";

/** Every language the site ships translations for. */
export const SUPPORTED_LANGUAGES: readonly Language[] = ["en"];

/** Cookie lifetime, in seconds (one year). */
export const LANGUAGE_COOKIE_MAX_AGE = 60 * 60 * 24 * 365;

/**
 * Narrows an untrusted cookie value to a supported `Language`.
 * Falls back to {@link DEFAULT_LANGUAGE} for missing or unknown values.
 */
export function resolveLanguage(value: string | undefined | null): Language {
  return SUPPORTED_LANGUAGES.includes(value as Language)
    ? (value as Language)
    : DEFAULT_LANGUAGE;
}
