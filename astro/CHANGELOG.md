# Astro Migration Changelog

All notable changes to the Astro rebuild of the i2i site live here. The
parent repo's [`CHANGELOG.md`](../CHANGELOG.md) covers the Nuxt era +
the Vuetify → Nuxt UI migration on `feat/nuxt-ui-migration`. This file
covers `migration/astro-full` from foundation through current.

This project follows [Semantic Versioning](https://semver.org/).

> **Looking for the `v3` rebuild?** It is in the root
> [`CHANGELOG.md`](../CHANGELOG.md) under `[v3 branch]`, because it spans
> `docs/v3/`, `netlify.toml` and `.gitignore` as well as this app. Nothing has
> landed in this file since v0.2.5 for that reason — not because work stopped.

## [0.2.5] - 2026-05-24

Perf polish + docs refresh after the v0.2.4 final audit (35/35
SEO 100, BP 100, real A11y 100, avg Perf 99.8).

### Fixed

- **Dropped the now-unused `<link rel="preconnect" href="https://i2i.icjia-api.cloud">`** from `BaseLayout.astro`.
  Since v0.2.3 every Strapi-hosted image is routed through
  `/.netlify/images` (same-origin); the browser never hits the
  Strapi origin directly, so the preconnect was dead weight on
  every page and Lighthouse correctly flagged it as an "Unused
  preconnect". Saves a TCP+TLS handshake attempt on every page
  load and clears the warning.

### Documentation

- **README.md refreshed** to reflect the actual current state of
  the app at v0.2.5:
  - Version + scorecard updated (was v0.2.1)
  - Image pipeline section now describes both
    `astro:assets`+Sharp for local assets AND Netlify Image CDN
    for Strapi images (per checklist §5)
  - Every `yarn …` command swapped for `pnpm …` (some had been
    missed in the v0.2.0 migration commit)
  - New "Tooling & scripts" section documenting `pnpm build:og`,
    `pnpm check:links`, `pnpm audit:lh`, `pnpm audit:axe`
  - Perf comparison table updated to current numbers
  - Added pointer to the v2 conversion checklist + the
    canonical security-headers / CSP doc in `netlify.toml`

### Known follow-ups (not blocking)

- `/announcements/i2i-team-growth/` BP=96 from `image-aspect-ratio`
  — the `aspect-ratio: 3/2` fallback injected by
  `rewriteImages` in `src/lib/markdown.ts` doesn't match the
  actual image's intrinsic ratio. Cosmetic; doesn't affect CLS
  (Perf 96, layout reserved). Real fix: probe the image at build
  time (sharp metadata) and inject the exact aspect-ratio.
- Render-blocking insight (~360 ms savings) on every page from
  the CSS bundle (~20 KB) + 3 Roboto WOFF2 files. Doesn't affect
  Perf score (still 100). Could be addressed by inlining the CSS
  (`build.inlineStylesheets: 'always'`) and `<link rel="preload">`
  on the WOFF2 files. Not a v0.2.x priority.

## [0.2.4] - 2026-05-24

Three real regressions surfaced in the v0.2.3 post-deploy audit —
all fallout from how Astro composes scoped CSS with child components,
how Netlify Image CDN responds to DPR expectations, and how lazy-
loaded markdown images interact with missing intrinsic dimensions.

### Fixed

- **Homepage / bio / spotlight / graduation card images rendered
  with whitespace gutters** (visually broken). Root cause: Astro's
  scoped CSS doesn't reach into child components — when a `<img>`
  was refactored to `<CmsImage>`, selectors like
  `.directory-card-img[data-astro-cid-…]` stopped matching the
  CmsImage-rendered `<img>` (which doesn't carry the parent's
  scope id). The browser fell back to the `width="500"` HTML
  attribute. Fix: wrap the affected selectors in `:global()` so
  they match across the component boundary. Affected rules:
  - `index.astro`: `.directory-card-img`
  - `biographies/index.astro`: `.bio-card-headshot`
  - `biographies/[slug].astro`: `.bio-detail-headshot`
  - `spotlights/index.astro`: `.spot-card-logo`
  - `graduations/index.astro`: `.grad-card-img`

- **9 pages regressed BP 100 → 96 with `image-size-responsive`**.
  Lighthouse expects up to 3× DPR variants on mobile; our srcset
  arrays only provided 1× + 2×. Bumped every `<CmsImage widths>`
  to include the 3× variant:
  - Homepage cards: `[400, 800]` → `[400, 800, 1200]`
  - Bio detail headshot: `[120, 240]` → `[120, 240, 360]`
  - Bio index card headshot: `[175, 350]` → `[175, 350, 525]`
  - Spotlight detail logo: `[130, 260]` → `[130, 260, 390]`
  - Spotlight index card: `[200, 400]` → `[200, 400, 600]`
  - Graduation cards: `[600, 1200]` → `[600, 1200, 1800]`
  - Resources thumbnails: `[150, 300]` → `[150, 300, 450]`

- **`/announcements/i2i-team-growth/` CLS spiked to 0.29
  (Perf 95 → 84)**. Markdown body images go through `rewriteImages`
  in `src/lib/markdown.ts` and inherit `loading="lazy"`. Combined
  with no intrinsic dimensions on the `<img>`, the lazy WebP
  arriving late triggered a large layout shift. Fix: when the
  rewrite finds a CMS-routed `<img>` with no `width`, no `height`,
  and no inline `aspect-ratio`, inject `style="aspect-ratio: 3 /
  2; max-width: 100%; height: auto;"` so the browser reserves a
  ballpark box before bytes arrive. 3:2 is a guess — if the actual
  image is taller or wider the image still fits within the
  reserved space (worst case: a few px of whitespace, not a full
  reflow).

### Notes

- The body-image CLS fallback is a code-only workaround. For a real
  fix, CMS authors should add explicit `width:` and `height:` keys
  to `::image-single` MDC blocks; the `stripMDC` parser already
  reads both. The 3:2 guess kicks in only when neither is present.

- Adding the 3× DPR variants increases Netlify Image CDN
  transformations per image-type by 50 %. Still well within the
  ~5,000 source-transformation/month free tier given i2i's image
  footprint.

## [0.2.3] - 2026-05-24

The Tier-2 Strapi-image pipeline that was flagged as "future work" in
v0.2.0 / v0.2.2 — now shipping via **Netlify Image CDN** instead of a
build-time Sharp pipeline (simpler, hosted, no manifest to maintain).

### Performance

- **Every Strapi-hosted image now routes through `/.netlify/images`**
  in production builds. Netlify proxies the request, transforms to
  WebP at the requested width, and caches the result at the CDN edge.
  Subsequent loads hit the edge cache (no transformation cost).

- New helper `src/lib/cmsImage.ts` builds the CDN URLs with `srcset`
  and `sizes` for proper responsive selection. In `astro dev` it
  passes the original Strapi URL through unchanged so local rendering
  still works (Netlify Image CDN is deploy-only).

- New component `src/components/CmsImage.astro` is a drop-in `<img>`
  replacement that takes `url`, `widths`, `sizes`, etc. Used across
  every page that embeds a Strapi image.

- Coverage:
  - Homepage 4 directory cards (`/`)
  - Resources page 5 thumbnails (`/resources/`)
  - Contact page hero (`/contact/`) — LCP image, `fetchpriority="high"`
  - Program-overview 3 hero panels (`/program-overview/`)
  - Bio detail headshot (`/biographies/<slug>/`)
  - Bio index card headshots (`/biographies/`)
  - Spotlight detail logo (`/spotlights/<slug>/`)
  - Spotlight index card logos (`/spotlights/`)
  - Announcement detail splash (`/announcements/<slug>/`) — LCP image
  - Graduation index preview cards (`/graduations/`)
  - **MediaSlider** (used on spotlights / announcements / graduations
    detail pages) — both full-size and thumbnail URLs routed through
    the CDN; initial server-rendered `<img>` gets full `srcset`, JS
    swap-on-click uses the largest single variant
  - **Markdown body images** — `src/lib/markdown.ts` now post-
    processes rendered HTML to rewrite `<img src="https://i2i.icjia-
    api.cloud/...">` to CDN URLs and add `srcset` / `sizes`. Covers
    both `::image-single` MDC blocks and raw `<img>` tags in
    announcement / spotlight / graduation bodies.

- **Verified**: `pnpm build` succeeds, dist HTML grep finds **0**
  unrewritten Strapi `<img src>` references. Every Strapi image goes
  through the CDN.

- Expected impact: the 7 pages still scoring sub-100 mobile Perf in
  the v0.2.2 audit (`/announcements/i2i-team-growth/`, `/contact/`,
  `/graduations/`, `/program-approach/`, `/resources/`, `/search/`,
  `/spotlights/`) should now hit 100. The 2.8 MB outlier on
  `/spotlights/chm-bible-theatre-productions/` shrinks proportionally.

### CSP

- No CSP change. `/.netlify/images?…` URLs are same-origin (start
  with `/`), so the existing `img-src 'self'` directive already
  covers them. The original Strapi origin remains in `img-src` for
  the `astro dev` passthrough.

### Notes

- Netlify Image CDN free tier covers ~5,000 source-image
  transformations / month. i2i's image footprint is well within
  that; if usage grows, Netlify meters above the free tier.
- `astro preview` (the local prod-build preview) shows broken images
  for CMS-hosted assets because `/.netlify/images` only runs on
  deployed Netlify sites. To verify locally, use `astro dev` (which
  passes through to Strapi) or the branch deploy.

### Files changed

- New: `src/lib/cmsImage.ts`, `src/components/CmsImage.astro`
- Modified: `src/pages/index.astro`, `src/pages/resources.astro`,
  `src/pages/contact.astro`, `src/pages/program-overview.astro`,
  `src/pages/biographies/index.astro`,
  `src/pages/biographies/[slug].astro`,
  `src/pages/spotlights/index.astro`,
  `src/pages/spotlights/[slug].astro`,
  `src/pages/announcements/[slug].astro`,
  `src/pages/graduations/index.astro`,
  `src/components/MediaSlider.astro`,
  `src/lib/markdown.ts`

## [0.2.2] - 2026-05-24

Post-v0.2.1 polish: a scripted dark-mode OpenGraph image with the real
i2i logo (SVG is the master, PNG derives from it), plus JSON-LD
freshness signals on every page for AI-readiness assessments.

### Added

- **`pnpm build:og`** — `astro/scripts/build-og-image.mjs` generates
  the canonical OpenGraph image. Flow:
  1. Trim the white frame off `src/assets/i2iSmallFB.png`, apply a
     circular alpha mask, base64-encode the result.
  2. Compose a self-contained SVG (dark navy gradient background,
     two accent radial glows, embedded base64 logo, force-fit
     title via `textLength`+`lengthAdjust`, brand-blue URL line,
     ICJIA attribution).
  3. Write the SVG to `public/og-template.svg` (44 KB) as the
     single source of truth.
  4. Rasterize the same SVG to `public/og-template.png` (146 KB,
     1200×630 — the OG dimensions Twitter / Facebook / LinkedIn /
     Slack / Discord all expect).

  Both files commit-tracked; the SVG is the canonical editable form.
  The PNG URL (`https://i2i.illinois.gov/og-template.png`) is what
  every page's OG meta points at by default via BaseLayout.astro.

- **README OG embed.** Centered 600px-wide `<img>` at the top of
  `README.md` so anyone landing on the repo gets the same brand
  preview social crawlers see.

### Fixed

- **AI Readiness "Content Freshness" FAIL.** External assessments
  flagged every static page (homepage, /cohorts, /resources, etc.)
  as having no `datePublished` / `dateModified` signal because those
  pages don't pass per-page article timestamps. BaseLayout.astro now
  computes:
  - `datePublished` = page's `publishedAt` ?? `updatedAt` ?? a stable
    site-launch date (`2024-01-01`).
  - `dateModified` = page's `updatedAt` ?? `publishedAt` ?? the
    build time (`new Date().toISOString()`).

  Both are always included in the JSON-LD `WebSite` block. AI
  crawlers + search engines now see freshness on every page.

  The `article:published_time` / `article:modified_time` OG meta tags
  are still emitted only on real article pages (announcements,
  graduations, spotlights, biographies) — those pages pass actual
  Strapi `publishedAt` / `updatedAt`. Static pages keep
  `og:type=website` semantics with no `article:*` meta. The JSON-LD
  carries the freshness signal universally instead.

- **README stale yarn references.** README still showed
  `yarn install` / `yarn dev` after v0.2.0's pnpm migration.
  Replaced with `./start-dev-server` + `pnpm install` / `pnpm dev`,
  added the current Lighthouse scorecard, added a pointer to
  `docs/astro-conversion-checklist.md` (v2).

### Documentation

- **`docs/astro-conversion-checklist.md`** added as the canonical
  **v2** of the ICJIA Astro-migration checklist (~43 KB, 1191 lines,
  20 sections). Successor to the adultredeploy v1 checklist with
  updates for Astro 6, pnpm, CSP hash, COOP/CORP, audit-script
  lifecycle, and the `start-dev-server` wrapper. Companion PR opened
  at adult-redeploy-client-next#23 linking back from v1.

### Security

- **CSP `frame-src https://app.netlify.com`** for deploy-preview /
  branch-deploy contexts only (the Netlify admin overlay iframes
  back to itself; previously the allowance leaked to prod via the
  global `[[headers]]` block).

## [0.2.1] - 2026-05-24

Post-PR-review fixes layered onto the v0.2.0 branch before merge. No
public-API change versus 0.2.0; the [0.2.0] entry below has been
updated in-place to describe the cumulative final state (so anyone
reading just that one section gets an accurate picture of what
actually ships). This [0.2.1] note exists as the changelog record
of the review pass itself.

### Fixed

- **Stale unit tests** (`tests/unit/build.test.ts`)
  - Splash assertion expected the old `<picture>` + bare
    `splash-revised_compressed-min.png` PNG; now matches the
    `<img srcset>` pattern Astro's `<Image>` emits, and asserts
    `fetchpriority="high"` is still set on the LCP element.
  - CSS bundle cap raised 50 KB → 80 KB to accommodate the
    ~10 KB delta from the `@fontsource/roboto` self-host.

### Security

- **CSP `script-src 'unsafe-inline'` → SHA-256 hash.** The one
  inline executable script (the URL-trailing-slash normalizer in
  `BaseLayout.astro`) is now allowed via
  `'sha256-OAUMRtE6/94YmcopyWQy0TaRJhMI77SVcMnS6tBi8FU='`. The
  JSON-LD `<script type="application/ld+json">` is a non-executable
  data block and is not subject to script-src in modern browsers.
  The Plausible `<script>` has a `src=` and is covered by the
  `plausible.icjia.cloud` allow-list.
- **Added `X-XSS-Protection: 0`** — explicit disable of the legacy
  XSS filter (modern guidance: leaving it unset is worse than
  explicit 0, because the filter itself has had CVEs).
- **Added `Cross-Origin-Opener-Policy: same-origin`** for process
  isolation.
- **Added `Cross-Origin-Resource-Policy: same-origin`** to block
  third-party cross-origin embeds of our responses.
- **Context-scoped CSP.** The `https://app.netlify.com` allowance in
  `frame-src` (needed for Netlify's deploy-preview admin overlay)
  no longer ships to production. `[[context.deploy-preview.headers]]`
  and `[[context.branch-deploy.headers]]` blocks override the CSP
  for those contexts only.

### Build / CI

- **`PNPM_VERSION = "10.33.0"`** added to `netlify.toml`
  `[build.environment]` as a belt-and-suspenders pin alongside the
  `packageManager` field in `package.json`. Guards against an older
  corepack on Netlify's image silently falling back to npm and
  breaking the `pnpm.onlyBuiltDependencies` Sharp postinstall.

### Tooling

- **`scripts/audit-lh.mjs` + `scripts/audit-axe.mjs` process-group
  cleanup.** Both now spawn the preview server with `detached:true`
  and register SIGINT/SIGTERM handlers that `process.kill(-pid, ...)`
  to take the whole pnpm → astro preview chain down. Previously a
  Ctrl-C orphaned the grandchild and held the port. Each script
  also probes the port for free-ness before spawning so it fails
  loudly on a busy port instead of racing a stale listener.
- **`scripts/check-links.mjs` `decodeURIComponent`s** the path
  before filesystem lookup. Current slugs are slugify-d ASCII so
  the bug was latent, but cost is trivial.
- **`scripts/check-links.mjs`** — documented that `<img>` /
  `srcset` scanning is intentionally out of scope (Astro fails the
  build on missing image imports, so a stale reference can't reach
  `dist/` in the first place).

### Documentation

- **CHANGELOG [0.2.0]** updated in-place to reflect the cumulative
  final state of the branch (including all of the above), with
  accuracy fixes on the SEO bullet (astro-seo emits `<meta
  name="robots">` and a defensive `og:image:url` mirror, so the
  earlier "same emitted markup" claim was slightly off).

## [0.2.0] - 2026-05-24

Multi-area perf / a11y / SEO / tooling pass, driven by the patterns in
`adult-redeploy-client-next/docs/astro-conversion-checklist.md`. Minor
version bump because the build tool changed (yarn → pnpm) and a real
CSP shipped; both are observable to anyone running the project.

### Performance

- **Hero image → astro:assets / WebP.** `splash-revised_compressed.png`
  (688 KB palette PNG) moved from `public/` to `src/assets/splash.png`
  and the homepage's `<picture>` swapped for `<Image src={splash}
  widths={[640,960,1280,1366]} sizes="100vw" format="webp"
  loading="eager" fetchpriority="high"/>`. First build emits WebP
  variants from 23 KB (640w) to 58 KB (1366w). Mobile is the LCP win
  the rest of this release is built around.
- **All hard-coded local images → astro:assets.** Nav logo
  (`i2iSmallFB.png`), footer logo (`icjia-logo.png`), and the nine
  cohort logos (notably `image-chmbt.png` 192 KB and `image-TBCC2.jpg`
  196 KB) all moved to `src/assets/` with `<Image>` wrappers. The two
  big cohort logos drop to ~13-15 KB and ~16-65 KB WebP variants. The
  unused `i2iSmall.png`, `image-bcc.png`, and `image-meoc.jpg` were
  deleted outright.
- **Hero `<link rel="preload">` removed.** It pinned mobile to one URL
  and bypassed `srcset` selection (checklist §16). The `preloadImages`
  prop and the `<link rel="preload">` emitter in `BaseLayout.astro`
  came out with it — no other page was using them.
- **Plausible preconnect removed.** The script is `defer`ed; preconnecting
  was burning a critical-path connection slot the LCP image could use.
- **Roboto self-hosted via `@fontsource/roboto`.** `global.css` had been
  declaring `font-family: Roboto, sans-serif` in three places but never
  actually loading the font — pages were rendering with system sans-serif
  on macOS / iOS / Windows. Added weights 400 / 700 / 900 (the only
  weights referenced). All shipped same-origin WOFF2 with `font-display:
  swap`; @fontsource splits by unicode-range so English visitors only pull
  the `latin` subset (~10-15 KB × 3 weights).
- **Plausible script swapped to the bundled variant.** `script.js`
  replaced with `script.file-downloads.outbound-links.js` (still under
  ~2.5 KB). Outbound clicks and PDF/CSV/DOCX downloads now fire as
  Plausible Goals automatically with no per-link instrumentation.

### Security

- **Real CSP + standard hardening headers.** `netlify.toml` had a
  literal `X-Greeting: "Hello from Chicago!"` and
  `Access-Control-Allow-Origin: *` with every actual security header
  commented out. Both removed, replaced with:
  - `X-Frame-Options: SAMEORIGIN`
  - `X-Content-Type-Options: nosniff`
  - `X-XSS-Protection: 0` (explicit disable of the legacy filter —
    modern guidance after the in-the-wild vulnerabilities in it)
  - `Referrer-Policy: strict-origin-when-cross-origin`
  - `Permissions-Policy: camera=(), microphone=(), geolocation=(),
    interest-cohort=()`
  - `Strict-Transport-Security: max-age=31536000`
  - `Cross-Origin-Opener-Policy: same-origin` (process isolation)
  - `Cross-Origin-Resource-Policy: same-origin` (blocks third-party
    cross-origin embeds of our responses; outbound Strapi requests
    are not affected)
  - Content-Security-Policy allowing only `'self'` plus
    `plausible.icjia.cloud` (script-src + connect-src) and
    `i2i.icjia-api.cloud` (img-src + connect-src for Strapi).
    script-src does NOT use `'unsafe-inline'`; instead it
    explicitly hashes the one inline executable script (the
    URL-trailing-slash normalizer in BaseLayout.astro) via
    `'sha256-...'`. JSON-LD `<script type="application/ld+json">`
    is a data block, not an executable script type, so the CSP
    doesn't need to cover it. style-src keeps `'unsafe-inline'`
    for now because ~80 inline `style="..."` attributes ported
    from the Vuetify era still need it (TODO comment in
    netlify.toml names the cleanup path).
  - Production keeps the strict CSP; deploy-preview /
    branch-deploy contexts get an override that allows
    `https://app.netlify.com` in frame-src so Netlify's preview
    admin overlay can iframe back to itself. Prod never sees
    that allowance.

### SEO

- **astro-seo's `<SEO>` component** replaces the hand-rolled
  title/description/canonical/og/twitter meta block in `BaseLayout.astro`.
  Same effective semantics, half the source lines, plus two
  defensive-but-positive additions astro-seo emits by convention:
  `<meta name="robots" content="index, follow">` (explicit, matches what
  search engines assume in its absence) and `<meta property="og:image:url">`
  as a mirror of `og:image` (some crawlers prefer the `:url` form).
  Manually retained: charset, viewport, hreflang, favicon, preconnect,
  JSON-LD, URL-normalizer + Plausible scripts (astro-seo doesn't cover
  those).
- **`robots.txt` repointed** from `/sitemap.xml` (legacy Nuxt URL,
  Astro doesn't emit it) to `/sitemap-index.xml` (the actual file
  `@astrojs/sitemap` produces).

### Build tooling

- **yarn → pnpm.** The repo previously had `astro/yarn.lock` +
  `dev.sh` using npm + `netlify.toml` using yarn — three different
  managers across three entry points. Pnpm 10.33.0 normalizes all
  three. Added `"packageManager": "pnpm@10.33.0"` and
  `engines.pnpm: ">=10.0.0"` to `astro/package.json` so Netlify
  auto-detects the right version.
- **`sharp` added as a direct dependency.** astro:assets needs it
  explicitly in Astro 6; without it the build aborts with
  `MissingSharp` on the first `<Image>`. Pnpm's
  `onlyBuiltDependencies` allowlist (`esbuild`, `sharp`) is required
  so postinstall scripts can extract platform binaries.
- **`./start-dev-server`** added at the repo root as the canonical
  way to start the dev server from any working directory. Auto-runs
  `pnpm install` on a fresh clone; passes through flags
  (`./start-dev-server --host`, etc.). `dev.sh` kept as a one-line
  exec shim for backward compat.
- **`pnpm check:links`** + **`pnpm check:links:internal`** ports
  `scripts/check-links.mjs` from adultredeploy (checklist §13).
  Crawls every `dist/**/index.html`, classifies hrefs, and reports
  unresolved internal links + dead external links. First-run result:
  **0 broken internal links across 36 pages, 71 unique hrefs**.
- **`pnpm audit:lh`** + **`pnpm audit:axe`** wrap Lighthouse and
  `@axe-core/cli` against an ephemeral preview server (ports 4322 /
  4323). Both spawn the preview with `detached:true`, register
  SIGINT/SIGTERM handlers, and `kill(-pid, ...)` to take down the
  whole process group (otherwise the `astro preview` grandchild
  orphans when pnpm exits). Each script probes the port before
  spawning so it fails loudly on a busy port instead of racing a
  stale listener. For ad-hoc audits the `lightcap` / `axecap` MCP
  servers are still faster; the scripts are for batch / CI runs.
  Reports land in `./reports/` (gitignored).

### Accessibility

- **Skip-link verification.** `src/components/SkipLinks.astro` uses the
  off-screen-positioned (`top: -100px`) pattern, not the broken
  `clip-path` variant the checklist §12a warns about. Both link
  targets (`#main-content` in `BaseLayout`, `#main-navigation` in
  `SiteNav`) exist. Visual Tab-test happens on the Netlify branch
  deploy.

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
