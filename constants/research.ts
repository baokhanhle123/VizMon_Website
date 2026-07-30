/**
 * The research behind the agent.
 *
 * Two contributions feed VizMon's visualization layer. MLFA is the measuring
 * instrument — it established that the published cross-paradigm ranking was
 * partly a measurement artefact. TempoGuide-VR is the method that came out of
 * what MLFA exposed: temporal semantics (ordering, time-axis handling) was the
 * weakest component across every system measured.
 */

/**
 * MLFA's three levels. They are reported separately and never aggregated: a
 * system can render perfectly, pick the wrong axes, and still look acceptable
 * to a vision model. Collapsing them into one score hides exactly that.
 */
export const MLFA_LEVELS = [
  { id: "L1", key: "executability" },
  { id: "L2", key: "semantic" },
  { id: "L3", key: "visual" },
] as const;

/**
 * Headline numbers for the MLFA study (7 systems across all three paradigms,
 * nvBench 2,461 queries + VisEval 1,588 queries). `queries` is that sum, and
 * it is the MLFA paper's own arithmetic.
 *
 * The VisEval table in `results.ts` reports 2,064 for what is nominally the
 * same single-table split, because the VizMon paper subsets it differently
 * (688 samples x 3 variants). 1,588 and 2,064 do not reconcile — 1,588 is
 * neither 688 nor a multiple of it — so neither figure is presented as a
 * recount of the other, and they are never combined.
 */
export const MLFA_METRICS = [
  { key: "systems", value: "7" },
  { key: "queries", value: "4,049" },
  { key: "calibration", value: "99.35%" },
  { key: "correction", value: "47–77pp" },
] as const;

/**
 * TempoGuide-VR on the VisEval single-table split. The comparison that matters
 * is against generic self-refinement, which reaches 74.73% pass at 1,561
 * tokens and 7.1 s — TempoGuide-VR gets more pass rate for roughly half the
 * tokens, because the verifier inspects the *rendered* chart instead of asking
 * the model to re-read its own code.
 */
export const TEMPOGUIDE_METRICS = [
  { key: "pass", value: "77.9%", tone: "ok" },
  { key: "invalid", value: "0.2%", tone: "ok" },
  { key: "quality", value: "3.35", tone: "ok" },
  { key: "tokens", value: "719", tone: "neutral" },
] as const;

/**
 * The temporal / non-temporal split is the load-bearing result, and the two
 * slices carry different claims — which is why `emphasis` exists.
 *
 * On the temporal subset the method *moves* the number. On the matched control
 * it deliberately does not: the per-item paired Wilcoxon against the analyzer-
 * only arm is indistinguishable from zero. That null is the evidence the method
 * is not simply over-constraining every query, so rendering the control as a
 * gain would throw away the point of measuring it.
 *
 * Baselines are the A0 (direct) arm of the same ablation; values are the
 * TempoGuide-VR row. Both from the master's thesis Table 6.8.
 */
export const TEMPOGUIDE_SLICES = [
  { key: "temporal", value: "74.3%", baseline: "65.0%", emphasis: "lift" },
  { key: "control", value: "78.5%", baseline: "78.2%", emphasis: "unchanged" },
] as const;
