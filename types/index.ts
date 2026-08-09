/**
 * Shared TypeScript type definitions for the VizMon site.
 *
 * The content model follows one rule: **constants hold structure, ordering,
 * asset paths and non-translatable data; `locales/en.json` holds every string
 * a reader sees.** So the shapes below carry `key` fields — a key is a path
 * into the dictionary (e.g. `problem.items.misallocation.title`), not display
 * text. Numbers that are measurements (`"78.3%"`, `"< 2%"`) are the exception:
 * they live in constants because they are data, not prose.
 */

// ============================================
// Component Props Types
// ============================================

export type ButtonVariant = "primary" | "secondary" | "outline";
export type ButtonSize = "sm" | "md" | "lg";

/** Status meaning for signal-coloured UI (node health, thresholds, results). */
export type SignalTone = "ok" | "warn" | "crit" | "neutral";

// ============================================
// Navigation Types
// ============================================

export interface NavLink {
  key: string;
  href: string;
}

/**
 * One section of the page, in reading order.
 *
 * The ordinal is not stored: it is the array index, so inserting a section
 * cannot leave the eyebrows and the rail disagreeing about what "04" means.
 * `label` is the short form used by the rail and the eyebrow — deliberately
 * separate from the section's own title, which is a full sentence fragment.
 */
export interface PageSection {
  key: string;
  href: string;
  /** Short display name, e.g. "Agent". Resolved from `rail.<key>` in the dictionary. */
  labelKey: string;
  /** Omitted from the rail: the hero and the closing call to action are not argument steps. */
  inRail?: boolean;
}

// ============================================
// Content Model Types
// ============================================

/** A headline measurement rendered as a big number plus a caption. */
export interface Metric {
  key: string;
  /** Rendered verbatim — already formatted, including any unit or comparator. */
  value: string;
  tone?: SignalTone;
}

/** A screenshot of the running application. */
export interface Screen {
  key: string;
  src: string;
  /** Intrinsic pixel dimensions, required by next/image to reserve layout. */
  width: number;
  height: number;
  /** Modals are narrower than dashboards and are framed without window chrome. */
  kind: "dashboard" | "modal";
}

/** One tier of the three-layer monitoring substrate. */
export interface ArchitectureLayer {
  key: string;
  /** Technology names, rendered as chips. Not translated — they are proper nouns. */
  stack: readonly string[];
}

/** One numbered stage in either half of the visualization agent. */
export interface PipelineStage {
  /** Stage identifier from the paper's figure, e.g. "H1", "R3". */
  id: string;
  key: string;
}

/**
 * The chart's bounding box inside its capture, as fractions of the full image.
 *
 * Measured off the source file, not guessed: `<FocalImage>` maps this rectangle
 * onto its box so the chart fills the frame instead of arriving as one quarter
 * of a downscaled screenshot. Fractions rather than pixels because the captures
 * are all slightly different sizes, and a fraction survives a re-export.
 */
export interface FocalRect {
  /** Left edge, 0–1. */
  x: number;
  /** Top edge, 0–1. */
  y: number;
  /** Width, 0–1. */
  w: number;
  /** Height, 0–1. */
  h: number;
}

/**
 * One case from the nine-question charting battery run against the deployed
 * agent. `verdict` is the classifier's own label, which is exactly what selects
 * the path — so it is data, not prose, and is rendered verbatim.
 */
export interface BatteryCase {
  /** Case identifier from the thesis table, e.g. "TC4". */
  id: string;
  key: string;
  verdict: "historical" | "realtime";
  /** Storage tier and rendering toolchain the verdict routes to. */
  route: readonly string[];
  /** Chart form produced, e.g. "bar (ranked)". */
  chart: string;
  src: string;
  /** Intrinsic pixel dimensions — they differ per capture. */
  width: number;
  height: number;
  /**
   * Where the chart sits in this capture. Required for the cases the hero
   * cycles and unused by `#demo`, which shows the whole application window —
   * `constants/battery.ts` enforces that at module load.
   */
  focal?: FocalRect;
}

/** A row of the VisEval comparison table. */
export interface BenchmarkRow {
  system: string;
  paradigm: string;
  invalid: string;
  illegal: string;
  pass: string;
  readability: string;
  quality: string;
  tokens: string;
  latency: string;
  deltaQuality: string;
  /** Highlights this system's own row. */
  isOurs?: boolean;
  /** Marks the reference point the `deltaQuality` column is measured against. */
  isBaseline?: boolean;
}

/** A published or submitted piece of work. */
export interface Publication {
  key: string;
  authors: readonly string[];
  venue: string;
  year: string;
  type: "paper" | "thesis";
  /** Empty until the proceedings are published; renders as plain text when unset. */
  url?: string;
  doi?: string;
}

/** A person credited on the project. */
export interface Person {
  /** Display name, spelled as it appears in the cited source. */
  name: string;
  key: string;
  group: "research" | "supervisor";
}
