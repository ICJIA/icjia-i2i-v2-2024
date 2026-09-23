# v3 → main merge checklist

Things that are deliberately wrong on the `v3` branch so it can be tested
safely, and **must** be corrected before this branch merges to `main`.

---

## 1. ⚠ Forms post to the mailer's `/test` route, not the real ones

**This is the one that matters.** Every form on `v3` sends to
`https://mail.icjia.cloud/test`, which delivers to `admin@icjia.cloud` with no
cc — so the forms can be exercised end to end without emailing i2i staff.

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
| `/contact/` | `POST /internet/i2i` | `admin@icjia.cloud`, cc `andrea.gatewood@illinois.gov`, `webster.vital@illinois.gov` |
| `/spotlight-submission/` | `POST /internet/i2i-spotlight` | same (see §2 — **this route must be deployed first**) |

### Then update the tests, which are pinned to test mode on purpose

Setting `TEST_MODE_ROUTE` to `null` **turns the suite red**. That is
deliberate — it makes a silent flip impossible in either direction.

- `astro/tests/unit/submitForm.test.ts` — change `MAIL` to
  `https://mail.icjia.cloud/internet/i2i`, and replace the two
  `TEST MODE:` tests with an assertion that `mailRoute` reaches
  `/internet/<route>`.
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

### The on-page notice disappears by itself

`TestModeNotice.astro` renders a red "Test mode" panel at the top of both form
pages while `TEST_MODE_ROUTE` is set, driven by the exported `IS_TEST_MODE`.
It vanishes when the constant goes to `null` — nothing to remember to remove.
(It used to live inside `SiteForm.astro` as an amber strip; it moved out so it
could sit at the top of the page rather than wherever the form happens to be.)

### Verify after switching

```bash
cd astro && pnpm build
grep -c "Test mode" dist/contact/index.html            # must be 0
grep -o "mail.icjia.cloud/[a-z/-]*" dist/_astro/*.js | sort -u   # must show /internet/…
```

---

## 2. ✅ RESOLVED — the `internet/i2i-spotlight` route is live

**This is no longer a blocker.** The route was pushed and deployed; verified
live 2026-08-11:

```
$ curl -X POST https://mail.icjia.cloud/internet/i2i-spotlight -d '{...}'
HTTP 200  {"status":"200","msg":"Thanks! The form was successfully submitted."}
```

Deployed configuration (`icjia-nodemailer/app.js`):

| Field | Value |
|---|---|
| `to` | `admin@icjia.cloud` |
| `cc` | `andrea.gatewood@illinois.gov`, `webster.vital@illinois.gov` |
| `subject` | `i2i Community Spotlight Submission` |

So §1 can be flipped to live routes without waiting on anything here. The
recipient list is still worth confirming — see §4.

> ### ⚠ Every POST to this route sends a real email
>
> There is no dry-run mode. A `curl` against `/internet/i2i-spotlight` — or any
> `/internet/*` route — delivers to the real recipients above, immediately.
>
> **This already happened once.** On 2026-08-11 at 7:57 PM CDT a route-existence
> probe was POSTed to this endpoint on the assumption it would validate without
> sending. It sent. Andrea Gatewood and Webster Vital received a message titled
> "i2i Community Spotlight Submission" whose entire body was:
>
> ```
> __probe: route-existence check, no send intended
> ```
>
> No Strapi row exists for it — the probe went straight to the mailer and
> bypassed the site, so it will not appear alongside the test rows in §4.
>
> To check whether a route *exists* without sending, read `app.js` or use
> `/status`. Do not POST to `/internet/*` to find out.

## 3. Remove the developer cc from the mailer's `/test` route

**✅ DONE — nothing to do at merge.** Removed and deployed ahead of the merge,
in `icjia-nodemailer` commit `1d12fa0`. `/test` is shared by the whole ICJIA
fleet, so the temporary cc was receiving every developer's test send, not just
i2i's; there was no reason to leave it in place until merge day.

That commit also stopped the mailer sending `cc: null`. `obj.cc =
config[entity].cc || null` was harmless while every route had a cc — `test` is
now the only one that does not, so that branch had never actually run, and a
live shared mailer is a poor place to discover how the transport serializes a
null recipient. It now omits the field entirely.

Verified by running the app locally against deliberately invalid Mailgun
credentials and reading `logs/mail.log`, so nothing was sent:

```
FAILURE route=/test          to=admin@icjia.cloud   replyTo=… error="Unauthorized"
FAILURE route=/internet/i2i  to=admin@icjia.cloud   cc=andrea.gatewood@illinois.gov,
                             webster.vital@illinois.gov … error="Unauthorized"
```

No `cc=` on `/test`; the control route kept its own. After deploying,
`https://mail.icjia.cloud/status` returned `mailgun.ok: true` and
`last_failure: null`.

> **`intranet/web` cc's the same address, and that is correct. Leave it.**
> Confirmed by the site owner. It is the ICJIA web-support route, so the web
> developer is a genuine recipient there — unlike `/test`, where the address was
> a temporary debugging aid on a route the whole fleet shares. Noted here
> because the two look identical in a grep for that address, and the next person
> to find them should not "finish the job" by removing this one too.

---

## 4. Housekeeping

- **Check that visitor analytics came back.** Nothing to change: since
  2026-09-23 `BaseLayout.astro` adds the Plausible tag only when Netlify's
  `CONTEXT` is `production`, so the draft stopped counting as the live site
  and the launch build brings the tag back. After the launch deploy, open the
  Plausible dashboard for i2i.illinois.gov and confirm live visits appear
  within the hour; view the source of any live page and look for
  `plausible.icjia.cloud`.
- **Delete the Strapi test rows.** Connectivity checks during development
  created entries in the `forms` collection (at least id **26**,
  `type: "connectivity check"`), plus whatever test-mode submissions get made
  while reviewing the branch. Public role has `create` only, so these must be
  removed from the Strapi admin.

  Known rows created while testing the deployed branch (2026-08-11), all
  identifiable by the sender `cschweda@gmail.com`:

  | Form | Subject / Organization | Note |
  |---|---|---|
  | `i2i Contact Form` | "v3 branch deploy test" | Emailed to the test inbox. |
  | `i2i Community Spotlight` | "v3 Branch Deploy Check" | Emailed to the test inbox. |
  | `i2i Contact Form` | "failure path check" | **No email** — the mail response was forced to 500 in the browser to confirm the form reports failure rather than success. The archive row still exists. |
- **Confirm the spotlight recipients.** §2's cc list is copied from the
  existing `internet/i2i` route as a starting point. Spotlight requests may
  belong to whoever curates that section instead.
- **Re-check the CSP script hash.** If `SiteForm.astro` changes *or any module
  it imports does* — `src/lib/submitForm.ts` in particular — Astro re-bundles
  the inline script and its hash changes, so `script-src` needs updating in
  **all three** blocks of `netlify.toml`. Current hash:
  `sha256-Zed3grlCCk+mKeYJ48zQZnnT7isJwBXY+IeisxYVnM0=`. Recipe is in
  `netlify.toml`'s header comment.

  This is no longer a manual watch item: `tests/unit/build.test.ts` compares
  every inline script in `dist/` against the allow-list and fails on drift.
  It is listed here anyway because the failure mode is severe and silent —
  a stale hash disables both forms in production while every page still
  renders perfectly.

  Since 2026-08-21 the same test file also fails on any inline `on*=""`
  attribute anywhere in `dist/`. Those are refused by the CSP just like an
  unlisted script, and the search page shipped with one for months
  (`onsubmit="event.preventDefault();"` — so Enter reloaded the page and
  wiped the results, on the live site). Handlers go in the bundled scripts.

- **Update the dependencies.** `pnpm audit` on 2026-08-21 listed 22 advisories
  (13 high, 7 moderate, 2 low). None is reachable by a visitor — the deploy is
  static HTML and the flagged code runs at build time or in dev tooling — but
  a state site should not ship with a red audit, and the `sharp`/libvips one
  is real for a malicious image uploaded to the CMS. The classification is in
  `security-review.md` ("Dependency advisories, classified"). To clear most of
  it without a major upgrade:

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

- **Consider running the build guards on Netlify.** Today the CSP-hash and
  inline-handler tests in `tests/unit/build.test.ts` run only when someone runs
  `pnpm test`; Netlify's command is `pnpm build` alone. Changing it to
  `pnpm build && pnpm vitest run tests/unit/build.test.ts` makes a stale hash
  fail the deploy instead of the forms. Optional, but cheap — and the flip in
  §1 is exactly the kind of edit that moves the form bundle's hash.

---

## 5. Content decisions still open (not blockers)

- `program-overview.astro` keeps the live site's "Strategic relationships" as
  the last capacity-building service; the docs/v3 comp says "Strategic
  Management". Left alone deliberately — that is i2i's call, not a build
  decision.
- The home splash uses CSS gradients where the comp shows a washed-out
  photograph. No clean copy of that photo exists in `docs/v3` (it is composited
  into a flattened PNG). Dropping a real photo in is a one-line change
  documented at the top of `HomeSplash.astro`.

---

## 6. The archive switch: CMS field in place (nothing to do at merge)

Week 8 added an `isArchived` toggle to the site: every collection type can be
switched to archived, its old address and list card show an "archived" notice,
and the entry is listed in full on `/archive/`. **The Strapi content types
have the field** (added 2026-09-22 on all seven types, every entry set to
`false`; see `docs/v3/CMS-ARCHIVE-FIELD.md`). Nothing is archived yet, so the
Archive page says so. One thing to check with whoever keeps the CMS: if the
Strapi project is deployed from git, the seven `schema.json` changes the
Content-Type Builder wrote on the server need to be committed there.

## 7. The `/docs/` portal stays off the live site (nothing to do at merge)

`astro/docs-portal/` publishes a documentation portal at `/docs/`: the progress
report, the IDS accessibility assessment and the health check as cards at
`/docs/v3/`, each report wrapped in a dark shell. It is **public and
unindexed** — a `noindex, nofollow` meta tag on every page, plus an
`X-Robots-Tag` header for `/docs/*` in `netlify.toml` — and **temporary**.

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

## 8. Draft-only scaffolding hides itself on the live build (nothing to do at merge)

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
