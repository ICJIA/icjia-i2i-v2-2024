# Changelog

All notable changes to the Institute 2 Innovate (i2i) project will be documented in this file.

This project adheres to [Semantic Versioning](https://semver.org/).

## [v3 branch] - 2026-09-22 — unreleased (Week 8)

Full accessibility audit of the draft and the work that came out of it. The
audit itself is `docs/v3/IDS-accessibility-assessment-i2i-v3draft.md` (+ .html, .docx, .json,
a `.llm.md` plain-text edition and a screenshot gallery), built by
`docs/v3/build-audit.sh` and published by `publish.sh`.

### Added

- **Media-library alt text, end to end.** All 96 images in the Strapi library
  were given `alternativeText` (none had any). New `src/lib/mediaAlt.ts` loads
  the library once per build (GraphQL `uploadFiles`) and exposes `cmsAlt()` /
  `mediaAltForUrl()`; every content query now fetches `alternativeText`, and
  every image path — headshots, logos, splash, gallery thumbs and stage, the
  resource cards, the Contact hero, MDC shortcodes and raw `<img>` in CMS
  markdown — prefers it over the page's own wording. Verified in the built
  HTML: 57 of 57 placed library images carry their text.
- **`isArchived` archive feature** (`src/lib/archive.ts`, `/archive/`,
  `ArchivedNotice` / `ArchivedCard` / `ArchivedChip`, `/archive/manifest.json`).
  Every collection type can be archived: the old address becomes a `noindex`
  placeholder with a link, list cards are replaced, the entry is listed in full
  with a contents list on `/archive/`, search points at the archive anchor, the
  sitemap omits placeholders, the footer links to the archive. The field is
  requested only where the CMS has it (`strapiTypeHasField()`), so builds
  succeed before the CMS gains it; `ARCHIVE_FORCE=kind:slug` previews the flow.
  The field was added to the CMS the same day (all seven collection types,
  every entry set to `false`) — `docs/v3/CMS-ARCHIVE-FIELD.md`.
- **`/grant-opportunities/` is a page again**, at i2i's request (it was a
  forced 301 to Training & Technical Assistance). Built from its Strapi entry;
  the redirect is gone from `netlify.toml`; its card is back on `/resources/`;
  in the sitemap and the search index. Tests flipped accordingly.
- `getCmsImage()` takes a `width` cap (aspect-correct via `inferRemoteSize`),
  used by `MediaSlider` to serve gallery stage images at ≤1280 px instead of
  the original upload (one was 3024×4032, 2.6 MB).
- `BaseLayout` `noindex` prop (handed to astro-seo).
- **A caption under every picture from the content system — switched off**
  the same day at i2i's request (`src/lib/captions.ts`, `SHOW_CAPTIONS =
  false`; one line turns them back on; alt text unaffected). `CmsImage`
  takes `caption` (+ `figureClass`) and renders a `<figure>`/`<figcaption>`,
  left-aligned to the picture; `MediaSlider` captions the full-size photo
  (not the thumbnails) and updates it on swap; `DetailHero` captions the
  logo; markdown bodies caption MDC pictures and standalone `<img>`s. Text
  comes from the library's caption field via `cmsCaption()` /
  `mediaCaptionForUrl()`, else the alt text — and a caption identical to
  the alt is `aria-hidden` so screen readers hear it once.
- **Siteimprove-readable stylesheet** (`src/integrations/checkerFriendlyCss.ts`,
  run after every build). Siteimprove's engine (Alfa) rejects a whole `<style>`
  block that contains a CSS `@property` rule — Tailwind 4 registers 37 of its
  variables that way — and so read the white footer links as the browser's
  default blue on navy (1.51:1) while every browser shows 14:1. The build now
  gives those registrations their own `<style>` block; browsers treat it
  identically, and Alfa (run locally on all 37 pages) goes from 4 contrast
  failures per page to 0. The footer link colour is also stated in plain
  global CSS. Unit test: `tests/unit/checkerFriendlyCss.test.ts`.
- **The assessment's tables are spreadsheets** (`docs/v3/sheetify.py`, run by
  `build-audit.sh`): toolbar with name, size and a CSV download per table,
  row numbers, gridlines, a sticky header, plus `all-tables.zip`; static
  files under `docs/v3/assets/audit/tables/` because the docs site's CSP
  allows no scripts.
- `docs/v3/llms.txt`, `build-audit.sh`, the `.llm.md` editions of both reports,
  and the screenshot gallery `IDS-accessibility-assessment-i2i-v3draft-screens.html`.
  The assessment is named `IDS-accessibility-assessment-i2i-v3draft` (the
  official IDS assessment, not a personal audit) and carries two independent
  re-runs beside the MCP results: the official `lighthouse` and `axe-core`
  packages (section 7) and Pa11y / HTML_CodeSniffer, a second rule engine with
  no shared code (section 8), each on all 35 pages × phone/desktop × light/dark.

### Fixed

- **Every HTML_CodeSniffer (Pa11y) warning, 2,884 → 0**, without changing how
  a page looks. Warnings are not failures — the engine asking a person to
  check what it cannot compute — but they came from ten repeated markup
  patterns, each with a harmless fix: inline colour styles moved into
  stylesheet rules (page and button colours as custom properties); menu items
  carry their own white; the biography name is the visible h1 and the search
  label is visible; "(opens in new tab)" moved into aria-labels; the footer
  line, the home Directory, the card grids, the Contact buttons and the
  biography back-links are lists; the decorative gradient washes are elements
  behind the content so each section carries a solid colour; the header is
  sticky instead of fixed (main loses its padding hack, html gains
  scroll-padding-top); lead-in lines are bold by rule, not `<strong>`; a
  notice above the page's h1 carries its title as a paragraph; the splash logo
  says "i2i logo". The one CMS body with bold-only labels (Urban Male Network)
  was merged with its text in Strapi.
- `/search/`: the search form had no submit control (HTML_CodeSniffer H32.2,
  WCAG 3.2.2), found by the Pa11y third-engine run. A "Search" submit button
  re-runs the search in place; a browser test asserts it.
- `/program-overview/`: the "The PARLOR Process" link in the "Next:" line was
  distinguishable by colour alone (navy in near-black, 1.7:1, no underline —
  WCAG 1.4.1). Underlined.
- Contact hero alt was "Contact Us", duplicating the h1; now the library's
  description. The missing-photo placeholder headshot says "No photograph yet
  of <name>" instead of the name.
- CMS titles are trimmed in the Zod schemas, so trailing spaces no longer reach
  `<title>`, alt text or gallery labels.
- Report pages (`docs/v3/report.css`) widen to `min(84rem, 96vw)`.

## [v3 branch] - 2026-08-12 — unreleased

Presentation rebuild against the **i2i Website Annotations** document. Not
merged; see [`docs/v3/MERGE-CHECKLIST.md`](./docs/v3/MERGE-CHECKLIST.md) for
what must happen first — form mail still routes to the mailer's `/test`
endpoint, and a deliberately-failing test enforces that.

### Added

- **Content-gap notices** (`ContentNotice.astro`). Alert-red panels, full-bleed
  to the viewport edges, that state what content is still outstanding and
  delete themselves as it arrives. Used on `/cohorts/` and — as
  `TestModeNotice.astro` — on both form pages. Colours are tokens
  (`--color-i2i-alert*`) with contrast asserted in `palette.test.ts`.
- **Staleness notice on `/announcements/`**, computing the newest post's age at
  build time rather than hardcoding it, and hiding itself once anything newer
  is published.
- **Full-text site search.** `searchFullText.ts` (an `astro:build:done`
  integration) reads each emitted page and fills `rawText`, so search covers
  words actually on the page instead of a hand-typed keyword list. Scaffolding
  is excluded via a `data-search-skip` attribute.
- **Gherkin specifications** in `astro/tests/features/` for site search, the two
  email forms, and progress-report publishing. No Cucumber:
  `tests/unit/features.test.ts` fails if a scenario has no equally-named test,
  if an outline stops expanding, or if two scenarios share a name.
- **Progress-report docs site** — a second Netlify site off this repo
  (`docs/v3/netlify.toml`, staged by `docs/v3/publish.sh`), password-protected,
  serving `docs/v3/i2i-v3-progress-report-v1.1.html`. `publish.sh` is an
  **allowlist**, because `docs/v3` also holds `MERGE-CHECKLIST.md` with staff
  email addresses.
- `docs/v3/readability.py` — Flesch-Kincaid scoring for the progress report,
  gated in `build-report.sh`.

### Changed

- Site search: `fuse.js` 7.3.0 → 7.5.0, and `ignoreLocation: true` with
  `threshold` 0.4 → 0.2. The old settings discarded any match more than ~500
  characters into a field and returned 31 of 35 pages for "graduation".
- Result cards now excerpt the page around the match instead of always showing
  a fixed summary.
- CMS `rawText`/`summary` render through markdown-it rather than a
  strip-everything regex, so entities decode and case and punctuation survive.
- `/program-overview/`: the Executive Director's portrait replaces a stock
  photograph, floated inside the quotation.
- `.gitignore` widened to `.env.*` (`!.env.sample`), plus `__pycache__/` and
  `docs/*-email.md`.

### Fixed

- **Pressing Enter in the site search wiped the results** — on the live site
  too. The search form's inline `onsubmit="event.preventDefault();"` is
  refused by the hash-locked CSP (no `'unsafe-inline'`), so Enter fell through
  to a native GET to `/search/?` and reloaded the page. Every test passed
  because `astro preview` sends no CSP. The handler now lives in the bundled
  module (no hash change). Guards: `build.test.ts` fails on any `on*=`
  attribute in `dist/`, and the new Gherkin scenario *Pressing Enter keeps the
  results on screen* runs with the production CSP injected via `page.route`
  (confirmed to fail on the old page).
- **Both forms were dead in production** whenever `submitForm.ts` changed: the
  CSP script hash in `netlify.toml` went stale, the browser refused the script,
  and the page still rendered perfectly. Now guarded by a build test comparing
  every inline script against the allow-list.
- **`pnpm audit:axe` reported "0 total violations" while auditing zero pages** —
  an absolute path handed to `--save`. All 35 pages audit for real, and a page
  that cannot be checked now exits non-zero.
- **The CSS size cap measured nothing.** It read `dist/_astro/*.css`, empty
  since `inlineStylesheets: 'always'`, and cleared its 80 KB limit on zero
  bytes. Real figure is 66 KB.
- `**Dr. Tasha Williams**` reached the meta description and og:description as
  literal asterisks, on Google and social previews.
- `/program-approach/` was unreachable — no menu link and no search entry.
- Content notices said "this section is not finished", which reads as unfinished
  build work; they now name what is needed and who from.

### Security

- Pre-merge red/blue security review (v3 vs main): no new vulnerabilities; see
  `docs/v3/security-review.md`. A **second independent pass on 2026-08-21**
  reached the same verdict (no high or medium findings), fixed two low items
  and corrected two conclusions of the first pass — same document, "Second
  pass".
- Public forms now carry `method="post"`. If the SiteForm bundle ever fails to
  run (JS off, or its CSP hash going stale), the browser's default submit was a
  GET that put the visitor's name, phone, email and message into the URL and
  the server logs. A POST to the static page goes nowhere and leaks nothing.
- The three plain-text `set:html={summary}` sinks (biography cards and page,
  announcement cards) are plain `{summary}` interpolation. `plainText()`
  decodes entities after stripping tags, so a CMS summary containing
  `&lt;img …&gt;` rendered as a live tag; it is now words.
- `pnpm audit` advisories (22, none reachable on a static deploy) are
  classified in `security-review.md`; the in-range `pnpm update` and the
  `sharp ^0.35` bump are a merge-checklist item.
- CMS markdown is now sanitized (`sanitize-html`) in `renderMarkdown()` before
  it reaches `set:html`, as a second layer behind the hash-locked CSP. Allowlist
  matches what the pipeline emits (figures, responsive `<img>`, heading
  anchors); drops `<script>`, `<iframe>`, `on*`, and `javascript:`/`data:` URLs.
- CSP script hashes re-derived and pinned by test.
- `.env` now holds a full-access Strapi API token; ignore rules widened so a
  backup copy of it cannot be committed. Verified absent from all history.
- Docs site: `default-src 'none'` CSP, `X-Robots-Tag: noindex`, an in-document
  `<meta name="robots">`, and password protection on production and branch
  deploys.

## [Astro 0.1.0] - 2026-05-08

### Fixed

- Page background extends to footer site-wide on every page that has a colored content wrapper. `announcements/index` (`#eee`), `announcements/[slug]` (`#eee`), `spotlights/index` (`#eee`), `index` (homepage, `#f5e7de`), `resources` (`#f5e7de`), and `program-overview` (`#f5e7de`) now all pass `pageBackground` to `BaseLayout` so the color reaches the footer with no white gap on short pages.
- Heading styling on every page matches the original Nuxt/Vuetify site. Added explicit font-size rules (h1 = 2em/32px, h2 = 1.5em/24px, h3 = 1.25em/20px) to restore Vuetify's default typography scale that Tailwind 4's preflight had reset to `inherit`. Added `.markdown-body h1/h2/h3/h4` rules to `astro/src/styles/global.css` matching the Nuxt site's `github-markdown.css` (34px/24px/20px/16px, Roboto, font-weight 900, color #000). All heading elements also get `border: 0` to match the Nuxt `h1 { border: 0 !important }` rule.

## [0.4.4] - 2026-04-15

### Fixed

- Resolve Siteimprove WCAG 2.5.3 "Visible label and accessible name do not match" on `/docs/index.html` by moving decorative `→`/`←` arrow glyphs from inline `aria-hidden` spans to CSS `::before`/`::after` pseudo-elements, so the visible text and accessible name are identical

## [0.4.3] - 2026-04-11

### Fixed

- Resolve WCAG 2.5.3 `label-content-name-mismatch` on `/docs/index.html` by removing mismatched `aria-label` and hiding decorative arrow characters from a11y tree
- Fix WCAG 2.5.8 `target-size` violation on docs portal footer link by increasing padding
- Eliminate CLS on `/privacy` and other catch-all pages by setting TOC column width from SSR data instead of `onMounted`
- Reduce CLS on announcements detail pages by adding `aspect-ratio` and `min-height` to splash images
- Reduce CLS on graduation detail pages by reserving gallery container height during loading
- Change back-to-top button from `v-if` to `v-show` with `contain: layout` to reduce layout shift contribution
- Apply same TOC SSR column fix to announcements and graduations detail page templates

### Added

- Brute-force black/white contrast overrides for all Vuetify form elements (labels, inputs, placeholders, outlines, icons) to satisfy SiteImprove contrast checks
- Meta description on `/docs/index.html` for SEO (Lighthouse SEO 91 → 100)
- Reserved min-height on content containers across catch-all, announcements, and graduations detail pages

## [0.4.2] - 2026-04-08

### Fixed

- Resolve WCAG 2.5.3 `label-content-name-mismatch` on nav logo link by removing mismatched `aria-label` (a11y 100/100 with 0 issues on all pages)
- Reduce homepage CLS from 0.70 to 0.19 by removing unnecessary `isMounted` guards on HomeSplash, HomeDirectory, and TheFooter
- Add `aspect-ratio` to HomeSplash banner images and HomeDirectory card images to reserve layout space during load
- Add explicit `height` to footer ICJIA logo image to prevent layout shift
- Wrap nav menu items in `<ClientOnly>` to prevent Vuetify tooltip/menu hydration mismatch on SSG
- Remove dead `isMounted` code from HomeSplash, HomeDirectory, TheNav, and index page
- Remove `Math.random()` key on HomeSplash that forced unnecessary re-renders

### Added

- Twitter Card meta tags (`twitter:card`, `twitter:image`) for social sharing previews
- Canonical URL (`<link rel="canonical">`) and `og:url` using computed route path
- Schema.org `WebSite` JSON-LD structured data with `GovernmentOrganization` publisher
- Meta author tag for Illinois Criminal Justice Information Authority
- `article:published_time` and `article:modified_time` meta tags for content freshness
- `/llms.txt` file for LLM discoverability per llmstxt.org specification
- `og:type` meta tag (`website`) for precise social sharing behavior
- `og:image:alt` and `twitter:image:alt` meta tags for image accessibility
- `hreflang` tags (`en` + `x-default`) for internationalization signaling
- `preconnect` and `dns-prefetch` resource hints for `i2i.icjia-api.cloud` (CMS images) and `plausible.icjia.cloud` (analytics)
- Unit tests for nav logo accessible name, `<ClientOnly>` wrapper, meta tag completeness, JSON-LD, `llms.txt`, and resource hints
- E2E tests for nav menu rendering after hydration and more options menu functionality

### Fixed

- Normalize trailing slash on canonical URL and `og:url` across all 18 page files to prevent duplicate content / split ranking signals

### Changed

- Shorten homepage meta description from 182 to 131 characters (under 160 limit)

## [0.4.1] - 2026-03-23

### Fixed

- Add `tag="h2"` / `tag="h3"` heading markup to all `v-card-title` elements across HomeResources, HomeDirectory, HomeCohorts, HomeProgramApproach, announcements, biographies, and graduations index pages (WCAG 1.3.1, axe `advanced/heading-markup`)
- Fix heading hierarchy on `/cohorts` page (`h3` → `h2` to follow `h1` without skipping levels, axe `heading-order`)
- Fix `const ref()` assignment bug in 4 slug pages - `sections.value` instead of direct `sections` reassignment (caused runtime crash on graduation/spotlight/announcement detail pages)
- Add explicit `background-color: #fff` to `.markdown-body` to resolve `advanced/text-contrast` false positive from nav bar overlap (axe `advanced/text-contrast`)
- Fix remaining generic "Progress bar: Loading" aria-labels in HomeProgramOverview and HomeProgramHistory

## [0.4.0] - 2026-03-23

### Fixed

- Fix broken privacy policy link in cookie warning (`href="#"` → `to="/privacy"`)
- Fix `localStorage` boolean bug in cookie warning (stored `"false"` string, always truthy)
- Fix `form.validate()` not awaited in email form submission (race condition)
- Fix `url = null` ref assignment bug in `TextModal.vue` (should be `url.value = null`)
- Add `DOMPurify.sanitize()` to `TextModal.vue` `v-html` content from event bus
- Remove unused variables and dead imports from `TextModal.vue`
- Standardize all `let ref()` → `const ref()` across 35 files
- Remove deprecated `request` package from dependencies (unmaintained since 2020)
- Remove stale commented-out `moment`/`lodash` imports from spotlights and biographies index
- Remove TODO comment from Attachments.vue CSS
- Set ESLint `no-console` rule to `warn` (was `off`)

### Added

- `aria-current="page"` to all navigation links (TheNav, TheSidebar, TheBreadcrumbBar)
- Semantic `<nav aria-label="Breadcrumb">` wrapper for breadcrumb bar
- 42 Playwright e2e tests: navigation, search, email form, axe-core audit on all 13 pages
- Descriptive gallery/slider alt text using CMS caption data

## [0.3.0] - 2026-03-23

### Changed

- Remove all `console.log` statements from production code (22 files cleaned)
- Migrate `email.vue`, `TheCookieWarning.vue`, `TheFooter.vue`, `ThePageLoader.vue` from Options API to `<script setup>` Composition API
- Replace `moment.js` (330KB) with native `Intl.DateTimeFormat` and `Intl.RelativeTimeFormat` via `useDateFormat` composable
- Replace `lodash` full import with native `Array.sort()` in `Attachments.vue`
- Improve gallery/slider image alt text to use CMS caption data when available, with descriptive fallbacks including gallery name and position
- Gallery thumbnails are now keyboard-accessible (role, tabindex, keydown handlers)
- Clean up stale `moment`/`lodash` references from Vite optimizeDeps config
- Remove unused `slugify` import from `MediaSlider.vue`

### Added

- Vitest test suite with 119 tests across 6 test files (`yarn test`)
- `useDateFormat` composable with `timeAgo`, `formatDateShort`, `formatDateMonthYear` utilities
- `yarn test` and `yarn test:watch` scripts

### Removed

- `moment` dependency from `package.json`
- `lodash` import from `Attachments.vue`
- GitHub Actions CI workflow (Netlify handles build/deploy on push)

## [0.2.0] - 2026-03-23

### Fixed

- Resolve all axe-core accessibility violations across 15 pages (0 violations sitewide)
- Add missing `alt` text to spotlight organization logo images (WCAG 2.0 A, SC 1.1.1)
- Fix `label-title-only` violation on email contact form inputs (WCAG 2.0 AA, SC 3.3.2)
- Improve color contrast on spotlight cards from 2.77:1 to 4.5:1+ (WCAG 2.0 AA, SC 1.4.3)
- Improve Vuetify overlay container landmark handling with MutationObserver
- Restore focus outlines on markdown anchor links (WCAG 2.4.7 Focus Visible)
- Respect `prefers-reduced-motion` for all smooth scrolling and CSS transitions (WCAG 2.3.3)
- Add new-window warnings to all external `target="_blank"` links (WCAG 3.2.5)
- Make table of contents items keyboard accessible with `tabindex`, `role`, and keydown handlers (WCAG 2.1.1)
- Add `aria-live` form error summary to email contact form (WCAG 3.3.1)
- Improve splash banner alt text from generic "Splash image" to descriptive text (WCAG 1.1.1)
- Fix error page heading contrast from #bbb to #555 on #eaeaea background (WCAG 1.4.3)
- Correct all progress indicator `aria-label` values to match their context
- Improve search results announcement to "X search results found" (screen reader clarity)
- Add `role="alertdialog"`, `aria-labelledby`, and `aria-describedby` to cookie warning
- Add `aria-label` to cookie dismiss button and file attachments table
- Add `rel="noopener noreferrer"` to all external links
- Fix footer logo alt text to be descriptive

### Added

- CHANGELOG.md based on full git history
- Version number tracking in package.json

### Changed

- Updated README with changelog reference and version badge

## [0.1.0] - 2026-01-18

### Fixed

- High contrast styles for `/email` form (WCAG AAA compliance)
- Accessibility fixes across entire site (86a1b37)
- Skip links implementation (22fc610)

### Added

- Brand new axe-core accessibility checker with multi-viewport testing (c278a42)
- Automated accessibility audit script (`yarn audit:a11y`)

### Changed

- Documentation cleanup and README updates

## [0.0.9] - 2025-12-26

### Fixed

- Add accessibility axe-core tests (3398769)

## [0.0.8] - 2025-11-08

### Added

- Documentation portal with card-based layout
- Comprehensive accessibility audit report
- Nuxt 4.2.1 migration guide
- Automated accessibility and performance audit scripts
- Documentation maintenance reminder

### Fixed

- Documentation portal layout and routing
- Netlify publish directory configuration
- Creator scripts path updates
- Nuxt update and Netlify deploy fixes

### Changed

- Upgraded to Nuxt 4.2.1 with patch-package 8.0.1
- Migrated to Nuxt 4 directory structure
- Updated .env.sample with organized sections
- Redesigned documentation portal with dark mode

## [0.0.7] - 2025-10-15

### Added

- Nuxt 4 compatibility mode
- Node.js 20 compatibility

### Fixed

- Nuxt 4 / Node 20 migration (86f892c)
- Sass deprecation warnings
- Node.js version compatibility (undici issue)
- Netlify publish directory for Nuxt 4
- Many accessibility improvements (3670fc3)

### Changed

- Migrated to Nuxt 4 directory structure
- Phase 0-3 migration completed

## [0.0.6] - 2025-09-06

### Fixed

- First round of accessibility fixes (509c954)

## [0.0.5] - 2025-07-11

### Added

- Documentation route (1e3f8c0)

### Fixed

- robots.txt configuration
- Environment variable fixes

## [0.0.4] - 2025-05-21

### Added

- Translation page and modal
- Graduation content type and pages
- Cookie warning component
- Table of contents component

### Fixed

- Sidebar navigation improvements
- Multiple content rendering fixes
- Search functionality improvements

## [0.0.3] - 2024-11-05

### Added

- Biographies content type and pages
- Announcements content type and pages
- Spotlights content type and pages
- Search page with Fuse.js integration
- Sitemap generation
- Contact form with DOMPurify sanitization

### Fixed

- Card component layouts
- Navigation improvements
- Content query fixes

## [0.0.2] - 2024-01-15

### Added

- Dynamic content pages from Strapi CMS
- Breadcrumb navigation
- Media gallery and slider components
- Content creator scripts

### Fixed

- Route validation middleware
- Responsive layout issues
- Navigation dropdown menus

## [0.0.1] - 2023-07-26

### Added

- Initial project setup with Nuxt 3
- Home page with hero splash, directory, program overview sections
- Vuetify 3 integration
- Strapi CMS integration
- Basic navigation and footer
- OG meta tags
- Netlify deployment configuration
