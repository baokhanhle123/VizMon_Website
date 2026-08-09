import Image from "next/image";
import { cn } from "@/utils";
import type { FocalRect } from "@/types";

interface FocalImageProps {
  src: string;
  alt: string;
  /** Intrinsic pixel dimensions of the source file. */
  width: number;
  height: number;
  /** The region to frame, as fractions of the source. */
  focal: FocalRect;
  /**
   * Which edge of the region survives when it is too wide for the box.
   *
   * `center` suits a chart that was drawn centred in its own whitespace.
   * `left` is for anything with a y-axis: the axis is the leftmost thing in
   * the region and the first casualty of a centred crop, and a time series
   * with no scale on it is decoration.
   */
  anchor?: "center" | "left";
  /**
   * Rendered width of the *image element*, not of the box. The image is
   * enlarged so `focal` fills the frame, so this is several times the box —
   * see the note on `sizes` below.
   */
  sizes?: string;
  priority?: boolean;
  /** Applied to the `<img>`, which is how the caller cross-fades a stack. */
  className?: string;
  /** For a stacked capture that is faded out behind the active one. */
  "aria-hidden"?: boolean;
}

/**
 * A screenshot cropped to the part of it worth looking at.
 *
 * The captures this site ships are ~3000px browser windows in which the chart —
 * the only thing the hero is actually claiming — occupies a quarter of the
 * frame. Dropped into a 900px box whole, that chart renders around 250px wide
 * and its axis labels stop being letters. This maps an arbitrary rectangle of
 * the source onto the box instead.
 *
 * **The rule is: match the rectangle's *height* to the box.** It is right for
 * both families of capture on this site: the matplotlib charts are about 1.3:1
 * and keep the white margin they were drawn with, while the Grafana panels are
 * about 4.6:1 and get cropped to part of their time window — which doubles the
 * height of the series rather than shrinking it to a hairline. `anchor` then
 * decides which end of a too-wide region survives that crop.
 *
 * It is pure CSS, with no measurement and no JavaScript, because percentages in
 * `transform` resolve against the element's own border box. So
 * `height: 100% / h` scales the image until the rectangle is exactly the box's
 * height, and translating by the rectangle's centre — expressed as a fraction
 * of the image — lands that centre on the box's centre. The parent clips the
 * rest. That means it works in the server-rendered HTML, before hydration, and
 * under `prefers-reduced-motion`, all without a layout effect.
 *
 * `sizes` matters more here than on a normal image: the `<img>` is laid out at
 * roughly `boxWidth / focal.w` (about 2.3× the box for these captures), and
 * next/image picks a source file from `sizes` alone. Describe the image, not
 * the frame, or the browser fetches a file too small for the magnification and
 * the crop arrives soft.
 */
export default function FocalImage({
  src,
  alt,
  width,
  height,
  focal,
  anchor = "center",
  sizes,
  priority = false,
  className,
  "aria-hidden": ariaHidden,
}: FocalImageProps) {
  // Anchoring left means pinning the region's left edge to the box's left edge
  // rather than its centre to the centre, so a crop eats only the right side.
  const left = anchor === "left" ? "0" : "50%";
  const shiftX = anchor === "left" ? focal.x : focal.x + focal.w / 2;

  return (
    <Image
      src={src}
      alt={alt}
      width={width}
      height={height}
      sizes={sizes}
      priority={priority}
      aria-hidden={ariaHidden}
      className={cn("absolute top-1/2 w-auto max-w-none", className)}
      style={{
        left,
        height: `calc(100% / ${focal.h})`,
        transform: `translate(${-shiftX * 100}%, ${
          -(focal.y + focal.h / 2) * 100
        }%)`,
      }}
    />
  );
}
