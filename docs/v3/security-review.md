# v3 security review

Pre-merge security review of the `v3` branch (compared against `main`), run
2026-08-17. Pairs with `MERGE-CHECKLIST.md`: this is the security gate, that is
the correctness gate.

> **Internal working document.** Like `MERGE-CHECKLIST.md`, this file is **not**
> in `publish.sh`'s allowlist and is never served by the docs site. It names no
> passwords and no staff email addresses.

## Verdict

**The v3 branch introduces no new security vulnerabilities.** Across every
attack surface examined, v3 either leaves the posture unchanged or *strengthens*
it. Nothing here blocks the merge on security grounds.

One **pre-existing** weakness (unsanitized CMS markdown, §6) is carried forward
unchanged from `main`. It is not a v3 regression and not a merge blocker, but it
is the site's most significant residual risk and is worth scheduling as routine
hardening — recorded in full below so the decision is deliberate rather than
forgotten.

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
> The two smaller sub-items below (the plain-text `set:html={summary}` and the
> TOC `innerHTML`) are **not yet done** — both are transitively de-risked (the
> summary is already tag-stripped by `plainText`; TOC headings now come from
> sanitized bodies) and remain as optional follow-ups.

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
   the wrong one. One-line fix, no behavior change.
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
| 1b | Switch plain-text `set:html={summary}` to `{summary}`; escape the TOC `innerHTML` (§6) | Low (transitively de-risked by #1) | Open — optional follow-up |
| 2 | Reconcile the contradictory `publish.sh` comments (§note 1) | Informational | Open — anytime |
| 3 | Optionally add `X-Robots-Tag: noindex` to the app branch-deploy context (§note 3) | Informational | Open — optional |

None of the above blocks the v3 → main merge. The merge's actual security
precondition is the one already tracked in `MERGE-CHECKLIST.md §1`: flip
`TEST_MODE_ROUTE` to `null` so the forms post to their real routes.
