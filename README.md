<p align="center">
  <img src="astro/public/og-template.png" alt="Institute 2 Innovate (i2i) — Capacity-building hub for Illinois community-based organizations" width="600">
</p>

# Institute to Innovate (i2i)

The Illinois Criminal Justice Information Authority (ICJIA) capacity-building
hub for Illinois community-based organizations.

Live site: **<https://i2i.illinois.gov>** · Mobile Lighthouse on prod
(v0.2.5, audited across all 35 routes): **A11y 100 / BP 100 / SEO 100,
avg Perf 99.8** (28 routes at 100, 7 routes at 96–99 from minor
Strapi-image-size deltas).

## Tech stack

- **Framework**: [Astro 7.5](https://astro.build) (static site)
- **Node.js**: 22.24.0 LTS (Astro 7 needs 22.23.4 or newer)
- **Package manager**: pnpm 10.33+ (`packageManager` field in
  [`astro/package.json`](./astro/package.json) pins it; `corepack enable`
  fetches the right version)
- **Styling**: Tailwind CSS 4 (via `@tailwindcss/vite`)
- **Fonts**: Self-hosted Roboto via `@fontsource/roboto` (weights
  400 / 700 / 900; unicode-range subsets so English visitors pull
  ~30–45 KB of font bytes total)
- **Image pipeline**: everything goes through `astro:assets` + Sharp at
  build time, emitting hashed WebP variants to `dist/_astro/*.webp`.
  - **Local assets** (`src/assets/`) — imported and optimized directly.
  - **Strapi-hosted CMS images** — the Strapi origin is authorized in
    `image.domains` (`astro.config.ts`), so `getImage()` downloads and
    transforms them at build time too. Wrapped by `CmsImage.astro` /
    `src/lib/cmsImage.ts`.
  - This replaced the Netlify Image CDN (`/.netlify/images`), which was
    deploy-only — CMS images 404'd under `pnpm preview`, so no local build
    could be verified end to end. Tradeoff: builds now download every CMS
    image, so they are slower and depend on Strapi being reachable.
- **Content source**: Strapi GraphQL — `https://i2i.icjia-api.cloud/graphql`
  (fetched once at build time, validated with Zod, served as Astro
  Content Collections from `src/content.config.ts`)
- **SEO**: [`astro-seo`](https://github.com/jonasmerlin/astro-seo) `<SEO>`
  component in `BaseLayout.astro` + manual JSON-LD with
  `datePublished` + `dateModified` on every page
- **Search**: Fuse.js (a single-page script, ~30 KB — 11 KB gzipped — on
  `/search` only)
- **Analytics**: Self-hosted Plausible
  (`plausible.icjia.cloud/js/script.file-downloads.outbound-links.js`
  — bundled extensions for free outbound-click + file-download
  tracking), on production builds only: the v3 draft, deploy previews and
  local builds carry no tag, so they never count as visits to the live site
- **Security headers**: Strict CSP with SHA-256 hashes for inline
  scripts (no `'unsafe-inline'` on `script-src`), COOP, CORP, HSTS,
  Permissions-Policy, X-Frame-Options. See [`netlify.toml`](./netlify.toml).
- **Deployment**: Netlify static hosting (auto-deploy on push to `main`)

The live source lives in [`astro/`](./astro/). The `astro/reference/` directory
holds archived legacy code (Nuxt source, the prior `/creators` prebuild
pipeline, accessibility-audit history, and dev docs) for reference only —
none of it is part of the current build.

The repository-wide migration playbook lives at
[`docs/astro-conversion-checklist.md`](./docs/astro-conversion-checklist.md)
(the canonical **v2** of the ICJIA Astro-migration checklist — successor to
the [adultredeploy v1](https://github.com/ICJIA/adult-redeploy-client-next/blob/master/docs/astro-conversion-checklist.md)).

## Quick start

```bash
# From the repo root — auto-installs deps + starts dev on :4321
./start-dev-server

# Or manually:
cd astro
pnpm install
pnpm dev          # http://localhost:4321
```

## Build

```bash
cd astro
pnpm build        # writes to astro/dist/ (38 pages, ~10 s with CMS images cached)
pnpm preview      # serve the build at http://localhost:4321
```

`pnpm preview` now renders CMS images correctly — they are baked into
`dist/_astro/` at build time rather than fetched from a deploy-only CDN,
so the preview is a faithful copy of what ships.

## Tests

Every module in `src/lib/` has a unit test, except `captions.ts` (a single
on/off constant) and `archiveManifest.ts`, which the build and browser tests
exercise through the manifest it writes (`/archive/manifest.json`). Every
top-level route has browser coverage.
`tests/e2e/site-wide.test.ts` loops over a route list
asserting the invariants that must hold everywhere — 200 status, non-empty
`<title>`, exactly one `<h1>`, no horizontal overflow at 375 px, an `alt`
attribute on every image, and no absolute `i2i.illinois.gov` URL in an image
`src` (same-origin on production only; cross-origin and CSP-blocked on any
preview deploy). Adding a page means adding one line to that list.

`tests/unit/build.test.ts` additionally audits the built `dist/` for the
failures that are invisible in a browser: sitemap/route parity, canonical
correctness, title length and duplication, thin or missing meta descriptions,
dead links in `public/llms.txt`, and — most importantly — that every inline
script's SHA-256 is still allow-listed in `netlify.toml`. Astro bundles each
inline script together with everything it imports, so editing an ordinary
module changes that hash; when it drifts, the browser refuses to run the
script, both forms stop working, and the page still renders perfectly.

```bash
cd astro
pnpm test         # vitest unit tests (317 tests, 1 skips itself off a live build; ~700 ms)
pnpm test:e2e     # playwright e2e (272 tests, 16 skip themselves without the docs
                  # password or PORTAL_LIVE=1; builds + serves first)
pnpm test:docs    # live checks against i2i-docs.netlify.app (14; needs a password)
pnpm test:portal  # the /docs/ portal, including its live deploy checks (10)
```

### Gherkin scenarios

Four behaviours are specified as `.feature` files in
[`astro/tests/features/`](./astro/tests/features/) — site search, the two email
forms, the documentation portal, and publishing the reports behind the password
on i2i-docs.netlify.app. There is no Cucumber runner: each
scenario is implemented as a Playwright test whose **title is the scenario name
verbatim**, and
[`tests/unit/features.test.ts`](./astro/tests/unit/features.test.ts) fails if a
scenario has no matching test, if an outline stops expanding, or if two
scenarios share a name. Without that check a `.feature` file is prose — it can
describe behaviour nobody verifies and read as coverage while providing none.

`pnpm test:docs` runs against the **live** site, because every fault it guards
against is a deploy-time property a local build cannot show. The missing
Content-Security-Policy on `/` is the example: `docs/v3/netlify.toml` matched
`/*.html`, the landing-page request path is `/`, and the staged `_site/` was
correct throughout. It also compares every portal page byte for byte with a
local build, because Netlify keeps serving the last good deploy when a build
fails. It skips unless a password is supplied, so ordinary runs are
unaffected:

```bash
DOCS_SITE_PASSWORD='…' pnpm test:docs
```

`forms.feature` carries one scenario that is **expected to fail at merge**:
*"Submissions go to the test mailbox while the site is in preview"*. While
`TEST_MODE_ROUTE` is set in `src/lib/submitForm.ts`, both forms post to the
mailer's `/test` endpoint instead of to i2i staff. That failure is the point —
it is item 1 on [`docs/v3/MERGE-CHECKLIST.md`](./docs/v3/MERGE-CHECKLIST.md),
and it makes shipping the branch with form mail still pointed at a test inbox
impossible to do quietly.

The scenario worth keeping is *"Internal working documents are never
published"*. `docs/v3` holds working files, among them `security-review.md`,
which describes the site's defences. The portal's manifest,
[`astro/docs-portal/docs.json`](./astro/docs-portal/docs.json), is an allowlist
for that reason, and the portal's build fails if any HTML, Markdown, JSON, CSV
or text file it would publish contains an email address. The day it becomes a
directory copy, every working file becomes a URL. (`MERGE-CHECKLIST.md` was
kept out because it named two state employees by email address; since
2026-09-24 it is published as the portal's Merge Checklist, with every address
taken out.)

## Tooling & scripts

```bash
cd astro

# Auditing
pnpm check:links             # internal + external link sweep (~300 lines)
pnpm check:links:internal    # filesystem-only (fast, CI-friendly)
pnpm audit:lh                # mobile Lighthouse against /
pnpm audit:lh -- --all       # every page (slow; spawns local preview)
pnpm audit:axe               # axe-core a11y against /
pnpm audit:axe -- --all      # every page
pnpm audit:lineheight        # WCAG 1.4.8: paragraph line-height >= 1.5 on every page

# Image generation
pnpm build:og                # regenerate the OG image (SVG → PNG)
                             # writes public/og-template.svg + .png
```

The `audit:lh` and `audit:axe` scripts each spawn their own ephemeral
preview server (ports 4322 / 4323) with process-group cleanup +
SIGINT handlers, so Ctrl-C never orphans them. For ad-hoc interactive
audits, the `lightcap` / `axecap` MCP servers are faster; the scripts
are for batch / CI runs. Reports land in `astro/reports/` (gitignored).

## Deployment

Netlify is configured (see [`netlify.toml`](./netlify.toml)) to:

- `cd astro/`, then `pnpm build`
- publish `astro/dist/`
- build whenever `astro/`, `docs/v3/` or `netlify.toml` changes
  (`[build] ignore`): Netlify's own check looks at `astro/` alone, and the
  draft's `/docs/` portal is generated from `docs/v3/`
- pin Node 22.24.0 + `PNPM_VERSION=10.33.0` (belt-and-suspenders
  alongside the `packageManager` field in `package.json`)
- allow Sharp + esbuild postinstall (and chromedriver's, which
  `@axe-core/cli` needs for `audit:axe`) via
  `pnpm.onlyBuiltDependencies` (otherwise pnpm 10's safe-default
  blocks the Sharp native-binary download and the build aborts
  with `MissingSharp` on the first `<Image>`)
- *(the `[images] remote_images` allowlist is gone — CMS images are
  optimized at build time by Sharp, so nothing requests
  `/.netlify/images` any more)*
- emit context-scoped CSP overrides for deploy previews and branch
  deploys (v3--i2i.netlify.app is one) so Netlify's admin overlay can
  iframe back to itself (production stays strict)
- long-cache `/_astro/*` (immutable, max-age=31536000) and the
  OG image (`/og-template.*`, max-age=86400 + cross-origin)

The build pulls live data from Strapi at build time — there is **no**
content prebuild pipeline. (The one step before `astro build` is the
`/docs/` portal's generator, which reads the reports in `docs/v3/`, not the
CMS.) See [`astro/MIGRATION.md`](./astro/MIGRATION.md) for the
full story on how the previous `/creators/` directory collapsed into one
content config.

## Project structure

```
astro/
  src/
    pages/                 route-driven pages (.astro)
    layouts/
      BaseLayout.astro     site shell (head meta via astro-seo,
                           JSON-LD, URL normalizer, Plausible
                           script)
    components/
      SiteNav.astro
      SiteFooter.astro
      SkipLinks.astro      WCAG 2.1 AA skip-link pattern
      Archived*.astro      card, chip and notice for archived content (v3)
      ContentNotice.astro  "waiting on material from i2i" notice (v3)
      TestModeNotice.astro "this form is not wired to staff yet" notice (v3)
      CmsImage.astro       build-time-optimized CMS <img> wrapper
      MediaSlider.astro    accessible photo gallery (vanilla JS)
      TableOfContents.astro
      Section.astro        navy heading band + orange rule (v3)
      Card.astro           white panel w/ colored rail (v3)
      DetailHero.astro     hero band for CMS detail pages (v3)
      HomeSplash.astro     home hero: logo + live text (v3)
      DirectoryIcon.astro  inline SVG glyphs for the Directory (v3)
      ParlorProcess.astro  CSS-only PARLOR diagram (v3)
      SiteForm.astro       shared public form, vanilla (v3)
    lib/
      cmsImage.ts          Sharp build-time optimizer for CMS images
      markdown.ts          markdown-it + body-image rewrite (async:
                           images are optimized at build time)
      strapi.ts            GraphQL client + media URL resolution
      dateFormat.ts
      slug.ts
      contrast.ts          WCAG relative luminance + contrast ratio (v3)
      cohorts.ts           cohort rosters + content-gap counts (v3)
      submitForm.ts        dual-POST form submission, Strapi + mail (v3)
      mediaAlt.ts          media-library alt text for every picture (v3)
      archive.ts           the "archived" switch on every content type (v3)
      archiveManifest.ts   which addresses are archived, vacated or unlisted (v3)
      buildContext.ts      draft-only notices stay off production builds (v3)
      captions.ts          one on/off switch for visible captions (v3)
      navConfig.ts         nav menu + footer link config
      manualPages.ts       static routes added to the search index
    integrations/          post-build hooks (v3): searchFullText (search
                           covers the words on each page) and
                           checkerFriendlyCss (each @property rule in its
                           own <style>, so Siteimprove reads the CSS)
    content.config.ts      Strapi → Astro Content Collections (the
                           heart of the migration; replaces /creators/)
    styles/global.css      Tailwind 4 entry + @theme tokens +
                           @fontsource/roboto imports
    assets/                local images optimized via astro:assets
    drafts/                pages written and checked but not routed —
                           the accessibility statement (v3); its README
                           gives the steps to publish; drafts.test.ts
                           fails if one reaches src/pages/ or a build
  public/                  static assets (favicon, og-template.{png,svg},
                           llms.txt, robots.txt, headshot.png fallback)
  scripts/
    check-links.mjs        post-build link sweep
    audit-lh.mjs           Lighthouse wrapper (process-group cleanup)
    audit-axe.mjs          axe-core CLI wrapper
    build-og-image.mjs     OG SVG master → PNG via Sharp
    audit-line-height.mjs  WCAG 1.4.8 paragraph line-height check
  tests/
    unit/                  vitest unit tests
    e2e/                   playwright e2e tests
    features/              Gherkin scenarios, each a Playwright test by name
    stubs/                 test stand-ins for Astro virtual modules
  docs-portal/             the /docs/ documentation portal generator (v3)
  reference/               archived legacy code (not built/served)
  astro.config.ts
  playwright.config.ts
  vitest.config.ts
  package.json             packageManager: pnpm@10.33.0
                           pnpm.onlyBuiltDependencies: [esbuild, sharp,
                           chromedriver]
  pnpm-lock.yaml
  CHANGELOG.md             Astro-rebuild version history
  MIGRATION.md             Nuxt+Vuetify → Astro 6 playbook
  CRASH_COURSE.md          Astro 6 for a Vue/Nuxt developer

docs/
  astro-conversion-checklist.md  v2 canonical migration checklist
                                 (~47 KB, 20 numbered sections)
  MIGRATION_PLAYBOOK.md          two-path Nuxt+Vuetify migration record
  v3/                            the v3 documents (progress report, IDS
                                 accessibility assessment + screenshot
                                 gallery, health check, "What i2i Needs to
                                 Do", MERGE-CHECKLIST.md), their build
                                 scripts (build-report.sh, build-audit.sh,
                                 build-health.sh, build-checklist.sh), the
                                 docs site's netlify.toml + publish.sh +
                                 llms.txt, and two working files that are
                                 never published: security-review.md and
                                 CMS-ARCHIVE-FIELD.md

netlify.toml               build + security, cache and robots headers
start-dev-server           canonical dev launcher (pnpm dev)
dev.sh                     backward-compat shim → start-dev-server
.gitignore
.nvmrc                     22.24.0
README.md                  this file
CHANGELOG.md
```

## Why Astro (vs. the previous Nuxt+Vuetify stack)

The site shipped on Nuxt 3 + Vuetify 3 from 2022 through May 2026. Vuetify
was migrated out (Vuetify → Nuxt UI 4 + Tailwind, on `feat/nuxt-ui-migration`)
to recover mobile Lighthouse scores, but the 91-cluster ceiling on the
Nuxt build turned out to be structural — Vue runtime, hydration data, and
the shared `@vueuse/core` + `@nuxt/ui` vendor chunk add a fixed cost on
every route. A green-field Astro spike on the same Strapi data scored
100/100/100/100 on its first audit. We rebuilt on Astro from there.

### Astro pros (specific to this project)

- **Zero JS by default.** No Vue runtime, no Nuxt runtime, no per-page
  hydration payload. The only JavaScript is a few small vanilla
  `<script>`s — search, the gallery slider, the table of contents, the
  shared form, the Archived chip's tooltip and the phone menu's closer —
  plus the layout's inline URL
  normaliser and Plausible.
- **Per-page CSS scoping.** Each route gets only the styles it uses,
  inlined into the HTML when small enough. Eliminates the monolithic
  `/_nuxt/entry.css` blocker that pinned the Nuxt build at 90–91 mobile
  perf even after critical-CSS extraction.
- **Direct Strapi build-time fetching.** Astro Content Collections accept
  any source (REST, GraphQL, DB). The previous `/creators/` directory
  (15 Node scripts that fetched Strapi → wrote markdown fixtures →
  Nuxt Content read them) collapsed into one `src/content.config.ts`.
- **HTML-first mental model.** Pages are `.astro` files (HTML + a
  build-time JS frontmatter block). Framework islands (`client:load` /
  `client:visible` / `client:idle`) are there if a component ever needs
  one; this site uses none, only plain `<script>` tags.
  See [`astro/CRASH_COURSE.md`](./astro/CRASH_COURSE.md) for the Vue/Nuxt
  developer's guide.
- **Faster builds and deploys.** ~2 s `astro build` at v0.2.5 vs. ~22 s
  `nuxt generate` for the same content (the v3 branch takes ~10 s,
  because it also optimises every CMS image at build time). ~20 s
  Netlify deploy total for production (install + build + upload) vs.
  several minutes for Nuxt.
- **Smaller dist.** ~2.7 MB of HTML, CSS and JS for all 35 production
  pages (CSS is inlined per page) vs. ~119 MB on Nuxt (107 routes with
  JS chunks + CSS).

### Astro cons (honest tradeoffs)

- **Less mature ecosystem.** Fewer first-party integrations than the
  Nuxt module catalog. For example, Nuxt UI 4 does not exist on
  Astro — accessible primitives (modals, dropdowns, tooltips) are
  hand-rolled or come from generic libraries with manual a11y wiring.
- **Scoped CSS doesn't cross component boundaries.** Style rules
  authored in a page's `<style>` block target the page's own
  elements via auto-injected `data-astro-cid-…` attributes; rules
  that need to reach into a child component's rendered output
  (e.g. `<CmsImage class="card-img">`) need `:global(.card-img)`
  wrappers. We learned this the visible way in v0.2.3 → v0.2.4.
- **`.astro` syntax is JSX-flavored.** `{expr}` not `{{ expr }}`,
  `.map()` not `v-for`, ternaries not `v-if`. Vue developers need a
  brief mental shift, though `<style>` and `<slot>` work the same.
- **No reactivity in frontmatter.** The build-time JS at the top of
  every `.astro` file runs once. If you need state changes after page
  load, you write an island (Vue/React/Svelte/vanilla — your pick).
- **Content Collections schema is up-front work.** The `zod` validators
  in `content.config.ts` are stricter than `useAsyncData()` was. They
  catch schema drift early, which is good — but it's writing-discipline
  the Nuxt build didn't require.
- **Strapi data is stale until rebuild.** A static-only build means
  publishing a new article in Strapi requires triggering a rebuild.
  Nothing does that on a CMS save today: the site rebuilds when the
  repository is pushed or the webmaster starts a deploy in Netlify (a build
  hook or a scheduled deploy could automate it). The Nuxt site had the
  same property since it deployed via `nuxt generate`, but worth
  flagging if you're tempted to compare to Astro's SSR mode.

### Performance comparison (mobile Lighthouse, production build)

| | Nuxt+Vuetify (Phase 0) | Nuxt+Nuxt UI (v0.5.4) | Astro 6 (v0.2.5) |
| --- | ---: | ---: | ---: |
| Avg Performance | 76 | 87 | **99.8** |
| Avg Accessibility | 100 | 100 | **100** |
| Avg Best Practices | 92 | 95 | **100** |
| Avg SEO | 94 | 96 | **100** |
| Worst route | 35–44 | 50–55 | **96** |
| Routes ≥ 99 | 0 | 0 | **35 / 35** |
| `astro build` / `nuxt generate` | n/a | ~22 s | **~2 s** |
| `dist/` size | 119 MB | 119 MB | **~2.7 MB** (HTML/CSS/JS) |
| Netlify deploy total | ~2–3 min | ~2–3 min | **~20 s** |
| First Contentful Paint | 4.7 s | 2.8 s | **~1.1 s** |
| Largest Contentful Paint | 5.6 s | 3.4 s | **~1.5 s** |

The performance gap is largely structural — driven by the points in
"Astro pros" above (no JS bundle, per-page CSS, direct content fetch).
It is not a configuration tweak that could have been applied to the
Nuxt build; the four perf-tuning passes against the Nuxt v0.5.x stack
(non-blocking fonts, inlined SSR styles, async entry CSS, payload
extraction) eliminated render-blocking resources but didn't move the
mobile-perf score because the Vue+hydration runtime is the binding
constraint.

## The `v3` branch

Active work lives on **`v3`**, a rebuild of the site's presentation layer
against the design annotations in [`docs/v3/`](./docs/v3/) — the source document
is [`i2i v3 Website Annotations.docx`](./docs/v3/i2i%20v3%20Website%20Annotations.docx),
committed here deliberately so it cannot be lost. It is deployed
for review at **<https://v3--i2i.netlify.app>** and has not been merged.

What the branch changes, in brief (the root [`CHANGELOG.md`](./CHANGELOG.md)
has the detail, entry by entry):

- **Every page rebuilt** to the annotations, with two vanilla-JS forms
  (Contact, Community Spotlight) that post to a test inbox until launch
  (`TEST_MODE_ROUTE`), a site search that covers the words on each page,
  photo galleries that work with the arrow keys alone, skip links first on
  every page, and a 404 page with a way on.
- **Accessibility**: automated checks pass on all 37 pages — axe-core 0
  violations, Pa11y 0 errors and 0 warnings, Lighthouse accessibility 100 —
  on phone and desktop. Every image carries alt text; CMS pictures take
  theirs from the media library (`mediaAlt.ts`). No hands-on screen-reader
  testing (JAWS, VoiceOver) has been done yet; it is still to come.
  A WCAG 2.2 AA re-assessment on December 9, 2026
  ([below](#wcag-22-aa-assessment-december-9-2026)) found four failures
  that the scanners do not catch. All four are fixed. A second assessment on
  December 15, 2026 ([below](#wcag-22-aa-assessment-december-15-2026)) found
  two more, both fixed.
- **An archive** for content i2i retires: an `isArchived` switch on every CMS
  type; a dated notice at the old address offering the page by email; an
  unlinked, `noindex` `/archive/` page kept out of the sitemap and search;
  an "Archived" chip whose tooltip explains what that means
  (`archive.ts`, `archiveManifest.ts`, `Archived*.astro`). A list whose
  entries are all archived becomes a notice too (Cohort Graduations), and a
  list with no current entry is unlisted (Announcements, since September 25,
  2026): it still opens at its address, `noindex`, but leaves the menu, the
  Resources page, the sitemap and search until the first build after a new
  post.
- **Draft-only scaffolding** (red "content needed" notices, "Logo needed"
  tiles, the `/docs/` portal) that production builds drop (`buildContext.ts`;
  the portal's generator, `docs-portal/build.mjs`, skips itself).
- **A documentation portal** with five documents, listed below, a strict CSP
  with five hashed inline scripts, and one permanent redirect for a renamed
  biography address (both in `netlify.toml`).

- [`docs/v3/i2i-v3-progress-report-v1.1.md`](./docs/v3/i2i-v3-progress-report-v1.1.md)
  — plain-language progress report for site owners and managers. Also built
  as `.docx` and single-file `.html` via
  [`docs/v3/build-report.sh`](./docs/v3/build-report.sh), which verifies the
  outputs (no Word field codes, preview URL intact, external links open in a
  new tab, every preview picture clickable in both formats). Run it after
  **any** edit to the `.md`; the three must stay in sync. The plain-text
  edition for AI assistants (`.llm.md`) is not built by it and must be
  regenerated to match (`make-llm-ready.cjs`, kept with the gitignored audit
  evidence in `astro/reports/`).

  **The `v1.1` in the filename is frozen and does not increment.** The report is
  updated in place and one URL always serves the current copy, so the filename
  is not how anyone tells revisions apart. The week heading at the top of the
  work diary is. The reports are published twice, both times through the
  documentation portal below: publicly (and unindexed) on the v3 preview, and
  behind a password on a second Netlify site off this same repo,
  **i2i-docs.netlify.app** — production branch `v3`, base directory `docs/v3`,
  config in [`docs/v3/netlify.toml`](./docs/v3/netlify.toml), staged by
  [`docs/v3/publish.sh`](./docs/v3/publish.sh). That site opens the portal
  (`/` → `/docs/v3/`), sends every address it served before the portal to the
  portal's copy, and keeps the annotations `.docx` at its root. Neither copies
  the directory: `docs/v3` also holds working files (`security-review.md`
  among them), so the portal publishes only what its manifest names, and
  `publish.sh` adds only the files it names itself.
- [`docs/v3/i2i-website-health-check.md`](./docs/v3/i2i-website-health-check.md)
  — the health check of the **live** site, for the same managers: traffic,
  engagement, accessibility and the phased plan's progress. Updated in place
  when a new check is run (July 2026, then September 2026), with the previous
  edition's figures kept as the baseline. Its numbers live in
  [`i2i-website-health-check.json`](./docs/v3/i2i-website-health-check.json);
  [`docs/v3/build-health.sh`](./docs/v3/build-health.sh) draws the charts from
  it (`health-charts.py`), builds the `.html`, `.docx` and plain-text
  `.llm.md`, and verifies them. One caveat it carries: until September 23,
  2026 the v3 draft carried the live site's analytics tag, so from August
  2026 reviewers of the draft were counted as live visitors.
- [`docs/v3/IDS-accessibility-assessment-i2i-v3draft.md`](./docs/v3/IDS-accessibility-assessment-i2i-v3draft.md)
  — the accessibility assessment of the draft (first run September 22, 2026;
  updated in place, last on September 25): every page with Lighthouse,
  axe-core and Pa11y on phone and desktop, in light and dark mode, the
  "needs review" items settled one by one, every picture's alt text, the skip
  links, the screenshot gallery (37 pages, 74 images), the fixes made along
  the way, and IDS's classification-workbook notes answered note by note.
  Built by [`docs/v3/build-audit.sh`](./docs/v3/build-audit.sh) (tables become
  spreadsheets with CSV downloads); also as JSON and a plain-text `.llm.md`.
  The filename carries no date on purpose: `build-report.sh` fails on any
  day-level date in the progress report, which links to it.
- [`docs/v3/i2i-content-checklist.md`](./docs/v3/i2i-content-checklist.md) —
  **"What i2i Needs to Do"**: every decision, word and picture only i2i can
  supply, soonest first, the first card on the portal. Built by
  [`docs/v3/build-checklist.sh`](./docs/v3/build-checklist.sh), which also
  builds the Merge Checklist.
- [`docs/v3/MERGE-CHECKLIST.md`](./docs/v3/MERGE-CHECKLIST.md) — **read before
  merging.** Things deliberately wrong on the branch so it can be tested
  safely, chiefly that every form posts to the mailer's `/test` route instead
  of to real recipients. One constant (`TEST_MODE_ROUTE` in
  `src/lib/submitForm.ts`) switches it, and the test suite is pinned to the
  current mode so the flip cannot happen silently.
- [`astro/docs-portal/`](./astro/docs-portal/) — the **documentation portal**
  at <https://v3--i2i.netlify.app/docs/v3/>: five cards — What i2i Needs to
  Do, the Merge Checklist, the progress report, the accessibility assessment
  and the health check — each opened inside a dark shell, with the report's last-updated date, headline numbers, download
  tiles and a tile for every section. Public and unindexed; held to the bar
  the site's own pages meet (axe-core 0 violations, Lighthouse accessibility
  100, Pa11y 0 errors and 0 warnings, desktop and phone); generated into
  `public/docs/` before `astro build`, and skipped on production builds so it
  never reaches i2i.illinois.gov. The same portal, behind the password, is what
  i2i-docs.netlify.app serves: `publish.sh` runs the generator with
  `--ignore-context`, because that site's production branch is `v3`. Its
  [README](./astro/docs-portal/README.md) covers updating and adding reports.

Design comps are committed as PNG; the source SVGs are gitignored — they are
15 MB with every glyph outlined to a path (zero `<text>` elements) and the
photography embedded as base64, so the PNG renders are both smaller and
equally useful for reference.

### WCAG 2.2 AA assessment, December 9, 2026

The assessment checked the front end against WCAG 2.2 Levels A and AA, on a
local production build of `v3` at `491f9a4` plus the working tree. The full
report, with screenshots and a table covering all 55 criteria, is
[`docs/v3/i2i-wcag22-aa-assessment-2026-12-09.pdf`](./docs/v3/i2i-wcag22-aa-assessment-2026-12-09.pdf).

**How it was tested:**

- **axe-core 4.12.1:** 148 scans, covering all 37 pages on phone and desktop
  in light and dark mode. 0 violations.
- **Scripted checks:** a Tab walk of every page that measured each focus
  indicator's contrast (629 stops), reflow at 320 px, 200% zoom, WCAG text
  spacing, skip links and reduced motion.
- **Manual review:** a read of the interactive components' code.

**What it found:** four failures. The scanners missed them because each one
only shows up at a narrow width, or as the contrast of a focus ring or a
field border.

| # | Failure | WCAG | Pages | Fix |
|---|---|---|---|---|
| 1 | At 320 px, the search row could not wrap: the Search button was cut off and Clear was off-screen, hidden by `<main>`'s `overflow-x: clip` | 1.4.10 Reflow | `/search/` | `search.astro`: the form is `flex-wrap`, and the field gets `flex: 1 1 12rem; min-width: 0`. Search and Clear drop below the field at 320 px, and the row is unchanged at 430 px and wider. |
| 2 | At 320 px, the gallery's "Next photo" button ran past its card and was cut off | 1.4.10 Reflow | `/archive/` and the 5 spotlight pages with galleries | `MediaSlider.astro`: `.media-slider` is a size container, and when it is narrower than 360 px Previous and Next stack in one column. The two-column grid uses `minmax(0, 1fr)`. |
| 3 | The focus ring on heading links in CMS body copy was i2i orange on white, 1.98:1 (3:1 required), and looked like the heading's orange underline | 1.4.11 Non-text Contrast | 8 spotlight pages (9 links) | `global.css`: `.detail-body h2/h3 a:focus-visible` uses navy (15.3:1). |
| 4 | The search field's border was `#ccc` on white, 1.61:1 (3:1 required) | 1.4.11 Non-text Contrast | `/search/` | `search.astro`: the border is `#6b6b6b` (5.33:1), as on the contact forms. |

**Re-test after the fixes:**

- **Layout:** the 320 px overflow check passes on every affected page.
- **Focus contrast:** all 629 focus stops reach at least 3:1.
- **axe:** 0 violations on the affected pages (64 scans).
- **Unit tests:** all 316 pass.

The PDF itself still describes the site as it was before the fixes.

**Still open (advisory, not AA failures):**

- At 320 px, the Resources card images are clipped by up to 26 px at the
  card's right edge. Text and links are unaffected.
- The galleries' ← and → keys work anywhere on the page while a gallery is on
  screen.
- The desktop menu drop-downs do not close on Escape.
- `.detail-cta` and the cohorts page still use orange focus rings. They pass
  today only because of the background behind them. (Corrected December 16,
  2026: `.detail-cta` sits on a white card, so its ring was 1.98:1 and failed
  1.4.11. It is navy now. The cohorts page's ring does pass.)
- The Constant Contact newsletter page is outside the site's control.

A screen-reader pass is still needed before claiming conformance.

### WCAG 2.2 AA assessment, December 15, 2026

The second assessment re-checked the front end against WCAG 2.2 Levels A and
AA, on a local production build of `v3` at `ff81d59`, after the December 9
fixes. The full report is
[`docs/v3/i2i-wcag22-aa-assessment-2026-12-15.pdf`](./docs/v3/i2i-wcag22-aa-assessment-2026-12-15.pdf).

**What it added to the December 9 testing:**

- **Phone menu:** a keyboard check on every page that opened the phone menu
  and Tabbed out of it.
- **More Tab walks:** at phone width (390 px) and at 200% zoom, not only at
  desktop size (944 more stops).
- **Text spacing:** a check for text that `<main>`'s `overflow-x: clip` cuts
  off, which the page-level scroll check cannot see.

**What it found:** the four December 9 fixes still hold. axe again found 0
violations in 148 scans. Two new failures:

| # | Failure | WCAG | Pages | Fix |
|---|---|---|---|---|
| 1 | The phone menu stayed open after focus left it, so Tabbing past its last link put focus on page content hidden under the menu. Escape did not close it. | 2.4.11 Focus Not Obscured (Minimum) | 12 pages, among them `/contact/`, `/search/`, `/resources/` and `/grant-opportunities/` | `SiteNav.astro`: a small script closes the menu when focus moves outside it, and on Escape, which also returns focus to the MENU button. Without the script the menu still opens and closes as before. Its CSP hash is in `netlify.toml`. |
| 2 | With WCAG text spacing at 320 px, the URL `https://icjia.illinois.gov/grants/funding` grew to 351 px and was cut off by `<main>`'s `overflow-x: clip` | 1.4.12 Text Spacing | `/grant-opportunities/` | `global.css`: `main { overflow-wrap: break-word; }`. A string that would run off the screen now wraps; words that fit never break. |

**Re-test after the fixes:**

- **Phone menu:** on all 37 pages, Tabbing out closes the menu and the next
  item is in view. Escape closes it and returns focus to the button; Shift+Tab
  back to the logo also closes it. Tapping still opens and closes it, and a
  tapped link still opens its page. No CSP errors.
- **Text spacing:** the URL wraps onto two lines, inside 320 px.
- **axe and the scripted checks:** 0 violations in 148 scans. Every focus
  ring passes, and no focused item is covered.
- **Unit tests:** all 316 pass. The homepage test now allows exactly one module
  script, the phone menu's (about 270 bytes), and still fails on any other.

The PDF itself still describes the site as it was before these fixes. The
advisory items listed for December 9 are still open, and a screen-reader pass
is still needed before claiming conformance.

## Changelog

Two files, split by scope — check both:

- [**`CHANGELOG.md`**](./CHANGELOG.md) (root) — whole-repo history: the Nuxt
  era, the Vuetify → Nuxt UI migration, and anything spanning more than the
  Astro app. **The `v3` branch work is here**, under `[v3 branch]`, marked
  unreleased until [`docs/v3/MERGE-CHECKLIST.md`](./docs/v3/MERGE-CHECKLIST.md)
  is cleared — it touches `astro/`, `docs/v3/`, `netlify.toml` and `.gitignore`
  alike, so it does not belong in the Astro-only file.
- [**`astro/CHANGELOG.md`**](./astro/CHANGELOG.md) — the Astro rebuild alone,
  versioned with `astro/package.json` (current **v0.2.5**).

## Documentation

- [`docs/astro-conversion-checklist.md`](./docs/astro-conversion-checklist.md) —
  v2 canonical ICJIA Astro-migration checklist. Updated through v0.2.5
  with pnpm + Sharp + Netlify Image CDN + CSP hash + COOP/CORP +
  context-scoped headers + audit-script lifecycle. Use this for any
  new ICJIA Astro project.
- [`astro/CRASH_COURSE.md`](./astro/CRASH_COURSE.md) — Astro 6 for a
  Vue/Nuxt developer. Mental model, file equivalence, anatomy of a
  `.astro` file, Content Collections, islands, build pipeline.
- [`astro/MIGRATION.md`](./astro/MIGRATION.md) — Nuxt+Vuetify → Astro 6
  migration playbook, including the answer to "do we still need
  /creators?" and the per-page mapping.
- [`astro/CHANGELOG.md`](./astro/CHANGELOG.md) — Astro-rebuild version
  history (current: v0.2.5).
- [`CHANGELOG.md`](./CHANGELOG.md) — root project history (Nuxt era,
  Vuetify→Nuxt UI migration, and the `v3` branch rebuild).
- [`netlify.toml`](./netlify.toml) — build config + security and
  cache headers + CSP recipe; the file is heavily
  commented and serves as the canonical doc for the deploy surface.
- [`astro/reference/documentation/`](./astro/reference/documentation/) —
  archived internal dev docs from the Nuxt era.
