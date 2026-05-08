# `astro/reference/` — archived legacy code & assets

Read-only archive of materials that informed the Nuxt → Astro migration but
are **not** part of the live build. Nothing here is compiled, served, or
tested by the Astro project.

The git history preserves these too — anyone needing a deeper history can
`git log -- astro/reference/...` or check out the pre-migration `main` via
`git checkout origin/main^^^^ -- <path>` (older `main` was the Nuxt site).

## Layout

```
astro/reference/
  README.md                       this file
  splash_compressed.svg           2.1 MB original banner; replaced by the
                                  smaller PNGs in astro/public/. Kept in
                                  case someone wants to optimize it later.

  documentation/                  internal dev docs from the Nuxt era
                                  (CODEBASE_INDEX, NUXT4_MIGRATION_GUIDE,
                                  PROJECT_DOCUMENTATION, etc.)

  accessibility-audit-results/    historical Lighthouse axe-core reports
                                  generated during the Nuxt accessibility
                                  audits (~50 .md and .json files)

  scripts/                        one-off Node scripts for local audits:
                                  accessibility-audit*.js, audit-quick.js,
                                  analyze-violations.js, audit-violations.json

  nuxt-app/                       full Nuxt 4 source tree as it stood at
                                  the migration point
    README.md
    app/                          pages, layouts, components, plugins
    creators/                     prebuild GraphQL → markdown pipeline
                                  (replaced by astro/src/content.config.ts)
    scripts/                      Nuxt-side scripts
    public/                       static assets (relevant ones already
                                  copied to astro/public/)
    src/                          old json fixtures
    tests/                        Nuxt vitest + playwright tests; see
                                  `tests/README.md` for the mapping to
                                  the new astro/tests/
    nuxt.config.js, jsconfig.json, tsconfig.json
    playwright.config.js, vitest.config.js, global.js
    package.json, yarn.lock
```

## Adding something back

If you need a piece of legacy code in the live site again:

1. Copy the file from `astro/reference/...` into the matching place under
   `astro/src/` or `astro/public/`.
2. If it's a Vue component, plan to either rewrite it as an `.astro` file
   or add `@astrojs/vue` to deps and use it as an island. (See
   `astro/MIGRATION.md` for which interactivity options apply.)
3. Wire it into a page or layout under `astro/src/pages/` or
   `astro/src/layouts/`.
