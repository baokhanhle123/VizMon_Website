import { test, expect } from "@playwright/test";

/**
 * Reading measure.
 *
 * The site shipped as a wall of text for one measurable reason: prose in a
 * full-width card ran to about 170 characters per line, against a comfortable
 * maximum of roughly 75. `.measure` in `globals.css` caps it. This asserts the
 * cap on the rendered page rather than trusting the class to be applied — the
 * same argument `accessibility.spec.ts` makes for contrast ratios.
 *
 * **Measured in real characters, not `ch` units.** The `ch` unit is the advance
 * of the `0` glyph, which in Be Vietnam Pro is 1.44x the average advance of
 * lowercase prose; `max-width: 68ch` therefore sets 98 characters and would
 * pass a naive version of this test while fixing nothing. The probe below
 * measures a prose sample in each element's own computed font.
 */

/** Comfortable maximum. Typographic guidance puts the range at 45–75. */
const MAX_CHARACTERS = 80;

/** Below this a block is a label or a caption, not a line of prose. */
const MIN_WORDS = 18;

test.describe("reading measure", () => {
  test("no prose block exceeds the comfortable line length", async ({ page }) => {
    // Wide enough that an uncapped paragraph would blow well past the limit:
    // at 1440 the content column is 1200px, which was the original defect.
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/");

    // Opening the disclosures below writes `open` into the DOM. Doing that
    // before React has hydrated makes it look like a server/client mismatch and
    // logs a hydration error, so wait for the page to settle first. There is no
    // hydration event to await; a short wait after `load` is the practical
    // signal, and this test is not timing-sensitive beyond it.
    await page.waitForLoadState("load");
    await page.waitForTimeout(1000);

    // Reveal-on-scroll blocks have no layout box until they intersect, and
    // `<details>` content has none until opened. Both still have to respect
    // the measure, so force them all visible before measuring.
    await page.addStyleTag({
      content:
        ".animate-on-scroll { opacity: 1 !important; transform: none !important; }",
    });
    await page.evaluate(() => {
      document.querySelectorAll("details").forEach((d) => (d.open = true));
    });

    const offenders = await page.evaluate(
      ({ maxCharacters, minWords }) => {
        const SAMPLE =
          "HPC clusters emit gigabytes of telemetry a day, and the interfaces to it answer only anticipated questions.";
        const probe = document.createElement("span");
        probe.style.cssText =
          "position:absolute;white-space:nowrap;visibility:hidden";
        document.body.appendChild(probe);

        // Text this element owns directly. Without this a <li> wrapping a
        // capped <p> is measured at the width of the <li>, and the test fails
        // on layout containers that hold no text of their own.
        const ownWords = (el: Element) => {
          let own = "";
          for (const node of Array.from(el.childNodes)) {
            if (node.nodeType === Node.TEXT_NODE) {
              own += node.textContent ?? "";
            } else if (
              node.nodeType === Node.ELEMENT_NODE &&
              !/^(P|LI|DIV|UL|OL|DL|DD|SECTION|FIGURE|DETAILS)$/.test(
                (node as Element).tagName
              )
            ) {
              own += node.textContent ?? "";
            }
          }
          return own.trim().split(/\s+/).filter(Boolean).length;
        };

        const found: { characters: number; section: string; text: string }[] = [];
        const blocks = document.querySelectorAll(
          "main p, main li, main blockquote, main figcaption, main dd"
        );

        for (const el of Array.from(blocks)) {
          if (ownWords(el) < minWords) continue;

          const styles = getComputedStyle(el);
          probe.style.font =
            styles.font ||
            `${styles.fontWeight} ${styles.fontSize} ${styles.fontFamily}`;
          probe.textContent = SAMPLE;
          const averageAdvance =
            probe.getBoundingClientRect().width / SAMPLE.length;
          const characters = Math.round(
            el.getBoundingClientRect().width / averageAdvance
          );

          if (characters > maxCharacters) {
            found.push({
              characters,
              section: el.closest("section")?.id ?? "?",
              text: (el.textContent ?? "").trim().slice(0, 60),
            });
          }
        }

        probe.remove();
        return found.sort((a, b) => b.characters - a.characters);
      },
      { maxCharacters: MAX_CHARACTERS, minWords: MIN_WORDS }
    );

    expect(
      offenders,
      `prose over ${MAX_CHARACTERS} characters per line:\n` +
        offenders
          .map((o) => `  ${o.characters} chars  [#${o.section}]  ${o.text}…`)
          .join("\n")
    ).toEqual([]);
  });
});
