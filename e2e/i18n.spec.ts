import { test, expect } from "@playwright/test";
import dictionary from "../locales/en.json";

/** Every leaf path in the dictionary, e.g. "problem.items.jobLevel.title". */
function collectKeyPaths(value: unknown, prefix = ""): string[] {
  if (typeof value !== "object" || value === null || Array.isArray(value)) {
    return prefix ? [prefix] : [];
  }
  return Object.entries(value).flatMap(([key, child]) =>
    collectKeyPaths(child, prefix ? `${prefix}.${key}` : key)
  );
}

/**
 * i18n regression tests.
 *
 * The site ships English only, so the toggle-and-refresh behaviour these
 * tests used to cover no longer has a second language to exercise. What
 * remains is still worth guarding:
 *
 *  1. The copy is genuinely server-rendered, not swapped in after hydration.
 *     `app/page.tsx` translates in a Server Component; if that regressed to a
 *     client-only lookup the page would still look right in a browser and be
 *     empty to a crawler.
 *  2. `resolveLanguage()` narrows an untrusted cookie value before it is used
 *     as a dictionary key or written into `<html lang>`. That guard is dormant
 *     while one language ships, which is exactly when it would rot unnoticed.
 */

const EN = {
  heroTitle: "Ask your HPC cluster a question.",
  heroSubtitle: "VizMon pairs a three-layer telemetry substrate",
  footerLinks: "Sections",
};

test.describe("i18n — server rendering", () => {
  test("renders English copy in the raw HTML", async ({ request }) => {
    const response = await request.get("/");
    const html = await response.text();

    expect(response.status()).toBe(200);
    expect(html).toContain('lang="en"');
    // Proves the copy is server-rendered rather than produced on the client.
    expect(html).toContain(EN.heroSubtitle);
  });

  test("marks the document language on the client too", async ({ page }) => {
    await page.goto("/");

    await expect(page.locator("html")).toHaveAttribute("lang", "en");
    await expect(page.locator("#hero h1")).toHaveText(EN.heroTitle);
    await expect(page.locator("footer h4").first()).toHaveText(EN.footerLinks);
  });

  // Covers resolveLanguage() in constants/i18n.ts: an untrusted cookie value
  // must never reach <html lang> or crash the render. The cookie is not read
  // while a single language ships, so these assert the guard still holds
  // rather than that it is currently on the request path.
  for (const value of ["zz", "VI", "../../etc/passwd", "en; DROP TABLE", ""]) {
    test(`serves English for cookie value ${JSON.stringify(value)}`, async ({
      request,
    }) => {
      const response = await request.get("/", {
        headers: { cookie: `vizmon-language=${value}` },
      });

      expect(response.status()).toBe(200);
      expect(await response.text()).toContain('lang="en"');
    });
  }
});

test.describe("i18n — missing keys", () => {
  test("no unresolved translation keys leak into the page", async ({ page }) => {
    await page.goto("/");

    // `translate()` falls back to the key itself when a lookup fails, so a
    // typo surfaces as a literal "problem.items.foo.title" in the UI — which
    // no other check catches, because it builds, types and renders fine.
    //
    // Matching "anything dotted" would flag legitimate content such as the
    // hcmut.edu.vn contact address, so compare against the real key set
    // instead: a rendered string that is exactly a key path is a failed lookup.
    const keys = collectKeyPaths(dictionary);
    const body = (await page.locator("body").innerText()).trim();
    const tokens = new Set(body.split(/\s+/));

    expect(keys.filter((key) => tokens.has(key))).toEqual([]);
  });
});
