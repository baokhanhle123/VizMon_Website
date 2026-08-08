"use client";

import React, { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { useLanguage } from "@/context/LanguageContext";
import { NAV_LINKS, NAVBAR_CONFIG, SITE } from "@/constants";
import styles from "@/styles/Navbar.module.css";

/** Subscribe to window scroll. Declared at module scope so the reference is stable. */
function subscribeToScroll(onStoreChange: () => void) {
  window.addEventListener("scroll", onStoreChange, { passive: true });
  return () => window.removeEventListener("scroll", onStoreChange);
}

const getIsScrolled = () => window.scrollY > NAVBAR_CONFIG.SCROLL_THRESHOLD;

/** The server has no scroll position, so it always renders the un-scrolled navbar. */
const getIsScrolledOnServer = () => false;

export default function Navbar() {
  const { t } = useLanguage();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string | null>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  // Which listed section is currently being read, so the navbar answers "where
  // am I" on a twelve-section page. Empty until the effect runs, which is what
  // keeps the server and the first client render identical.
  //
  // `rootMargin` pulls the observation band to a strip near the top of the
  // viewport: without it a tall section is "intersecting" for thousands of
  // pixels and two sections are active at once. Sections not in NAV_LINKS
  // simply leave nothing highlighted, which is honest — the alternative is
  // highlighting a link for a section the reader is not in.
  useEffect(() => {
    const sections = NAV_LINKS.map((link) =>
      document.querySelector(link.href)
    ).filter((el): el is Element => el !== null);
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActiveSection(`#${entry.target.id}`);
        }
      },
      { rootMargin: `-${NAVBAR_CONFIG.NAVBAR_HEIGHT}px 0px -70% 0px` }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  // `useSyncExternalStore` is the right tool for reading a browser API during
  // render: it gives React a server snapshot for SSR and subscribes for
  // updates, with no mount flag and no setState-inside-an-effect.
  const isScrolled = useSyncExternalStore(
    subscribeToScroll,
    getIsScrolled,
    getIsScrolledOnServer
  );

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const element = document.querySelector(href);
    if (element) {
      const elementPosition = element.getBoundingClientRect().top + window.scrollY;
      window.scrollTo({
        top: elementPosition - NAVBAR_CONFIG.NAVBAR_HEIGHT,
        behavior: "smooth",
      });
    }
    setIsMobileMenuOpen(false);
  };

  return (
    <nav
      className={`${styles.navbar} ${isScrolled ? styles.scrolled : ""}`}
      aria-label={t("a11y.mainNav")}
      // Escape closes the mobile menu and returns focus to the toggle. The
      // panel renders after the button in DOM order, so tabbing already works
      // without a focus trap — this only covers the dismissal case.
      onKeyDown={(e) => {
        if (e.key === "Escape" && isMobileMenuOpen) {
          setIsMobileMenuOpen(false);
          toggleRef.current?.focus();
        }
      }}
    >
      <div className={styles.container}>
        <a
          href="#hero"
          className={styles.logo}
          onClick={(e) => handleNavClick(e, "#hero")}
          aria-label={`${SITE.name} home`}
        >
          <span className={styles.logoText}>{SITE.name}</span>
        </a>

        <div className={styles.navLinks}>
          {NAV_LINKS.map((link) => (
            <a
              key={link.key}
              href={link.href}
              className={`${styles.navLink} ${
                activeSection === link.href ? styles.navLinkActive : ""
              }`}
              // `location` rather than `page`: these are in-page anchors, so
              // the reader is at that place on the current page, not on it.
              aria-current={activeSection === link.href ? "location" : undefined}
              onClick={(e) => handleNavClick(e, link.href)}
            >
              {t(`nav.${link.key}`)}
            </a>
          ))}
        </div>

        <button
          ref={toggleRef}
          className={`${styles.mobileToggle} ${isMobileMenuOpen ? styles.open : ""}`}
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label={t(isMobileMenuOpen ? "a11y.closeMenu" : "a11y.openMenu")}
          aria-expanded={isMobileMenuOpen}
          aria-controls="mobile-navigation"
        >
          <span aria-hidden="true"></span>
          <span aria-hidden="true"></span>
          <span aria-hidden="true"></span>
        </button>
      </div>

      {isMobileMenuOpen && (
        <div id="mobile-navigation" className={styles.mobileMenu}>
          {NAV_LINKS.map((link) => (
            <a
              key={link.key}
              href={link.href}
              className={styles.mobileLink}
              onClick={(e) => handleNavClick(e, link.href)}
            >
              {t(`nav.${link.key}`)}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
}
