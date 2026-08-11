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

### The on-page notice disappears by itself

`SiteForm.astro` renders a visible "Test mode" banner while
`TEST_MODE_ROUTE` is set, driven by the exported `IS_TEST_MODE`. It vanishes
when the constant goes to `null` — nothing to remember to remove.

### Verify after switching

```bash
cd astro && pnpm build
grep -c "Test mode" dist/contact/index.html            # must be 0
grep -o "mail.icjia.cloud/[a-z/-]*" dist/_astro/*.js | sort -u   # must show /internet/…
```

---

## 2. The `internet/i2i-spotlight` route is not deployed yet

`/spotlight-submission/` has no live mail route. The change is **prepared but
unpushed** in `/Volumes/satechi/webdev/icjia-nodemailer` on `master`.

Pushing that repo to `master` auto-deploys to `mail.icjia.cloud` via Laravel
Forge (PM2 process `mail.icjia.cloud-v2`) — and that service is shared by
every ICJIA site, so review before pushing:

```bash
cd /Volumes/satechi/webdev/icjia-nodemailer
git log -1 && git diff HEAD~1
git push origin master
curl -sS https://mail.icjia.cloud/status | head    # expect "status":"ok"
```

Then smoke the live route:

```bash
curl -sS -X POST https://mail.icjia.cloud/internet/i2i-spotlight \
  -H 'Content-Type: application/json' \
  -d '{"Organization Name":"Deploy check","Contact Email":"test@example.org","Details":"ignore"}' \
  -w '\nHTTP %{http_code}\n'
```

Do **not** flip §1 to live before this route exists, or the spotlight form
will 404 and report failure to submitters.

---

## 3. Remove the developer cc from the mailer's `/test` route

While v3 is under test, `icjia-nodemailer`'s `test` route cc's
`cschweda@gmail.com` so v3 form submissions are visible directly rather than
only in `admin@icjia.cloud`.

`/test` is shared by the whole ICJIA fleet, so this cc receives **every**
developer's test send, not just i2i's. Remove it when v3 merges:

```bash
cd /Volumes/satechi/webdev/icjia-nodemailer
# delete the cc line and its TEMPORARY comment from the `test` config (app.js:35)
git commit -am "chore: remove i2i developer cc from /test after v3 merge"
git push origin master
```

---

## 4. Housekeeping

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

---

## 4. Content decisions still open (not blockers)

- `program-overview.astro` keeps the live site's "Strategic relationships" as
  the last capacity-building service; the docs/v3 comp says "Strategic
  Management". Left alone deliberately — that is i2i's call, not a build
  decision.
- The home splash uses CSS gradients where the comp shows a washed-out
  photograph. No clean copy of that photo exists in `docs/v3` (it is composited
  into a flattened PNG). Dropping a real photo in is a one-line change
  documented at the top of `HomeSplash.astro`.
