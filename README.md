<p align="center">
  <img src="astro/public/og-template.png" alt="Institute 2 Innovate (i2i) — Capacity-building hub for Illinois community-based organizations" width="600">
</p>

# Institute to Innovate (i2i)

The Illinois Criminal Justice Information Authority (ICJIA) capacity-building
hub for Illinois community-based organizations.

Live site: **<https://i2i.illinois.gov>** · Mobile Lighthouse: A11y 100 /
Perf 100 / BP 100 / SEO 100 (as of v0.2.1).

## Tech stack

- **Framework**: Astro 6.3 (static site)
- **Node.js**: 22.22.2 LTS
- **Package manager**: pnpm 10.33+ (`packageManager` field in
  [`astro/package.json`](./astro/package.json) pins it; `corepack enable`
  fetches the right version)
- **Styling**: Tailwind CSS 4 (via `@tailwindcss/vite`)
- **Fonts**: Self-hosted Roboto via `@fontsource/roboto`
- **Image pipeline**: `astro:assets` + Sharp → build-time WebP variants
- **Content source**: Strapi GraphQL — `https://i2i.icjia-api.cloud/graphql`
- **Search**: Fuse.js (single-page island, ~26 KB on `/search` only)
- **Analytics**: Self-hosted Plausible (`plausible.icjia.cloud`)
- **Deployment**: Netlify static hosting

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
yarn build        # writes to astro/dist/ (36 routes, ~1.5 s)
yarn preview      # serve the build at http://localhost:4321
```

## Tests

```bash
cd astro
yarn test         # vitest unit tests (43 tests, ~150 ms)
yarn test:e2e     # playwright e2e (builds + serves first; slower)
```

## Deployment

Netlify is configured (see [`netlify.toml`](./netlify.toml)) to:

- `cd astro/`, then `yarn build`
- publish `astro/dist/`
- pin Node 22.22.2 and skip browser-binary downloads (Playwright is dev-only)

The build pulls live data from Strapi at build time — there is **no**
prebuild pipeline. See [`astro/MIGRATION.md`](./astro/MIGRATION.md) for the
full story on how the previous `/creators/` directory collapsed into one
content config.

## Project structure

```
astro/
  src/
    pages/             route-driven pages (.astro)
    layouts/           BaseLayout — site shell
    components/        SiteNav, SiteFooter, SkipLinks
    lib/               strapi GraphQL helper, markdown renderer,
                       date format, slug, navConfig, manualPages
    content.config.ts  Strapi → Astro Content Collections (the heart
                       of the migration; replaces /creators/)
    styles/
  public/              static assets (favicon, splash images, robots.txt)
  tests/
    unit/              vitest unit tests
    e2e/               playwright e2e tests
  reference/           archived legacy code (not built/served)
  astro.config.ts
  package.json
  ...

netlify.toml           build configuration (cd astro && yarn build)
.gitignore
.nvmrc                 22.22.2
README.md              this file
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
  hydration payload. This site has only 3 small interactive islands
  (search, gallery slider, TOC) — every other page ships HTML + CSS only.
- **Per-page CSS scoping.** Each route gets only the styles it uses,
  inlined into the HTML when small enough. Eliminates the monolithic
  `/_nuxt/entry.css` blocker that pinned the Nuxt build at 90–91 mobile
  perf even after critical-CSS extraction.
- **Direct Strapi build-time fetching.** Astro Content Collections accept
  any source (REST, GraphQL, DB). The previous `/creators/` directory
  (15 Node scripts that fetched Strapi → wrote markdown fixtures →
  Nuxt Content read them) collapsed into one `src/content.config.ts`.
- **HTML-first mental model.** Pages are `.astro` files (HTML + a
  build-time JS frontmatter block). You opt into reactivity per island
  with `client:load` / `client:visible` / `client:idle` directives.
  See [`astro/CRASH_COURSE.md`](./astro/CRASH_COURSE.md) for the Vue/Nuxt
  developer's guide.
- **Faster builds and deploys.** ~1.5 s `astro build` vs. ~22 s
  `nuxt generate` for the same content. ~17 s Netlify deploy total
  (install + build + upload) vs. several minutes for Nuxt.
- **Smaller dist.** ~44 KB total output for the migrated routes vs.
  ~119 MB on Nuxt (107 routes with JS chunks + CSS).

### Astro cons (honest tradeoffs)

- **Less mature ecosystem.** Fewer first-party integrations than the
  Nuxt module catalog. For example, Nuxt UI 4 does not exist on
  Astro — accessible primitives (modals, dropdowns, tooltips) are
  hand-rolled or come from generic libraries with manual a11y wiring.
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
  publishing a new article in Strapi requires triggering a rebuild
  (Netlify build hook or scheduled deploy). The Nuxt site had the
  same property since it deployed via `nuxt generate`, but worth
  flagging if you're tempted to compare to Astro's SSR mode.

### Performance comparison (mobile Lighthouse, production build)

| | Nuxt+Vuetify (Phase 0) | Nuxt+Nuxt UI (v0.5.4) | Astro 6 (current) |
| --- | ---: | ---: | ---: |
| Avg Performance | 76 | 87 | 99 |
| Avg Accessibility | 100 | 100 | 100 |
| Worst route | 35–44 | 50–55 | 98 |
| Routes ≥ 92 | 3 | 1 | 16 |
| `astro build` / `nuxt generate` | n/a | ~22 s | **~1.5–3 s** |
| `dist/` size | 119 MB | 119 MB | **~44 KB** (migrated routes) |
| Netlify deploy total | ~2–3 min | ~2–3 min | **~17 s** |

The performance gap is largely structural — driven by the points in
"Astro pros" above (no JS bundle, per-page CSS, direct content fetch).
It is not a configuration tweak that could have been applied to the
Nuxt build; the four perf-tuning passes against the Nuxt v0.5.x stack
(non-blocking fonts, inlined SSR styles, async entry CSS, payload
extraction) eliminated render-blocking resources but didn't move the
mobile-perf score because the Vue+hydration runtime is the binding
constraint.

## Documentation

- [`astro/CRASH_COURSE.md`](./astro/CRASH_COURSE.md) — Astro 6 for a
  Vue/Nuxt developer. Mental model, file equivalence, anatomy of a
  `.astro` file, Content Collections, islands, build pipeline.
- [`astro/MIGRATION.md`](./astro/MIGRATION.md) — Nuxt+Vuetify → Astro 6
  migration playbook, including the answer to "do we still need
  /creators?" and the per-page mapping.
- [`astro/CHANGELOG.md`](./astro/CHANGELOG.md) — Astro-rebuild version
  history.
- [`CHANGELOG.md`](./CHANGELOG.md) — root project history (Nuxt era +
  Vuetify→Nuxt UI migration).
- [`astro/reference/documentation/`](./astro/reference/documentation/) —
  archived internal dev docs from the Nuxt era.
