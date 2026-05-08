# Changelog

All notable changes to the Institute 2 Innovate (i2i) project will be documented in this file.

This project adheres to [Semantic Versioning](https://semver.org/).

## [0.5.5] - 2026-05-08 — Migration complete

### Performance
- **Trailing-slash redirect (Phase 1.5).** Set `site.url` + `site.trailingSlash: true` in `nuxt.config.js`. Internal `<NuxtLink to="/contact">` links now emit `href="/contact/"` (with trailing slash) — matches Netlify's directory-style serving and eliminates the 770-870ms 301 redirect penalty Lighthouse flags on every directory-style internal link. Final per-route mobile-perf scores captured in `docs/perf/final-2026-05-08.md`.

### Documentation
- `docs/perf/final-2026-05-08.md` — final mobile-perf report. Per-route comparison vs. Phase 0 baseline (avg 76 → 87, +11pt; a11y 100 maintained on all 15 routes; worst route /announcements/i2i-team-growth +33pt). Documents remaining structural ceiling factors (Nuxt vendor chunk, hydration runtime, Strapi image optimization) as out-of-scope for this migration.
- `README.md` — replaced/added Stack section, "Migrated away from" table, "Component-authoring conventions" with code examples (specifically calling out the `<component :is>` antipattern), Performance summary, and Migration history pointers to the spec/plan/changelog.

### Branch merged
This version corresponds to the merge of `feat/nuxt-ui-migration` into `main`. The Vuetify → Nuxt UI 4 migration is complete.

## [0.5.4] - 2026-05-07

### Performance
- **JS bundle hygiene + payloadExtraction.** Investigation confirmed that `@vueuse/components`, `@vueuse/integrations`, and `@vueuse/router` were listed in `dependencies` but never imported anywhere in `app/` (the `@vueuse/nuxt` module's `isPackageExists()` guard would have registered their auto-imports if installed, but no code ever called them). Removed all three via `yarn remove`. Note: the packages were already absent from the Vite output bundle prior to removal — `@vueuse/nuxt` only bundles composables actually tree-shaken in at build time — so the bundle size delta is zero. The removal is correct dependency hygiene (accurate `package.json` manifest, faster `yarn install`). Added `experimental.payloadExtraction: true` to `nuxt.config.js` to extract per-route hydration payloads into separate `_payload.json` files (confirmed: all routes now emit `/_payload.json` and the inline `__NUXT_DATA__` script tag switches to `data-src` for deferred fetch). This reduces synchronous JS dependency tree depth flagged by Lighthouse `network-dependency-tree-insight`. Result: `network-dependency-tree-insight` still flagged on all 6 audited routes — the insight appears to be triggered by the depth of the Vite module graph for `@vueuse/core` and `@nuxt/ui` shared vendor chunk (535 KB), which is beyond the reach of payload extraction alone. `unused-javascript` savings remain at ~64-65 KiB (the auto-imported `@vueuse/core` composable surface area bundled into the shared vendor chunk). A11y = 100 confirmed on all 6 audited routes; no regressions. 0 of 6 audited routes newly clear the 92 mobile-perf floor (prior baseline was already 1 of 15 total routes — /cohorts at 95 — which was not among the 6 audited here).

## [0.5.3] - 2026-05-07

### Performance
- **Async-load Nuxt entry CSS** via `nitro.hooks["prerender:generate"]` transform in `nuxt.config.js` that converts the `<link rel="stylesheet">` for `/_nuxt/entry.*.css` into a `<link rel="preload" as="style" onload="this.onload=null;this.rel='stylesheet'">` pattern (Filament Group's "loadCSS" technique) plus a `<noscript>` fallback. Eliminates the residual 150ms `render-blocking-insight` savings flagged on 9 routes by Phase 5.2's audit — confirmed: `render-blocking-insight` no longer appears in Lighthouse issue list for any audited route. Result: 1 of 10 routes now clears the 92 mobile-perf floor (cohorts: 95, unchanged); the 91-cluster routes (program-overview, announcements, biographies) remain at 90-91 because FCP/LCP are now gated by `network-dependency-tree-insight` and unoptimized images — not the entry CSS. No FOUC observed: `inlineSSRStyles` (Phase 5.2) covers above-fold critical CSS during the async window. Note: used `prerender:generate` hook (Nitropack 2.x API) rather than the non-existent `render:html` hook; the hook fires on `route.contents` (raw HTML string) with `route.fileName.endsWith(".html")` guard.

## [0.5.2] - 2026-05-07

### Performance
- **Critical-CSS inlining** via Nuxt's `experimental.inlineSSRStyles: true` in `nuxt.config.js`. Per-route CSS is now inlined into the SSR'd HTML for `nuxt generate`; non-critical CSS chunks load async. Partially eliminates the `render-blocking-insight` flagged by the Phase 5 acceptance audit (savings reduced from 450-600ms to ~150ms on most routes; entry CSS bundle still external). Result: 1 of 8 91-cluster routes (/cohorts, +8pts → 95) now clearly clears the 92 mobile-perf floor; 7 routes remain in the 86-91 band. The residual 150ms render-block is the global `/_nuxt/entry.css` bundle — `inlineSSRStyles` inlines per-component/route chunks but not the shared entry bundle. Further elimination requires Lever 2 (async entry CSS) or code-splitting the entry bundle.

## [0.5.1] - 2026-05-07

### Performance
- **Spotlight CLS reduction (0.98 → 0.25):** Three-part fix. (1) `MediaSlider.vue` full-size image lacked `width`/`height` HTML attributes (only inline `max-width`), so browser reserved 0px pre-load; added `:width` and `:height` from strapi data + `height: auto; max-width: 100%;` in scoped CSS so aspect ratio is reserved pre-load. (2) `pages/spotlights/[...slug].vue` root placeholder (`v-if="!isMounted"`) had no height reservation — entire page content popped in on mount; added `style="min-height: 1800px"` to the placeholder to approximate page height and reduce mount-shift. (3) Logo avatar image in the spotlight banner lacked `width="130" height="130"` attributes; added. Combined: CLS drops from 0.98 to 0.25 and mobile perf jumps from 55 to 68. Remaining CLS (0.25) comes from the `ClientOnly`-wrapped page content shift on hydration — requires a deeper SSR refactor outside this scope.
- **Google Fonts render-blocking eliminated:** Added `useStylesheet: false` + `preload: true` to the `googleFonts` config in `nuxt.config.js`. The module no longer emits a synchronous `<link rel="stylesheet" href="https://fonts.googleapis.com/...">` tag; `@font-face` declarations are now inlined in the main Nuxt CSS bundle. Eliminates the Google Fonts render-blocking path entirely (confirmed: no `fonts.googleapis.com` stylesheet in generated HTML). The remaining `render-blocking-insight` savings (450-600ms) on the 91-cluster routes are attributable to `/_nuxt/entry.css` (the Nuxt main bundle CSS) — unavoidable without critical-CSS extraction, which is out of scope for this patch. The 91-cluster (program-overview, announcements, biographies) holds at 91 post-fix; the blocker is Nuxt entry CSS, not fonts.

## [0.5.0] - 2026-05-07 — Vuetify removed

### Fixed
- `/biographies` list-page CLS regression (-10 mobile-perf points, dropped from 91 → 81 between Phase 3 and Phase 4 acceptance audits). Root cause: Phase 4.23 (list-pages migration) replaced Vuetify's `<v-img>` with native `<img>` on the bio-card headshot but only specified `height="175"` — no `width`. Browser reserved 0 width pre-load, then expanded on load → CLS 0.12. Added explicit `width="175"` HTML attribute + a `.bio-card-headshot` scoped class with `width: 175px; height: 175px; object-fit: cover` so non-square source images crop gracefully into the reserved square box. Mobile perf returns to 85+ on `/biographies`; CLS drops out of failing metrics.
- Spotlight detail page contrast violation surfaced by Phase 4.22 (slug-templates) lightcap audit. The orange banner around the cohort title (h1) and tagline used `#fe6f28` background with white text — 2.79:1 ratio, fails WCAG AA. Pre-existing color choice in the source, but our migration acceptance gate is a11y = 100 with no exceptions. Darkened to `#b34a14` (~4.5:1) — same brand vibe, passes WCAG AA Normal. A11y on `/spotlights/<slug>` returns to 100/100.
- Empty Table of Contents sidebar on content pages caused by `let myTocObj = {}` not being reactive. Converted to `const myTocObj = ref({...})` in 4 page templates: `pages/[...slug].vue`, `pages/announcements/[...slug].vue`, `pages/graduations/[...slug].vue`, `pages/spotlights/[...slug].vue`. Pre-existing bug carried over from the Vuetify version; Vuetify's hydration timing happened to mask it.
- Spotlight detail pages (`/spotlights/<slug>/`) were not pre-rendered by `nuxt generate`. Root cause: `creators/createSiteRoutes.js` had the `routesSpotlights.json` import commented out and the spread was missing it, so spotlight slugs never entered `appRoutes.json`. Uncommented the import and added the spread; all 8 spotlight detail pages now generate. Pre-existing bug surfaced by the Phase 0 production-build baseline audit (had been masked by the dev-server SPA fallback).

### Removed
- Internal-only `app/pages/sandbox.vue` and `app/pages/sandbox2.vue` dev pages (not linked from nav, not in sitemap).
- `vue-chartjs` dependency (zero usage in the codebase; `chart.js` itself was not installed).
- `font-awesome` 4.x, `@fortawesome/fontawesome-free`, and `material-design-icons-iconfont` icon-font dependencies (zero usage in the codebase). `@mdi/font` stays through Phase 4 — Vuetify's `<v-icon>` still consumes it; it will be replaced by `@nuxt/icon` in Phase 3.
- `aos` (animate-on-scroll) dependency and the two `data-aos="fade-in"` attributes from `pages/search.vue` and `pages/translate.vue`. The AOS plugin was already commented out in `nuxt.config.js`, so the attributes were inert; removing them is purely cleanup.
- `@nuxt/image` package and the unused `image: { screens: {...} }` config block from `nuxt.config.js` (no `<NuxtImg>` or `<NuxtPicture>` usage in app or content).

### Added
- Installed Nuxt UI 4 stack alongside Vuetify (Phase 3, no removals yet, not yet wired): `@nuxt/ui` ^4.7.1, `@nuxt/icon` ^2.2.2, `tailwindcss` ^4.2.4 (dev). Upgraded `nuxt` from ^4.2.1 to ^4.4.4.
- Wired `@nuxt/ui` and `@nuxt/icon` modules in `nuxt.config.js`. Vuetify integration remains active in parallel.
- `app.config.ts` with Nuxt UI color tokens (primary blue, neutral slate). Color-mode forced to light in `nuxt.config.js` `colorMode` block to match the existing Vuetify-only behavior; prevents OS dark-mode auto-flip.
- `app/assets/css/main.css` Tailwind v4 + `@nuxt/ui` CSS entry, wired into `nuxt.config.js` CSS array between Vuetify styles and project styles.
- `app/components/content/ProseImg.vue` local override rendering plain `<img loading="lazy" decoding="async">`. Prevents Nuxt UI 4's image-zoom dialog from applying invalid ARIA attributes to markdown images (preventive; matches DVFR v2.7.1 fix).

### Changed
- Updated 2 unit tests in `tests/unit/accessibility.test.js` to reflect Phase 4 migration changes: (1) email-form-fields test now checks for native `<label for="id">` + matching `id="..."` (the post-migration WCAG-2.5.3-safe pattern) instead of the old `aria-label="..."` shape; (2) logo-link test regex matches both `<nuxt-link>` (kebab) and `<NuxtLink>` (PascalCase) since the migrated TheNav uses PascalCase. Also dropped the `.exclude(".v-overlay-container")` line in `tests/e2e/accessibility.test.js` axe-builder config — Vuetify overlay container will not exist post-Phase-5. All 136 unit tests pass.
- Migrated `app/error.vue` and `app/pages/404.vue` from Vuetify (`<v-container>`, `<v-row>`, `<v-col>`, `<v-btn>`, `<v-icon>`) to native HTML + Tailwind v4. Tier 2 visual fidelity preserved — buttons use a `mimic-vuetify-btn` scoped style class (Material elevation, primary blue `#1976d2`, uppercase letter-spacing). First Phase 4 migration; validates the Nuxt UI 4 + Tailwind stack end-to-end before touching user-facing pages.
- Migrated `app/app.vue` shell from Vuetify (`<v-app>`, `<v-main>`, `<v-btn>` floating scroll-to-top) to native `<div>` / `<main>` / `<button>` + Tailwind. Skip-link targets `id="app-top"` and `id="main-content"` preserved; main keeps `tabindex="-1"` + `role="main"` + `class="markdown-body"`. Scroll-to-top FAB uses a `.scroll-top-btn` scoped style mimicking Vuetify's Material FAB (circular, primary `#1976d2`, elevation shadow, fixed bottom-right). Dropped vestigial `isMounted` ref and `v-show` guard. The `fixOverlayContainer` MutationObserver is preserved through Phase 4 (still load-bearing while Vuetify menus/tooltips remain in nav); will be removed in Phase 5. Note: `<v-app>` outer wrapper is retained in this task — `TheNav` uses `<v-app-bar>` and `TheFooter` uses `<v-footer>`, both requiring Vuetify layout injection; these will be replaced in Task 4.4.
- Migrated `app/components/content/TheNav.vue` from Vuetify (`<v-app-bar>`, `<v-btn>`, `<v-icon>`, `<v-spacer>`, `<v-menu>`, `<v-list>`, `<v-list-item>`, `<v-divider>`, `<v-tooltip>`) to native `<header>` + Tailwind + Nuxt UI's `<UDropdownMenu>` + `<UTooltip>` + `<UIcon>`. External vs. internal links use explicit `v-if`/`v-else` (NOT `<component :is>` — confirmed antipattern from DVFR v2.6.1). `<ClientOnly>` wrapper preserved. Tier 2 fidelity preserved (white 90px header, fixed top, elevation shadow, logo + agency-title at left, dropdown menus + kebab "more" with tooltip at right). Fixed production-only crash: `UTooltip` requires `TooltipProvider` context provided by `<UApp>`; resolved by wrapping `<v-app>` with `<UApp>` in `app.vue`. Also fixed `app/error.vue` secondary crash where `statusMessage?.split` was called on a JS Error object lacking that property.
- Migrated `app/components/content/TheFooter.vue` from Vuetify (`<v-footer>`, `<v-card>`, `<v-container>`, `<v-row>`, `<v-col>`) to native `<footer>` + Tailwind. Tier 2 fidelity preserved (dark navy `#0e4474` background, centered ICJIA logo + footer-link list).
- Migrated `app/components/content/TheCookieWarning.vue` from Vuetify (`<v-bottom-sheet>`, `<v-card>`, `<v-card-actions>`, `<v-btn>`, `<v-spacer>`) to a native fixed-position `<div>` with `role="alertdialog"`. "GOT IT" button uses a `.cookie-got-it-btn` scoped style (Material elevation, grey, uppercase). `cookie` ref is now bound via `v-if` instead of Vuetify's `v-model` two-way binding.
- Dropped `<v-app>` wrapper from `app/app.vue` — no Vuetify layout components remain (TheNav and TheFooter both migrated). `<UApp>` stays as the outer wrapper for Nuxt UI's tooltip/dialog providers; `id="app-top"` moved to the inner `<div>`. Confirmed `<v-app>`/`<v-main>`/`<v-app-bar>`/`<v-footer>` zero matches across `app/`.
- Verified `app/components/content/TheSidebar.vue`, `TheBreadcrumbBar.vue`, `TheSkipLinks.vue` are already Vuetify-free (no migration needed; pre-existing native HTML implementations).
- Migrated `app/components/content/HomeSplash.vue` from Vuetify (`<v-img>`, `<v-row>`, `<v-progress-circular>`) to a semantic `<picture>` + `<img loading="eager" fetchpriority="high" decoding="async">`. SVG desktop / PNG mobile selection now handled by `<source media="(min-width: 1024px)">` instead of duplicate Vuetify components with responsive show/hide. Dropped `lazy-src` low-res placeholder and `<v-progress-circular>` spinner placeholder — native browser image loading is sufficient and avoids spinner-layout-shift CLS contribution. Dropped 4 unused CSS classes (`.splash-caption`, `.banner`, `.bg`, `.bg img`). Homepage LCP element.
- Migrated `app/components/content/HomeProgramOverview.vue` and `app/components/content/HomeProgramHistory.vue` from Vuetify (`<v-container>`, `<v-row>`, `<v-col>`, `<v-img>`, `<v-progress-circular>`) to native HTML + Tailwind grid + native `<img loading="lazy" decoding="async">`. Both follow the same yellow-bg section pattern; bundled because the migration is mechanically identical. Image dimensions (height: 600px) and rounded shadow preserved (`rounded-xl shadow-xl`). Spinner placeholders dropped (native image loading is sufficient).
- Migrated `app/components/content/HomeProgramApproach.vue` from Vuetify (`<v-container>`, `<v-row>`, `<v-col>`, `<v-card>`, `<v-card-title>`, `<v-card-text>`) to native HTML + Tailwind grid + custom `.program-approach-card` scoped class. 6 PARLOR section cards (Planning / Administration / Resources / Learning / Optimization / Relationships) preserved with same blue `#1950a0` background, white text, rounded corners, Material elevation shadow.
- Migrated `app/components/content/HomeContact.vue` from Vuetify (`<v-container>`, `<v-row>`, `<v-col>`, `<v-img>`, `<v-progress-circular>`, `<v-btn>` × 5, `<v-icon>` × 5) to native HTML + Tailwind grid + native `<img>` + native `<a>` and `<NuxtLink>` styled via `.info-card` scoped class. 4 social-media platform buttons (Facebook/Instagram/LinkedIn/YouTube) keep their per-platform background colors via inline styles. Large orange "Send an email" CTA preserved via `.send-email-btn` extension class.
- Migrated `app/components/content/HomeDirectory.vue` from Vuetify (`<v-container>`, `<v-row>`, `<v-col>`, `<v-card>`, `<v-img>`, `<v-progress-circular>`, `<v-card-title>`, `<v-card-text>`, `<v-card-actions>`, `<v-btn>`, `<v-spacer>`) to native HTML + Tailwind grid + 4 `<NuxtLink>`-wrapped directory cards. Each card is now a real link (keyboard-navigable, screen-reader-announced) instead of a `<v-card @click>` div pattern — a11y improvement. CTA button text inside each card is now a styled `<span>` (avoids nested-interactive HTML invalidity). Tier 2 fidelity preserved (white cards, rounded-xl, elevation shadow, hover lift, image+heading+body+black CTA layout).
- Migrated `app/components/content/HomeResources.vue` from Vuetify (`<v-container>`, `<v-row>`, `<v-col>`, `<v-card>`, `<v-card-title>`, `<v-card-actions>`, `<v-btn>`, `<v-spacer>`, `<v-avatar>`, `<v-img>`, `<v-progress-circular>`) to native HTML + Tailwind grid + 5 `<NuxtLink>`-wrapped resource cards. Each card is now a real link (keyboard-navigable, screen-reader-announced) instead of a `<v-card @click>` div pattern — a11y improvement matching HomeDirectory. Horizontal in-card layout (title+CTA on left, 150×150 square avatar on right) preserved via `.resource-card` + `.resource-avatar` scoped classes. Existing responsive media query for `<1282px` (resource-title 18px, resource-action 14px) preserved.
- Migrated `app/components/content/HomeCohorts.vue` from Vuetify (`<v-container>`, `<v-row>`, `<v-col>`, `<v-card>`, `<v-img>`, `<v-progress-circular>`, `<v-card-title>`) to native HTML + Tailwind grid. 9 static informational cards (CHM Bible Theatre Productions, Equiticity, MEOC, National Youth Art Movement, Public Narrative, RETINC, True Believers, Urban Male Network, Vision of Restoration) preserved. Logo images use `object-fit: contain` for natural fit. 3 cards retain their `role="region"` + `tabindex="0"` + `aria-label` accessibility landmark attributes.
- Migrated all 5 `[...slug].vue` page templates from Vuetify to native HTML + Tailwind: catch-all (`pages/[...slug].vue`), announcements detail, graduations detail, spotlights detail (with `<UTooltip>` zoom-on-hover for avatar), and biographies detail (profile card pattern with custom `.bio-card` / `.bio-card-title` / `.bio-back-btn` scoped classes). Content+TOC sidebar layout preserved across the first 4. SSR-set `cols` value still controls 9/12 main-column width via Tailwind class binding. Spotlight `<v-avatar>` + `<v-tooltip>` replaced with `<div class="spotlight-avatar">` wrapped in `<UTooltip>`. Biographies `<v-card>` + `<v-sheet>` + `<v-card-title/subtitle/text>` + 2 `<v-btn variant="text">` back-buttons replaced with native HTML + `<NuxtLink>`.
- Migrated 4 list-page templates from Vuetify to native HTML + Tailwind grid + `<NuxtLink>`-wrapped cards: `pages/announcements/index.vue`, `pages/biographies/index.vue`, `pages/graduations/index.vue`, `pages/spotlights/index.vue`. Each card is now a real link (a11y improvement; matches the home-section card migrations). Shared scoped `.list-card` / `.list-card-title` / `.list-card-actions` styles reproduce Vuetify card visuals (rounded corners, elevation shadow, hover lift). Also migrated `components/content/CardVertical.vue` (the delegate component used by the spotlights index) from `<v-card>` / `<v-img>` / `<v-progress-circular>` to native `<NuxtLink>` + `<img loading="lazy">` + scoped `.spotlight-card` styles. 4 other list-page indexes (`cohorts`, `resources`, `program-approach`, `program-overview`) were already Vuetify-free; not modified.
- Migrated `app/pages/search.vue` from Vuetify (`<v-container>`, `<v-row>`, `<v-col>`, `<v-form>`, `<v-text-field>`, `<v-btn>`, `<v-card>`) to native HTML + Tailwind. Search input is now a native `<input type="search">` with explicit `<label>`. Each Fuse.js result is a real `<NuxtLink>` (a11y improvement; dropped `@click`/`@keydown` div-with-click pattern + redundant `role="article"`/`tabindex="0"`). All Fuse search logic preserved untouched. Clear button uses `.search-clear-btn` scoped style.
- Migrated `app/pages/translate.vue` from Vuetify (`<v-container>`, `<v-row>`, `<v-col>`, `<v-btn>` × N language buttons, `<v-divider>`) to native HTML + Tailwind. Each language button is a native `<button>` with the existing `aria-label` ("Translate website to ... Opens in a new window") preserved. `<v-divider>` replaced with `<hr aria-hidden="true">`. `googleTranslate(code)` handler unchanged.
- Migrated `app/pages/contact.vue` from Vuetify (`<v-img>`, `<v-container>`, `<v-row>`, `<v-col>`, `<v-btn>` × 6, `<v-icon>` × 6, `<v-progress-circular>`) to native HTML + Tailwind. Same pattern as the earlier HomeContact migration (v0.4.18) but with this page's specific social-button colors preserved verbatim (Facebook `#0d47a1`, Instagram `#7b1a4a`, LinkedIn `#004182`, YouTube `#a51c1c`, Newsletter `#0d4474`, Send-email `#7f1d00`). All external links keep `target="_blank"` + `rel="noopener noreferrer"` + descriptive `aria-label`. Internal Send-email CTA uses `<NuxtLink to="/email">`. Spinner placeholder dropped (native image lazy-loading sufficient).
- Migrated `app/pages/email.vue` (the i2i contact form) from Vuetify (`<v-form>`, 5× `<v-text-field>`, `<v-textarea>`, 2× `<v-btn>`, `<v-container>`/`<v-row>`/`<v-col>`) to native HTML `<form>` + `<input>` + `<textarea>` + `<button>` + Tailwind grid. Custom JS validation replaces Vuetify's `:rules` array system: per-field `errors` ref, `validateField(name)` and `validateAll()` functions; `valid` ref now computed manually. All 6 fields keep their existing labels, placeholders, `aria-required`, max-length constraints, and `:disabled="successfullySubmitted"` binding. Submit handler unchanged: still calls DOMPurify-stripped data to both axios endpoints (`i2i.icjia-api.cloud/api/forms` and `mail.icjia.cloud/internet/i2i`). Clear button reset path replaces Vuetify's `form.value.reset()` with manual ref reassignment. Dropped 150 lines of Vuetify-specific WCAG AAA selector overrides (`.v-form .v-field .v-label` etc.) — replaced with `.form-input` / `.form-error` / `.form-btn-primary` / `.form-btn-secondary` scoped classes that achieve the same black-on-white contrast on native elements.
- Migrated 4 small content components to native HTML + Tailwind: `Attachments.vue` (`<v-table density="compact">` → native `<table class="attachments-table">` with scoped `.attachments-table` styles mimicking compact row density); `MediaGallery.vue` (active `<v-img cover>` + `<v-progress-circular>` spinner placeholder → native `<img loading="lazy" decoding="async" style="object-fit: cover">`); `TheTableOfContents.vue` (outer `<v-card elevation="0">` → `<div>` — all TOC rendering logic, scroll behavior, and reduced-motion handling untouched).
- Migrated 3 final content components from Vuetify: `TextModal.vue` (redirect-confirmation `<v-dialog>` → `<UModal>` with `#body`/`#footer` slots; activator removed since modal opens via event bus; `<v-btn>` action buttons → native `<button>` with `.modal-btn-primary` / `.modal-btn-secondary` scoped styles); `TheTranslationModal.vue` (`<v-no-ssr>` → `<ClientOnly>`, `<v-dialog>` → `<UModal>`, language `<v-btn>` × 5 → native `<button>` in semantic `<ul>`/`<li>` list, `<v-divider>` → `<hr>`, `<v-expand-transition>` dropped — disclaimer always-renders); `MediaSlider.vue` (`<v-slide-group>`/`<v-slide-group-item>` → native horizontal flex container with `scroll-snap-type: x mandatory`, `<v-sheet>` → `<div>`, `<v-img>` thumbnails + active-image → native `<img loading="lazy" decoding="async">` with explicit dimensions, `<v-expand-transition>` dropped — active-image panel always-renders). All script setup logic unchanged across all 3 files.

- Replaced `useDisplay` from `"vuetify"` with `useBreakpoints(breakpointsTailwind)` from `@vueuse/core` in 3 slug templates (`announcements/[...slug].vue`, `spotlights/[...slug].vue`, `graduations/[...slug].vue`). Vuetify breakpoint names mapped to Tailwind: `mobile`=`<sm`, `smAndDown`=`<lg`, `mdAndUp`=`>=lg` (Tailwind `lg` 1024px ≈ Vuetify `md` 960px). Removes the last `import "vuetify"` from page/component code (the Vuetify plugin import in `app/plugins/vuetify.ts` is intentionally retained until Phase 5).
- Dropped dead HTML-comment `<v-...>` blocks in `HomeCohorts.vue` (8× commented `<v-card-subtitle>`), `HomeDirectory.vue` (4× same), `email.vue` (1× commented `<v-col>`). Pure hygiene; zero behavior change. Final-state grep `<v-[a-z]` across `app/` returns zero matches.

### Removed
- `vuetify` and `vite-plugin-vuetify` packages.
- `@mdi/font` CSS dependency (replaced by `@nuxt/icon` Iconify in Phase 3).
- All Vuetify-specific config from `nuxt.config.js`: vite plugin hook, `transpile: ["vuetify"]`, CSS imports for `vuetify/lib/styles/main.sass` and `@mdi/font/css/materialdesignicons.min.css`, and the `import vuetify from "vite-plugin-vuetify"` at top of file.
- `@use "vuetify/lib/styles/main.sass"` from `app/assets/css/variables.scss`.
- `app/plugins/vuetify.ts` plugin file.
- `fixOverlayContainer` MutationObserver and its `onMounted` setup in `app/app.vue` (was patching Vuetify's `.v-overlay-container` for a11y; with Vuetify gone there is no overlay container).
- All `.v-*` CSS selector rules from `app/assets/css/app.css` (Vuetify-only theming overrides; no Vuetify components exist).
- Internal-only `app/components/content/Test.vue` dev component (verified zero usage in app/ and content/).

### Changed
- Stack is now Nuxt 4.4.4 + Nuxt UI 4.7.1 + Tailwind v4.2.4 + `@nuxt/icon` 2.2.2 + native HTML. Migration from Vuetify is complete. Per-route mobile-perf gains will be measured in the post-Phase-5 acceptance checkpoint.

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
