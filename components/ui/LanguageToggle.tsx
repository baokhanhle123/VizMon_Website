"use client";

import React from "react";
import { useLanguage } from "@/context/LanguageContext";
import { SUPPORTED_LANGUAGES } from "@/constants";
import styles from "@/styles/LanguageToggle.module.css";

/**
 * Language switcher.
 *
 * Not currently mounted — the site ships English only, so there is nothing to
 * switch to. It is kept, and kept generic over `SUPPORTED_LANGUAGES` rather
 * than hardcoding a pair, so restoring a second language is a matter of
 * adding the locale file and rendering this in `Navbar`.
 */
export default function LanguageToggle() {
  const { language, toggleLanguage } = useLanguage();

  if (SUPPORTED_LANGUAGES.length < 2) return null;

  return (
    <button
      onClick={toggleLanguage}
      className={styles.toggle}
      aria-label="Toggle language"
    >
      {SUPPORTED_LANGUAGES.map((supported, index) => (
        <React.Fragment key={supported}>
          {index > 0 && <span className={styles.divider}>/</span>}
          <span className={supported === language ? styles.active : ""}>
            {supported.toUpperCase()}
          </span>
        </React.Fragment>
      ))}
    </button>
  );
}
