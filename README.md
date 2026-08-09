# VizMon — project website

A single-page site for **VizMon**, an HPC monitoring system with an integrated
natural-language visualization agent. It documents the three-layer telemetry
substrate, the dual-pipeline agent, the measured results, and the research the
agent is built on (MLFA and TempoGuide-VR).

Built from a Next.js portfolio template: Next 16 (App Router), React 19,
Tailwind 4 (CSS-first), TypeScript 6.

## Quick start

```bash
npm install
npm run dev        # http://localhost:3000
```

| Script | Does |
|---|---|
| `npm run dev` | Development server |
| `npm run build` | Production build |
| `npm start` | Serve the production build |
| `npm run lint` | ESLint |
| `npm run typecheck` | `tsc --noEmit` |
| `npm test` | Playwright end-to-end tests |

Requires Node.js 20.9+ (Next 16). Set `NEXT_PUBLIC_SITE_URL` to the production
domain before deploying — it is what `metadataBase` resolves the OpenGraph URLs
against.

## How content is organised

One rule governs the whole site:

> **`constants/` holds structure, ordering, asset paths and measurements.
> `locales/en.json` holds every string a reader sees.**

So `constants/architecture.ts` lists which layers exist and in what order, and
`locales/en.json` holds their titles and descriptions under
`architecture.layers.*`. To change wording, edit the JSON. To add, remove or
reorder a thing, edit the constant.

Measurements (`"78.3%"`, `"<2%"`) are the deliberate exception — they live in
`constants/` because they are transcribed data, not prose. Every number on the
site comes from the SoMeT 2026 papers or the thesis slides; none is computed
here.

```
app/
  layout.tsx        Fonts, metadata, <html lang>
  page.tsx          Composes the twelve sections
  globals.css       Design tokens (@theme) — the only place colours are defined
  icon.svg          Favicon
components/
  sections/         One file per page section
  ui/               Reusable primitives + hand-written inline SVG icons
  layout/           Navbar, Footer
constants/          Content model (see above)
locales/en.json     All copy
styles/             CSS Modules for the layout-heavy components
public/
  screens/          Application screenshots
  diagrams/         System architecture + agent pipeline, from the paper
  figures/          Evaluation charts, from the paper
```

### Adding a section

1. Add the copy to `locales/en.json` under a new namespace, following the three
   altitudes below: a `title`, a `deck` of at most ~30 words, a one-sentence
   `claim`, and any longer reasoning under a `detail` key.
2. Add any structure/ordering to a file in `constants/`, and add the section to
   `PAGE_SECTIONS` in `constants/navigation.ts` so it is numbered.
3. Create `components/sections/YourSection.tsx`: open with `<SectionHeader>`,
   follow with `<Claim>`, wrap blocks in `<AnimatedSection delay={n}>`, and give
   the `<section>` an `id` matching its `PAGE_SECTIONS` entry.
4. Render it in `app/page.tsx`, and add it to `NAV_LINKS` if it should appear in
   the navbar (which is deliberately shorter than the full section list).
5. Put `.measure` on every prose element. See "Reading measure" below.

### The three altitudes

Every section is written to be readable at three depths, and the page depends on
this to stay skimmable at ~2,500 words:

| Altitude | Component | Budget |
|---|---|---|
| The argument | `<Claim>` — one sentence, plus optional one-line evidence | 1 per section |
| The substance | `<SectionHeader deck>`, card copy, stage descriptions | ≤30 words a deck, ≤35 a card |
| The reasoning | `<Detail>` — a native `<details>` disclosure | unbounded |

Reading only the `<Claim>` blocks from top to bottom gives the whole argument in
about ninety seconds. If a section stops making sense with every `<Detail>`
closed, the wrong text is inside one.

## Design

Dark-first, matching the product it documents, so the dashboard screenshots sit
on the page without a contrast clash. There is no light theme and no `dark:`
variant — the dark surface *is* the baseline.

All tokens live in the `@theme` block in `app/globals.css`. Each entry emits
both a Tailwind utility and a real custom property, so a colour is defined once
and CSS Modules read it via `var(--color-…)`. **Change colours there and
nowhere else.**

### Three faces, three jobs

```
serif   Newsreader       display  hero headline, section titles, claim lines
sans    Be Vietnam Pro   text     body copy, cards, navigation, buttons
mono    JetBrains Mono   data     measurements, stage ids, verdicts, eyebrows
```

The mapping is the design, not decoration. The serif carries the claim that this
documents published research; the mono appears only where content is genuinely a
label, an identifier or a measured figure. Display sizes run one weight step
heavier and one leading step tighter than a light theme would use — light
strokes bloom against a near-black ground and then read as thinner.

`font.spec.ts` asserts all three variable chains resolve, because a broken
next/font chain fails silently: the page just renders in the browser default.

**Adding a size to `@theme` means adding it to `utils/cn.ts` as well.**
tailwind-merge works out what a `text-*` class means from its shape: it knows
the stock t-shirt sizes (`text-xs`, `text-lg`) are font sizes and assumes
everything else is a colour. Every size on this site is a custom token, so
`text-mono-xs` looked like a colour, and `cn("text-mono-xs", "text-primary")`
returned just `text-primary` — the size silently deleted and the text rendering
at whatever it inherited. `cn.ts` now declares the scale so the two resolve
independently. The failure mode is quiet: the fallback size is close enough
that it reads as a slightly-off design decision rather than as a bug.

### Reading measure

`.measure` caps prose at 48ch. **`ch` is not a character** — it is the advance of
the `0` glyph, which in Be Vietnam Pro is 1.44× the average advance of lowercase
prose, so the obvious `68ch` sets 98 characters per line and fixes nothing. The
value is derived from that measured ratio and lands real prose at 65–71
characters in all three faces.

This matters because it is the defect the site shipped with: a paragraph filling
a full-width card ran to 171 characters, with 25 such blocks on the page.
`measure.spec.ts` asserts the result on the rendered page in real characters,
with every `<details>` forced open — the same argument the contrast ratios make
for being tested rather than trusted.

Contrast ratios are documented in that file and measured against
`--color-surface-alt`, the lightest surface any text sits on — measuring
against the page background instead flatters every value by about a point, and
is how `--color-foreground-muted` first shipped at 3.57:1.
`e2e/accessibility.spec.ts` re-checks them on the rendered page.

The paper figures are black-on-white and cannot be inverted without destroying
their colour coding, so they render inside `.on-light` panels rather than being
recoloured.

## Internationalisation

The site ships **English only**, but the i18n plumbing is intact:

- Server Components call `translate(language, key)`.
- Client Components call `t(key)` from `useLanguage()`.
- Both share one lookup in `utils/i18n.ts`, so server HTML and hydrated UI
  cannot drift apart.

`language` is currently the constant `DEFAULT_LANGUAGE` rather than a cookie
read, which is what lets the page prerender statically — `await cookies()`
would opt the whole route into dynamic rendering.

To add a language: add `locales/<code>.json`, widen the `Language` union in
`types/i18n.ts`, list it in `SUPPORTED_LANGUAGES`, render `<LanguageToggle />`
in the navbar, and restore the cookie read in `app/layout.tsx` and
`app/page.tsx`. No call site changes.

## Testing

```bash
npm test                                          # all projects
PORT=3177 npx playwright test --project=chromium  # one browser
```

| Spec | Guards |
|---|---|
| `accessibility.spec.ts` | axe WCAG 2.1 AA scan, keyboard focus indicators, mobile menu dismissal, scrollable-region reachability |
| `template.spec.ts` | Smoke, nav anchors resolve, no horizontal page scroll, **renders without JavaScript** |
| `font.spec.ts` | The next/font variable chains for all three faces resolve end to end, and display headings actually use the serif |
| `i18n.spec.ts` | Copy is server-rendered, `resolveLanguage` hardening, no unresolved translation keys leak into the page |
| `measure.spec.ts` | No prose block exceeds 80 real characters per line, disclosures included |
| `focal.spec.ts` | Each hero capture is framed inside a *single* surface — the crop must not straddle a boundary |

Several of these guard failures that are invisible to the build, the typecheck
and the linter — the page renders, and renders *wrong*:

- **The no-JS test.** `<AnimatedSection>` server-renders `opacity: 0` and only
  adds `.visible` from a client effect. Without the `prefers-reduced-motion`
  and `@media print` fallbacks in `globals.css`, every wrapped section is
  invisible to a crawler and to anyone browsing without JavaScript.
- **The missing-key test.** `translate()` falls back to the key itself, so a
  typo renders as a literal `problem.items.foo.title` — which builds, types and
  renders perfectly happily.
- **The no-JS test, again, for the hero.** `<HeroTerminal>` plays two of the
  captured agent runs and then hands over, but server-renders the first case
  *fully resolved* — question, verdict, route, the classifier's reasoning and
  the chart. Nothing starts the reel except a timer that never runs under
  `prefers-reduced-motion`. If that initial state ever regresses to a half-typed
  question or an empty verdict, this test is what catches it — it asserts on the
  hero's actual contents, not just that the section exists.
- **The focal-crop test.** The hero frames a hand-measured rectangle of each
  ~3000px capture. Miss the edge of a dark Grafana panel by ten pixels and the
  frame includes a sliver of the white card beneath it, drawing a white border
  down the side of the chart — which is exactly what shipped once. It builds, it
  types, it lints, axe is happy and the chart underneath is perfectly legible.
  Only looking at pixels catches it, so this test looks at pixels: it reads the
  rendered geometry, redraws the capture to a canvas, and fails if an edge of
  the crop straddles two surfaces.

Firefox and WebKit cannot launch in some Linux environments (missing
`GLIBCXX_3.4.26`); chromium and Mobile Chrome cover CI.

## Sources

Content is transcribed from:

- Two SoMeT 2026 papers (the VizMon system; the MLFA evaluation framework)
- The master's thesis slides (TempoGuide-VR)
- The capstone project slides
- Screenshots of the running application

Paper PDFs are **not** hosted here: both are camera-ready but the conference
has not taken place, so no DOI exists yet. `constants/publications.ts` has
`url` and `doi` fields ready — setting either turns the citation title into a
link with no component change.

## Licence

MIT — see [LICENSE](LICENSE).
