"use client";

import React from "react";
import { useLanguage } from "@/context/LanguageContext";
import { NAV_LINKS, SITE } from "@/constants";
import styles from "@/styles/Footer.module.css";

/**
 * Footer links reuse the navbar's set plus the sections the navbar omits for
 * width. Deriving from NAV_LINKS keeps the two in step: adding a section to
 * the navbar adds it here automatically.
 *
 * `#results` is deliberately still absent — it sits directly under `#demo` and
 * is reached by scrolling, the same argument NAV_LINKS makes for itself.
 */
const EXTRA_LINKS = [
  { key: "support", href: "#support" },
  { key: "demo", href: "#demo" },
  { key: "publications", href: "#publications" },
] as const;

export default function Footer() {
  const { t } = useLanguage();
  const links = [...NAV_LINKS, ...EXTRA_LINKS];

  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.brand}>
          <div className={styles.logo}>
            <span className={styles.logoText}>{SITE.name}</span>
          </div>
          <p className={styles.tagline}>{t("footer.tagline")}</p>
          <p className={styles.institution}>{t("footer.institution")}</p>
        </div>

        <nav className={styles.links} aria-label={t("footer.links.title")}>
          <h4>{t("footer.links.title")}</h4>
          {links.map((link) => (
            <a key={link.key} href={link.href}>
              {t(`footer.links.${link.key}`)}
            </a>
          ))}
        </nav>
      </div>

      <div className={styles.bottom}>
        <p>{t("footer.copyright")}</p>
      </div>
    </footer>
  );
}
