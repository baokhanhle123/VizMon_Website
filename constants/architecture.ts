/**
 * The three-layer monitoring substrate.
 *
 * Ordering is top-down along the data path: telemetry is produced at the
 * compute nodes, transported and preprocessed by the middleware, then stored
 * and served by the application layer. `stack` entries are proper nouns and
 * are intentionally not translated.
 */

import type { ArchitectureLayer } from "@/types";

export const ARCHITECTURE_LAYERS: readonly ArchitectureLayer[] = [
  {
    key: "compute",
    stack: ["eBPF", "nvidia-smi", "gRPC", "Protocol Buffers"],
  },
  {
    key: "middleware",
    stack: ["gRPC server", "Apache Kafka", "etcd"],
  },
  {
    key: "application",
    stack: ["InfluxDB", "TimescaleDB", "Grafana", "LLM agent"],
  },
] as const;

/**
 * The system diagram from the SoMeT 2026 paper, rasterised from the LaTeX
 * source at `monitor_paper/figures/draw0205-SystemDiagram.pdf`.
 *
 * It is a black-on-white scientific figure, so it is rendered inside an
 * `.on-light` panel rather than being inverted — inverting would recolour
 * the layer-coded blocks and destroy the legend.
 */
export const ARCHITECTURE_DIAGRAM = {
  src: "/diagrams/system-architecture.png",
  width: 2136,
  height: 1175,
} as const;
