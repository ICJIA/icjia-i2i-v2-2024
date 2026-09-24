# The /docs/ documentation portal

A public, unindexed, dark-only portal for the v3 reports, at
**<https://v3--i2i.netlify.app/docs/v3/>**. A port of
[ICJIA/icjia-docs](https://github.com/ICJIA/icjia-docs): the same manifest,
the same cards, each report wrapped in the same kind of dark shell — without
the password, the light theme, or Tailwind. The same portal, behind a
password, is what **<https://i2i-docs.netlify.app>** serves (below).

- `/docs/` — the portal home: one card per section.
- `/docs/v3/` — the five cards, first to last: What i2i Needs to Do (the
  content checklist) and the Merge Checklist (`docs/v3/MERGE-CHECKLIST.md`),
  both built by `docs/v3/build-checklist.sh`; Progress Report; IDS
  Accessibility Assessment; Website Health Check.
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

```bash
node docs-portal/build.mjs                        # → astro/public/docs/
node docs-portal/build.mjs --out <dir>            # somewhere else
node docs-portal/build.mjs --ignore-context       # build even on CONTEXT=production
```

**Not indexed.** Every page has `<meta name="robots" content="noindex,
nofollow">`, and `netlify.toml` sends `X-Robots-Tag: noindex, nofollow` for
`/docs/*`, which also covers the downloads. There is deliberately no
`robots.txt` Disallow: it would stop crawlers from ever reading the noindex.

## The password-protected docs site

i2i-docs.netlify.app is a second Netlify site built from this repo: production
branch `v3`, base directory `docs/v3`, configured by `docs/v3/netlify.toml`,
staged by `docs/v3/publish.sh`. Every push to `v3` rebuilds both sites from the
same reports. `publish.sh`:

1. runs this generator into `_site/docs/` with `--ignore-context`, because
   that site's *production* branch is `v3` — the skip exists for
   i2i.illinois.gov only, and without the flag the site would deploy empty;
2. copies the annotations `.docx` to the root, the one file published only
   there;
3. writes a `_redirects` that sends `/` to `/docs/v3/` (302) and every address
   the site served before the portal to the portal's copy (301), so saved and
   emailed links keep working;
4. rewrites `llms.txt` to the portal's paths and adds a `robots.txt` that
   disallows everything: right for a password-protected site nothing links
   to, and wrong for the public portal (see **Not indexed** above).

Its CSP (`docs/v3/netlify.toml`) is stricter than the i2i site's: no scripts
at all; styles, fonts and images only from the site itself, plus the inline
styles and `data:` pictures the reports carry. The portal needs nothing more.
The `noindex` meta travels with every page, and that site's `X-Robots-Tag`
header covers the downloads.

## Update a report — and its date

The portal is the managers' changelog: "What did you do on the site?" Every
accessibility scan, health check or piece of progress on the site goes into
its report, and **its `updated` date in `docs.json` moves with it** — that
date is what the card and the page show as "Updated" / "Last updated".

1. Rebuild the report as usual (`docs/v3/build-report.sh`,
   `docs/v3/build-audit.sh`, `docs/v3/build-health.sh`,
   `docs/v3/build-checklist.sh`), keeping its `.md`,
   `.llm.md`, `.docx` and `.html` in step. (The health check's numbers live in
   its `.json`; its build redraws the charts from them.)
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
| `companions` | page | no | Files or directories the report or its downloads link to by path (a Markdown edition's pictures, say), published beside it |
| `category` | page | no | Groups cards under a heading |

Cards appear in manifest order.

## What it will and will not publish

Only what the manifest names: the pages, their `downloads`, their
`companions`, and the portal's own `assets/`. Never a directory copy —
`docs/v3/` also holds working files, among them `security-review.md`, which
describes the site's defences. (`MERGE-CHECKLIST.md` was kept out because it
named state employees by email address, until those were taken out on
2026-09-24 so it could be published.) The build **fails** if any published HTML contains a `<script>`
or any published `.html`/`.md`/`.json`/`.csv`/`.txt` contains an email
address, and deletes the half-built output.

## Tables

Each report's tables lose pandoc's fixed column widths, so columns size to
their content; a cell of 80+ characters keeps its column at least 16rem wide,
so a table with many long columns scrolls sideways instead of squeezing them.

### Changes and icons

A short "before → after" cell ("⚠️ 14 · 18 → ✅ 0", "94 → 100") stays on one
line, and when the after side is a pass it is green: that is the fix, and the
fix is what a reader looks for. Each status icon (✅ ⚠️ ℹ️ ❌) shows what it means
the moment the pointer is on it. The reports carry that in a `title`, which a
browser shows only after a second's rest; the portal moves it to `data-tip` and
shows it as a tooltip anchored to the icon, which a table's scroll box cannot
clip. Screen readers use the icon's `aria-label`, and "What the icons mean"
above each table is the key for everyone.

### Wide tables

On screens 70rem and wider the article widens by 12rem and pads itself by
6rem a side, so the text column stays 52rem while tables and spreadsheets grow
into that padding. Keep it that way: pulling tables past the article's box
with negative margins alone made axe unable to tell what was behind their
cells, and every contrast checker built on it reported them as "needs review"
or guessed from pixels.

## What the checkers ask for

The portal's pages are held to the same bar as the site's: axe-core 0
violations, Lighthouse accessibility 100, Pa11y 0 errors *and* 0 warnings, on
desktop and phone. The warnings are HTML_CodeSniffer's manual-check items, and
the generator answers each one in markup or CSS, so no report needs editing
for them:

- every data table gets a visually hidden `<caption>` from the heading above
  it, numbered when one heading has several tables (H39.3);
- a paragraph that is only bold or only italic keeps its look through
  `.p-lead` / `.p-note`: a paragraph whose only child is an emphasis element
  reads as a heading in disguise (H42);
- a sentence with two links has each wrapped in `.prose-link`, so the
  paragraph is not asked to become a list (H48);
- `<pre>` becomes `.code-block`, which keeps the line breaks and wraps instead
  of scrolling in two directions (1.4.10, C32);
- text only screen readers get (`.u-visually-hidden`) and the cards' date
  chips stay in flow — a 1px clipped box, a grid cell shared with the cover —
  because a contrast checker cannot tell what is behind absolutely positioned
  text (G18.Abs). Inside a flex container, put the hidden span inside the
  text's own element, or it costs a gap; and start it with a word, not
  punctuation, because Chrome puts a space before it when naming the link;
- nothing sits on a translucent or gradient background, every cover has a
  description, and the header's two links are a list.

The transforms are unit-tested in `tests/unit/docsPortalTransform.test.ts`
("HTML_CodeSniffer patterns in report markup").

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
- `tests/features/docs-site.feature` + `tests/e2e/docs-site.test.ts` — the
  password-protected copy, live: `DOCS_SITE_PASSWORD='…' pnpm test:docs`. It
  compares every page byte for byte with a local build, follows every old
  address, and renders the portal in a browser under that site's CSP.

## Retiring it

`docs/v3/MERGE-CHECKLIST.md` §7 lists every file to delete — and the docs
site, which builds from this generator, has to be retired or re-pointed first.
