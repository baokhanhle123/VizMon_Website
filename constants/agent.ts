/**
 * The natural-language visualization agent.
 *
 * Stage ids (H1–H5, R1–R5) match the labels in the paper's pipeline figure so
 * a reader can move between the site and the paper without re-deriving the
 * mapping. The two lanes share only the head (schema introspection plus the
 * temporal-scope classifier) and the response envelope; everything between
 * them is separate by design, because a static chart and a live panel have
 * different lifecycles.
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

/** Questions about the present → InfluxDB → an embeddable Grafana panel. */
export const REALTIME_STAGES: readonly PipelineStage[] = [
  { id: "R1", key: "panelConfig" },
  { id: "R2", key: "fluxBuilder" },
  { id: "R3", key: "grafanaPush" },
  { id: "R4", key: "embedUrl" },
  { id: "R5", key: "livePanel" },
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

export const AGENT_DIAGRAM = {
  src: "/diagrams/agent-pipeline.png",
  width: 2465,
  height: 1686,
} as const;
