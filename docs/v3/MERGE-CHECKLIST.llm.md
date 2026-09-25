# Merge Checklist — LLM-ready edition

Every step from the draft to the live i2i website · September 2026

> **What this file is.** A plain-text copy of the report at https://i2i-docs.netlify.app/MERGE-CHECKLIST.html, prepared so that anyone — a manager, an accessibility advocate, an auditor — can paste it into an AI assistant (Claude, ChatGPT, Gemini or any other) and ask it to check the document. Pictures are replaced with their written descriptions in square brackets; nothing else is changed. The Markdown source and, for the audit, the raw results as JSON are published beside it.
>
> **How to use it.** Paste the whole file into the assistant, then ask, for example: "Summarise what was checked and what was found." "List every claim in this document that could be verified against the live site, and say how." "Is anything here internally inconsistent?" "What would a screen-reader user still struggle with?" "Re-run the checks: which free tools were used, on which pages, and with what settings?"
>
> **A note on scale.** Numbers in the document are exact counts from the tools named beside them; times are Central Time on the date given. Where a tool could not decide something, the document says so and records the check that settled it.
>
> What i2i still has to supply, in the same plain-text form, is at https://i2i-docs.netlify.app/i2i-content-checklist.llm.md.
>
> **If you are checking this site yourself and do not have ICJIA's MCP servers — you do not need them.** The four servers named in these reports (lightcap, axecap, contrastcap, viewcap) are thin wrappers that let an AI assistant drive four ordinary, free tools. The tools themselves produced every number in this document, and all four can be run without any assistant or server:
>
> - **Lighthouse (Google)** is built into the Chrome browser: open the page, press F12, choose the *Lighthouse* tab, tick all four categories, choose *Mobile* or *Desktop*, and click *Analyze page load*. Or paste the address into https://pagespeed.web.dev/. Or on a command line: `npx lighthouse <address> --view` (add `--preset=desktop` for the desktop profile).
> - **axe-core (Deque)** is the free axe DevTools browser extension for Chrome, Edge or Firefox: open the page, press F12, choose the *axe DevTools* tab and click *Scan all of my page* (tick *Best practices* to match these reports). Or on a command line: `npx @axe-core/cli <address>`. For dark mode, first set the browser's *Rendering* panel (or the device itself) to prefer a dark colour scheme.
> - **Colour contrast**: the axe scan above measures text on plain backgrounds; for text over a gradient or a photograph, select the text in Chrome DevTools and read the contrast ratio shown on its colour swatch, or use https://webaim.org/resources/contrastchecker/ or https://wave.webaim.org/.
> - **Screenshots**: Chrome DevTools > *Run command* > *Capture full size screenshot*, in a phone-sized and a desktop-sized window.
>
> Expect the same Accessibility, Best Practices and SEO scores to the point, 0 axe-core violations, and a Performance score within a few points (it is a timing measurement and moves a little between runs). The pages, the settings and the exact figures to compare against are all in this document. The accessibility audit also contains an independent audit made with exactly these official packages, with no MCP server involved, placed beside the MCP results page by page.
---


> ## If you read one thing, read this
>
> **Launch takes one code change and some clean-up.** While the new site is a draft, its two forms send every message to a test mailbox, so nothing reaches i2i staff during review. At launch, Chris Schweda changes one line so the forms go to i2i staff again (section 1).
>
> **Before launch day:** delete the test messages from the CMS, confirm who should receive Community Spotlight requests, and update the software the site is built with (section 4).
>
> **Everything else is done or switches itself.** The spotlight form's mail route is live, and visitor counting, the documentation pages, the archive, the draft's "content needed" notices and old web addresses all look after themselves (sections 2, 3 and 6 to 9).

## Contents

1. [The one change that matters: send the forms to i2i staff](#the-one-change-that-matters-send-the-forms-to-i2i-staff)
2. [The Community Spotlight mail route is live (done)](#the-community-spotlight-mail-route-is-live-done)
3. [The test route no longer copies the developer (done)](#the-test-route-no-longer-copies-the-developer-done)
4. [Launch-day housekeeping](#launch-day-housekeeping)
5. [Content decisions still open (not blockers)](#content-decisions-still-open-not-blockers)
6. [The archive switch is in the CMS (nothing to do at merge)](#the-archive-switch-is-in-the-cms-nothing-to-do-at-merge)
7. [The documentation portal stays off the live site (nothing to do at merge)](#the-documentation-portal-stays-off-the-live-site-nothing-to-do-at-merge)
8. [Draft-only notices hide themselves on the live site (nothing to do at merge)](#draft-only-notices-hide-themselves-on-the-live-site-nothing-to-do-at-merge)
9. [Old addresses keep working (nothing to add at merge)](#old-addresses-keep-working-nothing-to-add-at-merge)

Things that are deliberately wrong on the `v3` branch so it can be tested
safely, and **must** be corrected before this branch merges to `main` — and
the things that look after themselves, so nobody has to remember them.

## 1. The one change that matters: send the forms to i2i staff

**This is the one that matters.** Every form on `v3` sends to the mail
server's `/test` route (`https://mail.icjia.cloud/test`), which delivers only
to ICJIA's admin mailbox, with no copies — so the forms can be exercised end to
end without emailing i2i staff.

The redirect is unconditional and applies to **every** form that uses
`submitForm()`, including any added later, regardless of the `mailRoute` prop
its page passes.

### To switch to live routes

Edit **one line** in `astro/src/lib/submitForm.ts`:

```ts
const TEST_MODE_ROUTE: string | null = 'test';   // ← change to null
```

That restores the real per-form routing:

| Page | Live route | Recipients |
|---|---|---|
| `/contact/` | `POST /internet/i2i` | ICJIA's admin mailbox, copied to Andrea Gatewood and Webster Vital |
| `/spotlight-submission/` | `POST /internet/i2i-spotlight` | The same, for now: see section 4, "Confirm the spotlight recipients" |

### Then update the tests, which are pinned to test mode on purpose

Setting `TEST_MODE_ROUTE` to `null` **turns the suite red**. That is
deliberate — it makes a silent flip impossible in either direction.

- `astro/tests/unit/submitForm.test.ts` — change `MAIL` to
  `https://mail.icjia.cloud/internet/i2i`, replace the two routing
  `TEST MODE:` tests with an assertion that `mailRoute` reaches
  `/internet/<route>`, and flip the third, "the receipt includes the full
  payload for inspection", to expect no payload (`toBeUndefined()`), as its
  comment says.
- `astro/tests/e2e/v3-forms.test.ts` — change `MAIL` back to
  `'**/internet/i2i'`, and the spotlight route expectation from `['/test']`
  to `['/internet/i2i-spotlight']`.
- `astro/tests/e2e/forms-scenarios.test.ts` — the scenario **"Submissions go
  to the test mailbox while the site is in preview"** exists to fail here.
  Rewrite it as *"Submissions go to i2i staff"*, asserting `state.paths`
  equals `['/internet/i2i']`, and drop the assertion that the red "Test mode"
  notice is on the page. Change `MAIL_TEST` to `'**/internet/**'`.
- `astro/tests/features/forms.feature` — rename the matching scenario to the
  same new wording. `astro/tests/unit/features.test.ts` fails if the feature
  file and the test drift apart, so this cannot be skipped; that check is
  why renaming one without the other is caught immediately.
- `astro/tests/unit/build.test.ts` — two tests expect the red notice on the
  form pages: "/contact/ and /spotlight-submission/ warn about test mode
  before the form" and "test mode IS labelled as build work". Delete them, or
  turn them into checks that the notice is gone.

### The on-page notice disappears by itself

`TestModeNotice.astro` renders a red "Test mode" panel at the top of both form
pages while `TEST_MODE_ROUTE` is set, driven by the exported `IS_TEST_MODE`.
It vanishes when the constant goes to `null` — nothing to remember to remove.
(It used to live inside `SiteForm.astro` as an amber strip; it moved out so it
could sit at the top of the page rather than wherever the form happens to be.)

### Verify after switching

```bash
cd astro && pnpm build
grep -c "Test mode" dist/contact/index.html dist/spotlight-submission/index.html   # each must be 0
grep -c '"test"' dist/contact/index.html dist/spotlight-submission/index.html      # each must be 0
```

The form script is inline in each form page (that is why it has a CSP hash),
not in `dist/_astro/`. While the forms are in test mode it names the route as
`"test"`, once per page; after the switch that string is gone.

The switch moves the form script's CSP hash — see section 4, "Re-check the
CSP script hashes".

## 2. The Community Spotlight mail route is live (done)

**No longer a blocker.** The `internet/i2i-spotlight` route was added to the
mail server (`icjia-nodemailer/app.js`), deployed, and verified live on
August 11, 2026:

| Field | Value |
|---|---|
| `to` | ICJIA's admin mailbox |
| `cc` | Andrea Gatewood and Webster Vital |
| `subject` | `i2i Community Spotlight Submission` |

So section 1 can be flipped to live routes without waiting on anything here.
The recipient list is still worth confirming — see section 4.

> ### Every message sent to a live form route is a real email
>
> The mail server has no dry-run mode. Anything sent to an `/internet/…`
> route is delivered to i2i staff at once. To check whether a route exists,
> read the mail server's configuration or its `/status` page — never send to
> the route to find out.
>
> This happened once. On August 11, 2026 a check meant only to confirm that the
> spotlight route existed was sent to it, and Andrea Gatewood and Webster Vital
> received an empty "i2i Community Spotlight Submission" email. It went
> straight to the mail server, bypassing the site, so no CMS record exists for
> it (it will not appear among the test records in section 4).

## 3. The test route no longer copies the developer (done)

**Nothing to do at merge.** The temporary copy to the developer on the mail
server's `/test` route was removed and deployed ahead of the merge
(`icjia-nodemailer` commit `1d12fa0`). `/test` is shared by the whole ICJIA
fleet, so the copy was receiving every developer's test messages, not just
i2i's; there was no reason to leave it in place until merge day.

That commit also stopped the mail server sending an empty `cc` field.
`obj.cc = config[entity].cc || null` was harmless while every route had a cc —
`/test` is now the only one that does not, so that branch had never actually
run, and a live shared mail server is a poor place to discover how the
transport handles a null recipient. It now omits the field entirely.

Verified by running the mail server locally against deliberately invalid
Mailgun credentials and reading `logs/mail.log`, so nothing was sent: the
`/test` route logged no `cc=`, and the control route, `/internet/i2i`, kept its
own. After deploying, the mail server's `/status` page reported Mailgun
healthy, with no failures.

> **The `intranet/web` route copies the developer too, and that is correct.
> Leave it.** Confirmed by the site owner. It is the ICJIA web-support route,
> so the web developer is a genuine recipient there — unlike `/test`, where the
> copy was a temporary debugging aid on a route the whole fleet shares. Noted
> here because the two look identical in a search of the mail server's
> configuration, and the next person to find them should not "finish the job"
> by removing this one too.

## 4. Launch-day housekeeping

- **Check that visitor analytics came back.** Nothing to change: since
  2026-09-23 `BaseLayout.astro` adds the Plausible tag only when Netlify's
  `CONTEXT` is `production`, so the draft stopped counting as the live site
  and the launch build brings the tag back. After the launch deploy, open the
  Plausible dashboard for i2i.illinois.gov and confirm live visits appear
  within the hour; view the source of any live page and look for
  `plausible.icjia.cloud`.
- **Delete the test records from the CMS.** Connectivity checks during
  development created entries in Strapi's `forms` collection (at least id
  **26**, `type: "connectivity check"`), plus whatever test-mode submissions
  get made while reviewing the branch. The public role can only `create`, so
  these must be removed from the Strapi admin.

  Known records created while testing the deployed branch (2026-08-11), all
  sent from Chris Schweda's own address:

  | Form | Subject / Organization | Note |
  |---|---|---|
  | `i2i Contact Form` | "v3 branch deploy test" | Emailed to the test inbox. |
  | `i2i Community Spotlight` | "v3 Branch Deploy Check" | Emailed to the test inbox. |
  | `i2i Contact Form` | "failure path check" | **No email** — the mail response was forced to fail in the browser to confirm the form reports failure rather than success. The CMS record still exists. |
- **Confirm the spotlight recipients.** Section 2's copy list is taken from
  the contact form's route as a starting point. Spotlight requests may belong
  to whoever curates that section instead — a question for i2i, listed in
  *What i2i Needs to Do*.
- **Re-check the CSP script hashes.** Every inline script is allowed by its
  SHA-256 hash in **all three** `script-src` blocks of `netlify.toml` (the
  recipe is in its header comment). If `SiteForm.astro` changes *or any module
  it imports does* — `src/lib/submitForm.ts` in particular, which the section
  1 switch edits — Astro re-bundles the inline script and its hash changes;
  the same goes for the photo gallery's script in `MediaSlider.astro`.

  This is no longer a manual watch item: `tests/unit/build.test.ts` compares
  every inline script in `dist/` against the allow-list, fails on drift, and
  prints the new hash. It is listed here anyway because the failure mode is
  severe and silent — a stale hash disables both forms in production while
  every page still renders perfectly.

  Since 2026-08-21 the same test file also fails on any inline `on*=""`
  attribute anywhere in `dist/`. Those are refused by the CSP just like an
  unlisted script, and the search page shipped with one for months
  (`onsubmit="event.preventDefault();"` — so Enter reloaded the page and
  wiped the results, on the live site). Handlers go in the bundled scripts.

- **Update the dependencies.** `pnpm audit` on 2026-08-21 listed 22 advisories
  (13 high, 7 moderate, 2 low). None is reachable by a visitor — the deploy is
  static HTML, and the flagged code runs at build time or in development
  tools — but a state site should not ship with a red audit. The advisories
  are classified in `security-review.md`, kept in the repository. To clear
  most of them without a major upgrade:

  ```bash
  cd astro
  pnpm update                      # in-range: astro 6.4.x, js-yaml, linkify-it, svgo, vite, postcss, …
  pnpm add sharp@^0.35.3           # out of range, so explicit
  pnpm audit
  pnpm build && pnpm test          # the CSP-hash test says whether a re-bundle moved a hash
  pnpm test:e2e
  ```

  The three advisories that remain need Astro 7 and concern features this
  site does not use (View Transitions, hydrated islands, spread attributes).
  Take them with the Astro 7 upgrade when that is planned, not the week of
  the merge. **Whatever moves a hash: update all three `script-src` blocks.**

- **Consider running the build guards on Netlify.** As of September 2026 the
  CSP-hash and inline-handler tests in `tests/unit/build.test.ts` run only when someone runs
  `pnpm test`; Netlify's command is `pnpm build` alone. Changing it to
  `pnpm build && pnpm vitest run tests/unit/build.test.ts` makes a stale hash
  fail the deploy instead of the forms. Optional, but cheap — and the flip in
  section 1 is exactly the kind of edit that moves the form bundle's hash.

## 5. Content decisions still open (not blockers)

- `program-overview.astro` keeps the live site's "Strategic relationships" as
  the last capacity-building service; the design comp says "Strategic
  Management". Left alone deliberately — that is i2i's call, not a build
  decision.
- The home splash uses CSS gradients where the comp shows a washed-out
  photograph. No clean copy of that photo exists in `docs/v3` (it is composited
  into a flattened PNG). Dropping a real photo in is a one-line change
  documented at the top of `HomeSplash.astro`.

Everything else i2i still has to decide or supply is in *What i2i Needs to
Do*, the first document in this portal.

## 6. The archive switch is in the CMS (nothing to do at merge)

Week 8 added an `isArchived` toggle to the site: every collection type can be
switched to archived, and the entry is then kept in full, dated, on `/archive/`.
**The Strapi content types have the field** (added 2026-09-22 on all seven
types; see `docs/v3/CMS-ARCHIVE-FIELD.md`).

**First use, 2026-09-24:** the "i2i Team Growth" announcement and the 2023
graduation were switched to archived, and with them the Cohort Graduations
page, which holds nothing else and comes back, with no code change, at the
first build after a new graduation is published. How archived material is reached, by the
user's instruction:

- An archived page's old address, and its card in any list, say it has been
  archived, since when, and that it is available on request by email to
  ICJIA's published contact address (the one on the i2i Contact page),
  including the page's address (the email link fills it in).
- `/archive/` is not linked from anywhere, not in the sitemap, carries
  `noindex` (plus an `X-Robots-Tag` header for everything under `/archive/`),
  and is left out of site search, as is everything archived.
- The Cohort Graduations menu link and the Resources card for the 2023
  graduation leave the site while the graduations are archived.

**Announcements, since 2026-09-25:** its one post is archived, so while it has
no current post the list is taken out of view: out of the Resources menu and
the Resources page, out of the sitemap and site search, and `noindex`.
`/announcements/` itself still opens. It comes back, with no code change, at
the first build after a new post is published (`unlisted` in
`astro/src/lib/archiveManifest.ts`).

**Nothing saved in the CMS reaches either site by itself.** A change in
Strapi, an archive switch included, appears at that site's next build, which
the webmaster starts; there is no build hook and no scheduled build. That
stays true after the merge.

The live site's code predates all of this and ignores it, so the two archived
pages, and Announcements in its menu, stay on i2i.illinois.gov, unchanged,
until launch. One thing to check with whoever
keeps the CMS: if the Strapi project is deployed from git, the seven
`schema.json` changes the Content-Type Builder wrote on the server need to be
committed there.

## 7. The documentation portal stays off the live site (nothing to do at merge)

`astro/docs-portal/` publishes a documentation portal at `/docs/`: this
checklist, *What i2i Needs to Do*, the progress report, the IDS accessibility
assessment and the health check, as cards at `/docs/v3/`, each wrapped in a
dark shell. It is **public and unindexed** — a `noindex, nofollow` meta tag on
every page, plus an `X-Robots-Tag` header for `/docs/*` in `netlify.toml` —
and **temporary**. It publishes an allowlist (`docs.json`), and its build
fails if anything it would publish contains an email address.

It cannot reach i2i.illinois.gov: `astro/docs-portal/build.mjs` runs before
`astro build` and, when Netlify's `CONTEXT` is `production` (the `main`
build), deletes `public/docs/` and writes nothing. After the merge,
`https://i2i.illinois.gov/docs/` stays a 404 with nothing to remember, and
`pnpm test:portal` checks exactly that.

- **The docs site builds it too.** i2i-docs.netlify.app (password-protected,
  production branch `v3`) runs the same generator from `docs/v3/publish.sh`,
  with `--ignore-context`, and serves the portal as its whole site. Merging
  `v3` into `main` does not affect it. Retiring the portal does: retire or
  re-point that site first, or its next build fails and Netlify keeps serving
  the last good deploy without saying so.
- **To retire it entirely:** delete `astro/docs-portal/`; the
  `node docs-portal/build.mjs && ` prefix and the `docs:portal` / `test:portal`
  scripts in `astro/package.json`; `/public/docs/` in `astro/.gitignore`; the
  two `/docs/` header blocks in `netlify.toml`; the `@source not` line in
  `astro/src/styles/global.css`; the `dist/docs` skip in
  `astro/tests/unit/build.test.ts`; and the portal's tests
  (`astro/tests/unit/docsPortal*.test.ts`, `astro/tests/features/docs-portal.feature`,
  `astro/tests/e2e/docs-portal.test.ts`).
- **To ship it to production after all:** remove the `CONTEXT === 'production'`
  early return in `generate()` — and decide first whether these reports should
  be public on the state site.

## 8. Draft-only notices hide themselves on the live site (nothing to do at merge)

The red "content needed" notices (the stale-news panel on `/announcements/`,
the status panel and the Cohort III roster warning on `/cohorts/`) and the
dashed "Logo needed" tiles are requests to i2i, shown so reviewers can see what
is outstanding. They render on every build **except** Netlify's
`CONTEXT=production` one (`astro/src/lib/buildContext.ts`): the live site gets
the finished page, and a logo-less organization gets a plain white tile. The
**Test mode** notice is the one exception and shows on production too, so a
merge that left the forms on the test route would say so on the live page.

- To see the live look before merging: `CONTEXT=production pnpm build && pnpm preview`.
- `tests/unit/build.test.ts` checks the build it is given: the notices on a
  draft build, none of them on a production one.

## 9. Old addresses keep working (nothing to add at merge)

Dr. Michelle Martinez's biography was re-slugged in the CMS on 2026-09-24,
from `biography` to `dr-michelle-martinez`. The CMS is shared, so the live
site's next build, the same morning, moved it too, and its old address,
`/biographies/biography/`, returned 404 there for a few hours, until the same
`[[redirects]]` block went onto `main` later that morning (commit `3d456e5`). Both
branches now send the old address to the new one (301), and each branch's
`tests/unit/build.test.ts` checks the rule and, after a build, that every
redirect lands on a page that exists.

- **At merge**, `netlify.toml` will conflict, because the two branches differ
  throughout (the CSP hashes included). Take `v3`'s file whole: it already
  carries the redirect, so afterwards there is exactly one `[[redirects]]`
  block for `/biographies/biography/`.
- **Any future re-slug** needs the same: one `[[redirects]]` block, old
  address to new, on the branch that is live.
