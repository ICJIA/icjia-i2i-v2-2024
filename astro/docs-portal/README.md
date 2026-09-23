# The /docs/ documentation portal

A public, unindexed, dark-only portal for the v3 reports, at
**<https://v3--i2i.netlify.app/docs/v3/>**. A port of
[ICJIA/icjia-docs](https://github.com/ICJIA/icjia-docs): the same manifest,
the same cards, each report wrapped in the same kind of dark shell — without
the password, the light theme, or Tailwind.

- `/docs/` — the portal home: one card per section.
- `/docs/v3/` — the three report cards: Progress Report, IDS Accessibility
  Assessment, Website Health Check.
- `/docs/v3/<report file>` — each report inside the portal: when it was last
  updated, its headline numbers ("At a glance"), big download tiles ("Take it
  with you": Word, AI-ready text, raw data, tables, screenshots), a tile for
  every section ("In this report"), a floating **↑ Contents** button, and a way
  back.

## How it builds

`pnpm build` runs `node docs-portal/build.mjs` before `astro build`. The
generator reads `docs.json`, wraps each report's body (from `docs/v3/`) in
`layout.html`, copies each report's Word file and companion files, and writes
it all to `astro/public/docs/` (gitignored). Astro copies `public/` into
`dist/` untouched. `pnpm docs:portal` runs the generator on its own.

**Never on the live site.** On Netlify's production build (`CONTEXT=production`,
the `main` branch) the generator deletes `public/docs/` and writes nothing —
see `docs/v3/MERGE-CHECKLIST.md` §7.

**Not indexed.** Every page has `<meta name="robots" content="noindex,
nofollow">`, and `netlify.toml` sends `X-Robots-Tag: noindex, nofollow` for
`/docs/*`, which also covers the downloads. There is deliberately no
`robots.txt` Disallow: it would stop crawlers from ever reading the noindex.

## Update a report — and its date

The portal is the managers' changelog: "What did you do on the site?" Every
accessibility scan, health check or piece of progress on the site goes into
its report, and **its `updated` date in `docs.json` moves with it** — that
date is what the card and the page show as "Updated" / "Last updated".

1. Rebuild the report as usual (`docs/v3/build-report.sh`,
   `docs/v3/build-audit.sh`), keeping its `.md`, `.llm.md`, `.docx` and `.html`
   in step.
2. Set that page's `updated` in `docs.json` to today.
3. Update its `highlights` if the headline numbers changed.
4. Commit and push `v3`.

The progress report's card also shows its newest diary week, read from the
report itself.

## Add a report

1. Put the HTML (and its `.docx`) in the section's `source` directory.
2. Add a `pages[]` entry to the section in `docs.json`.
3. Make a cover (below) and set `image`.
4. `pnpm docs:portal`, look at it (`python3 -m http.server 4330 --directory public`,
   then <http://127.0.0.1:4330/docs/>), commit, push.

A report whose markup the theme has never seen renders with plain prose
styling — readable, not broken — until `styles.css` learns its components.

### Manifest fields

| Field | Where | Required | Notes |
|---|---|---|---|
| `title`, `description` | site | yes | The home page's title and lead |
| `url` | site | yes | Origin for canonical and `og:image` URLs, no trailing slash |
| `image` | site | yes | The home page's `og:image`, under `/docs/assets/og/` |
| `rewriteOrigins` | site | no | Links to `<origin>/<file>` are pointed at the portal's copy when the portal publishes that file |
| `slug`, `title`, `description`, `category` | section | yes | `slug` → `/docs/<slug>/`; `assets` is reserved |
| `source` | section | yes | Directory of the section's reports, relative to `docs.json` |
| `url` | section | no | `https://` link on the section title (new tab) |
| `image` | section, page | no | Cover and `og:image`, under `/docs/assets/og/` |
| `slug`, `title`, `description`, `file` | page | yes | `file` is the source HTML and the output name |
| `updated` | page | yes | `YYYY-MM-DD`, the day the report last changed — shown on its card and its page |
| `badge` | page | no | `"latest-week"`: the card and page also show the newest diary week in the report |
| `downloads` | page | no | `[{ kind, file }]`; `kind` is `docx`, `llm` (`.llm.md`), `md`, `json`, `zip` or `gallery` (`.html`). One tile each, published beside the report |
| `highlights` | page | no | 1–4 `{ value, label }` "At a glance" tiles — numbers copied from the report, never made up |
| `companions` | page | no | Files or directories the report links to, published beside it |
| `category` | page | no | Groups cards under a heading |

Cards appear in manifest order.

## What it will and will not publish

Only what the manifest names: the pages, their `downloads`, their
`companions`, and the portal's own `assets/`. Never a directory copy —
`docs/v3/` also holds `MERGE-CHECKLIST.md`, which names state employees by
email address. The build **fails** if any published HTML contains a `<script>`
or any published `.html`/`.md`/`.json`/`.csv`/`.txt` contains an email
address, and deletes the half-built output.

## Tables

Each report's tables lose pandoc's fixed column widths, so columns size to
their content; a cell of 80+ characters keeps its column at least 16rem wide,
so a table with many long columns scrolls sideways instead of squeezing them.

### Wide tables

On screens 70rem and wider the article widens by 12rem and pads itself by
6rem a side, so the text column stays 52rem while tables and spreadsheets grow
into that padding. Keep it that way: pulling tables past the article's box
with negative margins alone made axe unable to tell what was behind their
cells, and every contrast checker built on it reported them as "needs review"
or guessed from pixels.

## Covers

`design/cover.html` renders each 1072×563 cover (card cover and `og:image`):

```bash
cd astro/docs-portal && python3 -m http.server 8765 --bind 127.0.0.1
# screenshot at 1072×563 (viewcap), e.g.
#   http://127.0.0.1:8765/design/cover.html?kind=HEALTH%20CHECK&title=Website%20Health%20Check&sub=…&mono=HC
# save to assets/og/<name>.png, then compress:
pngquant --quality=85-98 --speed 1 --strip --force --output assets/og/<name>.png assets/og/<name>.png
```

## Fonts

Public Sans (variable) and IBM Plex Mono 400/600, latin subset, from
fontsource 5.3.0, self-hosted in `assets/fonts/` under the SIL Open Font
License (`LICENSE-*.txt`). The site's CSP (`font-src 'self' data:`) rules out
Google Fonts.

## Tests

- `tests/unit/docsPortal*.test.ts` — the generator, from fixtures and against
  the real `docs.json`.
- `tests/features/docs-portal.feature` + `tests/e2e/docs-portal.test.ts` —
  local scenarios in `pnpm test:e2e`; the deployed ones with `pnpm test:portal`.

## Retiring it

`docs/v3/MERGE-CHECKLIST.md` §7 lists every file to delete.
