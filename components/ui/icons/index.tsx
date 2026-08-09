/**
 * Hand-written inline SVG icons.
 *
 * No icon package: the site needs eight glyphs, and a dependency would ship
 * thousands. Each accepts a `title` — when given, the icon is exposed as an
 * `img` with that label; when omitted it is `aria-hidden`, which is correct
 * for an icon sitting beside text that already says the same thing.
 */

export interface IconProps {
  className?: string;
  /** Accessible name. Omit for purely decorative icons. */
  title?: string;
}

function iconProps({ title }: IconProps) {
  return title
    ? { role: "img" as const, "aria-label": title }
    : { "aria-hidden": true as const, focusable: "false" as const };
}

const SIZE = "h-6 w-6 shrink-0";

/**
 * Most glyphs here are line art. A few are solid, and they have to say so
 * through this switch rather than by passing `fill-current` in `className`:
 * conflicting Tailwind utilities are resolved by their order in the generated
 * stylesheet, not in the class attribute, so an override appended after `BASE`
 * would win or lose by accident.
 */
const PAINT = {
  stroke:
    "stroke-current fill-none stroke-[1.5] [stroke-linecap:round] [stroke-linejoin:round]",
  fill: "fill-current stroke-none",
} as const;

function Svg({
  className,
  title,
  children,
  paint = "stroke",
}: IconProps & {
  children: React.ReactNode;
  paint?: keyof typeof PAINT;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={`${SIZE} ${PAINT[paint]} ${className ?? ""}`}
      {...iconProps({ title })}
    >
      {title && <title>{title}</title>}
      {children}
    </svg>
  );
}

/** Imbalanced load: one bar saturated, others idle. */
export function ScaleIcon(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M4 20V10M10 20V4M16 20v-6M22 20H2" />
    </Svg>
  );
}

/** Attribution: a person linked to a unit of work. */
export function AttributionIcon(props: IconProps) {
  return (
    <Svg {...props}>
      <circle cx="8" cy="7" r="3" />
      <path d="M2.5 20a5.5 5.5 0 0 1 11 0M17 12h5M17 16h5M17 8h5" />
    </Svg>
  );
}

/** Volume: stacked storage. */
export function VolumeIcon(props: IconProps) {
  return (
    <Svg {...props}>
      <ellipse cx="12" cy="5" rx="8" ry="3" />
      <path d="M4 5v14c0 1.66 3.58 3 8 3s8-1.34 8-3V5M4 12c0 1.66 3.58 3 8 3s8-1.34 8-3" />
    </Svg>
  );
}

/** Barrier to access. */
export function LockIcon(props: IconProps) {
  return (
    <Svg {...props}>
      <rect x="4" y="10" width="16" height="11" rx="2" />
      <path d="M8 10V7a4 4 0 0 1 8 0v3" />
    </Svg>
  );
}

/** A compute node. */
export function ServerIcon(props: IconProps) {
  return (
    <Svg {...props}>
      <rect x="3" y="4" width="18" height="7" rx="2" />
      <rect x="3" y="13" width="18" height="7" rx="2" />
      <path d="M7 7.5h.01M7 16.5h.01" />
    </Svg>
  );
}

/** Transport between components. */
export function ExchangeIcon(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M3 8h14l-3.5-3.5M21 16H7l3.5 3.5" />
    </Svg>
  );
}

/** Storage and serving. */
export function LayersIcon(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="m12 3 9 5-9 5-9-5 9-5ZM3 13l9 5 9-5M3 17l9 5 9-5" />
    </Svg>
  );
}

/** A guarantee that holds. */
export function ShieldCheckIcon(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z" />
      <path d="m9 11.5 2 2 4-4" />
    </Svg>
  );
}

export function ArrowLeftIcon(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M19 12H5m0 0 6-6m-6 6 6 6" />
    </Svg>
  );
}

export function ArrowRightIcon(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M5 12h14m0 0-6-6m6 6-6 6" />
    </Svg>
  );
}

/** Disclosure marker for `<Detail>`. Points right when closed, down when open. */
export function ChevronRightIcon(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="m9 6 6 6-6 6" />
    </Svg>
  );
}

/* The three states of the hero's transport control. They are filled rather
   than stroked — at 14px a stroked triangle reads as an outline of nothing. */

export function PauseIcon(props: IconProps) {
  return (
    <Svg {...props} paint="fill">
      <path d="M9 5h2.5v14H9zM14.5 5H17v14h-2.5z" />
    </Svg>
  );
}

export function PlayIcon(props: IconProps) {
  return (
    <Svg {...props} paint="fill">
      <path d="M8 5.5v13l11-6.5z" />
    </Svg>
  );
}

/** Play, with the arc that says "from the top" rather than "from here". */
export function ReplayIcon(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M20 12a8 8 0 1 1-2.5-5.8M20 4v4h-4" />
    </Svg>
  );
}
