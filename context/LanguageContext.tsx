"use client";

import { createContext, useCallback, useContext, useMemo, useState } from "react";
import type { ReactNode } from "react";
import { useRouter } from "next/navigation";
import {
  LANGUAGE_COOKIE,
  LANGUAGE_COOKIE_MAX_AGE,
  SUPPORTED_LANGUAGES,
} from "@/constants";
import { translate, translateList } from "@/utils";
import type { Language, LanguageContextType } from "@/types/i18n";

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

/**
 * Provides the active language to the client tree.
 *
 * `initialLanguage` comes from the root layout, which reads the language cookie
 * on the server. Because the provider starts in the correct language there is
 * no mount gate, no double render, and no flash of the default language.
 */
export function LanguageProvider({
  initialLanguage,
  children,
}: {
  initialLanguage: Language;
  children: ReactNode;
}) {
  const [language, setLanguageState] = useState<Language>(initialLanguage);
  const router = useRouter();

  const setLanguage = useCallback(
    (lang: Language) => {
      setLanguageState(lang);
      // Persist to a cookie so the server renders this language from now on.
      document.cookie = `${LANGUAGE_COOKIE}=${lang}; path=/; max-age=${LANGUAGE_COOKIE_MAX_AGE}; SameSite=Lax`;
      // The <html> element lives outside the React tree that re-renders here.
      document.documentElement.lang = lang;
      // Server Components (e.g. the hero in app/page.tsx) translated with the
      // *old* cookie are still on screen. router.refresh() re-renders them on
      // the server with the new cookie and reconciles them in, without a full
      // page load and without discarding client state. Skip this and any
      // server-rendered copy stays stale until the next navigation.
      router.refresh();
    },
    [router]
  );

  const value = useMemo<LanguageContextType>(
    () => ({
      language,
      setLanguage,
      // With a single supported language there is nothing to toggle to, so
      // this is a no-op rather than a removal: `<LanguageToggle />` and this
      // contract both survive intact for when a second language returns.
      toggleLanguage: () => {
        const next = SUPPORTED_LANGUAGES.find((lang) => lang !== language);
        if (next) setLanguage(next);
      },
      t: (key: string) => translate(language, key),
      tList: (key: string) => translateList(language, key),
    }),
    [language, setLanguage]
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

/**
 * Hook to access the language context
 *
 * @description
 * Provides the current language, a language setter, a toggle, and the
 * translation helpers. Must be used within a `LanguageProvider`.
 *
 * @throws {Error} If used outside of a LanguageProvider
 *
 * @returns {LanguageContextType} Language context value containing:
 * - `language`: Current language (currently always `"en"`)
 * - `setLanguage`: Set a specific language
 * - `toggleLanguage`: Switch to the next supported language (no-op while
 *   only one language ships)
 * - `t`: Translate a dot-notation key to a string
 * - `tList`: Translate a dot-notation key to a string array
 *
 * @example
 * ```tsx
 * function MyComponent() {
 *   const { t, tList } = useLanguage();
 *
 *   return (
 *     <div>
 *       <p>{t("nav.overview")}</p>
 *       <ul>
 *         {tList("problem.questions").map((q) => (
 *           <li key={q}>{q}</li>
 *         ))}
 *       </ul>
 *     </div>
 *   );
 * }
 * ```
 */
export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
}
