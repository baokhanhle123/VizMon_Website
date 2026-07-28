/**
 * Navigation-related constants for the VizMon site.
 */

import type { NavLink } from "@/types";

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
