# Nuxt + Vuetify → Astro 6 Migration Playbook

A reusable playbook for migrating a content-driven Nuxt + Strapi site to
Astro, derived from migrating `i2i.illinois.gov`. Tracks the rationale
behind each decision so the same steps can be applied to other ICJIA sites.

**Stack target**

- Astro `6.3.x`
- Node `22.22.2` LTS
- Tailwind CSS `4.x` (via `@tailwindcss/vite`)
- Vue `3.x` for the few interactive islands (search, gallery slider)
- Strapi (unchanged) — same `i2i.icjia-api.cloud/graphql` endpoint

---

## The big question: do we still need `/creators`?

**Short answer: no.** All 15 scripts under `creators/` collapse into:

| Old script (Nuxt) | New equivalent (Astro) |
| --- | --- |
| `createMarkdownPages.js` | `pages` collection in `src/content.config.ts` |
| `createMarkdownBiographies.js` | `biographies` collection |
| `createMarkdownAnnouncements.js` | `announcements` collection |
| `createMarkdownSpotlights.js` | `spotlights` collection |
| `createMarkdownGraduations.js` | `graduations` collection |
| `createMarkdownCohorts.js` | `cohorts` collection |
| `createManualPages.js` | static array in `src/lib/manualPages.ts` (one file) |
| `createSearchIndex.mjs` | `src/lib/buildSearchIndex.ts` (build-done hook) |
| `createSitemap.mjs` | `@astrojs/sitemap` integration (auto) |
| `createSiteRoutes.js` | unnecessary — Astro generates routes from `getStaticPaths()` |
| `createContentDirectory.js` | unnecessary — no markdown fixtures to clean |
| `createDocumentationHTML.js` | keep as-is, run separately (orthogonal) |
| `createLocalMeta.mjs` | keep as-is, runs locally for dev (orthogonal) |
| `waitForServer.js` | unnecessary — Astro doesn't need a stub server |
| `utils.js` | unnecessary — fold into `src/lib/strapi.ts` |

### Why this works in Astro but not in Nuxt 3 / Nuxt Content 2

The Nuxt + Strapi project is forced into a **two-stage build** because
`@nuxt/content@2.x` reads from filesystem markdown — it can't ingest
GraphQL directly. So `/creators` exists to translate Strapi → markdown
files → Nuxt Content store. That's the entire reason the directory
exists. It's a glue layer, not business logic.

Astro 6's [Content Collections with custom loaders](https://docs.astro.build/en/reference/content-loader-reference/)
fetch from any source — REST, GraphQL, a database — at build time, with
the same schema validation, the same content types, and the same
`getCollection()` query API. The translation layer disappears.

### What `src/content.config.ts` does

A single file, ~330 lines, defines all 6 content collections. Each one:

1. Declares a custom `loader` that calls `strapiQuery()` against
   `https://i2i.icjia-api.cloud/graphql` with the same query the old
   `createMarkdown*.js` script used.
2. Defines a `zod` schema that validates the response — buys back the
   type-safety the old scripts had implicitly via the JSON shape.
3. Adds a `transform` step that computes the same derived fields the
   old scripts wrote: `headshotURL`, `path`, `rawText`, `postDate`.

Net effect: the build is now one process — `astro build`. Strapi failures
fail the build loudly (zod throws) instead of silently writing an empty
JSON fixture.

### What about `searchIndex.json` and `siteMeta.json`?

`createSearchIndex.mjs` reads `app/assets/json/biographies.json` etc. and
writes a Fuse.js-friendly `searchIndex.json` to `src/`. The Astro
equivalent is `src/lib/buildSearchIndex.ts`, called from a custom
integration's `astro:build:done` hook. It reads from the live content
collections (not filesystem fixtures) and writes
`dist/searchIndex.json` + `dist/siteMeta.json`.

The search page (`src/pages/search.astro`) loads these as static JSON via
`fetch('/searchIndex.json')` and feeds them to Fuse.js — same UX as
the Nuxt version, but with the framework managing the data flow.

### What about `sitemap.xml`?

`@astrojs/sitemap` walks every route Astro emits and builds the sitemap
automatically. Replaces `creators/createSitemap.mjs` (35 lines) with one
import + a filter callback for `hideFromSitemap` parity.

---

## Visual parity goal: invisible migration

End users should not be able to tell the site moved off Vuetify. The
Astro migration mirrors the live site's:

- Nav: 90px-tall fixed white app-bar with logo, title, dropdown menus, mobile hamburger
- Footer: dark slate with site map, ICJIA contact info, copyright
- Skip-links for a11y
- Page padding (`padding-top: 90px` to clear the fixed nav)
- Brand colors: `#1976d2` blue, `#b34a14` spotlight orange, `#d4a047` bio gold, `#ffab05` newsletter yellow
- Card shadows: same 3-layer Vuetify elevation-4 / elevation-10 stack
- Roboto font with Lato/Raleway accents
- 175×175 bio headshot, `object-fit: cover`
- Spotlight detail page with the post-WCAG-AA orange banner

Implementation: `src/components/SiteNav.astro` and `SiteFooter.astro`
port the Vuetify components to plain HTML + Tailwind 4. The mobile menu
uses `<details>` so the page ships zero JS (Astro 6 zero-JS-default).

---

## Per-page migration order

Suggested order (lowest risk → highest):

1. `/biographies` (list page) — done in this branch as the proof
2. `/biographies/[slug]` (detail) — same shape as list, just one card
3. `/announcements` (list)
4. `/announcements/[slug]` (detail with markdown body)
5. `/spotlights` (list, then `[slug]` with media slider as Vue island)
6. `/graduations` (list, then `[slug]`)
7. `/cohorts` (list, then `[slug]`)
8. `/program-overview`, `/resources` (manual pages, mostly markdown)
9. `/contact`, `/search`, `/translate` (interactive — Vue islands)
10. `/` (homepage — multiple sections, last because it's most complex)

At step 9 we can swap the Netlify deploy from Nuxt to Astro. Steps 10
can ship after.

---

## Build & deploy

Local:

```bash
cd astro
yarn install
yarn dev      # http://localhost:4321
yarn build    # writes ./dist
yarn preview  # serves ./dist on http://localhost:4321
```

Netlify (when ready to flip the deploy):

```toml
# netlify.toml — replace top-level [build] block with:
[build]
  base = "astro"
  command = "yarn build"
  publish = "astro/dist"

[build.environment]
  NODE_VERSION = "22.22.2"
  PUBLIC_API_BASE_URL = "https://i2i.icjia-api.cloud"
  PUBLIC_BASE_URL = "https://i2i.illinois.gov"
```

Until the migration is complete, the live `main` deploy continues running
the Nuxt build. The `migration/astro-full` branch deploys to a Netlify
preview URL via branch deploys (no main config change required).

---

## What's NOT in this branch yet

The foundation is in place; per-page work to follow:

- [x] Astro 6.3.1 + Node 22 + Tailwind 4 scaffold
- [x] All 6 content collections defined and validated against the live Strapi schema
- [x] Site nav, footer, skip links, base layout
- [x] `/biographies` list page rendering from the `biographies` collection
- [ ] `/biographies/[slug]` detail page
- [ ] `/announcements` list + detail
- [ ] `/spotlights` list + detail (with MediaSlider as Vue island)
- [ ] `/graduations` list + detail
- [ ] `/cohorts` list + detail
- [ ] Homepage with HomeSplash, HomeProgramOverview, HomeProgramApproach, HomeCohorts, HomeContact, HomeDirectory, HomeProgramHistory, HomeResources sections
- [ ] `/search` (Fuse.js island, consumes `/searchIndex.json`)
- [ ] `/contact`, `/translate`, `/email`, `/404`
- [ ] `searchIndex.json` builder integration (file scaffolded, not wired into astro.config.ts yet)
- [ ] Production `netlify.toml` flip (currently Nuxt deploys to main)

Each remaining page is well-scoped — same pattern as `/biographies`:
`getCollection(...)`, render with the same Tailwind classes the live
Nuxt site uses, wrap in `<BaseLayout>`.
