/**
 * Class name utility for merging Tailwind CSS classes
 * Combines clsx for conditional classes and tailwind-merge for deduplication
 */

import { type ClassValue, clsx } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";

/**
 * The site's font sizes, exactly as `@theme` in `app/globals.css` declares them.
 *
 * This list is not optional decoration — without it `cn()` silently deletes
 * type sizes. tailwind-merge decides what a `text-*` class means by shape: it
 * recognises the stock t-shirt sizes (`text-xs`, `text-lg`) as font sizes and
 * assumes anything else is a *colour*. Every size on this site is a custom
 * token, so `text-mono-xs` looked like a colour, and
 *
 *   cn("font-mono text-mono-xs", "text-primary")
 *
 * resolved to `font-mono text-primary` — two colours, later wins, the size
 * dropped on the floor and the text rendering at whatever it inherited. That
 * had been quietly true of the verdict chips and the stage badges before
 * anyone noticed, because the fallback size is close enough to look deliberate.
 *
 * Adding a size to `@theme` means adding it here too. `cn.test` in the type
 * scale is not something the compiler can check for you.
 */
const FONT_SIZES = [
  "display-lg",
  "display-md",
  "display-sm",
  "h1",
  "h2",
  "h3",
  "h4",
  "claim",
  "body",
  "small",
  "mono-sm",
  "mono-xs",
];

const twMerge = extendTailwindMerge({
  extend: {
    classGroups: {
      "font-size": [{ text: FONT_SIZES }],
    },
  },
});

/**
 * Merges class names intelligently, handling Tailwind CSS conflicts
 *
 * @example
 * cn("px-2 py-1", "px-4") // => "py-1 px-4" (px-4 overrides px-2)
 * cn("text-red-500", condition && "text-blue-500") // Conditional classes
 *
 * @param inputs - Class names, objects, or arrays of class names
 * @returns Merged class name string with conflicts resolved
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
