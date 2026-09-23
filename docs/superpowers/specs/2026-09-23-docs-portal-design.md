# i2i v3 documentation portal — design

**Status:** approved in conversation on 2026-09-23; this document is the written record.
**Branch:** `v3` only. **Model:** [ICJIA/icjia-docs](https://github.com/ICJIA/icjia-docs).

## Goal

A public, temporary, dark-only documentation portal on the v3 preview
(`https://v3--i2i.netlify.app/docs/`) that presents the three v3 reports to
managers as cards, and opens each report inside the portal:

1. The Progress Report — `docs/v3/i2i-v3-progress-report-v1.1.html`
2. The IDS Accessibility Assessment — `docs/v3/IDS-accessibility-assessment-i2i-v3draft.html`
3. The Website Health Check — `docs/v3/i2i-website-health-check.html`

No password. Not indexed by search engines. Never on the live site.

## Decisions

| Question | Decision |
|---|---|
| How a report appears | Wrapped in the dark portal shell, like icjia-docs. The reports' own light CSS is dropped and every component they use gets a dark equivalent. |
| URL layout | `/docs/` is the portal home (one card per section); `/docs/v3/` holds the three report cards. |
| At merge to `main` | Never on the live site. The generator writes nothing when Netlify's `CONTEXT` is `production`. |
| Build approach | A port of icjia-docs' generator in `astro/docs-portal/`, run before `astro build`. Not Astro pages; not the separate i2i-docs site. |
| Word downloads | Yes — a "Download Word version" link on each report page. |
| Access | Public. `noindex, nofollow` by meta tag **and** `X-Robots-Tag` header; no `robots.txt` Disallow (it would hide the noindex from crawlers). |

## Architecture

### Files

```
astro/docs-portal/
  docs.json          manifest — the only file edited to add or change a document
  build.mjs          CLI entry: reads the manifest, validates, writes the portal
  lib.mjs            pure functions (render, transform, validate) — unit-tested
  layout.html        page shell: head, header, main, footer — no <script>
  styles.css         the dark theme, plain CSS (no Tailwind)
  assets/            icjia-logo.png, fonts/ (woff2 + OFL.txt), og/ (cover PNGs)
  design/cover.html  cover template — render at 1072×563, screenshot to assets/og/
  README.md          how to add or update a document
```

Output goes to `astro/public/docs/` (gitignored). Astro copies `public/`
into `dist/` untouched, so the portal deploys with the site but is not part
of it: no Astro layout, no Tailwind, not in the sitemap, not in site search.

### Build and gating

`astro/package.json`: `"build": "node docs-portal/build.mjs && astro build"`.

- `CONTEXT=production` (Netlify's build of `main` → i2i.illinois.gov): delete
  `public/docs/`, log that the portal was skipped, exit 0. Nothing ships.
- Any other context (the `v3` branch deploy, deploy previews, local builds):
  delete `public/docs/` and regenerate it from scratch.

The generator reads its sources from `../docs/v3/` — outside the Netlify base
directory (`astro/`) but inside the cloned repository, so it is available at
build time.

### Manifest (`docs.json`)

icjia-docs' fields, plus the ones this portal needs:

| Field | Where | Notes |
|---|---|---|
| `title`, `description`, `url` | site | `url` is `https://v3--i2i.netlify.app` — the origin for canonical and `og:image` URLs |
| `rewriteOrigins` | site | Absolute origins whose links to *published* files are repointed at the portal's copy: `["https://i2i-docs.netlify.app"]` |
| `slug`, `title`, `description`, `category` | section | As icjia-docs. `slug` is `v3` → `/docs/v3/` |
| `url` | section | Optional `https://` link on the section title (new tab) — the v3 draft |
| `source` | section | Directory holding the section's documents, relative to `astro/`: `../docs/v3` |
| `image` | section, page | Cover and `og:image`, an absolute path under `/docs/assets/og/` |
| `slug`, `title`, `description`, `file` | page | `file` is the source HTML **and** the output filename |
| `date` | page | ISO `YYYY-MM-DD`. Required, except with `badge` (below), where it must be omitted |
| `badge` | page | Optional. `"latest-week"`: the card badge shows the newest diary week label found in the document |
| `download` | page | Optional Word file, offered on the report page and published beside it |
| `companions` | page | Optional files/directories, relative to `source`, published verbatim beside the page because it links to them |
| `category` | page | Optional grouping, as icjia-docs |

Dropped from icjia-docs: `categoryOrder`. Cards and groups follow manifest
order (groups in order of first appearance) instead of newest-first — for a
fixed set of three, reading order beats date order.

The `v3` section lists, in order:

1. **Progress Report** — `badge: "latest-week"`, `download` the `.docx`,
   `companions` its `.md` and `.llm.md` (published so the repointed links land).
2. **IDS Accessibility Assessment** — `date: 2026-09-22`, `download` the
   `.docx`, `companions`: `-screens.html`, `.md`, `.llm.md`, `.json`,
   `assets/audit/tables/`, `assets/audit/screens/`.
3. **Website Health Check** — `date: 2026-07-23`, `download` the `.docx`.

### Routes

| URL | Content |
|---|---|
| `/docs/` | Hero ("Documentation"), counts (sections · documents · updated), one card per section, grouped by category |
| `/docs/v3/` | Breadcrumb (Docs / i2i v3), section head (title links to the draft ↗), the three report cards in one row |
| `/docs/v3/<file>` | The wrapped report: breadcrumb, Word download link, the report, back link |
| `/docs/v3/<companion>` | Companion files, verbatim, at the same relative paths as in `docs/v3/` |
| `/docs/assets/…` | Stylesheet, fonts, logo, covers |

Keeping each report's original filename keeps its relative links (gallery,
CSVs, Markdown) working with no rewriting.

### Rendering (port of icjia-docs `build.js`)

**Kept:** manifest validation; card markup (cover with the date badge outside
the `aria-hidden` cover, stretched full-card link, visually hidden link
context); home, section and document page assembly; `extractBody`,
`wrapTables`, `focusableCodeBlocks`, `colorTrends`, `siteTitleLink`; the
placeholder cover when no image is given.

**Changed:**

- Dark only — no theme toggle, no theme script, **no `<script>` anywhere**.
- Everything nested under `/docs/`; breadcrumb root is "Docs" (not "Home",
  which would read as the i2i home page).
- No Google Fonts, no Plausible.
- `wrapTables` leaves tables already inside `.table-scroll` or
  `.sheet__scroll` alone (the reports' build scripts add those) and adds
  `tabindex="0"` to existing wrappers that lack it.
- `badge: "latest-week"` — finds every `Week N · <range>, <year>` label
  (the three shapes `build-report.sh` permits: `September 20–26, 2026`,
  `August 30 – September 5, 2026`, `December 27, 2026 – January 2, 2027`),
  takes the highest week number, shows it verbatim as the badge, and uses the
  week's first day as the page's date for ordering and the section's
  "updated" date. The badge is text, not a `<time>`. No label → build fails.
- Link repointing: in wrapped pages, `href="<rewriteOrigin>/<name>"` becomes
  `href="<name>"` when `<name>` is published in the same section. Unpublished
  targets (the annotations `.docx`) and the bare origin (which the report
  names in its own link text) are left alone.
- Report page toolbar: "Download Word version (.docx · N KB)" when `download`
  is set.

**Chrome:** header = ICJIA logo, "/ Documentation" (→ `/docs/`), and a quiet
"Open the v3 draft ↗" link where the theme toggle was. Footer = "ICJIA Web
Team · Temporary documentation portal" / "Not indexed by search engines ·
© <year>".

### Theme

- icjia-docs' dark tokens are the only palette; `color-scheme: dark`.
- Public Sans (variable, latin) and IBM Plex Mono 400/600 (latin), self-hosted
  woff2 with the OFL licence beside them — the site's CSP (`font-src 'self'
  data:`) blocks Google Fonts.
- Reading column ≈ 52rem (icjia-docs: 44rem); tables and spreadsheets may use
  the full content width.
- Dark equivalents for everything the reports use: the pandoc title block
  (title, subtitle, author, date badge), headings, links, lists, `strong`,
  `hr`, tables and `.table-scroll`, the spreadsheets (`.sheet*`: bar, CSV
  button, sticky header and row numbers, zebra and hover rows, keys), status
  icons (`.ico*`, `.ico-key`), `<details>` expanders, blockquote callouts, the
  blockquote call-to-action pill, the red **draft** tag on links to the
  preview site (`a[href^="https://v3--i2i.netlify.app"]:not(:has(img))`),
  block pictures inside links, images framed on white, `code`, `pre`,
  `.sourceCode`.
- Print: icjia-docs' forced-light print block, extended to the spreadsheets
  and the draft tag.

## What becomes public

Published = the generated pages, plus each page's `download` and
`companions`, plus the portal's own assets. Nothing else — an allowlist by
construction, never a directory copy (the rule `docs/v3/publish.sh` follows).

Not published: `MERGE-CHECKLIST.md` (staff email addresses), the annotations
`.docx`, scripts, `report.css`, and everything else in `docs/v3/` the manifest
does not name.

The health check was deliberately kept off even the password-protected docs
site; it is public here at the owner's request. None of the published files
contains an email address (checked 2026-09-23, HTML, Markdown, JSON and all
three `.docx`).

## Safety

- `<meta name="robots" content="noindex, nofollow">` on every generated page.
- Root `netlify.toml`:
  - `/docs/*` → `X-Robots-Tag: noindex, nofollow` (covers the `.docx`, CSV,
    Markdown, JSON and images, which cannot carry a meta tag).
  - `/docs/assets/og/*` → `Cross-Origin-Resource-Policy: cross-origin`, the
    same per-path override the site's own OG image uses (verified live), so
    shared links unfurl with their cover.
- No `robots.txt` change: a Disallow would stop crawlers reading the noindex.
- The existing CSP applies unchanged: no scripts, same-origin CSS and fonts,
  `data:` images.
- The build fails when: a manifest field is missing or malformed; a named file
  or companion is missing or escapes `source`; a published HTML file contains
  `<script`; a published text file (`.html`, `.md`, `.json`, `.csv`, `.txt`)
  contains an email address; a `latest-week` page has no week label.

## Tests

- **Unit** — `astro/tests/unit/docsPortal.test.ts` (vitest): the pure
  functions (body extraction, table wrapping without double-wrapping, week
  label extraction and dating, link repointing, manifest validation) and a
  full generation from small fixtures into a temp directory (routes created,
  allowlist holds, guards fire, production context writes nothing).
- **`astro/tests/unit/build.test.ts`** — `builtPages()` skips `dist/docs/`:
  the portal is outside the site's sitemap and SEO contract on purpose. One
  exclusion, with a comment.
- **Feature + e2e** — `astro/tests/features/docs-portal.feature` and
  `astro/tests/e2e/docs-portal.test.ts`, one test per scenario (enforced by
  `features.test.ts`). Local scenarios run against `astro preview` in the
  normal e2e suite: `/docs/` and `/docs/v3/` render the cards, each report and
  its companions load, internal files are not served. Live scenarios run only
  with `PORTAL_LIVE=1` (`pnpm test:portal`), like the docs-site checks: the
  deployed `/docs/` pages send `X-Robots-Tag` and the CSP, and
  `https://i2i.illinois.gov/docs/` is 404.
- **Before calling it done:** screenshots (viewcap) and axe + Lighthouse
  (axecap, lightcap) on `/docs/`, `/docs/v3/` and each report at desktop and
  mobile width; no CSP violations in the console.

## Paperwork and deploy

- `docs/v3/MERGE-CHECKLIST.md`: why `/docs/` disappears on production, and the
  one line to change if it should ever ship.
- Root `CHANGELOG.md` entry; README section; `astro/docs-portal/README.md`.
- Commit on `v3`, push → Netlify branch deploy → verify at
  `https://v3--i2i.netlify.app/docs/v3/`.

## Out of scope

Password protection, analytics, a light theme, portal search, an `llms.txt`
for the portal, changes to the reports themselves or to i2i-docs.netlify.app,
and the v3 draft site's own indexability (its pages say `index, follow`;
flagged separately).

## Risks

- **Wrapped reports lose their bespoke light design.** Mitigated by a dark
  equivalent for every component they use and a visual pass on all three.
- **A future report introduces a component the theme doesn't cover.** It
  renders with plain prose styling — readable, not broken. Noted in the
  README.
- **Dated cards go stale.** The progress report's badge updates itself; the
  other two are fixed-date audits whose dates change only if they are redone.
