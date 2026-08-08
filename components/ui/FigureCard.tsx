import Image from "next/image";
import { cn } from "@/utils";

interface FigureCardProps {
  src: string;
  alt: string;
  width: number;
  height: number;
  /**
   * Rendered below the figure as a visible `<figcaption>`. Keep it to a line or
   * two — it names the figure. The full description of what the figure *shows*
   * belongs in `alt`, which assistive technology reads and which is not bound
   * by how much text should sit under an image.
   */
  caption: string;
  sizes?: string;
  /**
   * Width, in px, below which the figure scrolls instead of shrinking. Raise it
   * for wide, short diagrams: the floor is a width, so the flatter the aspect
   * ratio the less height — and the less legible text — the same floor buys.
   */
  minWidth?: number;
  className?: string;
}

/**
 * Hosts a scientific figure taken from the paper.
 *
 * These are black-on-white diagrams with layer-coded fills and legends. They
 * cannot be inverted for the dark page without recolouring the encoding and
 * destroying what the colours mean, so instead they get an explicitly light
 * panel to sit on (`.on-light`, declared in globals.css).
 *
 * The figure scrolls horizontally on narrow screens rather than shrinking to
 * illegibility — a multi-thousand-pixel pipeline diagram squeezed into 360px is
 * not a smaller diagram, it is an unreadable one. `minWidth` sets where that
 * trade tips; see the prop's own note for when to raise it.
 */
export default function FigureCard({
  src,
  alt,
  width,
  height,
  caption,
  sizes = "(max-width: 1200px) 100vw, 1100px",
  minWidth = 640,
  className,
}: FigureCardProps) {
  return (
    <figure className={cn("m-0", className)}>
      {/* Focusable because it scrolls: below `minWidth` the floor on the image
          makes this a horizontal scroller, and a scrollable region that is
          not in the tab order is unreachable by keyboard. `group` rather than
          `region` so three figures do not add three landmarks to the page. */}
      <div
        className="on-light overflow-x-auto p-4 shadow-lg sm:p-6"
        tabIndex={0}
        role="group"
        aria-label={caption}
      >
        <Image
          src={src}
          alt={alt}
          width={width}
          height={height}
          sizes={sizes}
          // Inline rather than a `min-w-[...]` class: Tailwind resolves arbitrary
          // values at build time and cannot see a runtime prop.
          style={{ minWidth }}
          className="block h-auto w-full"
        />
      </div>
      <figcaption className="measure mt-4 text-small text-foreground-secondary">
        {caption}
      </figcaption>
    </figure>
  );
}
