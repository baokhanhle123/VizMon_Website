/**
 * The nine-case charting battery, run against the deployed agent.
 *
 * Transcribed from the master's thesis Table B.1, with the per-case captures
 * of Figure B.3. Six questions name a backward window and each classifies as
 * `historical`; three use present-tense phrasing and classify as `realtime`.
 *
 * The point of the battery is that the *wording* decides the path. Cases 2 and
 * 8 ask for the same thing across the same nodes and diverge only on tense,
 * and they route to different stores, different query languages and different
 * rendering toolchains. That is the dispatch claim, demonstrated rather than
 * asserted.
 *
 * Scope, stated as the thesis states it (§B.3): this is qualitative evidence
 * that routing and rendering work across a spread of operator questions. It is
 * not a measured accuracy figure — evaluation against production query traffic
 * is explicitly future work.
 *
 * Screenshots are the thesis's own `demo_tc*.png` files, which are progressive
 * JPEGs despite that extension; they are stored here as `.jpg`. Dimensions
 * differ per capture and are measured from the files.
 */

import type { BatteryCase } from "@/types";

const HISTORICAL_ROUTE = ["TimescaleDB", "SQL", "Matplotlib"] as const;
const REALTIME_ROUTE = ["InfluxDB", "Grafana"] as const;

export const BATTERY_CASES: readonly BatteryCase[] = [
  {
    id: "TC1",
    key: "nodeAverage",
    verdict: "historical",
    route: HISTORICAL_ROUTE,
    chart: "bar (single node)",
    src: "/screens/battery/tc1.jpg",
    width: 3006,
    height: 1638,
  },
  {
    id: "TC2",
    key: "compareNodes",
    verdict: "historical",
    route: HISTORICAL_ROUTE,
    chart: "bar (per node)",
    src: "/screens/battery/tc2.jpg",
    width: 3024,
    height: 1652,
  },
  {
    id: "TC3",
    key: "topThree",
    verdict: "historical",
    route: HISTORICAL_ROUTE,
    chart: "bar (ranked)",
    src: "/screens/battery/tc3.jpg",
    width: 3024,
    height: 1630,
  },
  {
    id: "TC4",
    key: "nodeSeries",
    verdict: "historical",
    route: HISTORICAL_ROUTE,
    chart: "line (over time)",
    src: "/screens/battery/tc4.jpg",
    width: 2962,
    height: 1640,
  },
  {
    id: "TC5",
    key: "dailyMemory",
    verdict: "historical",
    route: HISTORICAL_ROUTE,
    chart: "line (daily)",
    src: "/screens/battery/tc5.jpg",
    width: 3008,
    height: 1626,
  },
  {
    id: "TC6",
    key: "perUser",
    verdict: "historical",
    route: HISTORICAL_ROUTE,
    chart: "bar (per user)",
    src: "/screens/battery/tc6.jpg",
    width: 3004,
    height: 1630,
  },
  {
    id: "TC7",
    key: "gpuMemory",
    verdict: "realtime",
    route: REALTIME_ROUTE,
    chart: "live time-series",
    src: "/screens/battery/tc7.jpg",
    width: 2990,
    height: 1610,
  },
  {
    id: "TC8",
    key: "liveCpu",
    verdict: "realtime",
    route: REALTIME_ROUTE,
    chart: "live time-series",
    src: "/screens/battery/tc8.jpg",
    width: 3016,
    height: 1614,
  },
  {
    id: "TC9",
    key: "gpuTemperature",
    verdict: "realtime",
    route: REALTIME_ROUTE,
    chart: "live time-series",
    src: "/screens/battery/tc9.jpg",
    width: 3020,
    height: 1646,
  },
] as const;

export const HISTORICAL_CASES = BATTERY_CASES.filter(
  (c) => c.verdict === "historical"
);
export const REALTIME_CASES = BATTERY_CASES.filter(
  (c) => c.verdict === "realtime"
);

/**
 * The cases the hero cycles through, in order.
 *
 * TC2 and TC8 lead, and they lead adjacently: they ask for the same comparison
 * across the same nodes and differ only in tense, so watching one follow the
 * other is the dispatch claim happening in front of the reader rather than
 * being asserted at them. TC3 and TC9 follow to show the routing holds for
 * questions that are not a matched pair.
 *
 * The hero mounts these images one at a time as the cycle reaches them, so a
 * visitor who never scrolls past the fold pays for one capture, not four.
 */
const HERO_CASE_IDS = ["TC2", "TC8", "TC3", "TC9"] as const;

export const HERO_CASES: readonly BatteryCase[] = HERO_CASE_IDS.map((id) => {
  const found = BATTERY_CASES.find((c) => c.id === id);
  if (!found) {
    throw new Error(
      `HERO_CASE_IDS names ${id}, which is not in BATTERY_CASES. Renaming or ` +
        `removing a case must update both.`
    );
  }
  return found;
});
