/**
 * Navigation-related constants for the VizMon site.
 */

import type { NavLink, PageSection } from "@/types";

/**
 * Every section of the page, in reading order — the single source of truth for
 * the section rail and for the numbered eyebrow each section renders.
 *
 * The number a reader sees ("04 / AGENT") is this array's index, not a stored
 * field, so the rail and the eyebrows cannot drift apart. `#hero` and
 * `#contact` are listed but excluded from the rail: they bracket the argument
 * rather than being steps in it.
 */
export const PAGE_SECTIONS: readonly PageSection[] = [
  { key: "hero", href: "#hero", labelKey: "hero" },
  { key: "problem", href: "#problem", labelKey: "problem", inRail: true },
  { key: "architecture", href: "#architecture", labelKey: "architecture", inRail: true },
  { key: "agent", href: "#agent", labelKey: "agent", inRail: true },
  { key: "support", href: "#support", labelKey: "support", inRail: true },
  { key: "demo", href: "#demo", labelKey: "demo", inRail: true },
  { key: "product", href: "#product", labelKey: "product", inRail: true },
  { key: "results", href: "#results", labelKey: "results", inRail: true },
  { key: "research", href: "#research", labelKey: "research", inRail: true },
  { key: "publications", href: "#publications", labelKey: "publications", inRail: true },
  { key: "team", href: "#team", labelKey: "team", inRail: true },
  { key: "contact", href: "#contact", labelKey: "contact" },
] as const;

/** Sections the rail marks, with the ordinal a reader sees alongside each. */
export const RAIL_SECTIONS = PAGE_SECTIONS.filter((section) => section.inRail);

/**
 * The ordinal shown in a section's eyebrow, e.g. `"04"` for `#agent`.
 * Counted over the rail sections so the numbering a reader sees in the eyebrow
 * is the same numbering the rail shows.
 */
export function sectionOrdinal(key: string): string {
  const index = RAIL_SECTIONS.findIndex((section) => section.key === key);
  return index < 0 ? "" : String(index + 1).padStart(2, "0");
}

/**
 * Main navigation links displayed in the navbar.
 * Each `href` is an anchor to a section rendered by `app/page.tsx`, and each
 * `key` resolves to `nav.<key>` in `locales/en.json`.
 *
 * Deliberately shorter than the section list: `#results` and `#publications`
 * are reachable by scrolling from `#research`, and a navbar with nine items
 * wraps on a laptop.
 */
export const NAV_LINKS: readonly NavLink[] = [
  { key: "problem", href: "#problem" },
  { key: "architecture", href: "#architecture" },
  { key: "agent", href: "#agent" },
  { key: "product", href: "#product" },
  { key: "research", href: "#research" },
  { key: "team", href: "#team" },
] as const;

/**
 * Navbar configuration
 */
export const NAVBAR_CONFIG = {
  SCROLL_THRESHOLD: 50, // Pixels scrolled before navbar style changes
  NAVBAR_HEIGHT: 80, // Height in pixels for scroll offset calculation
} as const;
