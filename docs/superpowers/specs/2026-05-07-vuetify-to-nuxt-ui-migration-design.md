# i2i: Vuetify → Nuxt UI 4 migration — design

**Date:** 2026-05-07
**Branch:** `feat/nuxt-ui-migration` (off `main`)
**Playbook:** `/Volumes/satechi/webdev/icjia-dvfr-nuxt4` — DVFR migration completed 2026-05-07 in 28 commits across 5 phases (v2.5.18 → v2.7.0, hotfix v2.7.1). The DVFR `CHANGELOG.md` is the canonical reference for each phase, each commit, each pitfall.

## Goal

Replace Vuetify with Nuxt UI 4 + Tailwind v4 + native HTML to recover mobile Lighthouse performance. A11y must remain 100 (perfect score). Mobile performance target band 92–98 on every public route.

DVFR went from mobile Perf 64–65 → 87–99 by replacing the same stack. i2i is the same profile (Nuxt 4 + Vuetify, static-generated, Netlify, similar component shape) and is expected to land in roughly the same range.

## Acceptance criteria

- **A11y = 100 on every public route at every checkpoint** (hard gate, never negotiable)
- **Mobile Lighthouse Performance ≥ 92 on every route in the acceptance set at Phase 5 acceptance**, with optimal band 92–98. *Acceptance set* = the 10 baseline routes + one of each `[slug].vue` template (see "Per-phase checkpoint" below). Other routes (e.g. error/404) must not regress below baseline but are not held to the 92 floor.
- **Build clean** — `yarn generate` completes with no errors, no Vuetify references
- **Tier 2 visual fidelity** — site owner recognizes the site; brand identity + component shapes evoking the Vuetify-rendered original. Preserve sizing, spacing, padding, border-radius, colors, shadows. Skip "improvements" (flatter design, sharper corners, different color palette) — those are not asked for. Per-commit `viewcap` and per-phase user review enforce this.
- **No regressions in SEO or best-practices scores** vs. Phase 0 baseline

## Scope

### In scope (5 phases + i2i cleanup)

Phases inherit DVFR's numbering (no Phase 2 — DVFR skipped it; Phase 1.5 is the trailing-slash polish that DVFR slotted between Phase 5 and the merge). Execution order is the row order in the table below.

| Phase | What happens | DVFR reference |
|---|---|---|
| **0** | Capture mobile-emulated Lighthouse baseline on 10 routes; write `docs/perf/baseline-2026-05-07.md` | New for i2i |
| **1** | Bloat removal: drop `aos`, the icon-font stack (`font-awesome` 4.x, `@fortawesome/fontawesome-free`, `material-design-icons-iconfont`, `@mdi/font`), `@nuxt/image`, `vue-chartjs`. Fix the 4 `let myTocObj = {}` reactivity bugs. Drop dead `isMounted` guards. Clean `console.log` noise. Delete `app/pages/sandbox.vue` and `sandbox2.vue` | DVFR v2.5.18–2.5.20 |
| **3** | Install `@nuxt/ui@^4` + `tailwindcss@^4` + `@nuxt/icon` *alongside* Vuetify (no removal yet). Wire `app.config.ts`, `assets/css/main.css`, `nuxt.config.js` modules. Disable Nuxt UI dark-mode auto-detect. Add `components/content/ProseImg.vue` override (preventive) | DVFR v2.5.21–2.5.24 |
| **4** | Component-by-component migration in this order: `error.vue` + `pages/404.vue` → `app.vue` shell → `TheNav` → `TheSidebar`/`TheFooter`/`TheBreadcrumbBar`/`TheCookieWarning`/`TheSkipLinks` → home components (`HomeSplash`, `HomeDirectory`, `HomeProgramOverview`, `HomeProgramApproach`, `HomeProgramHistory`, `HomeCohorts`, `HomeResources`, `HomeContact`) → catch-all + `[slug]` page templates (4 files; reactivity fix applied here if not in Phase 1) → list/index pages → standalone pages (`contact.vue`, `email.vue`, `search.vue`, `translate.vue`) → content components (`Card*`, `Attachments`, `ImageSingle`, `MediaGallery`, `MediaSlider`, `TextModal`, `Query`, `TheTableOfContents`, `TheLoader`, `ThePageLoader`, `TheTranslationModal`). Tier 2 fidelity throughout | DVFR v2.5.25–2.5.39 |
| **5** | Drop `vuetify`, `vite-plugin-vuetify` from package.json; remove the `transpile: ["vuetify"]` and the vite hook in `nuxt.config.js`; remove the `vuetify/lib/styles/main.sass` import. Final grep for `<v-` and `vuetify` references — must be zero before commit. Verify `yarn build && yarn generate` clean | DVFR v2.6.0 |
| **1.5** | Trailing-slash redirect — `trailingSlash: true` in site + sitemap config. Eliminates 770–870 ms 301 penalty on directory-style routes | DVFR v2.7.0 |

### Out of scope

- Translation modal logic changes (visual migration only)
- Search rebuild (visual migration only; `fuse.js` stays)
- Plausible / GTag config
- Content / markdown copy changes
- Route or URL changes (other than trailing-slash redirect)
- Sandbox feature work (sandbox pages are deleted)
- Refactoring of build-time creator scripts in `creators/`
- API or backend changes

## Architecture (final state)

**Stack (pinned versions, latest at 2026-05-07):**
- `nuxt@^4.4.4` — upgrade from current `^4.2.1`
- Vue 3 (unchanged, follows Nuxt)
- `@nuxt/ui@^4.7.1` — UI primitives (replaces Vuetify)
- `tailwindcss@^4.2.4` — utility-first CSS (replaces Vuetify utility classes + scoped SCSS)
- `@nuxt/icon@^2.2.2` — Iconify-backed icon set (replaces 4 separate icon fonts)
- `@nuxt/content` (currently `^2.13.4`; bump only if peer-dep conflicts surface)
- Native HTML / semantic elements wherever Nuxt UI doesn't add value

**Other dependency adjustments (Phase 3, only as needed):** any package whose peer requirements conflict with Nuxt 4.4.4 or Nuxt UI 4.7.1 gets upgraded to the minimum compatible version. Adjustments are recorded per-commit in the CHANGELOG.

**Removed:**
- `vuetify`, `vite-plugin-vuetify`
- `@mdi/font`, `font-awesome` 4.x, `@fortawesome/fontawesome-free`, `material-design-icons-iconfont`
- `aos` (animate-on-scroll)
- `@nuxt/image` (DVFR removed for IPX proxy issues on static hosting)
- `vue-chartjs` (unused dead dep)
- `material-design-icons-iconfont` if separately listed

**Component-authoring conventions (enforced post-migration):**
- Buttons: `<UButton>` for actionable, `<NuxtLink>` for navigation. **Never** `<component :is="…">` with a string component name — confirmed antipattern from DVFR v2.6.1 dead-nav regression.
- Icons: `<UIcon name="i-mdi-…">` (Iconify MDI set). Existing `mdi-*` names rename mechanically to `i-mdi-*`.
- Closed drawers: `inert` attribute, **not** `aria-hidden`.
- Markdown images: served via local `components/content/ProseImg.vue` override that renders a plain `<img loading="lazy" decoding="async">`. Nuxt UI 4's default `ProseImg` wraps in a Reka UI `DialogTrigger` with invalid ARIA on `<img>`.
- Reactive objects in `onMounted`: `const x = ref({...}); x.value = …` — never `let x = {}; x = …`.
- No `isMounted` SSR guards unless there is a verified hydration mismatch.

## Data flow

No data flow changes. Build-time creators in `creators/` continue to generate `app/assets/json/*.json` and `src/searchIndex.json`. Pages read those JSONs at SSR/SSG time. Markdown content continues to flow through `@nuxt/content`.

## Per-commit verification

1. Edit files
2. Visual check on `localhost:8000` (dev server)
3. `viewcap` screenshot of touched page(s) — before/after
4. `lightcap run_a11y` quick run on touched routes — must stay 100
5. Bump patch version in `package.json`
6. Add CHANGELOG entry under today's date (consolidate same-day entries per standing policy)
7. Commit (no co-author trailer)

## Per-phase checkpoint

1. **Mobile-emulated** `lightcap run_audit` on the 10 baseline routes:
   - `/`
   - `/program-overview`
   - `/program-approach`
   - `/cohorts`
   - `/resources`
   - `/announcements`
   - `/biographies`
   - `/spotlights`
   - `/contact`
   - `/search`
   - Plus one of each `[slug].vue` template: `/announcements/<slug>`, `/biographies/<slug>`, `/graduations/<slug>`, `/spotlights/<slug>`, plus a markdown content page like `/privacy` or `/about`
2. `yarn build && yarn generate` — must complete clean
3. Stop, summarize what landed in the phase, hand back to user
4. User runs `git push origin feat/nuxt-ui-migration` (and `netlify link` once if not yet linked)
5. Netlify auto-builds preview from the branch
6. User reviews preview URL → tells me to proceed or adjust
7. Phase only marked complete after user go-ahead

## Pitfall watch list (from DVFR memory)

| Pitfall | Where | Fix |
|---|---|---|
| `let myTocObj = {}` reassigned in `onMounted` does not trigger reactivity | `app/pages/[...slug].vue`, `app/pages/announcements/[...slug].vue`, `app/pages/graduations/[...slug].vue`, `app/pages/spotlights/[...slug].vue` (verified 2026-05-07) | `const myTocObj = ref({title:"", searchDepth:2, depth:2, links:[]})` + `myTocObj.value = ...` |
| Nuxt UI 4 `ProseImg` wraps markdown `<img>` in dialog trigger with invalid ARIA on img | All routes rendered via `@nuxt/content` markdown | Local override at `app/components/content/ProseImg.vue` rendering plain `<img>` |
| Dark-mode auto-detection from Nuxt UI flips colors on user systems | Site-wide post-Phase-3 install | `app.config.ts` → disable color-mode auto / force light |
| Tailwind utility-class collisions with Vuetify utility classes during Phase 3–4 (both libs loaded) | Layout components | Expected dip in perf during overlap; Phase 5 removal resolves |
| `<component :is="'NuxtLink'">` does not resolve at runtime in production | `TheNav`, anywhere using dynamic component switch between `<a>` and `<NuxtLink>` | Explicit `v-if` / `v-else` branch |
| `aria-hidden` on closed drawers blocks focus management; `inert` is correct | Mobile drawer in `TheNav` / `TheSidebar` | Use `inert` attribute |
| `isMounted` guards become vestigial after migration and add CLS | `app.vue`, home components, page templates | Drop them when removing Vuetify |
| Build breaks at Phase 5 due to leftover `<v-*>` references | All migrated files | Final grep for `<v-` and `vuetify` before Phase 5 commit; CI enforces zero matches |

## Risk register

| Risk | Likelihood | Mitigation |
|---|---|---|
| A11y score drops below 100 mid-phase | Medium | Hard stop on offending commit; fix or revert before continuing |
| Mobile perf below target band (92–98) at Phase 5 acceptance | Medium | Block merge; per-route investigation; common cause = leftover Vuetify util classes / unused imports |
| Tier 2 visual fidelity slipped, user does not recognize site | Low | Per-commit `viewcap` screenshots + per-phase user preview review |
| Netlify preview build fails on branch | Low | `main` is unaffected; roll back the breaking commit on the branch |
| `@nuxt/content` ProseImg invalid ARIA | High (default behavior) | Override component installed in Phase 3 (preventive, not reactive) |
| Phase 4 takes longer than budgeted | Medium | DVFR took 6 h with debugging; expect 4–8 h for i2i; checkpoint per-phase contains drift |
| Component without clear Nuxt UI / native equivalent | Low | Per the DVFR playbook + native HTML; Tier 2 fidelity allows shape evolution |

## Final docs deliverables

- `docs/perf/baseline-2026-05-07.md` — Phase 0 mobile-perf snapshot (10 routes)
- `docs/perf/final-2026-05-07.md` — Phase 5 + 1.5 final mobile-perf snapshot, before/after table, per-route delta
- `CHANGELOG.md` — every commit gets an entry, grouped under today's date per standing policy
- `README.md` — short post-migration update describing the new stack (Nuxt UI 4 + Tailwind v4 + native HTML), what was removed, and the perf result. Mirroring DVFR's README rewrite at v2.7.0.

## Decisions taken (for the record)

| Decision | Choice | Rationale |
|---|---|---|
| Migration replay scope | Same 5 phases as DVFR + i2i cleanup | User confirmed; DVFR is verified playbook |
| Cadence | Pause after each phase for Netlify preview review | Lower risk; user explicitly chose this |
| Branch | `feat/nuxt-ui-migration` off `main` | User instruction; matches DVFR branch naming |
| Sandbox pages | Delete in Phase 1 | User confirmed; recover from git if needed |
| `vue-chartjs` | Delete in Phase 1 | Verified zero usage; `chart.js` itself never installed |
| Icon target | `@nuxt/icon` (Iconify) with `i-mdi-*` names | Matches DVFR; smallest payload |
| Co-author trailer | None | Standing user preference |
| Version + CHANGELOG | Bump patch + entry per commit, grouped by date | Standing user preference |
