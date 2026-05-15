# Astro Migration Changelog

All notable changes to the Astro rebuild of the i2i site live here. The
parent repo's [`CHANGELOG.md`](../CHANGELOG.md) covers the Nuxt era +
the Vuetify → Nuxt UI migration on `feat/nuxt-ui-migration`. This file
covers `migration/astro-full` from foundation through current.

This project follows [Semantic Versioning](https://semver.org/).

## [0.1.8] - 2026-05-15

### Fixed

- **Plausible trailing-slash inconsistency.** Plausible dashboard was
  logging the same page under both `/foo` and `/foo/` rows because
  internal nav clicks produced bare paths while external referrers and
  typed URLs produced slashed paths. Three-part fix:
  - `src/lib/navConfig.ts` — every internal `link` in `navMenu` and
    `footerMenu` now ends with `/` (10 links updated).
  - `src/lib/manualPages.ts` — `path` and `url` on every manual search
    entry now end with `/` (8 entries).
  - `src/layouts/BaseLayout.astro` — inline normalizer script runs
    synchronously before the deferred Plausible script. If
    `location.pathname` doesn't end with `/`, `history.replaceState`
    rewrites the URL bar (no navigation, no extra request). Plausible
    reads the normalized path when it fires. This catches *every*
    bare-path arrival — internal click, typed URL, external referrer —
    in a single client-side hook, with no Netlify redirect needed.

  Astro's own `trailingSlash: 'always'` config (set since 0.1.0) only
  governs canonical-URL emission and the sitemap; it doesn't change
  what users navigate to or what Plausible logs from
  `location.pathname`. This release closes that gap.

## [0.1.7] - 2026-05-15

### Added

- **Plausible Analytics restored.** Self-hosted ICJIA instance at
  `plausible.icjia.cloud`. Added the Plausible `<script>` tag to
  `BaseLayout.astro` `<head>` after the JSON-LD block, with `is:inline`
  so Astro doesn't try to bundle the third-party URL. The preconnect to
  `plausible.icjia.cloud` had been in place since 0.1.0; the script tag
  is the missing companion — the deployed site had been running without
  page-view tracking since the Astro cutover. Plausible's official script
  no-ops on `localhost` / `127.0.0.1` / `file://`, so dev runs don't
  pollute the dashboard.

### Verification

- **Zero broken internal links across the deployed site.** Audited all 35
  sitemap pages → 41 unique internal `<a href>` targets → all 41 returned
  200 OK. Confirms the Siteimprove "broken links at page level N" rows
  are stale dashboard data, not real findings.
- **External links: 16 of 17 reachable.** One dead: `http://www.chmbt.org`
  (NXDOMAIN), linked from `/spotlights/chm-bible-theatre-productions/`.
  The same page already correctly links to `www.chmbibletheatre.org`;
  the organization moved domains and one reference was missed. **Strapi
  content fix** — not in the codebase.

## [0.1.6] - 2026-05-14

### Added

- **`dev.sh` launcher at the repo root.** The Astro app lives in `./astro`;
  this wrapper `cd`s in and starts the dev server so you don't have to —
  run `./dev.sh` from the project root. Installs dependencies first on a
  fresh clone and passes extra args through to `astro dev`.

### Changed

- **`z` now imported from `astro/zod`, not `astro:content`.**
  `import { z } from 'astro:content'` is deprecated in Astro 6 and slated
  for removal in Astro 7. `astro/zod` re-exports the version-matched Zod 4
  `z`. Clears ~113 deprecation hints from `astro check` (118 → 5).

### Fixed

- **Footer "Translate" and "Accessibility" links 404'd.** `/translate/` and
  `/docs/accessibility/index.html` have no backing route or static file —
  both links removed from `SiteFooter.astro`. Also dropped the stale
  `manual-translate` entry from `manualPages.ts`, which was seeding
  `/translate` into the Fuse search index as a dead result.
- **`astro check` reported 8 type errors — now zero.**
  - `content.config.ts` (6): `strapiLoader()` hand-rolled the `LoaderContext`
    parameter shape with types that didn't match Astro 6.3's real `Loader`
    API (`data: unknown` instead of `Record<string, unknown>`, `store.set`
    typed `=> void` instead of `=> boolean`). Replaced with Astro's exported
    `Loader` type — the loader's runtime behavior was already correct.
  - `search.astro` (1): `Fuse.IFuseOptions` is fuse.js v6 namespace syntax;
    v7 publishes its types as named exports. Switched to
    `import Fuse, { type IFuseOptions }`.
  - `biographies/[slug].astro` (1): referenced `data.createdAt`, but the
    biographies collection omitted it (the other four content collections
    include it). Added `createdAt` to the biographies GraphQL query and
    Zod schema.

## [0.1.5] - 2026-05-08

### Fixed

- **Skip-links region wrapped in an ARIA landmark.** `<div class="skip-links">`
  → `<nav class="skip-links" aria-label="Skip links">`. Resolves Siteimprove
  "Text not included in an ARIA landmark" on "Skip to navigation" /
  "Skip to main content" — the skip-links sit in a proper navigation
  landmark.
- **Nav links fail AAA contrast.** `.nav-item` text color `#333` → `#000`.
  Black on white = 21:1, black on the `#ffab05` Newsletter button = ~12:1
  — both pass WCAG 2.1 AAA. Previous `#333` only met AA on white and was
  borderline / failing on the gold pixel-sampled background.
- **Double underline under page headings.** Removed `border-bottom` from
  `.markdown-body h1`. Only `h2` keeps the underscore separator (matches
  the original i2i live site).
- **TOC item click target failed WCAG 2.5.8 AA target-size.** axe-core
  measured `.toc-item-active` at 137.7 × 17 px — below the 24 × 24
  minimum. Root cause: TOC list `<a>` items are JS-injected via
  `list.innerHTML` and didn't receive Astro's scoping `data-astro-cid-*`
  attribute, so the scoped CSS rules didn't apply. Fixed by wrapping
  `.toc-item` / `.toc-item-active` selectors in `:global()` and adding
  `display: block; min-height: 24px; padding: 6px 0`. Confirmed clean
  via re-audit.
- **Color-contrast on `/program-overview/` PARLOR cards.** The 6
  `.parlor-card-title` headings rendered black on dark blue (`#1950a0`)
  — the global `.markdown-body h3 { color: #000 }` rule overrode the
  inherited `#fff` from `.parlor-card`. Fixed by setting explicit
  `color: #fff` on `.parlor-card-title` and `.parlor-card-body`.

## [0.1.4] - 2026-05-08

### Added

- **Breadcrumb bar.** New `Breadcrumb.astro` component (port of
  `TheBreadcrumbBar.vue`): dark navy `#0e4474` bar showing
  `i2i HOME > Segment > Current Page` on every non-home route. Last
  segment truncates to 25 chars + `…`. Wired into `BaseLayout` just
  inside `<main>`.
- **Heading underscore.** `.markdown-body h1` and `h2` got
  `border-bottom: 1px solid #d8dee4; padding-bottom: 0.3em` to match
  the original Nuxt site's github-markdown.css rendering.
  *(See 0.1.5 for the h1-only-revert.)*

### Fixed

- **TOC heading-markup advanced rule (axe DevTools).** The TOC sidebar
  title was a `<div role="button" tabindex="0">` styled at 20px / 700
  weight — axe DevTools' advanced/heading-markup rule (WCAG 1.3.1)
  flagged this as "looks like a heading but does not have heading
  markup." Replaced with semantic `<h2 class="toc-top-heading">
  <button id="toc-top" type="button">…</button></h2>`. Native button
  handles Enter/Space; manual keydown shim removed.

## [0.1.3] - 2026-05-08

### Performance

- **MediaSlider gallery parity with original Vuetify look.**
  Added prev/next scroll arrows on either side of the thumbnail strip
  (matches `v-slide-group show-arrows`). Stronger Material elevation-3
  shadow on the thumbnail card and elevation-10 on the active-image
  card. Active full-size image capped at 100% of the stage card —
  removed the inline `max-width` derived from intrinsic image width
  that was overflowing into the TOC column on detail pages with
  high-resolution source images. Reduced gallery wrapper padding on
  graduation/spotlight/announcement detail pages (`px-12` →
  `px-0 md:px-2`) so the slider sits cleanly inside the 9-column
  content area.
- **Markdown bullets restored.** Tailwind 4's preflight resets
  `list-style: none` on `ul`/`ol`. Added `.markdown-body ul/ol`
  rules (`disc`, `decimal`, `circle`, `square` for nested) so
  markdown-rendered lists show their bullet markers.

### Fixed

- **Meta description too long.** Strapi summaries can exceed 300
  characters. `BaseLayout` now truncates description to ≤ 160 chars
  at a word boundary. Resolves metapeek.icjia.app finding (341 chars
  on detail pages).
- **No content-freshness signals.** `BaseLayout` now accepts
  `publishedAt` + `updatedAt` props and emits `article:published_time`
  / `article:modified_time` meta tags plus `datePublished` /
  `dateModified` in the JSON-LD `WebSite` schema. Wired on
  graduations, spotlights, announcements, and biographies detail
  pages.
- **TypeScript service couldn't see `astro:content` types.** The
  project `tsconfig.json` had `.astro` in the `exclude` array, which
  overrode the parent `astro/tsconfigs/strict` base config's include
  of `.astro/types.d.ts`. Fixed by explicitly including
  `.astro/types.d.ts` in the project tsconfig and dropping `.astro`
  from `exclude`.

### Added

- **`/llms.txt`** — site-level summary in the
  [llmstxt.org](https://llmstxt.org/) format describing i2i for LLM
  consumption (program overview, resources, contact, publisher).
- **`astro/CRASH_COURSE.md`** — Astro 6 for a Vue/Nuxt developer.
  Mental model, file equivalence with Nuxt, anatomy of a `.astro`
  file, Content Collections explanation, islands, build pipeline
  differences, and why deploys are 10x faster than Nuxt.

## [0.1.2] - 2026-05-08

### Fixed

- **Page background extends to footer site-wide.** Every page that
  has a colored content wrapper (announcements `#eee`, spotlights
  `#eee`, homepage `#f5e7de`, etc.) now passes `pageBackground` to
  `BaseLayout` so the color reaches the footer with no white gap on
  short pages.
- **Heading sizing parity with original Nuxt.** Updated
  `.markdown-body h1/h2/h3/h4` rules in `astro/src/styles/global.css`
  (Roboto, font-weight 900, sizes 32/24/20/16 px) — exactly matching
  Nuxt's `github-markdown.css`. Per-page heading-class additions
  where the original used `.h2-home` (42 px / weight 900).

## [0.1.1] - 2026-05-07

### Added

- **MediaSlider island** matching the original Vue `MediaSlider` on
  graduation, spotlight, and announcement detail pages.

### Fixed

- **Match live site exactly** — content parity, footer layout, TOC
  island, no white gap below short pages.
- **Netlify CI: Install Dependencies failure.** Puppeteer's postinstall
  script downloads Chrome, which fails inside Netlify's build container.
  Added `PUPPETEER_SKIP_DOWNLOAD=1`,
  `PUPPETEER_SKIP_CHROMIUM_DOWNLOAD=1`,
  `PLAYWRIGHT_SKIP_BROWSER_DOWNLOAD=1` to `[build.environment]`. Bumped
  Node from 20.19.5 → 22.22.2 LTS and synced `.nvmrc`.

### Changed

- **Netlify configuration flipped to Astro build.** `netlify.toml` now
  uses `base = "astro"`, `command = "yarn build"`, `publish = "dist"`.
- **Nuxt source archived.** Moved to `astro/reference/` (not built/served).
  Test suite added under `astro/tests/`.

## [0.1.0] - 2026-05-07 — Astro foundation

### Added

- **Astro 6.3 + Tailwind 4 + Node 22 foundation.** Vue 3 islands ready
  via `@astrojs/vue` (not currently used).
- **Direct Strapi GraphQL build-time fetch.** `astro/src/content.config.ts`
  defines six collections (biographies, pages, announcements, spotlights,
  graduations, cohorts), each with a loader that calls
  `https://i2i.icjia-api.cloud/graphql` and a `zod` schema that types and
  derives fields. Replaces the entire `/creators/` Nuxt prebuild
  pipeline.
- **All 36 routes prerender** in ~1.5 s (vs. Nuxt's ~22 s for 107 routes
  with the `/creators` prebuild).
- **Fuse.js search island** on `/search` only (~26 KB JS on that one
  page). Vanilla TS, no framework runtime.
- **Sitemap + searchIndex** emitted at build time:
  `@astrojs/sitemap` for `/sitemap.xml` (35 URLs); `searchIndex.json.ts`
  for the 34-entry Fuse index.
- **First Lighthouse mobile audits**: 100/100/100/100 on
  `/biographies/`, `/spotlights/`, `/spotlights/equiticity/`,
  `/announcements/`, `/cohorts/`, `/contact/`, `/search/`. Homepage at
  98 (LCP-bound on the splash image).
- **Visual parity with the original Vue+Vuetify site:** 90 px fixed
  app-bar with same logo placement, dropdown menus, mobile hamburger
  (`<details>` element — zero JS), brand colors `#1976d2` /
  `#b34a14` / `#d4a047` / `#ffab05`, Roboto / Lato / Raleway font stack,
  175×175 bio headshots with `object-fit: cover`. End users will not
  see a visual delta vs. the Nuxt site.
