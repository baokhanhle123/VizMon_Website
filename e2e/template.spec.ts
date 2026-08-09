import { test, expect } from "@playwright/test";
import { NAV_LINKS } from "../constants/navigation";
import { HERO_CASES } from "../constants/battery";
import dictionary from "../locales/en.json";

test.describe("VizMon site", () => {
  test("loads the page and displays the navbar", async ({ page }) => {
    await page.goto("/");

    await expect(page).toHaveTitle(/VizMon/);
    await expect(page.locator("nav").first()).toBeVisible();
  });

  test("displays the hero section", async ({ page }) => {
    await page.goto("/");

    await expect(page.locator("#hero")).toBeVisible();
  });

  test("displays the footer", async ({ page }) => {
    await page.goto("/");

    await expect(page.locator("footer")).toBeVisible();
  });

  // Every navbar link points at an anchor; a renamed section id would leave a
  // link that silently scrolls nowhere.
  test("every navigation target exists on the page", async ({ page }) => {
    await page.goto("/");

    for (const link of NAV_LINKS) {
      await expect(
        page.locator(link.href),
        `missing section for nav link ${link.href}`
      ).toHaveCount(1);
    }
  });

  test("the page does not scroll horizontally", async ({ page }) => {
    await page.goto("/");

    // Wide screenshots and the ten-column benchmark table must scroll inside
    // their own containers, never push the document sideways.
    const overflow = await page.evaluate(
      () =>
        document.documentElement.scrollWidth -
        document.documentElement.clientWidth
    );

    expect(overflow).toBeLessThanOrEqual(1);
  });
});

test.describe("no-JavaScript rendering", () => {
  test.use({ javaScriptEnabled: false });

  // <AnimatedSection> server-renders `opacity: 0` and only adds `.visible`
  // from a client effect, so without the prefers-reduced-motion / print
  // fallbacks in globals.css every wrapped section is invisible to a crawler
  // and to anyone browsing without JS.
  test("content is visible without JavaScript", async ({ page }) => {
    await page.goto("/");

    await expect(page.locator("#hero h1")).toBeVisible();
    await expect(page.locator("#architecture")).toBeVisible();
    await expect(page.locator("#results")).toBeVisible();
    await expect(page.locator("footer")).toBeVisible();
  });

  // <HeroTerminal> cycles the captured agent runs, but server-renders the
  // *first case fully resolved* — question, verdict, route, reasoning and
  // chart. Nothing starts the cycle except a timer that never runs under
  // prefers-reduced-motion. If that initial state regresses to a half-typed
  // question or an empty verdict, this is what catches it: the README claims
  // this test guards the hero, so it has to actually look at the hero.
  test("the hero server-renders its first case fully resolved", async ({ page }) => {
    await page.goto("/");

    const hero = page.locator("#hero");
    const first = HERO_CASES[0];
    // The reel opens on TC2 by construction (see HERO_CASE_IDS). Stating that
    // here is what lets the copy below be looked up statically.
    expect(first.id).toBe("TC2");
    const copy = dictionary.demo.cases.compareNodes;

    // The whole question, not a prefix of it.
    await expect(hero.getByText(copy.question, { exact: false })).toBeVisible();
    // The verdict, and every hop of the route it selected.
    await expect(hero.getByText(first.verdict, { exact: true }).first()).toBeVisible();
    for (const step of first.route) {
      await expect(hero.getByText(step, { exact: true }).first()).toBeVisible();
    }
    // The classifier's reasoning, lifted out of the screenshot into real type.
    await expect(hero.getByText(copy.reasoning, { exact: false })).toBeVisible();
    // And the capture itself, cropped to its chart.
    await expect(
      hero.locator(`img[src*="${first.id.toLowerCase()}"]`).first()
    ).toBeVisible();
  });
});
