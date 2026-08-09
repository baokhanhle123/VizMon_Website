/**
 * Constants barrel export for the VizMon site.
 */

export {
  NAV_LINKS,
  NAVBAR_CONFIG,
  PAGE_SECTIONS,
  RAIL_SECTIONS,
  sectionOrdinal,
} from "./navigation";
export {
  LANGUAGE_COOKIE,
  LANGUAGE_COOKIE_MAX_AGE,
  DEFAULT_LANGUAGE,
  SUPPORTED_LANGUAGES,
  resolveLanguage,
} from "./i18n";
export { SITE, CONTACT_EMAIL, CONTACT_HREF, HERO_METRICS } from "./site";
export { ARCHITECTURE_LAYERS, ARCHITECTURE_DIAGRAM } from "./architecture";
export {
  SHARED_HEAD_STAGES,
  HISTORICAL_STAGES,
  REALTIME_STAGES,
  AGENT_GUARANTEES,
  AGENT_DIAGRAM,
} from "./agent";
export {
  RAG_INGEST_STAGES,
  RAG_QUERY_STAGES,
  RAG_COMMITMENTS,
  RAG_SSE_EVENTS,
  RAG_STACK,
  RAG_DIAGRAM,
} from "./rag";
export {
  BATTERY_CASES,
  HISTORICAL_CASES,
  REALTIME_CASES,
  HERO_CASES,
} from "./battery";
export type { HeroCase } from "./battery";
export { APP_SCREENS } from "./screens";
export {
  OVERHEAD_DRIVERS,
  VISEVAL_ROWS,
  VISEVAL_COLUMNS,
  OVERHEAD_FIGURE,
} from "./results";
export {
  MLFA_LEVELS,
  MLFA_METRICS,
  TEMPOGUIDE_METRICS,
  TEMPOGUIDE_SLICES,
} from "./research";
export { PUBLICATIONS, SOMET_2026 } from "./publications";
export {
  PEOPLE,
  RESEARCH_TEAM,
  SUPERVISORS,
  AFFILIATIONS,
  GRANT,
} from "./team";
