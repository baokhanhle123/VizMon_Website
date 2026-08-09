import { test, expect } from "@playwright/test";
import { HERO_CASES } from "../constants/battery";

/**
 * The hero's focal crops must not straddle a surface boundary.
 *
 * `<FocalImage>` frames a rectangle of a ~3000px screenshot rather than
 * shrinking the whole thing, and that rectangle is four hand-measured numbers
 * per capture in `constants/battery.ts`. Get one of them a few pixels wrong and
 * the frame includes a sliver of whatever the chart was sitting on. That is not
 * a hypothetical: the realtime rects shipped 10–13px left of and 5–12px above
 * their dark Grafana panel, so every visitor saw a white line across the top of
 * the chart and a white strip down its left edge.
 *
 * Nothing else could catch that. It builds, it typechecks, it lints, the axe
 * scan is happy, and the chart underneath is perfectly legible — which is
 * exactly what makes it easy to miss in review.
 *
 * The invariant here is that each edge of the visible crop sits on *one*
 * surface: uniform white passes, uniform dark passes, white-then-dark fails.
 *
 * It works from **rendered geometry**, not from the focal numbers — it asks the
 * browser where the image actually ended up relative to its frame. So it also
 * covers a regression in `<FocalImage>`'s CSS, not only bad data. Drawing to a
 * canvas needs no decoding dependency because the captures are same-origin, so
 * `getImageData` is untainted.
 */

/**
 * How deep to sample at each edge, as a fraction of the visible region.
 *
 * Relative, not a pixel count, and that matters. The first version of this test
 * sampled a fixed 16 CSS px and did not catch the live bug at the mobile
 * aspect: the band worked out 12 source pixels deep, narrower than the 13px
 * white strip, so it sat *entirely inside the white*, found it perfectly
 * uniform and passed. A band sized from the region always crosses the boundary
 * it is looking for.
 */
const BAND = 0.06;

/**
 * Largest tolerated spread, in mean luminance, across a band.
 *
 * Measured rather than picked: the shipped bug read 217–223 on both aspects,
 * and every correctly framed case reads 0–71 — the top of that range being a
 * matplotlib chart title entering the band, which is ink on its own white
 * surface and not a boundary. 140 sits between with ~70 points either side.
 */
const MAX_SPREAD = 140;

/** The edges asserted, and why the fourth is not. */
const EDGES = ["top", "left", "bottom"] as const;

type Spreads = Record<(typeof EDGES)[number], number>;

test.describe("hero focal crops", () => {
  // Choosing a case resolves it immediately under reduced motion — no
  // typewriter to wait out and no cross-fade to race. That is `goTo`'s existing
  // behaviour in HeroTerminal, not a path that exists only for this test.
  //
  // It goes through `contextOptions` because that is the only place Playwright
  // 1.62 accepts it; as a bare `test.use({ reducedMotion })` it does not
  // typecheck, and is ignored at runtime.
  test.use({ contextOptions: { reducedMotion: "reduce" } });

  for (const [index, heroCase] of HERO_CASES.entries()) {
    test(`${heroCase.id} is framed inside a single surface`, async ({ page }) => {
      // Wait for hydration before clicking. Without this the tab click lands on
      // a button React has not wired up yet and is simply lost — which does not
      // fail, it just leaves the reel on its first case, and every one of these
      // tests then measures TC2 and passes. That is how the first draft of this
      // spec reported all four cases green against the very bug it was written
      // to catch.
      await page.goto("/", { waitUntil: "networkidle" });

      await page
        .getByRole("group", { name: "Pick a question" })
        .getByRole("button")
        .nth(index)
        .click();

      // Inactive captures stay mounted behind the active one, faded out and
      // marked aria-hidden with an empty alt.
      const image = page.locator('#hero img:not([aria-hidden="true"])');

      // Belt and braces on the above: assert we are looking at *this* case's
      // capture. A measurement of the wrong image is worse than no measurement,
      // because it is green.
      await expect(image).toHaveAttribute(
        "src",
        new RegExp(heroCase.id.toLowerCase() + "\\.jpg", "i")
      );
      await expect(image).toHaveCSS("opacity", "1");

      const spreads = await image.evaluate(async (element, band): Promise<Spreads> => {
        const img = element as HTMLImageElement;
        await img.decode();

        // The frame is the image's parent: the fixed-aspect, overflow-hidden
        // box. Both rects are post-transform, which is the point — this asks
        // what the viewer sees, not what the CSS was meant to do.
        const frame = img.parentElement!.getBoundingClientRect();
        const drawn = img.getBoundingClientRect();

        const clamp = (v: number) => Math.min(1, Math.max(0, v));
        const width = img.naturalWidth;
        const height = img.naturalHeight;

        const x0 = Math.round(clamp((frame.left - drawn.left) / drawn.width) * width);
        const x1 = Math.round(clamp((frame.right - drawn.left) / drawn.width) * width);
        const y0 = Math.round(clamp((frame.top - drawn.top) / drawn.height) * height);
        const y1 = Math.round(clamp((frame.bottom - drawn.top) / drawn.height) * height);
        const w = x1 - x0;
        const h = y1 - y0;

        const canvas = document.createElement("canvas");
        canvas.width = width;
        canvas.height = height;
        const context = canvas.getContext("2d")!;
        context.drawImage(img, 0, 0, width, height);
        const { data } = context.getImageData(x0, y0, w, h);

        const luminance = (x: number, y: number) => {
          const i = (y * w + x) * 4;
          return 0.299 * data[i] + 0.587 * data[i + 1] + 0.114 * data[i + 2];
        };
        const mean = (values: number[]) =>
          values.reduce((a, b) => a + b, 0) / values.length;
        const spread = (lines: number[]) => Math.max(...lines) - Math.min(...lines);

        // Sample every 5th pixel along each line: this runs over a few million
        // pixels otherwise, and a boundary that only a fifth of a line can see
        // is not the kind this is looking for.
        const rowMean = (y: number) =>
          mean(Array.from({ length: Math.ceil(w / 5) }, (_, i) => luminance(i * 5, y)));
        const colMean = (x: number) =>
          mean(Array.from({ length: Math.ceil(h / 5) }, (_, i) => luminance(x, i * 5)));

        const depthY = Math.max(6, Math.round(h * band));
        const depthX = Math.max(6, Math.round(w * band));
        const range = (n: number, from = 0) =>
          Array.from({ length: n }, (_, i) => from + i);

        return {
          top: spread(range(depthY).map(rowMean)),
          left: spread(range(depthX).map(colMean)),
          bottom: spread(range(depthY, h - depthY).map(rowMean)),
        };
      }, BAND);

      for (const edge of EDGES) {
        expect(
          spreads[edge],
          `${heroCase.id}: the ${edge} edge of the frame straddles a boundary — ` +
            `the focal rect in constants/battery.ts includes part of the surface ` +
            `the chart sits on. Spread ${spreads[edge].toFixed(1)}, limit ${MAX_SPREAD}.`
        ).toBeLessThan(MAX_SPREAD);
      }

      // The right edge is deliberately exempt. A left-anchored crop cuts
      // through the middle of a live panel there, which is the intended
      // reading: the series continues past the frame.
    });
  }
});
