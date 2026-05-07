# Vuetify → Nuxt UI 4 Migration Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace Vuetify with Nuxt UI 4 + Tailwind v4 + native HTML on the i2i.illinois.gov site, recover mobile Lighthouse performance to the 92–98 band, and keep accessibility at a perfect 100 throughout.

**Architecture:** Replays the DVFR (icjia-dvfr-nuxt4) playbook on i2i across five phases on a single feature branch (`feat/nuxt-ui-migration`). Each phase ends in a Netlify-preview checkpoint where the user reviews before the next phase begins. Tier 2 visual fidelity preserved (site owner recognizes the site; component shapes evoke Vuetify, not redesigned).

**Tech Stack:**
- `nuxt@^4.4.4` (upgrade from `^4.2.1`)
- `@nuxt/ui@^4.7.1`
- `tailwindcss@^4.2.4`
- `@nuxt/icon@^2.2.2`
- `@nuxt/content` (current `^2.13.4`, bump only on peer-dep conflict)
- Native HTML / semantic elements where Nuxt UI doesn't add value

---

## Reference: DVFR playbook

The complete reference sits at `/Volumes/satechi/webdev/icjia-dvfr-nuxt4/CHANGELOG.md`. Versions v2.5.18 → v2.7.1 cover the entire migration in 28 commits over 5 phases. When in doubt about a Nuxt UI / Tailwind / Vuetify pattern, check the DVFR commit/file that established it.

## Reference: working environment

- **Branch:** `feat/nuxt-ui-migration` (created off `main`, do not merge to `main` until acceptance)
- **Dev server:** already running on `http://localhost:8000` (started by the user) — used for development and per-commit a11y/visual checks
- **Production-build server:** for **all baseline and per-phase Lighthouse perf audits**, run `yarn generate` then serve `dist/` on a non-conflicting port (e.g. `npx serve dist -l 8001 --no-clipboard`). Lighthouse perf only correlates with real users when measured against the same build Netlify serves. Dev-build perf numbers are deflated by ~50–60 points and are not meaningful as a target. (A11y scores are stable across builds — per-commit `lightcap run_a11y` against the dev server is fine.)
- **Package manager:** `yarn` (not npm) — `yarn add`, `yarn remove`
- **Repo root:** `/Volumes/satechi/webdev/icjia-i2i-v2-2024`
- **Existing tests:** vitest unit (`tests/unit/`) + playwright e2e (`tests/e2e/`) — must continue to pass; if a test references Vuetify-specific markup, update the test as part of the relevant component task

## Reference: per-commit verification ritual

Every commit in this plan ends with:

1. Visual sanity check at `localhost:8000` (or affected route)
2. `viewcap` screenshot of the page(s) the commit touched (skip for pure-config / pure-deps commits)
3. `lightcap` quick a11y run on the touched route — a11y must stay 100
4. Bump patch version in `package.json`
5. Add a CHANGELOG entry under `## [version] - 2026-05-07`, consolidating with any earlier same-day entries
6. `git add` only the files relevant to this commit; commit with no co-author trailer

## Reference: per-phase checkpoint ritual

End of each phase:

1. `yarn generate` — produces the static SSG output in `dist/`. Must complete clean.
2. Serve the build: `npx serve dist -l 8001 --no-clipboard` (in the background or a separate terminal). This is what we audit — the production-equivalent build, matching what Netlify serves.
3. Mobile-emulated `lightcap run_audit` against `http://localhost:8001` on the acceptance set:
   - `/`, `/program-overview`, `/program-approach`, `/cohorts`, `/resources`, `/announcements`, `/biographies`, `/spotlights`, `/contact`, `/search`
   - One of each `[slug]` template: `/announcements/<slug>`, `/biographies/<slug>`, `/graduations/<slug>`, `/spotlights/<slug>`, plus a markdown content page
4. Run `yarn test` (vitest unit) and verify pass
5. Stop the static server (`npx serve` process)
6. Hand control back to the user with a summary; user pushes branch and reviews Netlify preview
7. Wait for user's "proceed" before starting the next phase

---

## File structure

### Files created during this plan

| File | Phase | Purpose |
|---|---|---|
| `docs/perf/baseline-2026-05-07.md` | 0 | Phase-0 mobile-perf snapshot |
| `app.config.ts` | 3 | Nuxt UI runtime config (color mode, theme tokens) |
| `app/assets/css/main.css` | 3 | Tailwind v4 entry + project tokens |
| `app/components/content/ProseImg.vue` | 3 | Override Nuxt UI 4's image-zoom-dialog ProseImg |
| `docs/perf/final-2026-05-07.md` | end | Final mobile-perf snapshot, before/after delta |

### Files modified during this plan

| File | Phase(s) | Purpose |
|---|---|---|
| `package.json` | 1, 3, 5 | Drop bloat deps; add Nuxt UI stack; remove Vuetify; bump version each commit |
| `nuxt.config.js` | 3, 5, 1.5 | Add Nuxt UI / icon / Tailwind modules; remove Vuetify css/transpile/vite hook; add `trailingSlash` |
| `app/app.vue` | 1, 4 | Drop dead `isMounted` guards; migrate `<v-app>`/`<v-main>`/`<v-btn>` shell |
| `app/error.vue` | 4 | Migrate `<v-container>`/`<v-row>`/`<v-col>`/`<v-btn>` to native + Tailwind |
| `app/pages/404.vue` | 4 | Migrate to native + Tailwind |
| `app/pages/[...slug].vue` | 1, 4 | Convert `let myTocObj = {}` to `ref({...})`; migrate Vuetify to native/Nuxt UI |
| `app/pages/announcements/[...slug].vue` | 1, 4 | Same `myTocObj` fix; migrate |
| `app/pages/graduations/[...slug].vue` | 1, 4 | Same `myTocObj` fix; migrate |
| `app/pages/spotlights/[...slug].vue` | 1, 4 | Same `myTocObj` fix; migrate |
| `app/pages/sandbox.vue`, `app/pages/sandbox2.vue` | 1 | Delete |
| `app/components/content/Home*.vue` (8 files) | 4 | Migrate Vuetify components |
| `app/components/content/The*.vue` (~12 files) | 4 | Migrate layout/nav/footer/cookie/etc. |
| `app/components/content/Card*.vue`, `ImageSingle.vue`, `MediaGallery.vue`, `MediaSlider.vue`, `Attachments.vue`, `TextModal.vue`, `Query.vue`, `Debug.vue`, `Test.vue` | 4 | Migrate content components |
| `app/pages/contact.vue`, `email.vue`, `search.vue`, `translate.vue` | 4 | Migrate standalone pages |
| `app/pages/cohorts/`, `resources/`, `announcements/`, `biographies/`, `graduations/`, `spotlights/`, `program-approach/`, `program-overview/` index pages | 4 | Migrate list pages |
| `CHANGELOG.md` | every commit | Add per-version entry under today's date |
| `tests/unit/*.test.js`, `tests/e2e/*.test.js` | 4–5 (as needed) | Update tests that assert Vuetify-specific markup |
| `README.md` | end | Document the new stack and migration outcome |

---

## Phase 0: Baseline

**Goal:** Capture the current mobile-emulated Lighthouse scores so we have a comparison for every later phase.

### Task 0.1: Capture mobile baseline on the acceptance set

**Files:**
- Create or replace: `docs/perf/baseline-2026-05-07.md`

- [ ] **Step 1: Build the production output and start a static server**

Run: `yarn generate`
Expected: builds successfully, populates `dist/`.

Then start a static server on port 8001 (the dev server is on 8000):
```bash
npx serve dist -l 8001 --no-clipboard
```
Run this in the background (or a separate terminal); leave it running through the audit.

Verify it's serving: `curl -sI http://localhost:8001/ | head -3` should show `HTTP/1.1 200 OK`.

- [ ] **Step 2: Run mobile lightcap audit on each baseline route**

For each route in the acceptance set, run a mobile-emulated `lightcap run_audit` against `http://localhost:8001<route>` (NOT 8000) and record Performance, Accessibility, Best Practices, SEO scores. Routes:

```
/
/program-overview
/program-approach
/cohorts
/resources
/announcements
/biographies
/spotlights
/contact
/search
```

Plus one slug template each — pick the first item from each list page:
```
/announcements/<first-slug>
/biographies/<first-slug>
/graduations/<first-slug>
/spotlights/<first-slug>
```

Plus one markdown catch-all page (try `/privacy`; if 404, try `/about`; if neither exists, pick any link from the footer that isn't already in the set above).

- [ ] **Step 3: Investigate spotlight slug routing during the audit**

While running the audit, confirm the spotlight detail URL (`/spotlights/<first-slug>`) actually renders the spotlight content (not the 404 page) when served from the production build at `localhost:8001`. If it still 404s in the production build, note it — but do not stop the audit. Lighthouse scores in the report should reflect the actual page that lightcap loaded; if it 404'd, mark the row clearly (e.g., `/spotlights/<slug> (→ 404)`).

- [ ] **Step 4: Write the baseline report**

Create or overwrite `docs/perf/baseline-2026-05-07.md` with this structure:

```markdown
# i2i — Phase 0 mobile-perf baseline

**Captured:** 2026-05-07 (on `feat/nuxt-ui-migration`, branched from `main` at v0.4.4)
**Tool:** `lightcap run_audit`, mobile emulation, **production build** (`yarn generate` output served via `npx serve dist -l 8001`).
**Purpose:** Comparison baseline for the Vuetify → Nuxt UI 4 migration. All later checkpoints + the final acceptance audit will use the same methodology.

## Scores

| Route | Perf | A11y | BP | SEO |
|---|---:|---:|---:|---:|
| / | <num> | <num> | <num> | <num> |
| /program-overview | … | … | … | … |
| /program-approach | … | … | … | … |
| /cohorts | … | … | … | … |
| /resources | … | … | … | … |
| /announcements | … | … | … | … |
| /biographies | … | … | … | … |
| /spotlights | … | … | … | … |
| /contact | … | … | … | … |
| /search | … | … | … | … |
| /announcements/<slug> | … | … | … | … |
| /biographies/<slug> | … | … | … | … |
| /graduations/<slug> | … | … | … | … |
| /spotlights/<slug> | … | … | … | … |
| <catchall route> | … | … | … | … |

## Notes
- Any route below 90 mobile perf is the strongest migration target.
- Any route already above 95 mobile perf must not regress at acceptance.
- Worst LCP / CLS / TBT contributors per Lighthouse: <free text>
```

Fill all `<num>` values from the lightcap runs. Replace `<slug>` placeholders with actual slugs and `<catchall route>` with the actual route used. If the spotlight detail page 404'd in the production build, note that in the row and in the Notes section.

- [ ] **Step 5: Stop the static server**

Stop `npx serve` (background process or separate terminal). Do not leave it running across phases.

- [ ] **Step 6: Commit the baseline (no version bump — docs only)**

```bash
git add docs/perf/baseline-2026-05-07.md
git commit -m "docs: redo Phase 0 baseline against production build"
```

(If a previous dev-build baseline commit exists on this branch, this commit naturally supersedes it. Do not amend; create a new commit.)

- [ ] **Step 7: Phase 0 checkpoint**

Summarize the baseline numbers to the user (worst route, best route, average mobile perf), then say "Phase 0 done. Ready to push the branch for the first Netlify preview, or shall I continue into Phase 1 first?"

---

## Phase 1: Bloat removal

**Goal:** Drop dependencies the site doesn't need, fix the four `myTocObj` reactivity bugs, delete sandbox pages, clean console noise, fix the pre-existing spotlight pre-render bug surfaced by Phase 0. Phase 1 is value on day one — it should slightly improve mobile perf even before Nuxt UI lands.

### Task 1.0: Fix spotlight slug pre-render

Surfaced by Phase 0: `/spotlights/<slug>` returns HTTP 404 from the production build. Root cause confirmed: `creators/createSiteRoutes.js` has the spotlight import commented out, and the spread is missing it — so spotlight detail routes never enter `appRoutes.json` and `nuxt generate` never pre-renders them. The 8 spotlight markdown files in `content/spotlights/` are already generating `app/assets/json/routesSpotlights.json` correctly via `createMarkdownSpotlights.js`; the bug is just the missing merge.

**Files:**
- Modify: `creators/createSiteRoutes.js`
- Regenerate (do not hand-edit): `app/assets/json/appRoutes.json`, `public/appRoutes.json`

- [ ] **Step 1: Verify the bug exists as described**

```bash
grep -n "spotlight" creators/createSiteRoutes.js
```

Expected: line ~6 shows `// const spotlightRoutes = require("../app/assets/json/routesSpotlights.json");` (commented out). The spread at lines ~19–26 has `...pageRoutes, ...bioRoutes, ...gradRoutes, ...announcementRoutes, ...myManualRoutes` but no `...spotlightRoutes`.

- [ ] **Step 2: Uncomment the import and add to the spread**

Edit `creators/createSiteRoutes.js`:

Change:
```js
// const spotlightRoutes = require("../app/assets/json/routesSpotlights.json");
```
To:
```js
const spotlightRoutes = require("../app/assets/json/routesSpotlights.json");
```

In the `appRoutes` `Set` spread, add `...spotlightRoutes,` so it becomes:
```js
const appRoutes = Array.from(
  new Set([
    ...pageRoutes,
    ...bioRoutes,
    ...gradRoutes,
    ...spotlightRoutes,
    ...announcementRoutes,
    ...myManualRoutes,
  ])
);
```

- [ ] **Step 3: Regenerate routes**

```bash
yarn create:routes
```

This runs `createSiteRoutes.js`, which writes `public/appRoutes.json`. Then verify the spotlight slugs are in:

```bash
grep -c "/spotlights/" app/assets/json/appRoutes.json public/appRoutes.json
```

Expected: counts ≥ 8 in both files (8 spotlight detail URLs). If `app/assets/json/appRoutes.json` isn't updated, run `yarn scripts:dev` to regenerate the full set.

- [ ] **Step 4: Build and verify the slug page generates**

```bash
yarn generate
ls .output/public/spotlights/ | head -10
```

Expected: directories like `chm-bible-theatre-productions/`, `equiticity/`, etc. Each containing an `index.html`.

- [ ] **Step 5: Quick a11y audit on a spotlight detail page**

Start the static server: `npx serve .output/public -l 8001 --no-clipboard` (background).
Run mobile `lightcap run_a11y` against `http://localhost:8001/spotlights/chm-bible-theatre-productions`. A11y must be 100. (Perf is not a per-commit gate.)
Stop the static server.

- [ ] **Step 6: Bump version and update CHANGELOG**

`package.json`: `0.4.4` → `0.4.5`.

`CHANGELOG.md` — insert above the existing `## [0.4.4]` block:

```markdown
## [0.4.5] - 2026-05-07

### Fixed
- Spotlight detail pages (`/spotlights/<slug>/`) were not pre-rendered by `nuxt generate`. Root cause: `creators/createSiteRoutes.js` had the `routesSpotlights.json` import commented out and the spread was missing it, so spotlight slugs never entered `appRoutes.json`. Uncommented the import and added the spread; all 8 spotlight detail pages now generate. Pre-existing bug surfaced by the Phase 0 production-build baseline audit (had been masked by the dev-server SPA fallback).

```

- [ ] **Step 7: Commit**

```bash
git add creators/createSiteRoutes.js app/assets/json/appRoutes.json public/appRoutes.json package.json CHANGELOG.md
git commit -m "fix: pre-render spotlight detail pages (v0.4.5)"
```

If `app/assets/json/appRoutes.json` was already in the working tree as one of the 7 pre-existing JSON churn files, only the `public/appRoutes.json` change is genuinely new. Stage whatever is genuinely the spotlight-fix delta; do NOT include unrelated build-script churn (e.g. `biographies.json`, `manual.json`, `routesBiographies.json`, `siteMeta.json`, `searchIndex.json`) in this commit.

### Task 1.1: Delete sandbox pages

**Files:**
- Delete: `app/pages/sandbox.vue`
- Delete: `app/pages/sandbox2.vue`

- [ ] **Step 1: Verify no internal links to sandbox**

Run: `grep -rn "/sandbox" app/ content/ --include='*.vue' --include='*.md' --include='*.js'`
Expected: zero matches (or only matches inside the sandbox files themselves).

If there are external references, list them to the user before deleting.

- [ ] **Step 2: Delete the files**

```bash
git rm app/pages/sandbox.vue app/pages/sandbox2.vue
```

- [ ] **Step 3: Run dev server check**

Visit `http://localhost:8000/` — should still load. The dev server hot-reloads on file delete.

Visit `http://localhost:8000/sandbox` — should 404.

- [ ] **Step 4: Bump version and update CHANGELOG**

Edit `package.json`:
- `"version": "0.4.4"` → `"version": "0.4.5"`

Edit `CHANGELOG.md` — insert a new entry above the existing `## [0.4.4]` block:

```markdown
## [0.4.5] - 2026-05-07

### Removed
- Internal-only `app/pages/sandbox.vue` and `app/pages/sandbox2.vue` dev pages (not linked from nav, not in sitemap).

```

- [ ] **Step 5: Commit**

```bash
git add app/pages/sandbox.vue app/pages/sandbox2.vue package.json CHANGELOG.md
git commit -m "chore: remove internal sandbox pages (v0.4.5)"
```

(`git add` on deleted files records the removal; `git rm` in the previous step did this already, so this command will only stage `package.json` and `CHANGELOG.md`. That's fine.)

### Task 1.2: Drop `vue-chartjs` (unused)

**Files:**
- Modify: `package.json`

- [ ] **Step 1: Re-confirm zero usage**

Run: `grep -rn "vue-chartjs\|chart.js\|chartjs" app/ content/ scripts/ creators/ --include='*.vue' --include='*.js' --include='*.ts' --include='*.json' | grep -v package.json`
Expected: zero matches.

- [ ] **Step 2: Remove the dep**

```bash
yarn remove vue-chartjs
```

This auto-edits `package.json` and `yarn.lock`.

- [ ] **Step 3: Verify dev server still serves**

Visit `http://localhost:8000/` — should load. Open the browser console — no errors related to chartjs.

- [ ] **Step 4: Bump version and update CHANGELOG**

Edit `package.json`: `"0.4.5"` → `"0.4.6"`.

Edit `CHANGELOG.md` — consolidate with the existing `## [0.4.5] - 2026-05-07` block by renaming it to `## [0.4.6] - 2026-05-07` and adding the new entry under `### Removed`:

```markdown
## [0.4.6] - 2026-05-07

### Removed
- Internal-only `app/pages/sandbox.vue` and `app/pages/sandbox2.vue` dev pages.
- `vue-chartjs` dependency (zero usage in the codebase; `chart.js` itself was not installed).
```

- [ ] **Step 5: Commit**

```bash
git add package.json yarn.lock CHANGELOG.md
git commit -m "chore: drop unused vue-chartjs dep (v0.4.6)"
```

### Task 1.3: Drop AOS (animate-on-scroll)

**Files:**
- Modify: `package.json`
- Possibly modify: `app/plugins/aos.*` if it exists
- Possibly modify: components using `data-aos` attributes

- [ ] **Step 1: Find AOS usage**

Run: `grep -rn "aos\|data-aos" app/ --include='*.vue' --include='*.js' --include='*.ts'`

Record every file that imports `aos`, registers an AOS plugin, or uses `data-aos="..."` attributes.

- [ ] **Step 2: Remove `data-aos` attributes from templates**

For each `.vue` file with `data-aos` attributes, remove the attribute (and `data-aos-duration`, `data-aos-delay`, etc.). Animations on scroll are not part of the migration scope; we drop the library and accept that scroll-in animations no longer fire.

- [ ] **Step 3: Remove any AOS plugin registration**

If `app/plugins/aos.client.js` (or similar) exists, delete it: `git rm app/plugins/aos.client.js`.
If `nuxt.config.js` has `plugins: [{ src: "~/plugins/aos", mode: "client" }]` (currently commented out, but verify), leave the comment alone or remove it.
If `aos/dist/aos.css` is imported in `nuxt.config.js` `css` array, remove that import.

- [ ] **Step 4: Remove the dep**

```bash
yarn remove aos
```

- [ ] **Step 5: Verify dev server**

Visit `http://localhost:8000/` and any page that previously had AOS animations. Pages should still render; scroll-in animations no longer trigger. No console errors.

- [ ] **Step 6: Bump version and update CHANGELOG**

Edit `package.json`: bump patch.

Edit `CHANGELOG.md` (consolidate same-day version entry):

```markdown
### Removed
- `aos` (animate-on-scroll) dependency and all `data-aos` attributes. Scroll-in animations are removed; the migration aims for instantaneous static render.
```

- [ ] **Step 7: Commit**

```bash
git add app/ package.json yarn.lock CHANGELOG.md
git commit -m "chore: drop aos animate-on-scroll dep and attributes"
```

### Task 1.4: Drop `@nuxt/image`

**Files:**
- Modify: `package.json`
- Modify: `nuxt.config.js`

- [ ] **Step 1: Find `@nuxt/image` usage**

Run: `grep -rn "<NuxtImg\|<NuxtPicture\|nuxt/image" app/ content/ --include='*.vue' --include='*.js' --include='*.md'`

For each `<NuxtImg>` or `<NuxtPicture>` in templates, plan the swap to `<img>` (record the file path).

- [ ] **Step 2: Replace `<NuxtImg>` and `<NuxtPicture>` with native `<img>`**

For each file from Step 1, change e.g. `<NuxtImg src="/foo.png" alt="..." />` to `<img src="/foo.png" alt="..." loading="lazy" decoding="async" />`. Add `width="..."` and `height="..."` if Nuxt UI/Lighthouse already complain about CLS for that image; keep dimensions identical to the rendered Vuetify version (Tier 2 fidelity).

- [ ] **Step 3: Remove `@nuxt/image` from `nuxt.config.js` `modules` and config block**

In `nuxt.config.js`, remove:
- The (currently commented) `// "@nuxt/image-edge"` line if present
- The `image: { screens: { ... } }` config block at the bottom (currently lines ~168–179)

Save.

- [ ] **Step 4: Remove the dep**

```bash
yarn remove @nuxt/image
```

- [ ] **Step 5: Verify dev server**

Reload `http://localhost:8000/` and pages with images. Images render. Console shows no errors from `nuxt/image`.

- [ ] **Step 6: Bump version, update CHANGELOG, commit**

CHANGELOG entry under today's version:
```markdown
### Removed
- `@nuxt/image` module and `image` config in `nuxt.config.js`; native `<img>` with `loading="lazy" decoding="async"` is sufficient for static SSG and avoids IPX proxy issues on Netlify.
```

```bash
git add app/ nuxt.config.js package.json yarn.lock CHANGELOG.md
git commit -m "chore: drop @nuxt/image; use native <img>"
```

### Task 1.5: Collapse the icon-font stack to MDI-only (interim)

This task drops three of the four icon fonts. The fourth (`@mdi/font`) stays through Phase 4 because Vuetify's `<v-icon>` reads from it; we'll replace it with `@nuxt/icon` in Phase 3 and drop `@mdi/font` in Phase 5.

**Files:**
- Modify: `package.json`
- Modify: `nuxt.config.js`

- [ ] **Step 1: Find usage of the three to-drop fonts**

Run:
```
grep -rn "font-awesome\|fortawesome\|material-design-icons-iconfont" app/ content/ --include='*.vue' --include='*.css' --include='*.scss' --include='*.js' --include='*.json'
```

Most uses will likely be CSS imports; record them. If a `.vue` template uses `<i class="fa fa-..."></i>` or similar, the icon needs replacement.

- [ ] **Step 2: Replace any `<i class="fa fa-...">` icons with MDI equivalents**

For each Font Awesome icon found, replace with the equivalent `<v-icon>mdi-<name></v-icon>` (or the appropriate MDI name). Keep visual continuity. Iconify's `i-mdi-*` names line up with Material Design Icons; pick the closest match.

If you can't find a clear MDI equivalent, leave a comment `<!-- TODO: pick MDI replacement -->` and continue. We'll resolve at the Phase 1 review.

- [ ] **Step 3: Remove CSS imports**

In `nuxt.config.js`, remove any `font-awesome`-related entries from the `css` array (e.g., `"font-awesome/css/font-awesome.min.css"` or similar). Same for `material-design-icons-iconfont` if imported there.

In `app/assets/css/app.css` (or similar), remove any `@import` statements for those packages.

- [ ] **Step 4: Remove the deps**

```bash
yarn remove font-awesome @fortawesome/fontawesome-free material-design-icons-iconfont
```

- [ ] **Step 5: Verify dev server**

Reload pages that used Font Awesome icons. Icons should render via MDI. No console errors.

- [ ] **Step 6: Bump version, update CHANGELOG, commit**

CHANGELOG entry:
```markdown
### Removed
- `font-awesome` 4.x, `@fortawesome/fontawesome-free`, and `material-design-icons-iconfont` icon fonts. Replaced any Font Awesome icons with MDI equivalents. `@mdi/font` stays through Phase 4 (still consumed by Vuetify's `<v-icon>`); it will be replaced by `@nuxt/icon` in Phase 3.
```

```bash
git add app/ nuxt.config.js package.json yarn.lock CHANGELOG.md
git commit -m "chore: drop 3 redundant icon fonts; consolidate on MDI"
```

### Task 1.6: Fix the four `let myTocObj = {}` reactivity bugs

**Files:**
- Modify: `app/pages/[...slug].vue`
- Modify: `app/pages/announcements/[...slug].vue`
- Modify: `app/pages/graduations/[...slug].vue`
- Modify: `app/pages/spotlights/[...slug].vue`

- [ ] **Step 1: Read the current pattern in `app/pages/[...slug].vue`**

The current code (around lines 25–40) looks like:

```js
let myTocObj = {};
const isMounted = ref(false);

onMounted(() => {
  isMounted.value = true;
  // ...
  myTocObj = { title: "", searchDepth: 2, depth: 2, links: myToc };
});
```

The template binds `<TheTableOfContents :data="myTocObj" />`. The `let` reassignment does NOT trigger Vue reactivity, so the TOC sidebar stays empty. This is a pre-existing bug masked by Vuetify's hydration timing.

- [ ] **Step 2: Convert to `ref` in `app/pages/[...slug].vue`**

Replace:
```js
let myTocObj = {};
```

With:
```js
const myTocObj = ref({ title: "", searchDepth: 2, depth: 2, links: [] });
```

Inside `onMounted`, change:
```js
myTocObj = { title: "", searchDepth: 2, depth: 2, links: myToc };
```

To:
```js
myTocObj.value = { title: "", searchDepth: 2, depth: 2, links: myToc };
```

Template binding stays `<TheTableOfContents :data="myTocObj" />` — Vue auto-unwraps refs in templates.

- [ ] **Step 3: Apply the same fix to the other 3 files**

Repeat Step 2 in:
- `app/pages/announcements/[...slug].vue`
- `app/pages/graduations/[...slug].vue`
- `app/pages/spotlights/[...slug].vue`

- [ ] **Step 4: Verify in browser**

Visit a content page that uses the catch-all (e.g., `/privacy` or `/about` if available; otherwise pick any markdown content page from the existing site).

The right-side Table of Contents sidebar should now populate with the page's heading links.

Visit a page in each of the announcements/graduations/spotlights subroutes (the existing list pages link to detail pages — pick the first detail page from each list).

The TOC should populate on each.

- [ ] **Step 5: Bump version, update CHANGELOG, commit**

CHANGELOG entry:
```markdown
### Fixed
- Empty Table of Contents sidebar on content pages caused by `let myTocObj = {}` not being reactive. Converted to `const myTocObj = ref({...})` in 4 page templates: `pages/[...slug].vue`, `pages/announcements/[...slug].vue`, `pages/graduations/[...slug].vue`, `pages/spotlights/[...slug].vue`. Pre-existing bug carried over from the Vuetify version; Vuetify's hydration timing happened to mask it.
```

```bash
git add app/pages/ package.json CHANGELOG.md
git commit -m "fix: TOC reactivity in 4 [...slug] page templates"
```

### Task 1.7: Drop dead `isMounted` guards and console.log noise

**Files:**
- Modify: `app/app.vue`
- Possibly modify: `app/components/content/HomeSplash.vue`, `HomeDirectory.vue`, `TheNav.vue`, `TheFooter.vue` (per recent CHANGELOG, several `isMounted` guards were already removed in v0.4.2 — verify)
- Possibly modify: `app/composables/useCurrentPage.js` (if it has stray `console.log`)

- [ ] **Step 1: Find remaining `isMounted` ref declarations**

Run: `grep -rn "isMounted\." app/ --include='*.vue' --include='*.js'`

For each occurrence, decide:
- If the guard is genuinely needed for SSR-mismatch avoidance (rare; usually only client-only widgets), keep it.
- If it's a vestigial guard that just delays render (common), remove it.

Most i2i `isMounted` guards are vestigial (per the recent CHANGELOG cleanup in v0.4.2).

- [ ] **Step 2: Remove vestigial guards**

In each file:
- Remove the `const isMounted = ref(false);` declaration
- Remove the `onMounted(() => { isMounted.value = true; ... })` body if `isMounted.value = true` is the only thing it does
- Remove `v-if="isMounted"` or `v-show="isMounted"` from templates (the guarded element renders unconditionally now)

- [ ] **Step 3: Find stray console.log in app code**

Run: `grep -rn "console\.log\|console\.warn" app/ --include='*.vue' --include='*.js' | grep -v node_modules`

Remove every developer console.log left in the codebase (warnings about real production conditions are fine; debug `console.log("foo")` is not).

- [ ] **Step 4: Verify dev server**

Reload pages where guards were removed. They should render the same. Open browser console — no debug logs.

- [ ] **Step 5: Bump version, update CHANGELOG, commit**

```markdown
### Removed
- Vestigial `isMounted` SSR guards from app.vue and any home/layout components that still had them after v0.4.2.
- Stray developer `console.log` statements throughout the app.
```

```bash
git add app/ package.json CHANGELOG.md
git commit -m "chore: drop vestigial isMounted guards and console.log noise"
```

### Task 1.8: Phase 1 checkpoint

- [ ] **Step 1: Run vitest unit tests**

```bash
yarn test
```

Expected: all pass. If any fail, investigate; tests that depended on the deleted `vue-chartjs` / AOS / sandbox pages should be updated to match the new state.

- [ ] **Step 2: Run mobile lightcap audit on the acceptance set**

Same set as Phase 0 (the 10 routes + 5 slug/markdown pages). Save numbers to a scratch file or note them in the chat to compare against `docs/perf/baseline-2026-05-07.md`.

- [ ] **Step 3: Verify a11y is still 100 on every audited route**

If any route is below 100, hard-stop. Investigate the regression and fix it before completing the phase.

- [ ] **Step 4: Verify build is clean**

```bash
yarn build
```

Expected: completes successfully with no errors. Vuetify deprecation warnings are expected; new errors from the dep removals are not.

- [ ] **Step 5: Hand back to user**

Tell the user: "Phase 1 complete. Branch ready to push for Netlify preview. Mobile perf delta vs baseline: [numbers]. A11y still 100 on every route. Run `git push origin feat/nuxt-ui-migration` (and `netlify link` once if not already linked); I'll wait for your go-ahead before starting Phase 3."

---

## Phase 3: Install Nuxt UI 4 + Tailwind v4 alongside Vuetify

**Goal:** Land the new stack and config without touching any component yet. Both libraries co-exist; Vuetify is still the styling layer. This phase only validates that the new modules load cleanly and the override scaffolding (ProseImg, dark-mode disable) is in place.

### Task 3.1: Upgrade Nuxt to 4.4.4

**Files:**
- Modify: `package.json`

- [ ] **Step 1: Install the upgrade**

```bash
yarn add -D nuxt@^4.4.4
```

- [ ] **Step 2: Reinstall to settle peer deps**

```bash
yarn install
```

- [ ] **Step 3: Restart the dev server**

Ask the user to stop and restart `yarn dev` (since module hot-reload doesn't cover a Nuxt core upgrade). Wait for confirmation before continuing.

- [ ] **Step 4: Verify dev server still serves the homepage**

Visit `http://localhost:8000/`. Should render. No new errors in console.

- [ ] **Step 5: Bump version, update CHANGELOG, commit**

```markdown
### Changed
- Upgraded `nuxt` from `^4.2.1` to `^4.4.4`.
```

```bash
git add package.json yarn.lock CHANGELOG.md
git commit -m "chore: upgrade nuxt to ^4.4.4"
```

### Task 3.2: Install `@nuxt/ui` 4.7.1, Tailwind 4, `@nuxt/icon`

**Files:**
- Modify: `package.json`

- [ ] **Step 1: Install the new deps**

```bash
yarn add @nuxt/ui@^4.7.1 @nuxt/icon@^2.2.2
yarn add -D tailwindcss@^4.2.4
```

(Nuxt UI 4 ships its own Tailwind integration; we still pin Tailwind explicitly for clarity.)

- [ ] **Step 2: Reinstall to settle peer deps**

```bash
yarn install
```

If yarn reports peer-dep conflicts, record them. The most common is `@nuxt/content` — bump it to its latest only if needed.

- [ ] **Step 3: Bump version, update CHANGELOG, commit**

```markdown
### Added
- `@nuxt/ui` ^4.7.1, `@nuxt/icon` ^2.2.2, `tailwindcss` ^4.2.4 — installed alongside Vuetify; not yet wired or used. Phase 3 only.
```

```bash
git add package.json yarn.lock CHANGELOG.md
git commit -m "chore: install @nuxt/ui, @nuxt/icon, tailwind alongside vuetify"
```

### Task 3.3: Wire `@nuxt/ui` and `@nuxt/icon` modules in `nuxt.config.js`

**Files:**
- Modify: `nuxt.config.js`

- [ ] **Step 1: Add the modules**

In the `modules: [...]` array, insert at the top:

```js
modules: [
  "@nuxt/ui",
  "@nuxt/icon",
  // existing entries:
  "@nuxtjs/google-fonts",
  "@vueuse/nuxt",
  "@nuxt/content",
  // keep the vuetify hook for now
  async (options, nuxt) => {
    await nuxt.hooks.hook("vite:extendConfig", (config) => {
      config?.plugins?.push(vuetify());
    });
  },
],
```

- [ ] **Step 2: Restart dev server**

Ask user to stop+restart `yarn dev`. Wait for confirmation.

- [ ] **Step 3: Verify dev server**

Visit `http://localhost:8000/`. Page should render. Open the page source and confirm a `<style data-vite-dev-id*="@nuxt/ui">` (or similar) is now present — that's Nuxt UI's runtime CSS being injected. (If you can't easily verify the source, just confirm no errors and move on.)

- [ ] **Step 4: Bump version, update CHANGELOG, commit**

```markdown
### Added
- Wired `@nuxt/ui` and `@nuxt/icon` modules in `nuxt.config.js`. Vuetify integration remains active in parallel.
```

```bash
git add nuxt.config.js package.json CHANGELOG.md
git commit -m "feat: wire @nuxt/ui and @nuxt/icon modules"
```

### Task 3.4: Add `app.config.ts` with color-mode disabled

**Files:**
- Create: `app.config.ts`

- [ ] **Step 1: Create the file**

Create `/Volumes/satechi/webdev/icjia-i2i-v2-2024/app.config.ts` with:

```ts
export default defineAppConfig({
  ui: {
    colors: {
      primary: "blue",
      neutral: "slate"
    }
  }
});
```

(`primary: "blue"` matches Vuetify's default primary; `neutral: "slate"` is the closest analog to Vuetify's blue-grey. Adjust if Phase 4 visual diffs show a clearer match.)

- [ ] **Step 2: Disable Nuxt UI dark-mode auto-detect**

In `nuxt.config.js`, add a top-level entry (not inside any other block):

```js
colorMode: {
  preference: "light",
  fallback: "light",
  classSuffix: ""
}
```

This forces light mode site-wide, matching Vuetify's current behavior. Without this, Nuxt UI flips colors on user systems that prefer dark mode.

- [ ] **Step 3: Restart dev server, verify**

Ask user to restart. Visit `http://localhost:8000/`. Page renders in light mode. Open dev tools, switch system to dark mode, reload — page stays light.

- [ ] **Step 4: Bump version, update CHANGELOG, commit**

```markdown
### Added
- `app.config.ts` with Nuxt UI color tokens (primary blue, neutral slate). Color-mode forced to light in `nuxt.config.js` to match the existing Vuetify-only behavior.
```

```bash
git add app.config.ts nuxt.config.js package.json CHANGELOG.md
git commit -m "feat: add app.config.ts; force light mode for Nuxt UI"
```

### Task 3.5: Add Tailwind v4 entry CSS

**Files:**
- Create: `app/assets/css/main.css`
- Modify: `nuxt.config.js`

- [ ] **Step 1: Create the entry CSS**

Create `/Volumes/satechi/webdev/icjia-i2i-v2-2024/app/assets/css/main.css` with:

```css
@import "tailwindcss";
@import "@nuxt/ui";
```

Tailwind v4 uses CSS-first import directives instead of a config file. `@nuxt/ui` ships its own theme extending Tailwind.

- [ ] **Step 2: Add to `nuxt.config.js` `css` array**

In `nuxt.config.js`, change:
```js
css: [
  "vuetify/lib/styles/main.sass",
  "@mdi/font/css/materialdesignicons.min.css",
  "~/assets/css/variables.scss",
  "~/assets/css/app.css",
  "~/assets/css/github-markdown.css",
],
```

To:
```js
css: [
  "vuetify/lib/styles/main.sass",
  "@mdi/font/css/materialdesignicons.min.css",
  "~/assets/css/main.css",
  "~/assets/css/variables.scss",
  "~/assets/css/app.css",
  "~/assets/css/github-markdown.css",
],
```

(Tailwind goes BEFORE the project's own `variables.scss` and `app.css` so project styles can override Tailwind. Vuetify's own styles stay until Phase 5.)

- [ ] **Step 3: Restart dev server, verify**

Visit `http://localhost:8000/`. Page should still render correctly.

Test that Tailwind classes work: open the browser dev tools, inspect any element, and add a class like `text-red-500`. The text should turn red.

- [ ] **Step 4: Bump version, update CHANGELOG, commit**

```markdown
### Added
- `app/assets/css/main.css` Tailwind v4 + `@nuxt/ui` entry, wired into `nuxt.config.js` CSS array. Loads alongside existing Vuetify styles.
```

```bash
git add app/assets/css/main.css nuxt.config.js package.json CHANGELOG.md
git commit -m "feat: wire Tailwind v4 + Nuxt UI CSS entry"
```

### Task 3.6: Add `ProseImg` override (preventive)

**Files:**
- Create: `app/components/content/ProseImg.vue`

- [ ] **Step 1: Create the override**

Create `/Volumes/satechi/webdev/icjia-i2i-v2-2024/app/components/content/ProseImg.vue` with:

```vue
<template>
  <img
    :src="src"
    :alt="alt"
    loading="lazy"
    decoding="async"
    style="max-width: 100%; height: auto;"
  />
</template>

<script setup>
defineProps({
  src: { type: String, required: true },
  alt: { type: String, default: "" }
});
</script>
```

This local component overrides Nuxt UI 4's enhanced `ProseImg` (which wraps markdown `<img>` in a Reka UI `DialogTrigger` with invalid ARIA attributes on `<img>`). Pure native rendering avoids the SiteImprove "aria-haspopup on img" violation that DVFR hit in v2.7.1.

- [ ] **Step 2: Verify on a markdown page with images**

Visit `/about` or any other markdown page that contains an `<img>`. Inspect the rendered `<img>` element — it should be a plain `<img loading="lazy" decoding="async">`, no `type="button"`, no `aria-haspopup`, no `data-state`.

If no markdown page in the current site has images, this override is preventive — still install it (Phase 4 components or future content may add markdown images).

- [ ] **Step 3: Bump version, update CHANGELOG, commit**

```markdown
### Added
- Local override at `app/components/content/ProseImg.vue` rendering plain `<img loading="lazy" decoding="async">`. Prevents Nuxt UI 4's image-zoom dialog from applying invalid ARIA attributes to markdown images (matches DVFR v2.7.1 fix).
```

```bash
git add app/components/content/ProseImg.vue package.json CHANGELOG.md
git commit -m "feat: add local ProseImg override (preventive)"
```

### Task 3.7: Phase 3 checkpoint

- [ ] **Step 1: Run vitest unit tests**

```bash
yarn test
```

Expected: all pass.

- [ ] **Step 2: Mobile lightcap audit on the acceptance set**

Compare to Phase 0 baseline. Perf may dip slightly (both lib stylesheets loaded); a11y must stay 100.

- [ ] **Step 3: `yarn build` clean**

```bash
yarn build
```

Expected: completes. Vuetify deprecation warnings expected; no errors.

- [ ] **Step 4: Hand back to user**

"Phase 3 complete. Nuxt UI 4 + Tailwind v4 installed alongside Vuetify; nothing user-visible has changed yet. A11y still 100. Mobile perf delta: [numbers]. Push for Netlify preview; I'll wait for your go-ahead."

---

## Phase 4: Component-by-component migration

**Goal:** Replace Vuetify components with Nuxt UI / native HTML in dependency order — bottom-up from utility/error pages, through layout shell, through home page, through templates and content components. Each commit migrates one file (or one tightly-coupled small set), keeps a11y at 100, preserves Tier 2 visual fidelity.

### Reference: Common Vuetify → Nuxt UI / native swaps

| Vuetify | Replacement |
|---|---|
| `<v-app>` | `<div>` (root wrapper) |
| `<v-main>` | `<main>` |
| `<v-container>` | `<div class="container mx-auto px-4">` |
| `<v-row>` | `<div class="grid grid-cols-12 gap-4">` |
| `<v-col cols="N">` | `<div class="col-span-N">` (Tailwind v4 supports arbitrary `col-span-*`) |
| `<v-btn>` (icon) | `<button>` with mimicked Vuetify-button styling, or `<UButton>` with Nuxt UI defaults |
| `<v-btn>` (link) | `<NuxtLink>` styled as a button |
| `<v-card>` | `<div class="rounded-lg shadow bg-white p-4">` (Tier 2 — match Vuetify's elevation) |
| `<v-card-title>` | `<h2 class="text-xl font-medium">` |
| `<v-card-subtitle>` | `<p class="text-sm text-slate-600">` |
| `<v-card-text>` | `<div>` |
| `<v-card-actions>` | `<div class="flex gap-2 mt-4">` |
| `<v-icon>mdi-foo</v-icon>` | `<UIcon name="i-mdi-foo" />` |
| `<v-img>` | `<img loading="lazy" decoding="async">` (preserve `width`/`height` to avoid CLS) |
| `<v-spacer>` | flex container with `justify-between` or auto-margin |
| `<v-divider>` | `<hr class="border-slate-200">` |
| `<v-progress-circular>` | `<UIcon name="i-svg-spinners-180-ring" />` or simple CSS spinner |
| `<v-list>` / `<v-list-item>` | `<ul>` / `<li>` (Tailwind utilities for layout) |
| `<v-menu>` | `<UDropdownMenu>` |
| `<v-dialog>` | `<UModal>` |
| `<v-tooltip>` | `<UTooltip>` |
| `<v-text-field>` | `<UInput>` (or native `<input>` with Tailwind) |
| `<v-textarea>` | `<UTextarea>` (or native `<textarea>`) |
| `<v-form>` | `<UForm>` (or native `<form>`) |
| `<v-app-bar>` | `<header class="...">` |
| `<v-footer>` | `<footer class="...">` |
| `<v-sheet>` | `<div>` |
| `<v-avatar>` | `<div class="rounded-full overflow-hidden">` containing `<img>` |
| `<v-table>` | `<table class="...">` (native; Tailwind for borders/spacing) |
| `<v-bottom-sheet>` | `<UModal>` configured to slide from bottom (or just `<UModal>` — Tier 2 acceptance) |
| `<v-no-ssr>` | `<ClientOnly>` |
| `<v-expand-transition>` | drop or use Vue's built-in `<Transition>` if the animation is essential |
| `<v-slide-group>` / `<v-slide-group-item>` | scrollable flex container `<div class="flex overflow-x-auto">` |
| `<v-app id="app-top">` style hooks | move `id="app-top"` to the new root `<div>` |

For colors: Vuetify's `color="primary"` → Tailwind `bg-blue-600 text-white`. Verify in the browser; adjust shade to match the existing render.

### Reference: button-style mimic for Tier 2 fidelity

When `<UButton>` defaults look wrong against the Vuetify version, fall back to a native `<button>` with this scoped style block (mirrors DVFR's Phase 4 cookie-banner approach):

```vue
<style scoped>
.mimic-vuetify-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  height: 36px;
  padding: 0 16px;
  border-radius: 4px;
  font-weight: 500;
  font-size: 0.875rem;
  letter-spacing: 0.0892857143em;
  text-transform: uppercase;
  background: #1976d2;
  color: white;
  box-shadow: 0 3px 1px -2px rgba(0,0,0,0.2),
              0 2px 2px 0 rgba(0,0,0,0.14),
              0 1px 5px 0 rgba(0,0,0,0.12);
  transition: background 0.2s;
}
.mimic-vuetify-btn:hover { background: #1565c0; }
.mimic-vuetify-btn:focus-visible { outline: 2px solid #1976d2; outline-offset: 2px; }
```

### Reference: never use this antipattern

```vue
<!-- DO NOT WRITE THIS — it does not resolve in production builds -->
<component :is="menu?.external ? 'a' : 'NuxtLink'">…</component>
```

Instead:
```vue
<a v-if="menu?.external" :href="menu.url">…</a>
<NuxtLink v-else :to="menu.url">…</NuxtLink>
```

Confirmed antipattern from DVFR v2.6.1 dead-nav regression.

### Task 4.1: Migrate `app/error.vue`

**Files:**
- Modify: `app/error.vue`

- [ ] **Step 1: Read the current file**

Read `app/error.vue` and identify every `<v-...>` element.

- [ ] **Step 2: Plan the swap**

Map each `<v-container>`/`<v-row>`/`<v-col>`/`<v-btn>` etc. to the native + Tailwind equivalent from the reference table.

- [ ] **Step 3: Edit the template**

Replace all Vuetify markup with native HTML + Tailwind classes. For the "back home" button, use a `<NuxtLink to="/" class="mimic-vuetify-btn">` (or `<UButton>` if its default styling already matches Vuetify closely enough).

Remove any debug `console.log` (per DVFR v2.6.3 fix; i2i may have similar).

- [ ] **Step 4: Verify in browser**

Trigger an error route — visit `http://localhost:8000/this-route-does-not-exist`. The error page should render. Visual: container, header, message, button — all recognizable Tier 2 fidelity.

- [ ] **Step 5: viewcap before/after**

Capture a screenshot. Compare to the pre-migration version (you can `git stash` your edits, screenshot the original, `git stash pop`, screenshot the new — or just compare to a recent production screenshot if you have one).

- [ ] **Step 6: lightcap a11y on the error route**

Run a quick a11y audit. Score must be 100.

- [ ] **Step 7: Bump version, update CHANGELOG, commit**

```markdown
### Changed
- Migrated `app/error.vue` from Vuetify (`<v-container>`, `<v-row>`, `<v-col>`, `<v-btn>`) to native HTML + Tailwind. Tier 2 fidelity preserved.
```

```bash
git add app/error.vue package.json CHANGELOG.md
git commit -m "feat: migrate error.vue to native + Tailwind"
```

### Task 4.2: Migrate `app/pages/404.vue`

**Files:**
- Modify: `app/pages/404.vue`

- [ ] **Step 1–6: Same migration pattern as Task 4.1**

Read, plan, edit, verify in browser at `/404` (or a dynamic route that doesn't match anything to trigger the catch-all 404), capture viewcap, run lightcap.

- [ ] **Step 7: Bump version, update CHANGELOG, commit**

```markdown
### Changed
- Migrated `app/pages/404.vue` from Vuetify to native HTML + Tailwind.
```

```bash
git add app/pages/404.vue package.json CHANGELOG.md
git commit -m "feat: migrate 404.vue to native + Tailwind"
```

### Task 4.3: Migrate `app/app.vue` shell

**Files:**
- Modify: `app/app.vue`

- [ ] **Step 1: Plan the shell swap**

Replace:
```vue
<v-app id="app-top">
  <TheSkipLinks></TheSkipLinks>
  <TheNav></TheNav>
  <TheSidebar></TheSidebar>
  <NuxtLoadingIndicator color="blue" />
  <v-main id="main-content" ...>
    <TheBreadcrumbBar v-if="!isHome" :key="routePath"></TheBreadcrumbBar>
    <NuxtPage></NuxtPage>
  </v-main>
  <TheFooter></TheFooter>
  <v-btn ...>scroll-to-top</v-btn>
</v-app>
```

With:
```vue
<div id="app-top">
  <TheSkipLinks />
  <TheNav />
  <TheSidebar />
  <NuxtLoadingIndicator color="blue" />
  <main id="main-content" class="markdown-body" tabindex="-1" role="main" style="min-height: 80vh;">
    <TheBreadcrumbBar v-if="!isHome" :key="routePath" />
    <NuxtPage />
  </main>
  <TheFooter />
  <button
    type="button"
    aria-label="Scroll to top of page"
    class="scroll-top-btn hidden md:flex"
    @click.stop.prevent="scrollToTop"
  >
    <UIcon name="i-mdi-menu-up" class="w-7 h-7" />
  </button>
</div>
```

Add a scoped style that mimics the Vuetify floating action button:

```vue
<style scoped>
.scroll-top-btn {
  position: fixed;
  right: 30px;
  bottom: 30px;
  width: 56px;
  height: 56px;
  border-radius: 50%;
  background: var(--ui-primary, #1976d2);
  color: white;
  align-items: center;
  justify-content: center;
  box-shadow: 0 8px 10px 1px rgba(0,0,0,0.14),
              0 3px 14px 2px rgba(0,0,0,0.12),
              0 5px 5px -3px rgba(0,0,0,0.2);
  z-index: 9999;
  contain: layout;
  cursor: pointer;
  border: none;
}
.scroll-top-btn:hover { filter: brightness(1.1); }
.scroll-top-btn:focus-visible { outline: 2px solid white; outline-offset: 2px; }
</style>
```

(Vuetify's `v-show="isMounted"` guard is removed; the button now renders unconditionally and uses Tailwind's `hidden md:flex` to hide on mobile, matching the original `hidden-sm-and-down` behavior.)

- [ ] **Step 2: Edit `app/app.vue`**

Apply the swap. Keep the `<script setup>` body unchanged (route watching, head meta) except: remove any `isMounted` ref/onMounted plumbing if it's only used by the scroll-top button.

- [ ] **Step 3: Verify in browser**

Visit `http://localhost:8000/`. The page renders with skip-links, nav, main, footer, and scroll-top button. On a long content page, the scroll-top button is visible (desktop) and clicking it scrolls to top. On mobile width, the button is hidden.

- [ ] **Step 4: viewcap before/after**

- [ ] **Step 5: lightcap a11y**

Score must stay 100 on `/` and any other route that exercises the shell.

- [ ] **Step 6: Bump version, update CHANGELOG, commit**

```markdown
### Changed
- Migrated `app/app.vue` shell: `<v-app>` → `<div>`, `<v-main>` → `<main>`, scroll-to-top `<v-btn>` → native `<button>` with mimicked Vuetify FAB styles. Removed `isMounted` guard.
```

```bash
git add app/app.vue package.json CHANGELOG.md
git commit -m "feat: migrate app.vue shell to native + Tailwind"
```

### Task 4.4: Migrate `TheNav.vue` (highest-risk component)

**Files:**
- Modify: `app/components/content/TheNav.vue`

- [ ] **Step 1: Read the file end-to-end**

This is the most a11y/perf-critical component. Read all of `TheNav.vue` carefully and map every Vuetify component used.

- [ ] **Step 2: Identify links that switch between external and internal**

If any nav link uses `<component :is="menu?.external ? 'a' : 'NuxtLink'">`, replace with the explicit `v-if`/`v-else` pattern from the antipattern reference above. This is non-negotiable — DVFR v2.6.1 had this exact pattern and it broke in production.

- [ ] **Step 3: Migrate the markup**

Common transformations in `TheNav`:
- `<v-app-bar>` → `<header class="bg-white shadow ...">`
- `<v-toolbar>` → `<div class="flex items-center px-4 h-16">`
- `<v-btn icon>` for the hamburger → native `<button>` opening the sidebar
- `<v-menu>` for desktop dropdown menus → `<UDropdownMenu>` or a custom click-outside-aware menu
- Logo `<v-img>` → `<NuxtLink to="/"><img alt="..." width="..." height="..." /></NuxtLink>`
- `<v-tooltip>` wrappers around nav items → `<UTooltip>` (or drop them; tooltips on nav links are not strictly needed)

- [ ] **Step 4: Wrap dropdown / menu items in `<ClientOnly>` if hydration mismatches surface**

Per the i2i CHANGELOG v0.4.2, the original `TheNav` already had nav menu items wrapped in `<ClientOnly>`. Preserve that wrapper if you remove the Vuetify `<v-menu>`; the new `<UDropdownMenu>` may also need it depending on Reka UI's hydration semantics. If you see hydration warnings in dev console, wrap the dropdown.

- [ ] **Step 5: Drawer ARIA — use `inert`, not `aria-hidden`**

If the drawer (sidebar) has `aria-hidden` toggling, change it to `inert` (binding to `!isOpen`). The `inert` attribute is the correct way to remove a closed drawer from focus management.

- [ ] **Step 6: Verify in browser**

- Desktop: the nav renders, menu dropdowns open on click and close on outside click, all links are `<a>` (external) or resolve via `<NuxtLink>` (internal). Open a `[slug]` page from a dropdown; the route changes correctly.
- Mobile: hamburger toggles the sidebar; sidebar links work; closed sidebar is `inert`.

- [ ] **Step 7: lightcap a11y on `/` and one inner route**

Must be 100 on both. Pay attention to: link names, button names, focus order, drawer focus trap.

- [ ] **Step 8: viewcap**

- [ ] **Step 9: Bump version, update CHANGELOG, commit**

```markdown
### Changed
- Migrated `app/components/content/TheNav.vue` from Vuetify `<v-app-bar>`/`<v-toolbar>`/`<v-menu>`/`<v-btn>`/`<v-img>`/`<v-tooltip>` to semantic `<header>` + Tailwind + `<UDropdownMenu>` for menus. Avoided the `<component :is>` dynamic-link antipattern; switched closed-drawer ARIA from `aria-hidden` to `inert`.
```

```bash
git add app/components/content/TheNav.vue package.json CHANGELOG.md
git commit -m "feat: migrate TheNav to native + Nuxt UI"
```

### Task 4.5: Migrate `TheSidebar.vue`

**Files:**
- Modify: `app/components/content/TheSidebar.vue`

- [ ] **Step 1: Read the file**

- [ ] **Step 2: Migrate markup**

`<v-navigation-drawer>` → a positioned `<aside>` with Tailwind transitions:
```vue
<aside
  :inert="!isOpen"
  :class="[
    'fixed top-0 left-0 h-full w-72 bg-white shadow-xl z-50 transition-transform duration-300',
    isOpen ? 'translate-x-0' : '-translate-x-full'
  ]"
  aria-label="Mobile navigation"
>
  <!-- content -->
</aside>
```

`<v-list>` / `<v-list-item>` → `<ul>` / `<li>` with NuxtLink children.

`<v-overlay>` (the dimmer behind the drawer) → a fixed-positioned `<div class="fixed inset-0 bg-black/50 z-40" v-if="isOpen" @click="close" />`.

- [ ] **Step 3: Verify, viewcap, lightcap**

Mobile drawer opens, closes on backdrop click, links navigate, drawer content is focusable when open and `inert` when closed.

- [ ] **Step 4: Commit**

```bash
git add app/components/content/TheSidebar.vue package.json CHANGELOG.md
git commit -m "feat: migrate TheSidebar to native drawer with inert"
```

### Task 4.6: Migrate `TheFooter.vue`

**Files:**
- Modify: `app/components/content/TheFooter.vue`

- [ ] **Step 1–4: Standard migration pattern**

`<v-footer>` → `<footer>`. `<v-container>`/`<v-row>`/`<v-col>` → flex/grid. `<v-img>` for the ICJIA logo → `<img width="..." height="...">` with explicit dimensions (per the v0.4.2 CLS fix, height was already added; preserve it).

`<v-icon>` → `<UIcon name="i-mdi-...">`.

- [ ] **Step 5: Commit**

```bash
git commit -m "feat: migrate TheFooter to native + Nuxt UI"
```

### Task 4.7: Migrate `TheBreadcrumbBar.vue`

**Files:**
- Modify: `app/components/content/TheBreadcrumbBar.vue`

- [ ] **Step 1–4: Standard migration**

Vuetify breadcrumbs (`<v-breadcrumbs>` if used, or a custom row) → `<nav aria-label="Breadcrumb"><ol class="flex gap-2 text-sm">...</ol></nav>`. Use `<NuxtLink>` for non-current items; current item is plain `<span aria-current="page">`.

- [ ] **Step 5: Commit**

```bash
git commit -m "feat: migrate TheBreadcrumbBar to semantic nav"
```

### Task 4.8: Migrate `TheCookieWarning.vue`

**Files:**
- Modify: `app/components/content/TheCookieWarning.vue`

- [ ] **Step 1–4: Standard migration**

`<v-snackbar>` → fixed-positioned `<div role="dialog" aria-labelledby="cookie-msg-id">` with the `mimic-vuetify-btn` class on the dismiss button (matches DVFR's Phase 4 cookie-banner approach for Tier 2).

- [ ] **Step 5: Commit**

```bash
git commit -m "feat: migrate TheCookieWarning to native + mimic-vuetify-btn"
```

### Task 4.9: Migrate `TheSkipLinks.vue` (light touch)

**Files:**
- Modify: `app/components/content/TheSkipLinks.vue`

- [ ] **Step 1: Inspect**

Skip links are likely already minimal (just `<a href="#main-content">Skip to main content</a>` etc.). If there's no Vuetify markup, the file may already be clean.

- [ ] **Step 2: Replace any Vuetify wrapping**

Drop any `<v-sheet>` or `<v-container>` wrapper. Skip links should be plain `<a>` elements at the top of the DOM.

- [ ] **Step 3: Commit (if changed)**

```bash
git commit -m "feat: simplify TheSkipLinks (drop Vuetify wrappers)"
```

### Task 4.10: Migrate home components — `HomeSplash.vue`

**Files:**
- Modify: `app/components/content/HomeSplash.vue`

- [ ] **Step 1: Read the file end-to-end**

This is likely the largest single Vuetify consumer (banner image, headline, CTA buttons). Map every Vuetify component.

- [ ] **Step 2: Migrate markup**

- `<v-img>` for the banner → `<img>` with explicit `width`/`height` and `aspect-ratio` style (preserving the v0.4.2 CLS fix).
- `<v-container>`/`<v-row>`/`<v-col>` → grid/flex
- `<v-btn>` CTAs → `<NuxtLink class="mimic-vuetify-btn">` for nav-style buttons or `<UButton>` for actionable

Drop the `:key="Math.random()"` if any (per the v0.4.2 fix that called this out specifically).

- [ ] **Step 3: Verify, viewcap, lightcap on `/`**

Mobile perf is the priority here — `HomeSplash` is the homepage LCP. Confirm the new banner image still has `aspect-ratio` set so CLS stays low.

- [ ] **Step 4: Commit**

```bash
git commit -m "feat: migrate HomeSplash to native + Tailwind"
```

### Task 4.11: Migrate home components — `HomeDirectory.vue`

**Files:**
- Modify: `app/components/content/HomeDirectory.vue`

- [ ] **Step 1: Migrate**

`<v-card>` directory tiles → `<div class="rounded-lg shadow bg-white p-4 hover:shadow-md transition">`. `<v-img>` inside cards → `<img>` with explicit dimensions and aspect-ratio (per v0.4.2 CLS fix). `<v-card-title>`, `<v-card-text>` → `<h3>`, `<p>`.

- [ ] **Step 2: Commit**

```bash
git commit -m "feat: migrate HomeDirectory to native cards + Tailwind"
```

### Task 4.12: Migrate `HomeProgramOverview.vue`

**Files:**
- Modify: `app/components/content/HomeProgramOverview.vue`

- [ ] **Step 1: Migrate** (standard pattern)
- [ ] **Step 2: Commit**

```bash
git commit -m "feat: migrate HomeProgramOverview"
```

### Task 4.13: Migrate `HomeProgramApproach.vue`

**Files:**
- Modify: `app/components/content/HomeProgramApproach.vue`

- [ ] **Step 1: Migrate**
- [ ] **Step 2: Commit**

```bash
git commit -m "feat: migrate HomeProgramApproach"
```

### Task 4.14: Migrate `HomeProgramHistory.vue`

**Files:**
- Modify: `app/components/content/HomeProgramHistory.vue`

- [ ] **Step 1: Migrate**
- [ ] **Step 2: Commit**

```bash
git commit -m "feat: migrate HomeProgramHistory"
```

### Task 4.15: Migrate `HomeCohorts.vue`

**Files:**
- Modify: `app/components/content/HomeCohorts.vue`

- [ ] **Step 1: Migrate**

If this component uses `<v-slide-group>` (one of the rarer components in i2i's grep), replace with a horizontally scrollable flex container: `<div class="flex gap-4 overflow-x-auto snap-x">` and child `<div class="snap-start shrink-0 ...">`.

- [ ] **Step 2: Commit**

```bash
git commit -m "feat: migrate HomeCohorts (incl. v-slide-group → snap scroll)"
```

### Task 4.16: Migrate `HomeResources.vue`

**Files:**
- Modify: `app/components/content/HomeResources.vue`

- [ ] **Step 1: Migrate**
- [ ] **Step 2: Commit**

```bash
git commit -m "feat: migrate HomeResources"
```

### Task 4.17: Migrate `HomeContact.vue`

**Files:**
- Modify: `app/components/content/HomeContact.vue`

- [ ] **Step 1: Migrate**
- [ ] **Step 2: Commit**

```bash
git commit -m "feat: migrate HomeContact"
```

### Task 4.18: Phase 4 mid-checkpoint (after home + layout shell)

- [ ] **Step 1: lightcap mobile audit on `/`**

Compare mobile perf to Phase 0 baseline and Phase 3 checkpoint. Should be improving at this point — homepage is now ~75% migrated.

- [ ] **Step 2: a11y must be 100 on `/`**

- [ ] **Step 3: Visual check**

Walk through `/` in the browser at desktop and mobile widths. Tier 2 fidelity — site is recognizable.

- [ ] **Step 4: Hand back to user**

Optional mid-phase preview push, if the user wants. Otherwise continue to the page templates.

### Task 4.19: Migrate catch-all `app/pages/[...slug].vue` template

**Files:**
- Modify: `app/pages/[...slug].vue`

- [ ] **Step 1: Migrate the Vuetify markup in the template**

Read the existing template — it likely uses `<v-container>` wrapping the catch-all markdown content + `<TheTableOfContents>` sidebar.

Swap to:
```vue
<div class="container mx-auto px-4 py-6">
  <div class="grid grid-cols-1 lg:grid-cols-12 gap-6">
    <article class="lg:col-span-9 markdown-body">
      <ContentDoc />
    </article>
    <aside class="lg:col-span-3" :style="{ minWidth: tocColWidth }">
      <TheTableOfContents :data="myTocObj" class="toc" />
    </aside>
  </div>
</div>
```

(The `:style` is for the SSR-set TOC column width per the v0.4.3 CLS fix; preserve it.)

- [ ] **Step 2: Verify TOC populates**

The `myTocObj` reactivity fix from Task 1.6 must already be in place. Verify a content page's TOC sidebar populates.

- [ ] **Step 3: Commit**

```bash
git commit -m "feat: migrate [...slug] catch-all template to native + Tailwind"
```

### Task 4.20: Migrate `app/pages/announcements/[...slug].vue`

**Files:**
- Modify: `app/pages/announcements/[...slug].vue`

- [ ] **Step 1: Migrate**

Same pattern as Task 4.19 — main content + TOC sidebar grid. Plus: announcement detail pages have a splash image and metadata header (date, etc.). Migrate `<v-img>` → `<img>` with `aspect-ratio` and `min-height` (per v0.4.3 CLS fix).

- [ ] **Step 2: Commit**

```bash
git commit -m "feat: migrate announcements/[...slug] template"
```

### Task 4.21: Migrate `app/pages/graduations/[...slug].vue`

**Files:**
- Modify: `app/pages/graduations/[...slug].vue`

- [ ] **Step 1: Migrate**

Includes a gallery container — preserve the height-reservation per v0.4.3 CLS fix.

- [ ] **Step 2: Commit**

```bash
git commit -m "feat: migrate graduations/[...slug] template"
```

### Task 4.22: Migrate `app/pages/spotlights/[...slug].vue`

**Files:**
- Modify: `app/pages/spotlights/[...slug].vue`

- [ ] **Step 1: Migrate** (standard pattern)
- [ ] **Step 2: Commit**

```bash
git commit -m "feat: migrate spotlights/[...slug] template"
```

### Task 4.23: Migrate list pages

**Files:**
- Modify: `app/pages/cohorts/index.vue` (and any other files in that dir)
- Modify: `app/pages/resources/index.vue`
- Modify: `app/pages/announcements/index.vue`
- Modify: `app/pages/biographies/index.vue`
- Modify: `app/pages/graduations/index.vue`
- Modify: `app/pages/spotlights/index.vue`
- Modify: `app/pages/program-approach/index.vue` (if it exists with Vuetify markup)
- Modify: `app/pages/program-overview/index.vue` (if it exists with Vuetify markup)

- [ ] **Step 1: For each list page**

These pages typically render a grid of `<v-card>` items pulled from the JSON / markdown data. Migrate using the same card pattern from Task 4.11 (`HomeDirectory`).

- [ ] **Step 2: Commit each list page in its own commit**

Group commit if multiple list pages share identical structure (e.g., cohorts + biographies + graduations are all "list of person/cohort cards"). Otherwise commit per file.

```bash
git commit -m "feat: migrate cohorts/biographies/graduations list pages"
git commit -m "feat: migrate resources list page"
git commit -m "feat: migrate announcements list page"
git commit -m "feat: migrate spotlights list page"
git commit -m "feat: migrate program-approach + program-overview index pages"
```

### Task 4.24: Migrate `app/pages/contact.vue`

**Files:**
- Modify: `app/pages/contact.vue`

- [ ] **Step 1: Migrate**

Form: `<v-form>` → `<form>`. `<v-text-field>` → `<UInput>` (or native `<input>` with Tailwind). `<v-textarea>` → `<UTextarea>`. Submit `<v-btn>` → `<UButton type="submit">`.

A11y: every field must have a `<label for="...">` association, error messages bound via `aria-describedby`, focus moves to the first invalid field on submit.

- [ ] **Step 2: lightcap a11y on `/contact`**

Score 100. Verify focus order through the form is logical.

- [ ] **Step 3: Commit**

```bash
git commit -m "feat: migrate contact form to native + Nuxt UI inputs"
```

### Task 4.25: Migrate `app/pages/email.vue`

**Files:**
- Modify: `app/pages/email.vue`

- [ ] **Step 1: Migrate** (similar to contact form)

Same a11y rigor as Task 4.24.

- [ ] **Step 2: Commit**

```bash
git commit -m "feat: migrate email page form"
```

### Task 4.26: Migrate `app/pages/search.vue`

**Files:**
- Modify: `app/pages/search.vue`

- [ ] **Step 1: Migrate**

The search input + result list. Keep the existing Fuse.js search logic untouched — only the rendering layer changes.

`<v-text-field>` for the search input → `<UInput type="search">` (or native `<input type="search">` with Tailwind).

Result `<v-card>` items → `<article class="rounded shadow bg-white p-4">`.

- [ ] **Step 2: Verify**

Search still returns results. Keyboard nav through results works (each result link is focusable).

- [ ] **Step 3: lightcap on `/search`**

- [ ] **Step 4: Commit**

```bash
git commit -m "feat: migrate search page UI (Fuse.js logic unchanged)"
```

### Task 4.27: Migrate `app/pages/translate.vue`

**Files:**
- Modify: `app/pages/translate.vue`

- [ ] **Step 1: Migrate**

This is a translation utility page; details vary by site. Migrate any Vuetify components present using the reference table.

- [ ] **Step 2: Commit**

```bash
git commit -m "feat: migrate translate page"
```

### Task 4.28: Migrate content components — Card components

**Files:**
- Modify: `app/components/content/CardHorizontal.vue`
- Modify: `app/components/content/CardVertical.vue`

- [ ] **Step 1: Migrate both**

These are reusable card primitives consumed by multiple list pages. Match the Vuetify card visual: rounded corners, shadow on hover, image at top (vertical) or left (horizontal), title + subtitle + action.

- [ ] **Step 2: Verify all consuming pages still render correctly**

Visit cohorts, biographies, etc. — pages that use Card components — and confirm the cards look right.

- [ ] **Step 3: Commit**

```bash
git commit -m "feat: migrate CardHorizontal and CardVertical primitives"
```

### Task 4.29: Migrate `Attachments.vue`

**Files:**
- Modify: `app/components/content/Attachments.vue`

- [ ] **Step 1: Migrate**

Likely renders a list of file links with icons. `<v-list>` → `<ul>`. `<v-icon>` → `<UIcon>`. Each item is a download link `<a href="..." download>`.

- [ ] **Step 2: Commit**

```bash
git commit -m "feat: migrate Attachments to native list"
```

### Task 4.30: Migrate `ImageSingle.vue`

**Files:**
- Modify: `app/components/content/ImageSingle.vue`

- [ ] **Step 1: Migrate**

`<v-img>` → `<img loading="lazy" decoding="async">` with explicit dimensions and `aspect-ratio`. Preserve any caption or alt-text logic from the original.

- [ ] **Step 2: Commit**

```bash
git commit -m "feat: migrate ImageSingle to native img"
```

### Task 4.31: Migrate `MediaGallery.vue` and `MediaSlider.vue`

**Files:**
- Modify: `app/components/content/MediaGallery.vue`
- Modify: `app/components/content/MediaSlider.vue`

- [ ] **Step 1: Migrate `MediaGallery`**

Grid of images; `<v-row>`/`<v-col>` → `<div class="grid grid-cols-2 md:grid-cols-3 gap-4">`. Each image is a clickable thumbnail; if it opened a Vuetify `<v-dialog>` for zoom, replace with `<UModal>`.

- [ ] **Step 2: Migrate `MediaSlider`**

If `<v-slide-group>` was used, replace with a snap-x scroll container (same pattern as Task 4.15). If a third-party slider library was wrapped, leave the library and just swap the Vuetify wrapping.

- [ ] **Step 3: Commit**

```bash
git commit -m "feat: migrate MediaGallery + MediaSlider"
```

### Task 4.32: Migrate `TextModal.vue`

**Files:**
- Modify: `app/components/content/TextModal.vue`

- [ ] **Step 1: Migrate**

`<v-dialog>` → `<UModal>`. Trigger button → `<UButton>` or styled native `<button>`. Modal a11y: `<UModal>` handles focus trap + escape close natively.

- [ ] **Step 2: Verify**

Open the modal — focus moves into it. Press Escape — modal closes, focus returns to the trigger.

- [ ] **Step 3: Commit**

```bash
git commit -m "feat: migrate TextModal to UModal"
```

### Task 4.33: Migrate `Query.vue`, `Debug.vue`, `Test.vue`

**Files:**
- Modify: `app/components/content/Query.vue`
- Modify: `app/components/content/Debug.vue`
- Modify: `app/components/content/Test.vue`

- [ ] **Step 1: Verify these are still in use**

Run: `grep -rn "<Query\b\|<Debug\b\|<Test\b" app/ content/ --include='*.vue' --include='*.md'`

If `Debug` or `Test` is unused, propose deletion to the user (don't delete unilaterally — they may be intentional dev tools).

- [ ] **Step 2: Migrate or delete based on user response**

For migrated files: standard Vuetify → native swap.

- [ ] **Step 3: Commit**

```bash
git commit -m "feat: migrate Query/Debug/Test (or remove if unused)"
```

### Task 4.34: Migrate `TheTableOfContents.vue`

**Files:**
- Modify: `app/components/content/TheTableOfContents.vue`

- [ ] **Step 1: Migrate**

The TOC component renders a nested list of heading anchors. `<v-list>` / `<v-list-item>` → `<ul>` / `<li>` with `<a href="#anchor">`.

Verify the TOC still receives the `myTocObj` ref data correctly (Task 1.6 fix should already be in place).

- [ ] **Step 2: Verify on a content page**

Visit `/about` or any catch-all markdown page. The TOC sidebar populates with heading links; clicking a link scrolls to the heading.

- [ ] **Step 3: Commit**

```bash
git commit -m "feat: migrate TheTableOfContents to native ul/li"
```

### Task 4.35: Migrate `TheLoader.vue` and `ThePageLoader.vue`

**Files:**
- Modify: `app/components/content/TheLoader.vue`
- Modify: `app/components/content/ThePageLoader.vue`

- [ ] **Step 1: Migrate**

`<v-progress-circular>` → a CSS spinner or `<UIcon name="i-svg-spinners-180-ring">` (Iconify provides spinner icons). Match the Vuetify spinner color and size.

`ThePageLoader` is the full-page loader — a centered overlay with a spinner. The current code is commented out in `app.vue`, so it may be unused; check before migrating.

- [ ] **Step 2: Commit**

```bash
git commit -m "feat: migrate TheLoader + ThePageLoader to CSS spinner"
```

### Task 4.36: Migrate `TheTranslationModal.vue`

**Files:**
- Modify: `app/components/content/TheTranslationModal.vue`

- [ ] **Step 1: Migrate**

`<v-dialog>` → `<UModal>`. Form fields inside → `<UInput>` / `<UTextarea>`. Submit button → `<UButton>`.

Translation business logic is out of scope; only the visual layer changes.

- [ ] **Step 2: Commit**

```bash
git commit -m "feat: migrate TheTranslationModal to UModal"
```

### Task 4.37: Replace remaining `<v-icon>` usages with `<UIcon>`

**Files:**
- Modify: any file that still has `<v-icon>` after Tasks 4.1–4.36 missed it

- [ ] **Step 1: Final grep for `<v-icon>`**

```bash
grep -rn "<v-icon\b\|</v-icon>" app/ --include='*.vue'
```

- [ ] **Step 2: For each remaining occurrence, swap**

`<v-icon>mdi-foo</v-icon>` → `<UIcon name="i-mdi-foo" />`.
`<v-icon size="...">mdi-foo</v-icon>` → `<UIcon name="i-mdi-foo" class="w-[size]px h-[size]px" />` or use a Tailwind size utility.

- [ ] **Step 3: Commit**

```bash
git commit -m "feat: replace any remaining v-icon with UIcon"
```

### Task 4.38: Final Phase 4 grep for any leftover `<v-`

**Files:**
- Verify all migrated

- [ ] **Step 1: Grep**

```bash
grep -rn "<v-[a-z]" app/ --include='*.vue'
```

Expected: zero matches.

If matches exist, migrate them in a final cleanup commit. The most likely stragglers are:
- `<v-spacer>` instances inside templates that were missed in the parent component migration
- `<v-divider>` in a content page
- A `<v-text-field>` in the search bar of a list page

- [ ] **Step 2: If any matches, fix and commit**

```bash
git commit -m "feat: clean up remaining v-* references"
```

### Task 4.39: Update existing tests that assert Vuetify markup

**Files:**
- Modify: `tests/unit/*.test.js` (any that fail)
- Modify: `tests/e2e/*.test.js` (any that fail)

- [ ] **Step 1: Run vitest unit tests**

```bash
yarn test
```

For any failures referencing Vuetify-specific selectors (e.g., `.v-btn`, `.v-card`), update the selector to the new native + Tailwind equivalent.

- [ ] **Step 2: Run playwright e2e**

```bash
yarn test:e2e
```

Same — update selectors that target Vuetify classes.

- [ ] **Step 3: Commit**

```bash
git add tests/ package.json CHANGELOG.md
git commit -m "test: update selectors for migrated components"
```

### Task 4.40: Phase 4 checkpoint

- [ ] **Step 1: Run all tests**

```bash
yarn test && yarn test:e2e
```

- [ ] **Step 2: Mobile lightcap on full acceptance set**

A11y must be 100 on every route. Mobile perf should now show meaningful gains over Phase 0 baseline (still some Vuetify CSS being loaded, but the bulk of Vuetify component runtime cost is gone).

- [ ] **Step 3: `yarn build`**

Clean.

- [ ] **Step 4: Hand back to user**

"Phase 4 complete. Every Vuetify component is migrated. Mobile perf delta vs baseline: [numbers]. A11y still 100. Push for Netlify preview; I'll wait for your go-ahead before Phase 5 (Vuetify package removal)."

---

## Phase 5: Drop Vuetify

**Goal:** Remove the Vuetify dependency entirely. Validate the build is clean. The mobile-perf payoff lands here — Vuetify CSS bundle and component runtime are gone.

### Task 5.1: Pre-removal grep — confirm zero `<v-` references

**Files:**
- Verify all migrated

- [ ] **Step 1: Final grep**

```bash
grep -rn "<v-[a-z]" app/ --include='*.vue'
```

Expected: zero. If any match, return to Phase 4 and migrate them before continuing.

```bash
grep -rn "v-app\|v-main\|vuetify" app/ --include='*.vue' --include='*.js' --include='*.ts'
```

Watch for: imports of vuetify, references to `useTheme()` or other Vuetify composables, hidden `class="v-..."`. Migrate or remove.

### Task 5.2: Remove Vuetify from `nuxt.config.js`

**Files:**
- Modify: `nuxt.config.js`

- [ ] **Step 1: Remove the import**

At the top of `nuxt.config.js`:
```js
import vuetify from "vite-plugin-vuetify";  // ← remove this line
```

- [ ] **Step 2: Remove the `transpile` config**

```js
build: {
  transpile: ["vuetify"],  // ← remove "vuetify" from this array (or delete the build block if it becomes empty)
},
```

- [ ] **Step 3: Remove the vite plugin hook**

Remove the entire async module entry:
```js
async (options, nuxt) => {
  await nuxt.hooks.hook("vite:extendConfig", (config) => {
    config?.plugins?.push(vuetify());
  });
},
```

- [ ] **Step 4: Remove Vuetify CSS imports**

In the `css` array:
```js
css: [
  "vuetify/lib/styles/main.sass",  // ← remove
  "@mdi/font/css/materialdesignicons.min.css",  // ← keep for now; UIcon doesn't need it but @mdi/font is still imported elsewhere
  "~/assets/css/main.css",
  "~/assets/css/variables.scss",
  "~/assets/css/app.css",
  "~/assets/css/github-markdown.css",
],
```

- [ ] **Step 5: Save**

### Task 5.3: Remove Vuetify and `@mdi/font` deps

**Files:**
- Modify: `package.json`

- [ ] **Step 1: Remove the deps**

```bash
yarn remove vuetify vite-plugin-vuetify @mdi/font
```

(`@mdi/font` is no longer needed because all icons are now via `@nuxt/icon` Iconify.)

- [ ] **Step 2: Remove the `@mdi/font` CSS import from `nuxt.config.js`**

```js
css: [
  "@mdi/font/css/materialdesignicons.min.css",  // ← remove
  ...
],
```

- [ ] **Step 3: Restart dev server**

Ask user to stop+restart `yarn dev`. Wait for confirmation.

- [ ] **Step 4: Verify dev server**

Visit `http://localhost:8000/`. Page renders. All icons render (now from `@nuxt/icon`). No console errors. No console warnings about missing Vuetify.

- [ ] **Step 5: Bump version (minor — this is a major capability change), update CHANGELOG, commit**

`package.json`: `"0.X.Y"` → `"0.X+1.0"` (minor bump signals the architectural shift).

CHANGELOG entry under a new minor-version block:

```markdown
## [0.5.0] - 2026-05-07

### Removed
- `vuetify` and `vite-plugin-vuetify` packages.
- `@mdi/font` CSS (replaced by `@nuxt/icon` Iconify in Phase 4).
- All Vuetify-specific config in `nuxt.config.js` (vite plugin hook, `transpile`, CSS import).

### Changed
- Stack is now Nuxt 4.4.4 + Nuxt UI 4.7.1 + Tailwind 4 + native HTML. Migration from Vuetify is complete.
```

```bash
git add nuxt.config.js package.json yarn.lock CHANGELOG.md
git commit -m "feat!: remove vuetify, vite-plugin-vuetify, @mdi/font (v0.5.0)"
```

(`feat!` — exclamation marks the breaking architectural change in conventional-commit style; this is a minor bump, not a major, because the public site behavior is unchanged.)

### Task 5.4: Verify build clean

- [ ] **Step 1: Clean and rebuild**

```bash
rm -rf .nuxt .output dist
yarn install
yarn build
```

Expected: completes successfully, no errors, no warnings about missing Vuetify modules.

- [ ] **Step 2: `yarn generate` for the static SSG**

```bash
yarn generate
```

Expected: completes; `dist/` directory is populated.

- [ ] **Step 3: Run all tests**

```bash
yarn test && yarn test:e2e
```

Expected: all pass.

- [ ] **Step 4: Commit (if anything was adjusted during this verification)**

If Step 1–3 surfaced any issue requiring a fix, fix it and commit. Otherwise no commit needed.

### Task 5.5: Phase 5 checkpoint

- [ ] **Step 1: Mobile lightcap audit on the acceptance set**

This is the moment of truth. Compare every route to the Phase 0 baseline. The acceptance criteria from the spec apply here:
- A11y = 100 on every route in the acceptance set (hard gate)
- Mobile perf ≥ 92 on every route in the acceptance set (target band 92–98)
- No regressions in BP / SEO vs baseline

If any route fails the perf floor (≥92), do not declare the phase done. Investigate the slow route — common causes:
- A leftover heavy image without `loading="lazy"` / explicit dimensions
- An unused Tailwind plugin still loaded
- A component that should have been migrated but slipped through

- [ ] **Step 2: Hand back to user**

"Phase 5 complete. Vuetify is gone. Mobile perf on the acceptance set: [per-route numbers]. A11y still 100. Push for Netlify preview; I'll wait for your go-ahead before Phase 1.5 (trailing-slash polish)."

---

## Phase 1.5: Trailing-slash redirect

**Goal:** Eliminate the 770–870 ms 301 redirect penalty Lighthouse flags on directory-style routes (per DVFR v2.7.0).

### Task 1.5.1: Set `trailingSlash: true` in site + sitemap config

**Files:**
- Modify: `nuxt.config.js`

- [ ] **Step 1: Find existing site / sitemap config**

In `nuxt.config.js`, look for any `site:` or `sitemap:` blocks. If none exist, the site config is implicit; add explicit blocks.

- [ ] **Step 2: Add `trailingSlash: true` to both**

Example:
```js
site: {
  url: "https://i2i.illinois.gov",
  trailingSlash: true,
},
sitemap: {
  trailingSlash: true,
},
```

(Adapt to existing config structure if those keys already exist.)

- [ ] **Step 3: Verify dev server**

Visit `http://localhost:8000/contact` — it should redirect or render at `/contact/` (depending on how the dev server handles it). Visit `http://localhost:8000/contact/` directly — renders.

- [ ] **Step 4: Verify generate**

```bash
yarn generate
ls dist/contact/
```

Expected: `dist/contact/index.html` exists. (Netlify serves this at `/contact/` directory-style.)

- [ ] **Step 5: Bump version, update CHANGELOG, commit**

```markdown
## [0.5.1] - 2026-05-07

### Performance
- Set `trailingSlash: true` in site and sitemap config. Internal links and sitemap entries now use directory-style trailing slashes (`/contact/`, `/announcements/<slug>/`). Eliminates the 770–870 ms 301 redirect penalty Lighthouse flags on every directory-style route. Matches DVFR v2.7.0.
```

```bash
git add nuxt.config.js package.json CHANGELOG.md
git commit -m "perf: trailing-slash redirect (v0.5.1)"
```

### Task 1.5.2: Final acceptance checkpoint

- [ ] **Step 1: Mobile lightcap audit on the acceptance set (final)**

Capture the final numbers. Verify:
- A11y = 100 on every route
- Mobile perf ≥ 92 on every route in the acceptance set, with most in the 92–98 target band

- [ ] **Step 2: Write the final perf report**

Create `docs/perf/final-2026-05-07.md`:

```markdown
# i2i — final mobile-perf report (post-migration)

**Captured:** 2026-05-07 (on `feat/nuxt-ui-migration`, end of migration)
**Tool:** `lightcap run_audit`, mobile emulation, dev build at `localhost:8000`

## Final scores vs. baseline

| Route | Perf (before → after) | A11y | BP | SEO |
|---|---|---:|---:|---:|
| / | <baseline> → <final> | 100 | <num> | <num> |
| /program-overview | … | … | … | … |
| ... (all rows) ...

## Summary
- Average mobile Perf: <baseline avg> → <final avg> (+<delta>)
- Worst-route mobile Perf: <baseline worst> → <final worst>
- A11y: 100 maintained across all routes (zero regression)

## Notes
- <observations>
```

- [ ] **Step 3: Update `README.md`**

Add a brief "Stack" section describing the final architecture:

```markdown
## Stack

- Nuxt 4 (`^4.4.4`)
- Nuxt UI 4 (`^4.7.1`) — UI primitives
- Tailwind CSS 4 (`^4.2.4`) — utility-first styling
- `@nuxt/icon` (`^2.2.2`) — Iconify-backed icons (MDI set)
- `@nuxt/content` — markdown content
- Native HTML / semantic elements wherever Nuxt UI doesn't add value

## Migration history

This project migrated from Vuetify 3 to Nuxt UI 4 in May 2026 (branch `feat/nuxt-ui-migration`, v0.4.4 → v0.5.1, commits on 2026-05-07). See `CHANGELOG.md` for the full timeline and `docs/perf/baseline-2026-05-07.md` / `docs/perf/final-2026-05-07.md` for the before/after Lighthouse numbers.

## Component-authoring conventions

- Buttons: `<UButton>` for actionable, `<NuxtLink>` for navigation. Never `<component :is="…">` with a string component name.
- Icons: `<UIcon name="i-mdi-…">` (Iconify MDI set).
- Closed drawers: `inert` attribute, not `aria-hidden`.
- Markdown images: rendered through the local `app/components/content/ProseImg.vue` override (no zoom dialog).
- Reactive objects in `onMounted`: `const x = ref({...}); x.value = …` — never `let x = {}; x = …`.
```

- [ ] **Step 4: Bump version, update CHANGELOG, commit**

```markdown
## [0.5.2] - 2026-05-07 — Migration complete

### Documentation
- `docs/perf/final-2026-05-07.md` — final mobile-perf report; before/after delta vs Phase 0 baseline.
- `README.md` — updated stack, migration history, and component-authoring conventions.

### Branch merged
This version corresponds to the merge of `feat/nuxt-ui-migration` into `main`. The migration is complete.
```

```bash
git add docs/perf/final-2026-05-07.md README.md package.json CHANGELOG.md
git commit -m "docs: final perf report + README stack update (v0.5.2)"
```

- [ ] **Step 5: Hand back to user — final**

"Migration complete on `feat/nuxt-ui-migration`. Final mobile perf: [numbers]. A11y 100 across all routes. Push for the final Netlify preview; once you're satisfied, merge to main."

---

## Self-review notes (post-write)

- Spec acceptance criteria mapped to tasks: a11y-100 → checked at every commit + every phase checkpoint; mobile perf 92–98 → checked at every phase checkpoint and acceptance gate at Task 5.5; build clean → Task 5.4; Tier 2 fidelity → per-commit viewcap + per-phase user review; no SEO/BP regression → tracked in baseline + final reports
- All listed Vuetify components from the i2i grep covered (v-col, v-row, v-btn, v-img, v-card, v-container, v-card-title, v-progress-circular, v-icon, v-card-subtitle, v-spacer, v-card-text, v-card-actions, v-text-field, v-avatar, v-tooltip, v-sheet, v-list-item-title, v-list-item, v-divider, v-slide-group-item, v-slide-group, v-menu, v-list, v-form, v-expand-transition, v-dialog, v-card-item, v-textarea, v-table, v-no-ssr, v-main, v-footer, v-bottom-sheet, v-app-bar, v-app)
- All four `myTocObj` files explicitly handled (Task 1.6 + reactivity carries through Phase 4)
- Phase 1.5 is correctly placed at the end despite its number (matches DVFR's execution order)
- Test files updated as part of Phase 4 (Task 4.39) — not left to break
