# Institute to Innovate (i2i)

The Illinois Criminal Justice Information Authority (ICJIA) capacity-building
hub for Illinois community-based organizations.

## Tech stack

- **Framework**: Astro 6.3 (static site)
- **Node.js**: 22.22.2 LTS
- **Package manager**: Yarn 1.22.x
- **Styling**: Tailwind CSS 4 (via `@tailwindcss/vite`)
- **Content source**: Strapi GraphQL — `https://i2i.icjia-api.cloud/graphql`
- **Search**: Fuse.js (single-page island, ~26 KB on `/search` only)
- **Deployment**: Netlify static hosting

The live source lives in [`astro/`](./astro/). The `astro/reference/` directory
holds archived legacy code (Nuxt source, the prior `/creators` prebuild
pipeline, accessibility-audit history, and dev docs) for reference only —
none of it is part of the current build.

## Quick start

```bash
cd astro
yarn install
yarn dev          # http://localhost:4321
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

## Documentation

- [`astro/MIGRATION.md`](./astro/MIGRATION.md) — Nuxt+Vuetify → Astro 6
  migration playbook, including the answer to "do we still need
  /creators?" and the per-page mapping
- [`CHANGELOG.md`](./CHANGELOG.md) — version history
- [`astro/reference/documentation/`](./astro/reference/documentation/) —
  archived internal dev docs from the Nuxt era
