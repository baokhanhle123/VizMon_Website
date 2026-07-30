/**
 * Measured results, transcribed from the SoMeT 2026 VizMon paper.
 *
 * Every figure here is reported, not computed on this site. Two independent
 * studies: the substrate overhead sweep (Sec. 5.2) and the VisEval evaluation
 * of the historical chart-generation core (Sec. 5.3, Table 2).
 */

import type { BenchmarkRow } from "@/types";

/**
 * The four cost drivers, varied one at a time. Four workstations
 * (Core i7-9700, 3.0 GHz, 32 GiB), five runs per scenario, thirty minutes per
 * run with the first five minutes discarded as warm-up.
 */
export const OVERHEAD_DRIVERS = [
  { key: "metricVolume", id: "S1", value: "0.17 → 0.21 GiB" },
  { key: "processDensity", id: "S2", value: "~210 MiB" },
  { key: "collectorFanIn", id: "S3", value: "+4.5 MiB" },
  { key: "preprocessingDepth", id: "S4", value: "58 → 630 MiB" },
] as const;

/**
 * VisEval single-table split, scored over 2,064 paraphrase-expanded queries
 * (688 samples x 3 linguistic variants), per the VizMon paper Sec. 5.1.
 *
 * `research.ts` reports 1,588 for VisEval because the MLFA paper subsets the
 * same split differently, and the two counts do not reconcile: 1,588 is neither
 * 688 nor a multiple of it. Do not "fix" one number to match the other. Each is
 * reported here with the study it belongs to, and the site never adds them or
 * presents one as a recount of the other.
 *
 * All six systems run under one harness (gpt-4o-mini, temperature 0, 180-second
 * per-query timeout), so the differences are attributable to pipeline design
 * rather than to the underlying model.
 *
 * Quality = Pass Rate x Readability. Tok/q is prompt plus completion tokens
 * per query. ΔQ is quality relative to the plain-prompt baseline.
 */
export const VISEVAL_ROWS: readonly BenchmarkRow[] = [
  {
    system: "CoML4VIS",
    paradigm: "LLM",
    invalid: "0.5%",
    illegal: "27.0%",
    pass: "72.5%",
    readability: "3.80",
    quality: "2.76",
    tokens: "2,657",
    latency: "4.6 s",
    deltaQuality: "−0.47",
  },
  {
    system: "nvAgent",
    paradigm: "LLM",
    invalid: "2.5%",
    illegal: "25.1%",
    pass: "72.4%",
    readability: "4.35",
    quality: "3.16",
    tokens: "5,270",
    latency: "7.7 s",
    deltaQuality: "−0.07",
  },
  {
    system: "Chat2VIS",
    paradigm: "LLM",
    invalid: "2.1%",
    illegal: "26.6%",
    pass: "71.3%",
    readability: "4.44",
    quality: "3.17",
    tokens: "840",
    latency: "7.1 s",
    deltaQuality: "−0.06",
  },
  {
    system: "LIDA",
    paradigm: "LLM",
    invalid: "25.9%",
    illegal: "18.4%",
    pass: "55.6%",
    readability: "4.31",
    quality: "2.39",
    tokens: "1,432",
    latency: "3.3 s",
    deltaQuality: "−0.84",
  },
  {
    system: "GPT-4o-mini",
    paradigm: "Baseline",
    invalid: "2.2%",
    illegal: "26.6%",
    pass: "71.1%",
    readability: "4.54",
    quality: "3.23",
    tokens: "841",
    latency: "7.2 s",
    deltaQuality: "—",
    isBaseline: true,
  },
  {
    system: "VizMon (Vanna-RAG)",
    paradigm: "LLM + RAG",
    invalid: "1.5%",
    illegal: "20.2%",
    pass: "78.3%",
    readability: "4.42",
    quality: "3.46",
    tokens: "1,416",
    latency: "9.7 s",
    deltaQuality: "+0.23",
    isOurs: true,
  },
] as const;

/** Column order and which header key each maps to in `locales/en.json`. */
export const VISEVAL_COLUMNS = [
  "system",
  "paradigm",
  "invalid",
  "illegal",
  "pass",
  "readability",
  "quality",
  "tokens",
  "latency",
  "deltaQuality",
] as const;

export const OVERHEAD_FIGURE = {
  src: "/figures/monitoring-overhead.svg",
  width: 1653,
  height: 534,
} as const;
