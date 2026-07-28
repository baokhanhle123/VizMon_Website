import Image from "next/image";
import { cn } from "@/utils";

interface BrowserFrameProps {
  src: string;
  alt: string;
  width: number;
  height: number;
  /** Passed to next/image; describes the rendered width at each breakpoint. */
  sizes?: string;
  /** Set on the one above-the-fold image only. */
  priority?: boolean;
  className?: string;
}

/**
 * Window chrome around a desktop screenshot.
 *
 * The captures are ~1914px-wide browser windows, so they need a frame that
 * says "application" — dropped straight onto the page they read as a
 * full-bleed background image and lose their edges against the dark surface.
 *
 * The chrome is decorative: it is `aria-hidden`, and the real description
 * lives in the image's `alt`.
 */
export default function BrowserFrame({
  src,
  alt,
  width,
  height,
  sizes = "(max-width: 768px) 100vw, (max-width: 1200px) 90vw, 1100px",
  priority = false,
  className,
}: BrowserFrameProps) {
  return (
    <div
      className={cn(
        "overflow-hidden rounded-card border border-border bg-surface shadow-lg",
        className
      )}
    >
      <div
        aria-hidden="true"
        className="flex items-center gap-2 border-b border-border bg-surface-alt px-4 py-3"
      >
        <span className="h-3 w-3 rounded-full bg-signal-crit/70" />
        <span className="h-3 w-3 rounded-full bg-signal-warn/70" />
        <span className="h-3 w-3 rounded-full bg-signal-ok/70" />
        <span className="ml-3 hidden h-5 flex-1 rounded-full bg-background/60 sm:block" />
      </div>
      <Image
        src={src}
        alt={alt}
        width={width}
        height={height}
        sizes={sizes}
        priority={priority}
        className="block h-auto w-full"
      />
    </div>
  );
}
