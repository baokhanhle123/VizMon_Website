import { test, expect } from "@playwright/test";
import { NAV_LINKS } from "../constants/navigation";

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
});
