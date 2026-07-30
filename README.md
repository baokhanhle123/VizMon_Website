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

1. Add the copy to `locales/en.json` under a new namespace.
2. Add any structure/ordering to a file in `constants/`.
3. Create `components/sections/YourSection.tsx`, wrap blocks in
   `<AnimatedSection delay={n}>`, and give the `<section>` an `id`.
4. Render it in `app/page.tsx` and add it to `NAV_LINKS` if it should appear
   in the navbar.

## Design

Dark-first, matching the product it documents, so the dashboard screenshots sit
on the page without a contrast clash. There is no light theme and no `dark:`
variant — the dark surface *is* the baseline.

All tokens live in the `@theme` block in `app/globals.css`. Each entry emits
both a Tailwind utility and a real custom property, so a colour is defined once
and CSS Modules read it via `var(--color-…)`. **Change colours there and
nowhere else.**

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
| `font.spec.ts` | The next/font variable chains for both faces resolve end to end |
| `i18n.spec.ts` | Copy is server-rendered, `resolveLanguage` hardening, no unresolved translation keys leak into the page |

Two of these guard failures that are invisible to the build, the typecheck and
the linter:

- **The no-JS test.** `<AnimatedSection>` server-renders `opacity: 0` and only
  adds `.visible` from a client effect. Without the `prefers-reduced-motion`
  and `@media print` fallbacks in `globals.css`, every wrapped section is
  invisible to a crawler and to anyone browsing without JavaScript.
- **The missing-key test.** `translate()` falls back to the key itself, so a
  typo renders as a literal `problem.items.foo.title` — which builds, types and
  renders perfectly happily.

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
