/**
 * Site-level identity and outbound links.
 *
 * Single source of truth for anything that appears in more than one place:
 * the name in the navbar and footer, the metadata in `app/layout.tsx`, and
 * the contact address in the closing call to action.
 */

/** Contact address. Already published in both SoMeT 2026 papers. */
export const CONTACT_EMAIL = "lbkhanh.sdh241@hcmut.edu.vn";

export const SITE = {
  name: "VizMon",
  tagline: "Natural-language monitoring for HPC clusters",
  description:
    "VizMon pairs a three-layer HPC telemetry substrate with a natural-language " +
    "visualization agent. Ask a question in plain English and get a static " +
    "analytical chart or a live Grafana panel, chosen by temporal scope.",
  /** Used for the `authors` metadata field; matches the SoMeT 2026 author list. */
  authors: [
    "Ngoc-Phu Dang",
    "Khanh Le",
    "Viet-Hung Nguyen",
    "Thai-An Pham",
    "Nhut-Huan La-Quoc",
    "Nam Thoai",
  ],
  institution: "Ho Chi Minh City University of Technology (HCMUT), VNU-HCM",
} as const;

export const CONTACT_HREF = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
  "VizMon — enquiry"
)}`;

/**
 * Headline measurements for the hero strip. All four come from the SoMeT 2026
 * VizMon paper: the first from the substrate overhead study (Sec. 5.2), the
 * next two from the VisEval evaluation of the chart-generation core (Table 2),
 * the last from the architecture itself.
 */
export const HERO_METRICS = [
  // No space after the comparator: in the monospaced metric face every glyph
  // is a full em, so "< 2%" opens a gap wide enough to read as two values.
  { key: "overhead", value: "<2%", tone: "ok" },
  { key: "passRate", value: "78.3%", tone: "ok" },
  { key: "quality", value: "3.46", tone: "ok" },
  { key: "tiers", value: "2", tone: "neutral" },
] as const;
