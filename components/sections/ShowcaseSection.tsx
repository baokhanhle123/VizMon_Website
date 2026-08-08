"use client";

import { useCallback, useRef, useState } from "react";
import Image from "next/image";
import { AnimatedSection, BrowserFrame, SectionHeader } from "@/components/ui";
import { ArrowLeftIcon, ArrowRightIcon } from "@/components/ui/icons";
import { APP_SCREENS, sectionOrdinal } from "@/constants";
import { useLanguage } from "@/context/LanguageContext";
import styles from "@/styles/Showcase.module.css";

/**
 * The application, as a horizontally scrolling filmstrip.
 *
 * Client Component because it owns a scroll position. The scroller itself is
 * the source of truth — the arrows just nudge it — so native touch scrolling,
 * trackpad swipes and keyboard scrolling all keep working. A carousel that
 * drives position from React state instead tends to fight the browser on
 * exactly those inputs.
 */
export default function ShowcaseSection() {
  const { t } = useLanguage();
  const scrollerRef = useRef<HTMLUListElement>(null);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);

  const syncBounds = useCallback(() => {
    const el = scrollerRef.current;
    if (!el) return;
    // 1px of slack: scrollLeft is fractional under zoom and on HiDPI, so an
    // exact comparison leaves the end arrow permanently enabled.
    setAtStart(el.scrollLeft <= 1);
    setAtEnd(el.scrollLeft + el.clientWidth >= el.scrollWidth - 1);
  }, []);

  const scrollByOne = useCallback((direction: 1 | -1) => {
    const el = scrollerRef.current;
    if (!el) return;
    const firstItem = el.querySelector("li");
    // Fall back to a viewport-width jump if the item cannot be measured.
    const step = firstItem
      ? firstItem.getBoundingClientRect().width + 24
      : el.clientWidth;
    el.scrollBy({ left: step * direction, behavior: "smooth" });
  }, []);

  return (
    <section
      id="product"
      className="section-padding border-b border-border bg-background-alt"
    >
      <div className="section-container">
        <AnimatedSection>
          <SectionHeader
            ordinal={sectionOrdinal("product")}
            label={t("rail.product")}
            title={t("product.title")}
            deck={t("product.deck")}
          />
        </AnimatedSection>

        <AnimatedSection delay={100}>
          <div className="mb-6 flex justify-end gap-3">
            {(
              [
                ["prev", -1, atStart, ArrowLeftIcon],
                ["next", 1, atEnd, ArrowRightIcon],
              ] as const
            ).map(([key, direction, disabled, Icon]) => (
              <button
                key={key}
                type="button"
                onClick={() => !disabled && scrollByOne(direction)}
                // `aria-disabled` rather than `disabled`: a disabled button is
                // removed from the tab order, so a keyboard user who reaches
                // the end of the strip loses the control that would bring them
                // back. This keeps it focusable and inert.
                aria-disabled={disabled}
                aria-label={t(
                  key === "prev" ? "a11y.previousScreen" : "a11y.nextScreen"
                )}
                className={`flex h-11 w-11 items-center justify-center rounded-full border border-border bg-surface transition-colors ${
                  disabled
                    ? "cursor-default text-foreground-muted opacity-40"
                    : "text-foreground hover:border-border-strong hover:text-primary"
                }`}
              >
                <Icon className="h-5 w-5" />
              </button>
            ))}
          </div>

          <ul
            ref={scrollerRef}
            onScroll={syncBounds}
            className={styles.scroller}
            tabIndex={0}
            aria-label={t("a11y.screenshotGallery")}
          >
            {APP_SCREENS.map((screen, index) => {
              const title = t(`product.screens.${screen.key}.title`);
              const description = t(`product.screens.${screen.key}.description`);

              return (
                <li key={screen.key} className={styles.item}>
                  {screen.kind === "dashboard" ? (
                    <BrowserFrame
                      src={screen.src}
                      alt={`${title}. ${description}`}
                      width={screen.width}
                      height={screen.height}
                      sizes="(max-width: 768px) 88vw, 900px"
                      // The first strip image is close enough to the fold on a
                      // tall desktop viewport to be worth prioritising; the
                      // rest stay lazy.
                      priority={index === 0}
                    />
                  ) : (
                    <div className="overflow-hidden rounded-card border border-border bg-surface shadow-lg">
                      <Image
                        src={screen.src}
                        alt={`${title}. ${description}`}
                        width={screen.width}
                        height={screen.height}
                        sizes="(max-width: 768px) 88vw, 900px"
                        className="block h-auto w-full"
                      />
                    </div>
                  )}

                  <div className="mt-5">
                    <h3 className="text-h4 text-foreground">{title}</h3>
                    <p className="measure mt-2 text-small text-foreground-secondary">
                      {description}
                    </p>
                  </div>
                </li>
              );
            })}
          </ul>
        </AnimatedSection>
      </div>
    </section>
  );
}
