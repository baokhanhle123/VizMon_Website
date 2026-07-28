/**
 * Screenshots of the running application.
 *
 * Dimensions are the real intrinsic pixel sizes, measured from the files —
 * next/image needs them to reserve layout space and avoid a shift on load.
 * Ordering walks a plausible operator session: survey the cluster, drill into
 * a node, attribute usage to a user, then ask the agent a question.
 *
 * `kind` distinguishes the full dashboards (which get browser chrome) from the
 * two modal captures (which are already cropped to a dialog and would look
 * wrong inside a fake browser window).
 */

import type { Screen } from "@/types";

export const APP_SCREENS: readonly Screen[] = [
  {
    key: "clusterOverview",
    src: "/screens/cluster-overview.png",
    width: 1914,
    height: 896,
    kind: "dashboard",
  },
  {
    key: "nodes",
    src: "/screens/nodes.png",
    width: 1918,
    height: 880,
    kind: "dashboard",
  },
  {
    key: "nodeDetail",
    src: "/screens/node-detail.png",
    width: 1917,
    height: 911,
    kind: "dashboard",
  },
  {
    key: "userApplication",
    src: "/screens/user-application.png",
    width: 1912,
    height: 912,
    kind: "dashboard",
  },
  {
    key: "aiChartRealtime",
    src: "/screens/ai-chart-realtime.png",
    width: 1913,
    height: 883,
    kind: "dashboard",
  },
  {
    key: "aiChartHistorical",
    src: "/screens/ai-chart-historical.png",
    width: 1910,
    height: 934,
    kind: "dashboard",
  },
  {
    key: "nodeConfig",
    src: "/screens/node-config-modal.png",
    width: 858,
    height: 476,
    kind: "modal",
  },
  {
    key: "alertRule",
    src: "/screens/alert-rule-modal.png",
    width: 777,
    height: 579,
    kind: "modal",
  },
] as const;

/** Shown large at the top of the page. */
export const HERO_SCREEN = APP_SCREENS[0];
