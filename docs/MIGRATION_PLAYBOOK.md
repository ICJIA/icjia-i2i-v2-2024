# ICJIA migration playbook: Nuxt+Vuetify → ?

This is the decision framework + executable runbook for migrating any
Nuxt 3/4 + Vuetify 3 ICJIA-managed site away from Vuetify. Two paths
have now been validated:

- **Path A — DVFR playbook:** Nuxt → Nuxt UI 4 + Tailwind v4 (same
  framework, drop Vuetify). Validated on `dvfr.illinois.gov` and
  on `i2i.illinois.gov` `feat/nuxt-ui-migration` branch.
- **Path B — Astro rebuild:** Nuxt → Astro 6 + Tailwind 4. Validated
  on `i2i.illinois.gov` `migration/astro-full` (now `main`).

Use this doc to decide which path fits the next site
(`r3.illinois.gov`, `infonet.icjia.illinois.gov`,
`vpp.illinois.gov`, `icjia.illinois.gov`) before starting.

## Hard constraints (apply to either path)

These are non-negotiable for any ICJIA site migration:

- **Accessibility = 100 (Lighthouse) + zero axe-core AA violations** on every public route. Hard gate, never traded.
- **SEO = 100** on every public route. Hard gate.
- **Best Practices = 100** on every public route. Hard gate.
- **Visual parity at Tier 2** — site owner recognizes the site;
  brand colors / component shapes / spacing preserved. Pixel-perfect
  is not required, but the user shouldn't say "you redesigned it."
- **No co-author trailer** on any commit. Standing user policy.
- **Per-commit verification ritual:** version bump in `package.json`,
  CHANGELOG entry under today's date (consolidate same-day entries
  into one version), specific `git add <file>` only, never amend.

The performance target is **mobile Lighthouse 95+ ideal, 90+
acceptable, with all routes consistently above the floor**. Hitting
100 isn't required and rarely worth the investment.

## The litmus test

Score each row 0–2. Sum the **Astro favor** column. Threshold below.

| # | Question | Astro favor (0–2) | Notes |
|---|---|---|---|
| 1 | Is content sourced from a headless CMS (Strapi etc.) or static markdown, with **no runtime database queries**? | 0 / 1 / 2 | All ICJIA sites I've seen are 2 — Strapi at build, static after |
| 2 | Total route count ≤ 200? | 0 / 1 | i2i = 36 routes (Astro side); DVFR ≈ same; over 1000 starts to favor Nuxt's incremental builds |
| 3 | Average islands of interactivity per page (search, modal, slider, form): **≤ 3**? | 0 / 1 / 2 | i2i has 3 (search, gallery, TOC); DVFR similar |
| 4 | Does the site **not** require SPA-style client navigation (i.e., full page loads on link click are fine)? | 0 / 1 | Static sites typically yes |
| 5 | Mobile Lighthouse target ≥ 95 on every route? | 0 / 2 | Astro hits this structurally; Nuxt UI ceiling is 87–94 with optimization |
| 6 | Does build time matter (frequent content updates, preview deploys)? | 0 / 1 | Astro: ~1.5 s; Nuxt: ~22 s on i2i |
| 7 | Tight deadline (< 1 week to ship)? | −2 / 0 | Astro is a rewrite; Nuxt UI is a component swap. Penalize Astro on tight schedule. |
| 8 | Team has Astro experience **or** is willing to learn it (`astro/CRASH_COURSE.md`)? | −1 / 0 / 1 | Vue-only and resistant = −1; willing = +1 |
| 9 | Are interactive elements largely **already** plain HTML/JS (no Vuetify menus/dialogs/etc. that need wholesale rewriting)? | 0 / 1 / 2 | Determines how much hand-rolling Astro will need vs. drop-in Nuxt UI |
| 10 | Is mobile image weight a known problem (Strapi-hosted full-resolution images, no AVIF)? | 0 / 1 | Astro `<Image>` solves this; Nuxt would need `@nuxt/image` re-introduction |

### Score interpretation

| Sum | Recommendation |
|---|---|
| ≥ 9 | **Go Astro.** Clear structural win. |
| 5–8 | **Lean Astro.** Worth the rewrite for the perf + build-speed wins. |
| 2–4 | **Mixed.** Pick based on team velocity vs. perf ambition. If perf <95 is OK, go Nuxt UI. |
| ≤ 1 | **Stick with Nuxt UI 4.** Component swap, ~4–8 hours, hits 87–94 mobile perf. |

### Worked example: i2i.illinois.gov (this project)

| # | Score | Reasoning |
|---|---|---|
| 1 | 2 | Strapi GraphQL only, no runtime DB |
| 2 | 1 | 36 Astro routes, 107 Nuxt routes — well under 200 |
| 3 | 2 | 3 islands (search, gallery, TOC) |
| 4 | 1 | No SPA navigation needs |
| 5 | 2 | User wanted high 90s, Nuxt UI ceiling was 91 |
| 6 | 1 | Frequent content updates from Strapi |
| 7 | 0 | No tight deadline |
| 8 | 1 | Team willing to learn |
| 9 | 1 | Most components were already migrated to native HTML on the Nuxt UI branch |
| 10 | 1 | Strapi images flagged 1 MB savings on detail pages |
| **Sum** | **12** | **Strong Astro recommendation** — verified by 100/100/100/100 on 7 of 16 routes, 99 average, after rebuild |

### Worked example: r3.illinois.gov (next candidate)

Run this from a fresh checkout of the r3 repo. The defaults below are
guesses; verify before scoring:

- (1) Content source: probably Strapi → 2
- (2) Route count: unknown, likely <100 → 1
- (3) Islands: likely similar to i2i (forms, search?) → 1–2
- (4) SPA nav: probably not required → 1
- (5) Perf target: same hard gates as i2i → 2
- (6) Build time: yes, frequent content → 1
- (7) Deadline: unknown
- (8) Team: same team as i2i → 1
- (9) Component shape: similar Vuetify build → 1–2
- (10) Image weight: similar Strapi backend → 1

**Likely sum: 10–13** — recommend Astro.

The first thing to verify on r3 is item 9: how much custom Vuetify
behavior (modals, complex forms, dropdowns) needs hand-rolling on the
Astro side. If r3 has a heavy form-validation page or live-data widget,
score 9 lower and reconsider.

## Path A: Nuxt+Vuetify → Nuxt+Nuxt UI (DVFR playbook)

When the litmus test sums to 1 or below.

**Time estimate:** 4–8 hours for a site of DVFR/i2i size. ~28 commits
across 5 phases.

**Reference repo:** `/Volumes/satechi/webdev/icjia-dvfr-nuxt4` —
specifically `CHANGELOG.md` v2.5.18 → v2.7.0.

**Reference branch on i2i:** `feat/nuxt-ui-migration` — 32 commits
v0.4.4 → v0.5.5, also kept around for posterity.

**Phases:**

1. **Phase 0:** Capture mobile-Lighthouse baseline. Production build
   only — `yarn generate` + `npx serve dist -l 8001`. Dev-build numbers
   are deflated by ~50 points and not useful.
2. **Phase 1:** Bloat removal — drop `aos`, `@nuxt/image`, dead icon
   fonts (font-awesome, fortawesome, material-design-icons-iconfont),
   any unused chartjs etc. Fix the `let myTocObj = {}` reactivity bug
   in catch-all + `[slug]` page templates (this is universal across
   ICJIA sites; it's a Vuetify-hydration-masked bug). Drop sandbox
   pages.
3. **Phase 3:** Install `@nuxt/ui@^4.7` + `@nuxt/icon@^2.2` +
   `tailwindcss@^4.2` alongside Vuetify. Wire modules. Add `app.config.ts`
   with color tokens. Force `colorMode: { preference: 'light' }`.
   Add a local `components/content/ProseImg.vue` override (preventive
   — Nuxt UI 4's default ProseImg adds invalid ARIA on `<img>`).
4. **Phase 4:** Component-by-component migration in order:
   `error.vue` + `404.vue` → `app.vue` shell → `TheNav` → layout shell
   (sidebar, footer, breadcrumb, cookie-warning, skip-links) → home
   components → catch-all + slug templates → list pages → standalone
   pages → content components. Tier 2 fidelity throughout.
5. **Phase 5:** Drop `vuetify`, `vite-plugin-vuetify`, `@mdi/font`.
   Remove all `.v-*` CSS selectors. Verify build clean.
6. **Phase 1.5:** `trailingSlash: true` in `site` + `experimental.defaults.nuxtLink.trailingSlash: 'append'` —
   eliminates the 770–870 ms 301 penalty Lighthouse flags on every
   directory-style internal link.

**Known pitfalls (universal across ICJIA sites):**

- `<component :is="'NuxtLink'">` does NOT resolve at build time —
  use explicit `v-if`/`v-else` instead. Confirmed antipattern from
  DVFR v2.6.1 dead-nav regression.
- `let myTocObj = {}` reassigned in `onMounted` is not reactive —
  `const myTocObj = ref({...})` + `.value =`. Fixes empty TOC sidebar
  on content pages. Universal Nuxt+Vuetify bug.
- Vuetify's `<v-app-bar>` + `<v-footer>` require `<v-app>` ancestor.
  Migrate `<v-app>` LAST (after `TheNav` and `TheFooter` are both
  using native HTML). Otherwise prerender 500s.
- Nuxt UI 4's `ProseImg` wraps markdown `<img>`s in a Reka UI
  `DialogTrigger` with invalid ARIA — drop a local `ProseImg.vue`
  override.
- Nuxt UI 4's `<UTooltip>` requires a `<UApp>` provider context —
  add `<UApp>` as the outermost wrapper in `app.vue` before
  migrating `TheNav`.

**Realistic ceiling:** Mobile Lighthouse 87–94 on the production
build, average ~91 across the acceptance set. The bottleneck is the
shared `@vueuse/core` + `@nuxt/ui` vendor chunk plus the synchronous
Nuxt entry CSS, both structural to Nuxt's hydration model. Four
documented perf-tuning passes beyond Vuetify removal (non-blocking
fonts, `inlineSSRStyles`, async-loaded entry CSS, payload extraction)
moved render-blocking metrics but didn't move scores — confirmed on
i2i.

## Path B: Nuxt+Vuetify → Astro 6

When the litmus test sums to ≥ 5.

**Time estimate:** 1–3 days for a site of i2i size. Depends mostly on
the per-page content port (mostly mechanical: copy markup, swap Vue
syntax `{{ }}` to `{}`, change `v-for` to `.map`, etc.).

**Reference repo:** this one — `migration/astro-full` branch (now
merged to `main`).

**Reference docs:**

- `astro/CRASH_COURSE.md` — Vue/Nuxt → Astro mental model
- `astro/MIGRATION.md` — per-page mapping, Strapi GraphQL collections,
  whether `/creators` survives
- `astro/CHANGELOG.md` — full work history
- `astro/src/content.config.ts` — six Strapi collections in 330 lines

**Phases (rough):**

1. **Foundation:** `yarn create astro@latest` in a subdirectory
   (`astro/`). Add `@astrojs/sitemap`. Wire `tsconfig.json` to include
   `.astro/types.d.ts`. Strict TypeScript on. Node 22.22.2 LTS in
   `.nvmrc`.
2. **Content collections:** port every Strapi entity to a collection
   in `src/content.config.ts`. Each gets a loader + a zod schema.
   Compute derived fields (`headshotURL`, `path`, `rawText`) in the
   schema's `transform`. This collapses the entire `/creators/` Nuxt
   prebuild — usually ~15 scripts → 1 file.
3. **Layout + nav:** port `app.vue` to `BaseLayout.astro`. SiteNav,
   SiteFooter, SkipLinks, Breadcrumb, MediaSlider, TableOfContents
   are `.astro` components. Use `<details>` for the mobile hamburger
   (zero-JS opt-out). For tooltips/dropdowns/modals on Astro you
   hand-roll or use a small island.
4. **Pages:** one `.astro` per route. `getStaticPaths()` on dynamic
   routes returns the slug list from `getCollection('biographies')`
   etc. Each page renders Strapi data + Tailwind + scoped CSS.
5. **Search + sitemap:** `searchIndex.json.ts` page emits the Fuse
   index at build time. `@astrojs/sitemap` integration handles
   `/sitemap.xml` + the index file. Search island uses Fuse.js
   client-side.
6. **A11y polish:** axe-core AA scan all routes (mobile + desktop).
   contrastcap for ratio verification. Siteimprove or similar for
   landmark / heading-markup advanced rules. Fix every violation
   before landing.
7. **SEO + AI-readiness:** `BaseLayout` truncates description to ≤160
   chars, accepts `publishedAt`/`updatedAt` props for
   `article:published_time`/`article:modified_time` meta + JSON-LD
   `datePublished`/`dateModified`. Add `/llms.txt`.
8. **CI:** `netlify.toml` with `base = "astro"`, `command = "yarn build"`,
   `publish = "dist"`. Skip puppeteer/playwright postinstall:
   `PUPPETEER_SKIP_DOWNLOAD=1`,
   `PUPPETEER_SKIP_CHROMIUM_DOWNLOAD=1`,
   `PLAYWRIGHT_SKIP_BROWSER_DOWNLOAD=1`.
9. **Merge to main:** `--no-ff` merge so the branch history is preserved.

**Known pitfalls (universal):**

- Astro scoped styles (`<style>`) attach `data-astro-cid-*` attributes
  to elements **in the template at build time**. Elements injected via
  JS at runtime (e.g. TOC `<li>`s populated from `list.innerHTML`)
  don't get this attribute, so the scoped CSS doesn't apply. Use
  `:global(.foo)` for selectors targeting JS-injected DOM.
- Tailwind 4 preflight resets `list-style: none` on `<ul>`/`<ol>`.
  If you render markdown lists, add `.markdown-body ul { list-style:
  disc }` etc. globally.
- `tsconfig.json` extends from `astro/tsconfigs/strict` whose `include`
  contains `.astro/types.d.ts`. Project tsconfig include OVERRIDES
  the base; you must explicitly include `.astro/types.d.ts` in your
  project tsconfig or astro:content types won't resolve.
- Site-wide `pageBackground` prop on `BaseLayout`: pages with colored
  content sections that don't fill the viewport will show a white
  gap above the footer. Pass the bottom-most section color as
  `pageBackground` to extend the background.
- `<UModal>` / equivalent open/close — Astro doesn't ship one. Use a
  vanilla island with the ARIA dialog pattern, or pull in Reka UI /
  HeadlessUI for whichever framework you make the island in.

**Realistic ceiling:** Mobile Lighthouse 95–100. Average 99 on i2i
post-rebuild. 100s on most routes; homepage is image-bound (~98).

## Common cleanup either path benefits from

These are universal ICJIA-site cleanup items. Do them regardless of
which path you pick — they pay rent on either side.

- **Spotlight pre-render bug** — `creators/createSiteRoutes.js` may
  have spotlight routes commented out. Fix this; spotlight detail
  pages should generate.
- **`let myTocObj = {}` reactivity** — convert to `ref({...})` +
  `.value =` in catch-all and `[slug]` page templates.
- **Bio-card image dimensions** — explicit `width="175" height="175"`
  + `object-fit: cover` on bio-card headshots to eliminate CLS spikes.
- **Spotlight banner contrast** — the `#fe6f28` orange + white text
  fails WCAG AA. Darken to `#b34a14` for AA contrast (preserves brand
  feel).
- **Trailing-slash redirect** — eliminates 770–870 ms 301 penalty per
  directory-style link. Both Nuxt and Astro support this; configure
  per-framework.
- **Multiple icon fonts** — most ICJIA sites have 3+ icon fonts
  loaded simultaneously (`font-awesome`, `@fortawesome/fontawesome-free`,
  `@mdi/font`, `material-design-icons-iconfont`). Drop all but one;
  on Nuxt-side use `@nuxt/icon` Iconify (`i-mdi-*`), on Astro use
  inline SVG or icon set integrations.
- **AOS animate-on-scroll** — usually installed but inert (plugin
  commented out). Drop the package + `data-aos` attributes.

## Real numbers from the two paths (i2i)

| | Nuxt+Vuetify (P0 baseline) | Nuxt+Nuxt UI (v0.5.4) | Astro 6 |
|---|---:|---:|---:|
| Avg mobile Perf | 76 | 87 | 99 |
| Worst route Perf | 35–44 | 50–55 | 98 |
| Routes ≥ 92 (of 15) | 3 | 1 | 16 |
| A11y on every route | 100 | 100 | 100 |
| `astro build` / `nuxt generate` | 22 s | 22 s | **1.5–3 s** |
| `dist/` size | 119 MB | 119 MB | **44 KB** (migrated routes) |
| Netlify deploy total | ~2–3 min | ~2–3 min | **~17 s** |
| Lighthouse 100/100/100/100 | 0 routes | 0 routes | 7 routes |
| Repo footprint | full Nuxt source | full Nuxt source | `astro/` subdir, Nuxt archived under `astro/reference/` |

The Nuxt UI path **does** clear the Vuetify mobile-perf cliff
(76 → 87 average is real). It just doesn't reach 95+. The Astro path
does, structurally. Pick based on whether 87–94 vs. 95–100 matters
to your stakeholders.

## When to revisit this playbook

If a future ICJIA site introduces:

- **Authenticated content** (per-user data, login state): Astro static
  no longer fits. Move to Nuxt SSR or a different stack.
- **Real-time data** (live feeds, WebSocket updates): same.
- **Heavy Vue ecosystem dependencies** (Nuxt UI Pro, Vuetify Lab
  components in active use): re-score item 9. Hand-rolling these on
  Astro is real work.
- **An order-of-magnitude more routes** (>1000): re-score item 2.
  Astro's `astro build` time is linear; at 1000+ routes it stops
  being the obvious win.
