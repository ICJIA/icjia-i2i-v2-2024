# v3 security review

Pre-merge security review of the `v3` branch (compared against `main`), run
2026-08-17, with a **second, independent pass on 2026-08-21** ahead of the
report going to the site's owner and curator (see "Second pass" below). Pairs
with `MERGE-CHECKLIST.md`: this is the security gate, that is the correctness
gate.

> **Internal working document.** This file is **not** in the portal's
> allowlist and is never served by either docs address. It names no
> passwords and no staff email addresses. (`MERGE-CHECKLIST.md` was internal
> too until 2026-09-24, when its staff email addresses were taken out and it
> was published as the portal's Merge Checklist.)

> **Since the second pass (as of 2026-09-25).** The app CSP `script-src` now
> carries **five** hashes, not four: the gallery bundle's hash changed with the
> keyboard rebuild, and the "Archived" chip's tooltip script was added. All
> five were checked against the built pages on 2026-09-24, and again on
> 2026-09-25 after the Announcements change (five inline scripts, five hashes,
> identical in all three blocks, none stale or missing), and `build.test.ts`
> still fails on any drift. `netlify.toml` also gained a permanent redirect for
> one renamed biography address; the same rule went onto `main` the same day
> (commit `3d456e5`, the only change to `main`). The archive is now unlinked
> and `noindex`, with archived pages offered by email, and
> `/archive/manifest.json` is a public, static list of archived paths and
> titles and, since 2026-09-25, of list pages taken out of view while they
> have no current entry (no personal data). The build now also reads two
> environment variables, neither of them secret: Netlify's `CONTEXT` (the
> analytics tag, the draft-only notices and the documentation portal depend
> on it) and `ARCHIVE_FORCE` (a local preview switch for the archive), so §3's
> "only env var" describes 2026-08-21. `publish.sh` was rewritten on
> 2026-09-23, when the password-protected docs site began serving the
> documentation portal: what it publishes is now the portal's allowlist
> (`astro/docs-portal/docs.json`), and the portal's build fails on any email
> address or script, so §5's description of `publish.sh` and minor note 1
> describe the old script. Nothing else security-relevant changed. Figures
> elsewhere in this review ("four hashes", "35 pages") describe the branch as
> it stood on 2026-08-21.

## Verdict

**The v3 branch introduces no new security vulnerabilities.** Across every
attack surface examined, v3 either leaves the posture unchanged or *strengthens*
it. Nothing here blocks the merge on security grounds.

One **pre-existing** weakness (unsanitized CMS markdown, §6) is carried forward
unchanged from `main`. It is not a v3 regression and not a merge blocker, but it
is the site's most significant residual risk and is worth scheduling as routine
hardening — recorded in full below so the decision is deliberate rather than
forgotten. *(Since closed — see §6 and the second pass.)*

**Second pass, 2026-08-21 — verdict unchanged: no high or medium findings.**
The new pass found one low defence-in-depth item in the forms (fixed), one
pre-existing *functional* defect whose cause is the CSP (the search box; fixed),
corrected two conclusions of the first pass, and recorded the dependency
advisories that `pnpm audit` now reports. Details in the next section.

## Second pass (2026-08-21)

### Method

- A fresh reviewer swept the whole `main...v3` diff sink-by-sink, told to read
  the 2026-08-17 review but **not** to trust it, and to test claims empirically
  where that needed no build (sanitizer payload probes against the installed
  `sanitize-html`, anonymous reads against Strapi, both docs-site contexts).
- Its one finding (S2) went through an independent false-positive filter,
  which kept it at **Low, confidence 6/10** — deterministic, but not
  attacker-triggered, so below the bar for a vulnerability report. It was
  fixed anyway: one attribute, no trade-off.
- The lead reviewer walked every `set:html` / `innerHTML` / `href` sink and
  every inline handler attribute independently, ran the full local chain
  (`astro check`, build, unit, e2e, link check, axe on all 35 pages, line-height
  on all 35, `pnpm audit`), and probed the live systems below.
- The deployed draft was compared with a local build of the same commit:
  byte-identical after normalising the JSON-LD build timestamp, and the inline
  script hashes on `/contact/` match `netlify.toml` exactly — so what was
  reviewed is what is deployed.

### Findings

| # | Finding | Severity | Status |
|---|---|---|---|
| S1 | **`/search/` pressed Enter → results wiped.** The form carried an inline `onsubmit="event.preventDefault();"`. `script-src` has no `'unsafe-inline'`, so the deployed site refuses attribute handlers and Enter fell through to a native GET to `/search/?`, reloading the page. Only `astro preview` (no CSP) ever ran the attribute — which is why every e2e test passed. **Pre-existing and live on `main`/i2i.illinois.gov today** (verified: same attribute, same CSP). | Functional defect with a CSP cause; not a vulnerability | **Fixed on `v3`** — handler moved into the bundled module (covered by `script-src 'self'`, no hash change). Two guards: `build.test.ts` fails on any `on*=` attribute in `dist/`; a Gherkin scenario presses Enter with the production CSP injected via `page.route`, and was confirmed to fail on the old page. |
| S2 | **Forms had no `method`.** If the SiteForm bundle ever fails to run (JS off, a blocking extension, or — the realistic case — its CSP hash going stale), the browser's default submit is a **GET**, putting name, phone, email and message into the URL, browser history and Netlify logs, with no confirmation shown (so people retry). New on `v3` (no form existed on `main`). | Low (Medium if the hash ever drifts) | **Fixed** — `method="post"`; a script-less submit now goes nowhere and leaks nothing. The bundle's hash is unchanged (template markup is not part of the bundled script; `build.test.ts` confirms). |
| S3 | **`plainText()` output was a live-HTML sink.** The first pass called `set:html={summary}` "pure downside, already tag-stripped". It is worse than that: `plainText()` strips tags and then *decodes* `&lt;`/`&gt;`, so a CMS summary of `Dr. X &lt;img src=x onerror=…&gt;` rendered as a live `<img>` (verified empirically by the fresh reviewer). Pre-existing on `main`; CSP blocks the handler, not the markup. | Low, CSP-mitigated, needs CMS write access | **Fixed** — the three sinks (`biographies/index.astro`, `biographies/[slug].astro`, `announcements/index.astro`) now use plain `{summary}` interpolation. |
| S4 | **`TableOfContents.astro` `innerHTML` is *not* transitively de-risked** by the markdown sanitizer, contrary to the 2026-08-17 note: a sanitized `<h2>&lt;img …&gt;</h2>` has a DOM `textContent` of `<img …>`, which the TOC re-injects as markup; `h.id` is also interpolated unescaped into two attributes. Unchanged on the branch. | Low, CSP-mitigated, needs CMS write access | **Open** — build the items with `createElement`/`textContent`. Deliberately not done in this pass: the TOC script is one of the four hashed inline bundles, so the fix rotates a CSP hash in all three `netlify.toml` blocks and deserves its own tested commit. |
| S5 | **Dependency advisories.** `pnpm audit`: 22 (13 high, 7 moderate, 2 low). Classified below. None is exploitable by a visitor: the deploy is static HTML with no server runtime, and the flagged code paths run only at build time or in dev tooling. The one with a real (if narrow) path is `sharp`/libvips, which decodes CMS-uploaded images during the Netlify build. | Hygiene; pre-launch | **Open** — see the table and the commands in `MERGE-CHECKLIST.md §4`. |
| S6 | **Strapi media library is publicly listable** (`GET /api/upload/files` → 200, 98 files with metadata). Normal for the Strapi public role; every file was checked: 96 images already on the site, one public NOFO PDF, one `.docx` that is the published CHM Bible Theatre spotlight text. Nothing sensitive, but anything uploaded to the library in future is public from the moment it is uploaded, published or not. | Informational | CMS owner awareness. |
| S7 | **`sanitize-html` upstream archived.** The `apostrophecms/sanitize-html` repo was archived 2026-02-26 in favour of a monorepo; releases continue and 2.17.7 post-dates both 2026 CVEs (2.17.3/2.17.4 fixes). | Maintenance | Pin and watch; DOMPurify is the fallback if releases stop. |

### Live probes (read-only)

| Probe | Result |
|---|---|
| `GET /api/forms`, `GET /api/forms/26`, GraphQL `forms` — anonymous | **403 / 403 / Forbidden.** The archive of form submissions (names, emails, messages) is not publicly readable. |
| `GET /api/users` — anonymous | 403 |
| GraphQL with `publicationState: PREVIEW` | Same 4 `pages` as live — no drafts are being built into the site. |
| `i2i-docs.netlify.app/`, `/robots.txt`, the annotations `.docx`; `v3--i2i-docs.netlify.app/` | **401** on all four without the password. The 11 password-gated Playwright checks in `tests/e2e/docs-site.test.ts` were run against the live docs site and pass 11/11. |
| `v3--i2i.netlify.app` response headers | Full CSP, COOP, CORP, HSTS, nosniff, Referrer-Policy, Permissions-Policy present, matching `netlify.toml`. |
| `mail.icjia.cloud/status` | `mailgun.ok: true`, `last_failure: null`. (No POST was made to any mail route.) |
| Every URL in the **live** site's sitemap opened on the draft | 34 × 200, 1 × 301 (`/grant-opportunities/` → Training & Technical Assistance, intended). No bookmarked address breaks. |
| Deployed `/contact/` script under the real CSP | Runs: an empty submit shows the red validation banner, flags all six fields and stays on the page. Nothing was sent. |

### Dependency advisories, classified

Run `pnpm audit` for the live list. As of 2026-08-21:

| Package (installed) | Advisories | Where it runs | Exploitable on the deployed site? | Fix |
|---|---|---|---|---|
| `astro` 6.3.7 | H: Host-header SSRF in prerendered error-page fetch (patched 6.4.6). M: XSS via unescaped spread-attribute names (6.4.6); incomplete fix of the same (7.0.6); reflected XSS via View Transition animation props (7.1.0). L: `transition:*` on hydrated islands (7.0.4). | Build / SSR runtime | **No.** Static output, no SSR, no islands, no View Transitions, no spread attributes anywhere in `src/`. | `pnpm update` → 6.4.8 clears the two 6.x-patched ones. The three 7.x-only ones concern features this site does not use; take them with the Astro 7 upgrade when it is planned. |
| `sharp` 0.34.5 | H: inherited libvips CVEs (patched 0.35.0) | Netlify build, decoding CMS images | Narrow: a malicious image uploaded to the CMS could target the build container. Needs CMS upload access. | Bump `sharp` to `^0.35.3` (out of the current `^0.34` range, so explicit). |
| `js-yaml` 4.1.1 (via astro) | H/H/M: quadratic CPU on crafted YAML | Build-time frontmatter | No — no untrusted YAML | `pnpm update` (4.3.x in range) |
| `linkify-it` 5.0.1 (via markdown-it) | H: quadratic `mailto:` scan | Build-time markdown | No (build-time DoS at most) | `pnpm update` (5.0.2 in range) |
| `svgo` 4.0.1 (via astro) | H: `removeScripts` leaves some scripts | Build-time SVG optimisation | No — no CMS SVG is passed through `astro:assets`; CSP blocks inline script regardless | `pnpm update` (4.0.2 in range) |
| `fast-uri`, `yaml` (via `@astrojs/check`) | H×3, M | Type-checker / language server, dev only | No | `pnpm update` |
| `nanoid`, `postcss`, `vite`, `esbuild` (via `vitest`) | H×4, M×2, L | Test tooling, dev only | No | `pnpm update` (esbuild 0.28 may need vite's next release) |

After **any** dependency update: `pnpm build && pnpm test` — the CSP-hash test
will say whether a re-bundle moved a hash, and `MERGE-CHECKLIST.md §4` says
what to do if it did.

### Out of scope for this repo, recorded for the infrastructure owner

The mailer (`mail.icjia.cloud`) and the Strapi `forms` `create` permission are
both open, unauthenticated endpoints by design — any HTTP client can POST to
them without going through the site. The site's honeypot runs in the browser
and cannot protect those endpoints from a direct POST. If unsolicited mail to
staff ever becomes a problem, rate limiting and spam scoring belong in the
mailer, which is shared ICJIA infrastructure, not in this static site.

## Method

A red/blue exercise. Three independent red-team reviewers each swept one slice
of the 77-commit diff, blind to each other, held to a high bar: report only
issues ≥ 0.7 confidence, actually exploitable, and **newly introduced by v3**
(pre-existing concerns on `main` are out of scope — they are not what a merge
review decides). Every reported and every *refuted* finding was then verified
blue-team against the real code and against `main`.

| Reviewer | Surface |
|---|---|
| Red 1 | Public forms (`submitForm.ts`, `SiteForm.astro`) and the docs-site shell scripts (`publish.sh`, `build-report.sh`, `build-assets.sh`) |
| Red 2 | XSS / client injection (`search.astro`, `searchFullText.ts`, `markdown.ts` and its `set:html` sinks, `cmsImage.ts`) |
| Red 3 | Secrets, data exposure, and security headers (`strapi.ts`, `astro.config.ts`, `searchIndex.json.ts`, both `netlify.toml`, `.gitignore`) |

All three returned **zero qualifying findings**. The negative evidence they
established is itself the deliverable, and is recorded below.

## What was checked, and why each is sound

### 1. Public forms — no injectable path

`submitForm.ts` posts two `fetch()` calls with `JSON.stringify` bodies
(`submitForm.ts:76`), so field values cannot inject mail headers or a subject
line — that construction lives in the external mailer, not this repo. The mailer
origin is a hardcoded constant (`submitForm.ts:18`); the route is chosen from a
module constant and a build-time prop (`submitForm.ts:204`), neither reachable
by a visitor. The mail response is read only as `res.ok`/`res.status` and never
drives navigation or the DOM. No unvalidated redirect, no SSRF, no CSRF benefit
(both endpoints are public and unauthenticated by design).

The production console receipt logs field **names** only; the full payload is
logged solely while test mode is on (`submitForm.ts:139,143`), in the visitor's
own console with their own data.

### 2. Search — highlighting is escape-first

`search.astro` renders results with `innerHTML`, but every interpolated value is
routed through `escapeHtml()` (which covers `& < > " '`), and the highlight
builder splits the source text first, then escapes **each** segment before
wrapping the matched piece in its own literal `<mark>` (`search.astro:164-182`).
The user's query never reaches the DOM — it is used only to build a `RegExp`
with metacharacters neutralized by `escapeRegex()`, and for `indexOf`/`includes`
lookups. No reflected or DOM XSS.

The new build-time `rawText` source is stripped of all tags server-side
(`searchFullText.ts:57`) and re-escaped on render — safe twice over.

### 3. The Strapi API token never reaches the client

The full-access token is referenced by **zero** source files (repo-wide grep is
empty) — the build never reads it. The GraphQL fetch is anonymous: only
`Content-Type`/`Accept`, no `Authorization` header (`strapi.ts:39-46`). The only
env var read in `astro/src` is `PUBLIC_API_BASE_URL`, a public URL with a public
default. `astro.config.ts` schemas exactly two public URL vars, no secret. The
token value appears nowhere in `dist/` and nowhere in git history on any ref.

### 4. The search index exposes only public content

`searchIndex.json.ts` serializes `id, title, slug, summary, searchMeta, rawText,
path, url, type` — all public page content — and every collection loop honors
`hideFromSearch`. The Strapi biography `email` field is fetched but **never**
serialized into the index. The one email address in the built index
(`webmaster@illinois.gov`, on `/privacy/`) is a deliberately public contact.

### 5. Two Netlify deploys — and they are protected differently

This distinction is easy to get wrong; both were checked live.

| Deploy | URL | Access | By design? |
|---|---|---|---|
| **Docs site** | `i2i-docs.netlify.app` (base `docs/v3`) | **Password-protected** — anon `GET /` returns **HTTP 401**, including the annotations `.docx` and even `robots.txt`. Plus `X-Robots-Tag: noindex` and the strict `publish.sh` allowlist. | Yes — locked down. |
| **App draft** | `v3--i2i.netlify.app` (branch preview of the real site) | **Public, no password.** | Yes — it is a draft of already-public content, its canonical tags point at `i2i.illinois.gov`, and the progress report openly links to it. `dist/` verified free of secrets. |

`publish.sh` is a genuine positive allowlist (`publish.sh:29,40,50`): it ships
only the report `.html`/`.docx` and the renamed annotations `.docx`.
`MERGE-CHECKLIST.md` and every `*-email.md` (which hold the four staff addresses
and the docs-site password) are `.md` and never match the copy globs — verified
against the actual staged `_site/`. The script is safe shell
(`set -euo pipefail`, all expansions quoted, no `eval`, no `$(...)` on external
data).

### CSP and headers — v3 is additive hardening

The app CSP `script-src` is `'self'` + four SHA-256 hashes + Plausible, with
**no `unsafe-inline` and no `unsafe-eval`**, plus `object-src 'none'` and
`base-uri 'self'`. The four hashes were verified real — computed over every
inline `<script>` in `dist/`, matching one-for-one — and a unit test
(`build.test.ts`) fails the build on any unlisted inline-script hash, so a stale
hash cannot silently ship. v3's only CSP changes are the one new hash for the
form bundle and `mail.icjia.cloud` in `connect-src`, both required by the new
forms. The docs-site CSP is `default-src 'none'` with only style/img/font
relaxed — script execution fully denied. `.gitignore` was widened
(`.env` → `.env.*`, plus `*-email.md` and `_site/`); nothing sensitive became
trackable.

## 6. Standing item (pre-existing, not a v3 finding): unsanitized CMS markdown

`markdown.ts` runs `MarkdownIt({ html: true })` (`markdown.ts:14`) with **no
HTML sanitizer**, and its output is rendered via `set:html` on four CMS-driven
detail pages (`[...slug].astro:62`, `announcements/[slug].astro:92`,
`graduations/[slug].astro:57`, `spotlights/[slug].astro:78`). Strapi content is
semi-trusted (anyone with CMS access, or a compromised CMS, controls the body),
so this is a stored-XSS vector in principle. The same shape applies to
`set:html={summary}` on the biography/announcement pages (the `plainText()`
helper *decodes* entities, so `&lt;img onerror=…&gt;` would be re-interpreted as
live HTML) and to the `innerHTML` built from heading text in
`TableOfContents.astro:67`.

**Why this is not a v3 finding.** Verified against `main`: `html: true`
(`main:markdown.ts:13`), the `set:html={bodyHTML}` body sink
(`main:[...slug].astro:47`), the `set:html={bio.data.summary}` sink
(`main:biographies/index.astro:70`), and the absence of any sanitizer dependency
all predate the branch byte-for-byte. `TableOfContents.astro` is unchanged in
v3. v3's markdown diff is a behavior-preserving async/Sharp-batching refactor;
it adds no new sink.

**Why it is low-risk today, but a single point of failure.** The hash-locked CSP
(above) blocks the script path: an injected `<script>` fails the hash, and an
injected inline `onerror=`/`on*=` handler is blocked because `script-src` has no
`unsafe-inline`. So script execution is stopped in any modern browser. But that
makes the CSP the *only* control — any future relaxation of `script-src`, a
nonce/hash gadget, or a very old browser re-opens the door, and non-script HTML
injection (phishing markup, layout) is not blocked at all.

> **DONE (2026-08-17, on `v3`).** `renderMarkdown()` now sanitizes its final
> HTML with `sanitize-html` (build-time only; the render runs in Astro
> frontmatter). The allowlist admits exactly what this pipeline emits —
> markdown-it output, heading-anchor links, and the `<figure>`/`<img>` with
> `srcset`/`sizes`/CLS `aspect-ratio` style/intrinsic dimensions — and drops
> `<script>`, `<iframe>`, `on*` handlers, and `javascript:`/`data:` URLs.
> Covered by eight unit tests in `tests/unit/markdown.test.ts` (four proving the
> strips, four guarding legitimate markup). Verified against a full production
> build: the only site-wide change was one HTML comment removed on
> `/spotlights/public-narrative/` (a commented-out, non-rendered `<img>`); all
> 166 displayed body images, every figure, heading anchor, and `srcset`
> survived, and no `javascript:`/`on*`/`<iframe>` remained anywhere in `dist/`.
> The two smaller sub-items below were left as optional follow-ups on the
> theory that both were transitively de-risked. **The second pass showed that
> theory was wrong for both** (S3, S4 above): `plainText` decodes entities, so
> its output was a live-HTML sink, and the TOC re-injects heading `textContent`
> as markup. The summary sinks were fixed on 2026-08-21; the TOC item is open.

**The mitigation that was applied:** add an HTML sanitizer to
`renderMarkdown()`'s output so defense no longer rests solely on the CSP —

- Add `isomorphic-dompurify` (or `sanitize-html`) and sanitize the final string
  in `renderMarkdown()` before it is returned, keeping `html: true` so
  legitimate CMS HTML (tables, figures) still renders.
- Change the plain-text `set:html={summary}` sinks to plain `{summary}`
  interpolation — the value is already tag-stripped, so `set:html` is pure
  downside there.
- Escape (or build via `createTextNode`) the heading text in
  `TableOfContents.astro` before assigning `innerHTML`.
- Keep the CSP exactly as it is — the goal is defense in depth, not replacing
  one control with another.

## Minor / documentation notes

1. **Comment drift in `publish.sh`.** The header comment (`publish.sh:10-11`)
   says the docs site is "public and unauthenticated," while a later comment
   (`publish.sh:46`) correctly says content sits "behind the site password" —
   and the site does return 401. The conservative "unauthenticated" assumption
   is *why* the allowlist is strict, which is good, but the two comments
   contradict each other. Reconcile the wording so no future maintainer trusts
   the wrong one. One-line fix, no behavior change. *(Resolved on 2026-09-23,
   when `publish.sh` was rewritten; see the note at the top.)*
2. **Benign blob in history.** `docs/i2i-website-health-check-email.md` existed
   briefly in pushed `v3` history (added `1f18240`, removed `cb1008e`). The
   committed blob contains no password and no email addresses, and the repo is
   private — no exposure. It will persist in `main`'s history after the merge;
   owner awareness only.
3. **App draft is indexable.** `v3--i2i.netlify.app` sends no `X-Robots-Tag`, so
   a crawler could in principle index the draft. Canonical tags point at
   production, which mitigates duplicate-content ranking harm. Optional: add
   `X-Robots-Tag: noindex` to the `branch-deploy` header context if keeping the
   draft out of search results is desired.

## Recommendations, in priority order

| # | Action | Severity | Status |
|---|---|---|---|
| 1 | Add an HTML sanitizer to `renderMarkdown()` (§6) | Medium (defense-in-depth; CSP-mitigated) | **Done — `v3`, 2026-08-17** |
| 1b | Switch plain-text `set:html={summary}` to `{summary}` (§6, S3) | Low | **Done — `v3`, 2026-08-21** |
| 1c | Build the TOC items with `createElement`/`textContent`; escape `h.id` (§6, S4) | Low (CSP-mitigated) | Open — own commit, rotates one CSP hash |
| 1d | `method="post"` on the public forms (S2) | Low | **Done — `v3`, 2026-08-21** |
| 1e | Move the `/search/` Enter handler out of an inline attribute (S1) | Functional | **Done — `v3`, 2026-08-21**, with two guards |
| 1f | `pnpm update` + `sharp ^0.35.3` before merge (S5) | Hygiene | Open — see `MERGE-CHECKLIST.md §4` |
| 1g | Run the build guards on Netlify — `command = "pnpm build && pnpm vitest run tests/unit/build.test.ts"` — so a stale CSP hash or a stray `on*=` attribute fails the deploy instead of silently disabling the forms (the test only runs when a developer remembers to run it today) | Process | Open — recommended; the user's call, as it changes the deploy pipeline |
| 2 | Reconcile the contradictory `publish.sh` comments (§note 1) | Informational | **Done — 2026-09-23**, when `publish.sh` was rewritten; its header now says the docs site is password-protected |
| 3 | Optionally add `X-Robots-Tag: noindex` to the app branch-deploy context (§note 3) | Informational | Open — optional |

None of the above blocks the v3 → main merge. The merge's actual security
precondition is the one already tracked in `MERGE-CHECKLIST.md §1`: flip
`TEST_MODE_ROUTE` to `null` so the forms post to their real routes.
