import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

/**
 * Accessibility regression tests.
 *
 * The palette is dark-first and hand-tuned, which is precisely where contrast
 * failures hide: a colour that reads fine to the author can sit just under
 * 4.5:1. axe checks the computed values on the real rendered page, so a token
 * edit that quietly breaks a ratio fails here rather than in review.
 */

const WCAG = ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"];

test.describe("accessibility", () => {
  test("has no WCAG 2.1 AA violations", async ({ page }) => {
    await page.goto("/");

    // The scroll-reveal wrapper starts at opacity 0, and axe skips elements it
    // considers hidden. Scroll to the bottom first so every section has been
    // revealed and is actually in scope for the scan.
    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
    await expect(page.locator("footer")).toBeVisible();
    await page.evaluate(() => window.scrollTo(0, 0));

    const results = await new AxeBuilder({ page })
      .withTags(WCAG)
      .analyze();

    // Report the offending selectors rather than just a count — a bare
    // "expected 0, got 3" makes the failure needlessly expensive to diagnose.
    expect(
      results.violations.map((v) => ({
        id: v.id,
        impact: v.impact,
        nodes: v.nodes.map((n) => n.target.join(" ")),
      }))
    ).toEqual([]);
  });

  test("the mobile menu is reachable and dismissible by keyboard", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/");

    const toggle = page.getByRole("button", { name: /open menu/i });
    await toggle.click();

    await expect(page.getByRole("button", { name: /close menu/i })).toHaveAttribute(
      "aria-expanded",
      "true"
    );

    await page.keyboard.press("Escape");

    await expect(toggle).toHaveAttribute("aria-expanded", "false");
    // Focus must come back to the control that opened the menu, or a keyboard
    // user is dropped at the top of the document.
    await expect(toggle).toBeFocused();
  });

  test("every focused element has a visible focus indicator", async ({ page }) => {
    await page.goto("/");

    for (let i = 0; i < 12; i += 1) {
      await page.keyboard.press("Tab");

      const hasIndicator = await page.evaluate(() => {
        const el = document.activeElement;
        if (!el || el === document.body) return true;
        const style = getComputedStyle(el);
        const outline =
          style.outlineStyle !== "none" && parseFloat(style.outlineWidth) > 0;
        const ring = style.boxShadow !== "none" && style.boxShadow !== "";
        return outline || ring;
      });

      expect(hasIndicator, `tab stop ${i + 1} has no focus indicator`).toBe(true);
    }
  });

  test("the benchmark table is reachable by keyboard scrolling", async ({
    page,
  }) => {
    await page.goto("/");

    // The table hides its native scrollbar and scrolls horizontally, so it
    // carries tabIndex={0}; without that a keyboard user cannot reach the
    // right-hand columns at all.
    const scroller = page.locator('[role="region"]').first();
    await expect(scroller).toHaveAttribute("tabindex", "0");
    await expect(scroller).toHaveAttribute("aria-label", /.+/);
  });
});
