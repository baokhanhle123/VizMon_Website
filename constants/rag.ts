/**
 * The RAG Support Agent — the second agent behind the same gateway.
 *
 * The visualization agent answers questions about the *cluster*. This one
 * answers questions about the *system itself* ("what does the Collect Agent
 * do?", "which fields does the eBPF collector emit?"), which is a different
 * problem: the substrate is the deployed user manual, and the artefact is a
 * short grounded answer that cites the pages it came from.
 *
 * Stage ids (G1–G4, Q1–Q5) follow the same convention as `agent.ts`, so a
 * reader can move between the site and the thesis figure without re-deriving
 * the mapping.
 */

import type { PipelineStage } from "@/types";

/**
 * Runs once per deployment. Expensive, batched, and stable — which is exactly
 * why it is split from the query path rather than folded into it.
 */
export const RAG_INGEST_STAGES: readonly PipelineStage[] = [
  { id: "G1", key: "parse" },
  { id: "G2", key: "chunk" },
  { id: "G3", key: "embed" },
  { id: "G4", key: "upsert" },
] as const;

/** Runs once per request, on the critical path of an operator's wait. */
export const RAG_QUERY_STAGES: readonly PipelineStage[] = [
  { id: "Q1", key: "embedQuestion" },
  { id: "Q2", key: "retrieve" },
  { id: "Q3", key: "rerank" },
  { id: "Q4", key: "prepare" },
  { id: "Q5", key: "stream" },
] as const;

/**
 * The three commitments that make an LLM acceptable as a documentation
 * interface. Each is a constraint on what the agent is *allowed to say*, not
 * a hope about what it happens to produce.
 */
export const RAG_COMMITMENTS = ["grounding", "citation", "streaming"] as const;

/**
 * The Server-Sent Event grammar: exactly one `citation`, then zero or more
 * `token`, then exactly one `done` or `error`.
 *
 * The ordering is the design. Citations are fully formed before the first
 * token is yielded, so by the time the operator reads the first character of
 * an answer the pages it rests on are already in front of them — collapsing
 * "the agent claims X" and "I can check X" into nearly the same moment.
 *
 * Event names are wire identifiers and are not translated.
 */
export const RAG_SSE_EVENTS = [
  { key: "citation", event: "citation" },
  { key: "token", event: "token" },
  { key: "done", event: "done" },
  { key: "error", event: "error" },
] as const;

/** Named because every stage is a swappable Python `Protocol`. */
export const RAG_STACK = [
  "PyMuPDF4LLM",
  "text-embedding-3-small",
  "Qdrant",
  "LangGraph",
  "gpt-4o-mini",
  "Server-Sent Events",
] as const;

/**
 * Rasterised from `monitor_graduation_thesis/Figures/RAG Support Agent.drawio.pdf`
 * at 300 dpi. Black-on-white like the other two diagrams, so it renders inside
 * `FigureCard`'s light panel rather than being inverted.
 */
export const RAG_DIAGRAM = {
  src: "/diagrams/rag-pipeline.png",
  width: 2563,
  height: 1329,
} as const;
