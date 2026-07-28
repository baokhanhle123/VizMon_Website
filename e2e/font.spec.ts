import { test, expect } from "@playwright/test";

/**
 * Regression tests for the next/font wiring.
 *
 * Two distinct bugs have broken this before, and neither one fails the build,
 * the typecheck, the linter, or the smoke tests — the page just silently
 * renders in the browser's default font:
 *
 * 1. A name mismatch between the variable next/font declares
 *    (`--font-be-vietnam-pro`) and the one the theme reads.
 * 2. Scope. `--font-sans` is declared at `:root` by the `@theme` block in
 *    globals.css, but next/font declares `--font-be-vietnam-pro` through a
 *    generated class. CSS custom properties are substituted where they are
 *    *declared*, not where they are used — so that class has to sit on <html>
 *    (`:root`). Move it to <body> and `--font-sans` resolves against an
 *    undefined variable, becomes guaranteed-invalid, and <body> inherits the
 *    invalid value instead of the font.
 *
 * The negative assertion below is the one that actually catches both.
 */

/** Signature of the UA/system stack the page falls back to when the chain breaks. */
const UA_FALLBACK = /-apple-system|BlinkMacSystemFont/;

test.describe("next/font wiring", () => {
  test("body renders in Be Vietnam Pro, not the UA fallback", async ({ page }) => {
    await page.goto("/");

    const fontFamily = await page.evaluate(
      () => getComputedStyle(document.body).fontFamily
    );

    expect(fontFamily).toContain("Be Vietnam Pro");
    expect(fontFamily).not.toMatch(UA_FALLBACK);
  });

  test("the font variable chain resolves end to end", async ({ page }) => {
    await page.goto("/");

    const vars = await page.evaluate(() => {
      const root = getComputedStyle(document.documentElement);
      return {
        fontVariable: root.getPropertyValue("--font-be-vietnam-pro").trim(),
        fontSans: root.getPropertyValue("--font-sans").trim(),
      };
    });

    // next/font must declare its variable on :root, or --font-sans cannot see it.
    expect(vars.fontVariable).toContain("Be Vietnam Pro");
    // --font-sans is empty when the substitution above fails.
    expect(vars.fontSans).toContain("Be Vietnam Pro");
  });

  test("the font is inherited by page content", async ({ page }) => {
    await page.goto("/");

    const headingFont = await page.evaluate(
      () => getComputedStyle(document.querySelector("#hero h1")!).fontFamily
    );

    expect(headingFont).toContain("Be Vietnam Pro");
    expect(headingFont).not.toMatch(UA_FALLBACK);
  });

  test("the mono variable chain resolves end to end", async ({ page }) => {
    await page.goto("/");

    const vars = await page.evaluate(() => {
      const root = getComputedStyle(document.documentElement);
      return {
        monoVariable: root.getPropertyValue("--font-jetbrains-mono").trim(),
        fontMono: root.getPropertyValue("--font-mono").trim(),
      };
    });

    // Same failure mode as --font-sans above, one variable further along.
    expect(vars.monoVariable).toContain("JetBrains Mono");
    expect(vars.fontMono).toContain("JetBrains Mono");
  });

  test("metrics render in the mono face", async ({ page }) => {
    await page.goto("/");

    // The hero stat values are the canonical `font-mono` consumers: aligned
    // digits are the reason the face is loaded at all.
    const metricFont = await page.evaluate(
      () =>
        getComputedStyle(document.querySelector("#hero dd p")!).fontFamily
    );

    expect(metricFont).toContain("JetBrains Mono");
  });
});
