/**
 * The natural-language visualization agent.
 *
 * The stage lists map one-to-one onto the boxes of Fig. 2 of the SoMeT 2026
 * paper, in figure order: five on the historical lane (Sec. 4.3), four on the
 * real-time lane (Sec. 4.4). H/R ids are this site's own ordinals — the
 * published figure labels its boxes by name, not by number — so they exist to
 * anchor the prose, and their *count* is what has to keep matching the figure.
 *
 * The two lanes share only the head (schema introspection plus the temporal-
 * scope classifier) and the response envelope; everything between them is
 * separate by design, because a static chart and a live panel have different
 * lifecycles.
 */

import type { PipelineStage } from "@/types";

/** Runs before the split: introspection, then dispatch by temporal scope. */
export const SHARED_HEAD_STAGES: readonly PipelineStage[] = [
  { id: "A1", key: "introspection" },
  { id: "A2", key: "classifier" },
] as const;

/** Questions about the past → TimescaleDB → a rendered SVG. */
export const HISTORICAL_STAGES: readonly PipelineStage[] = [
  { id: "H1", key: "sql" },
  { id: "H2", key: "execute" },
  { id: "H3", key: "profile" },
  { id: "H4", key: "synthesise" },
  { id: "H5", key: "render" },
] as const;

/**
 * Questions about the present → InfluxDB → an embeddable Grafana panel.
 *
 * Four stages, matching the four boxes of the figure's right lane. The panel
 * URL is where the lane ends: it is the artefact, not a further stage, so it
 * is described inside `embedUrl` rather than given a box of its own.
 */
export const REALTIME_STAGES: readonly PipelineStage[] = [
  { id: "R1", key: "panelConfig" },
  { id: "R2", key: "fluxBuilder" },
  { id: "R3", key: "grafanaPush" },
  { id: "R4", key: "embedUrl" },
] as const;

/**
 * The safety properties that make it acceptable to put a language model in
 * front of a production telemetry store. Each is a constraint on what the
 * model is *allowed to emit*, not a filter on what it happens to produce.
 */
export const AGENT_GUARANTEES = [
  "readOnly",
  "noRawRows",
  "whitelist",
  "failSafe",
] as const;

/**
 * Fig. 2 of the SoMeT 2026 paper, rasterised at 300 dpi from the camera-ready
 * source at `monitor_paper/.../figures/reduce_ai_viz_agent.pdf`.
 *
 * The repo also holds `figures/ai_viz_agent.pdf`, a richer captured-trace
 * version of the same pipeline that shows the real intermediate artefact at
 * every stage. It is held back for the extended paper and deliberately not
 * used here: this site should show what a reader of the published paper sees.
 *
 * Black-on-white like the other two diagrams, so it renders inside
 * `FigureCard`'s light panel rather than being inverted.
 *
 * The `-fig2` suffix is load-bearing, not decoration. This file previously lived
 * at `agent-pipeline.png` holding the trace diagram, and swapping the bytes under
 * the same name left Next's image optimizer serving stale per-width variants out
 * of `.next/cache/images` — the page rendered the old figure at some viewports and
 * the new one at others. Cache keys are derived from the URL, so replacing a
 * figure means replacing the filename too.
 */
export const AGENT_DIAGRAM = {
  src: "/diagrams/agent-pipeline-fig2.png",
  width: 3014,
  height: 1088,
} as const;
