# Changelog

All notable changes to the Institute 2 Innovate (i2i) project will be documented in this file.

This project adheres to [Semantic Versioning](https://semver.org/).

## [v3 branch] - 2026-12-16 — unreleased

### Changed

- **Astro 6.3.7 → 7.5.2, and Node 22.22.2 → 22.24.0.** Astro 7 refuses to
  build on Node older than 22.23.4, so the two move together: `netlify.toml`,
  both `.nvmrc` files and `engines` in `astro/package.json`. Dependabot's
  Astro-only pull request (#68) failed on Netlify for that reason.
  - `compressHTML: true` is now set. Astro 7's new default deletes the
    whitespace between elements, which runs words together.
  - The five bundled inline scripts are minified differently by Vite 8, so
    their CSP hashes in `netlify.toml` are new. With the old ones the site
    would deploy, but browsers would block those scripts.
  - `sharp` 0.34.5 → 0.35.6, the version Astro 7 uses; Tailwind → 4.3.5.

### Fixed

- **The website button on the 8 spotlight pages has a focus ring that shows.**
  It was i2i orange on the white card, 1.98:1; WCAG 1.4.11 asks for 3:1. It is
  navy now (15.3:1), as on the heading links.
- **The footer's ICJIA logo names its own link.** The name moved from the
  link's `aria-label` to the picture's alt text. Screen readers get the same
  words; HTML_CodeSniffer had reported the old form as an error on every page
  (H30.2) since the October 6 logo change.

### Security

- **Vite 7.3.8 → 8.4.4, the only Vite in `astro/pnpm-lock.yaml`.** Outside every
  affected range of GHSA-p4f5-76q4-ffq7 (CVE-2026-140097), as 7.3.8 was.

## [v3 branch] - 2026-10-06 — unreleased

### Fixed

- **No image is called "Unlabeled graphic" any more.** NVDA in Chrome read the
  header logo ("i2i Logo") and the home page's logo ("i2i logo") as
  "Unlabeled graphic … To get missing image descriptions, open the context
  menu", the header one on every page. Chrome splits alt text at digits,
  drops words of one or two letters and common words such as "logo", and
  treats an image with fewer than three letters left as having no name.
  - The header logo is decorative (`alt=""`), and its home link is named
    "Institute 2 Innovate, home page": its visible "INSTITUTE 2 INNOVATE" is
    hidden on narrow screens, so the link names itself.
  - The home page's logo is decorative: the "Institute to Innovate" heading
    right after it carries the name.
  - The footer's ICJIA logo is decorative, inside a link now named "Visit the
    Illinois Criminal Justice Information Authority (ICJIA) website (opens in
    a new window)".
  - Each cohort's logo is decorative: its organization's name is printed
    right below it.
  - The director's portrait is "Portrait of Delrice Adams".

  Found by a voicecap run of the v3 branch deploy with NVDA 2026.2 in Chrome
  on October 6, 2026. `navigation.test.ts` and `v3-pages.test.ts` follow.

## [v3 branch] - 2026-09-25 — unreleased (Week 8, continued)

### Changed

- **Announcements is out of view while it has no current post.** Its one
  post, from December 2023, was archived on September 24, so the section had
  nothing current to show. It leaves the Resources menu,
  the Resources page (card and description), the sitemap and site search, and
  the page is noindex; `/announcements/` itself still opens, with its archived
  card. It comes back by itself, with no code change, at the first build
  after a new post is published. A new
  `unlisted` list in `src/lib/archiveManifest.ts` (published in
  `/archive/manifest.json` and read by the sitemap filter);
  `hiddenAddresses()` replaces `archivedAddresses()` for the menu, the
  Resources page and site search. `build.test.ts`: "a list with no current
  entry still opens, but nothing points at it".
- **The search page names only what it can find**: its hint and description
  leave out announcements while that list is out of view, and graduations
  while every graduation is archived.

### Docs

- **Every document in `docs/v3/`, and the README, checked against the branch,
  the deployed draft and the live site**, and corrected where stale:
  - **Health check:** the ADA Title II compliance date for large public
    entities is April 26, 2027 (28 CFR 35.200(b)(1), as amended on April 20,
    2026), not April 24, 2026; the draft's analytics tag is in the past tense
    (removed September 23); the live site's two September 24 fixes and the
    Announcements change are recorded; the Privacy page still describes
    Google Analytics.
  - **CMS edits appear only at a site's next build.** Netlify has no build
    hook and no scheduled build: a site rebuilds when the repository is pushed
    or the webmaster starts a deploy. Claims that staff edits go live by
    themselves, or with "no waiting on a developer", are corrected in the
    health check, the README, the Merge Checklist, What i2i Needs to Do, the
    CMS archive note, llms.txt and the assessment.
  - **Merge Checklist:** the third `TEST MODE:` test in `submitForm.test.ts`
    and the two `build.test.ts` tests that expect the test-mode notice must
    change at launch; the verify command now reads the inline form script.
  - **Accessibility assessment:** the two September 25 re-checks (74 axe, 74
    Pa11y, 74 Lighthouse runs each, all clean), the Community Spotlight form
    checked again in detail on phone and desktop (all good), wording that
    read like a withdrawn finding reworded (the bot-check page "refreshes"; the
    Newsletter page is "outside the site"), the sitemap's 32 of 37 pages,
    and the last "hand check" wording removed (also from the shared
    plain-text header).
  - **Progress report:** present-tense claims (the live site's two Week 8
    fixes, who can open the draft, Grant Opportunities, the menu, counts),
    two graphics redrawn; README, security review and CMS archive note brought
    up to date.

## [v3 branch] - 2026-09-24 — unreleased (Week 8, continued)

IDS's ADA website-classification workbook finished against the draft, then
read the way a hostile reviewer would, with every claim in it checked on the
deployed site. What that turned up, and what changed because of it.

### Fixed

- **Photo galleries work with the arrow keys alone** (supersedes the
  Previous/Next design below). Once a gallery's photo is on screen, ← and →
  change the photo wherever focus is (not inside a text box or a control with
  arrow keys of its own); the first press moves focus onto the photo on show;
  the buttons stay for the mouse and touch screens, out of the Tab order; the
  legend names the two keys with SVG arrows. One Tab stop per gallery, and the
  skip links stay first. New MediaSlider hash in all three `script-src` blocks.
  `tests/e2e/gallery.test.ts` rewritten for the keys (on a spotlight, since
  the 2023 graduation is archived).
- **Long biographies were cut off on phones**: `.bio-detail-card` was capped at
  650 px, which hid the end of eight of the eleven. Cap removed. **Meet the
  Team** is one column on narrow screens and two from 960 px (it was three
  narrow columns); `tests/e2e/biographies.test.ts`.
- **Search results read properly through the accessibility tree**: a list,
  each title a link and a heading, the kind of result in plain words, one live
  region (the count) instead of a second one re-read on every keystroke, no
  autofocus (so the skip links come first on /search/ too), and a query typed
  before the index arrives is answered when it does. `search-results.test.ts`,
  `search.test.ts`, `search-scenarios.test.ts`.
- **The 404 page** has an h1 ("Page not found") and links to Home, Search and
  Contact; the "404" is decorative.
- **The privacy page's first heading is its title again** (HTML_CodeSniffer
  G141, a side effect of the 09/23 contents-box move); the h1 is the first
  grid child on the CMS page template, and `build.test.ts` checks every page's
  first heading is its h1.
- **Dr. Michelle Martinez's address**: `/biographies/biography/` →
  `/biographies/dr-michelle-martinez/` in the CMS; a 301 in `netlify.toml`
  keeps the old address working. The shared CMS rebuilt the **live** site at
  once, where the old address returned 404 for a few hours, so the same rule
  went onto `main` (commit `3d456e5`, the only change to `main`; approved).
- **A dead link**: the CHM Bible Theatre spotlight's text linked to
  www.chmbt.org, which no longer answers; it now links to
  www.chmbibletheatre.org (a CMS edit; the page's button already went there).
- **The Announcements notice** (draft only) counted and dated the one post
  after it was archived; it now counts current posts only.
- **The "Archived" tooltip** said an item "is not on the site", false on
  `/archive/` where the item is shown; it now says the item is no longer one
  of the site's current pages.

### Changed

- **Archived pages are available on request, and the archive is unlinked**
  (reverses the 09/23 footer link). The notice at an archived page's old
  address says it was archived, since when, and offers it by email to ICJIA's
  published contact address (the mailto fills in the page's address; "say if
  you need it in an accessible format"), with the address written out; list
  cards say the same. `/archive/` is `noindex` (meta and `X-Robots-Tag`), out
  of the sitemap and the search index, and linked from nowhere. New
  `lib/archiveManifest.ts`: a list page whose every entry is archived (the
  graduations list) shows the notice itself, and its menu link and Resources
  card are withdrawn; `/archive/manifest.json` lists archived and vacated
  paths for the tests. The **Archived chip explains itself**: a WCAG 1.4.13
  tooltip (hover, focus or tap; Escape; hoverable; placed below the chip when
  the sticky header leaves no room above; kept on screen at 320 px); its
  inline script is the fifth `script-src` hash. `archived-tooltip.test.ts`
  (8), `skip-links.test.ts` (every page, the archived addresses and 404
  included), archive checks in `build.test.ts`.
- **Archived in the CMS** (`isArchived` = true): the "i2i Team Growth"
  announcement and the 2023 graduation, and with it the Cohort Graduations
  list. `docs/v3/CMS-ARCHIVE-FIELD.md` describes the new behaviour.

### Added

- **The Merge Checklist is published** on the documentation portal, second
  card after "What i2i Needs to Do", with every staff email address taken out
  (`build-checklist.sh` builds both checklists).
- **The screenshot gallery was recaptured**: all 37 pages at phone and desktop
  width (74 images), viewcap where its capture is exact and Chrome's full-page
  capture where a long page defeats stitching; each caption names the tool.
- **The assessment's September 24 sections**: all 37 pages re-checked on the
  deployed draft with all three engines (axe-core 176 runs, 0; Pa11y 152 runs,
  0 errors and 0 warnings; Lighthouse accessibility 100 on all 74 audits), the
  six pages changed after that checked again, IDS's workbook notes answered
  one by one, and the **Constant Contact finding corrected**: the September 23
  scan had reached Cloudflare's bot-check page (which carries the meta
  refresh), not the form; the form itself fails on unlabelled fields, an
  invalid language code, contrast and zoom, and only ICJIA Communications,
  working with Constant Contact, can fix it.
- **Nothing claims a screen-reader test.** Every result is automated
  (axe-core, Lighthouse, Pa11y, scripted accessibility-tree checks); the
  workbook, the reports and the checklists say so, and say hands-on JAWS and
  VoiceOver testing is still to come. Sentences that read as if a screen
  reader had been used, or as if checks were done "by hand" or "by eye", were
  reworded to say what was done.
- The progress report's Week 8 diary, section 6 and section 7 brought up to
  date (two answers still needed, the live site's two small fixes, 301 unit
  checks); the content checklist likewise (eight launch items).
- Tests: unit 302 (301 pass, 1 skips itself outside a live build); browser
  272 (256 pass, 16 skip themselves without the docs password or a production
  build); `astro check` clean.
- **Netlify builds the preview on documentation-only commits.** Its default
  check looks at the base directory (`astro/`) only, so four commits that
  changed `docs/v3/` alone were "Canceled build due to no content change" and
  the public `/docs/` portal, generated from `docs/v3/` at build time, went
  stale while the docs site rebuilt. `netlify.toml`'s `[build] ignore` now
  builds when `astro/`, `docs/v3/` or `netlify.toml` changes, and always when
  there is no cached commit to compare against.
- **The published documents pass all three engines.** On the deployed portal:
  axe-core 0 violations on all 8 pages (desktop and phone), Lighthouse
  accessibility 100 on all 16 audits, Pa11y 0 errors and — after the scrub in
  the next item — 0 warnings. Two things it found are
  fixed: the assessment's Contents link to section 8 dropped the underscore
  pandoc keeps in `HTML_CodeSniffer` (a dead in-page link; `build-audit.sh`
  now checks every in-page link has a target), and seven tables had a blank
  header cell, which left their data cells without a header once the 09/23
  fix turned blank headers into plain cells (Lighthouse `td-has-header`);
  every header cell is now named. The content checklist card's description
  says two answers, not three.
- **Every HTML_CodeSniffer (Pa11y) warning on the portal, 446 → 0**, across
  the 16 runs (8 pages, desktop and phone) — the portal now meets the bar the
  site's own pages met on 09/22, so a check run on the documentation reads
  the same as one run on the site. The warnings are the engine's manual-check
  items, each answered in the generator (`docs-portal/lib/transform.mjs`,
  `render.mjs`, `layout.html`, `styles.css`) rather than by hand in every
  report: every data table gets a visually hidden caption from the heading
  above it (H39.3); a paragraph that is only bold or only italic keeps its
  look through `.p-lead` / `.p-note`, since a paragraph whose only child is an
  emphasis element reads as a heading in disguise (H42); a sentence with two
  links has each wrapped, so the paragraph is not asked to be a list (H48);
  `<pre>` becomes a code block that wraps instead of scrolling in two
  directions (1.4.10); screen-reader-only text and the cards' date chips are
  laid out in flow (a 1px clipped box, a grid cell shared with the cover)
  instead of absolutely positioned, which a contrast checker cannot see behind
  (G18.Abs); the header's two links are a list; every cover has a
  description; no text sits on a translucent or gradient background. Each
  transform is unit-tested; the card link reads "Read more about <title>".

### Added

- **An accessibility statement, written but not published**
  (`astro/src/drafts/accessibility/index.astro`). Modelled on ICJIA's own
  (icjia.illinois.gov/accessibility/): the commitment, WCAG 2.1 Level AA as
  named by IITAA 2.1 and ADA Title II, what the site does, how it is tested
  (the three engines and the scripted browser checks — and, plainly, that
  screen-reader testing has not been done yet), what it is built with, and
  how to report a barrier. It lives outside `src/pages/`, so it is not
  routed, not in the sitemap, not linked and not counted among the site's
  37 pages; `tests/unit/drafts.test.ts` fails if it is copied into
  `src/pages/`, linked from anywhere under `src/`, or turns up in a build.
  Checked on a one-off local build: axe-core 0, Lighthouse 100, Pa11y 0
  errors and 0 warnings, phone and desktop. `src/drafts/README.md` gives the
  four steps to publish it.

## [v3 branch] - 2026-09-23 — unreleased (Week 8)

A documentation portal for the v3 reports: public and unindexed on the
preview, and behind its password on i2i-docs.netlify.app, which now opens on
it. Then the fixes that came out of checking IDS's ADA website-classification
workbook against the draft.

### Added

- **"What i2i Needs to Do"** (`docs/v3/i2i-content-checklist.*`, built by the
  new `docs/v3/build-checklist.sh`): every decision, word and picture only
  i2i can supply, soonest first — three answers for IDS's workbook, ten items
  the launch needs, the content that will bring people to the site, and two
  questions for Juan Lyle and Webster Vital. The first card on the
  documentation portal (`docs.json`, new cover `v3-content-checklist.png`),
  with Word and AI-ready editions; the progress report links to it from its
  opening box, section 6 and the Week 8 diary.

### Fixed (ADA classification review)

- **The photo galleries' keyboard path is two ordinary buttons.** The first
  rebuild (below) leaned on the arrow keys and a legend saying "Tab to the
  photos", which failed in use: Tab starts from wherever focus is — after
  mouse scrolling, the top of the page and its skip link — and Home/End
  scroll the page unless a thumbnail has focus. Each gallery now has
  **Previous photo** / **Next photo** buttons under the large photo (wrapping;
  focus stays on the button; a polite live region says "Photo 4 of 9:
  <description>"; the strip scrolls sideways only, never the page), a
  one-line guide under them, and SVG chevrons rather than typed arrows (a
  checker cannot measure a symbol). The thumbnail strip keeps the tabs
  pattern. New MediaSlider script hash in all three `script-src` blocks.
- **The contents box comes before the article in the Tab order** on every
  page type that shows one (pages, announcements, graduations, spotlights):
  it came after the article and gallery in the code, so Tab jumped back up
  the page. Same look (grid placement).
- **Every documentation page is free of axe violations.** The portal turns
  an empty table header cell into an ordinary cell (`emptyHeadersToCells` in
  `docs-portal/lib/transform.mjs`, two new tests): pandoc writes a blank
  Markdown header as `<th></th>`, which axe reported (`empty-table-header`) on
  the progress report and the assessment. The checklist's own row-number
  column now has a heading. axe-core 4.13.0 on all five portal pages: 0.
- Tests: `tests/e2e/gallery.test.ts` now 12 (Tab order, Next/Previous and
  the announcement, wrapping, the page staying still, the guide, the
  contents box first), written first and watched failing. axe-core 4.13.0 on
  the six gallery pages, 4 modes: 24 runs, 0 violations, needs-review
  unchanged from before the gallery work.

- **Draft-only scaffolding stays off the live site.** The red "content needed"
  notices — the stale-news panel on `/announcements/`, the status panel and
  the Cohort III roster warning on `/cohorts/` — and the dashed "Logo needed"
  tiles had no production guard and would have shipped to i2i.illinois.gov at
  merge. They now render on every build except Netlify's `CONTEXT=production`
  one (new `src/lib/buildContext.ts`); a logo-less organization gets a plain
  white tile on the live build. The Test mode notice still shows everywhere
  (`onLiveSite`). MERGE-CHECKLIST §8.
- **Archived content is dated**, as IDS's definition of ARCHIVE requires ("a
  dated 'archived content' banner"): the notice at the old address, the list
  card and the entry on `/archive/` all say when it was archived — the entry's
  `updatedAt`, since switching `isArchived` on is itself a save
  (`archivedDate()` in `lib/archive.ts`; cohorts now query `updatedAt` too).
- **The archive has a way in.** Nothing linked to `/archive/`: the footer entry
  existed only in `navConfig.ts`'s unused `footerMenu`, while
  `CMS-ARCHIVE-FIELD.md` said the footer linked to it. The footer now shows an
  Archive link once anything is archived.
- **"Cohort Graduations" opens the graduations list**, not the 2023 page, so
  archiving that page cannot leave the menu pointing at a notice.
- **Photo galleries follow the WAI-ARIA tabs pattern, with a keyboard legend**
  (`MediaSlider.astro` — every gallery: graduations, spotlights,
  announcements, the archive). A 9-photo gallery cost 12 Tab presses; the
  arrow keys stepped from the photo on show rather than the focused thumbnail
  and never moved focus; End left the last thumbnail scrolled out of view;
  thumbnails were announced as toggle buttons, and arrowing spoke only "Image
  2 of 9". Now the strip is a tab list and one Tab stop (roving tabindex):
  ←/→ move focus and the photo together and wrap, Home/End jump to the ends,
  the chosen thumbnail scrolls into view, and the large photo is the tab
  panel and the next Tab stop (3 Tab presses in all). The scroll arrows are
  mouse helpers out of the Tab order; the counter is no longer a live region.
  A visible legend above the strip names the keys in `<kbd>` keycaps, and the
  tab list points to it with `aria-describedby`. New script hash in
  `netlify.toml` (all three `script-src` blocks). Tests:
  `tests/e2e/gallery.test.ts` (8) and a build check that every gallery page
  ships the tab markup, one Tab stop and the legend. axe-core 4.13.0 on the
  six gallery pages, 4 modes: 24 runs, 0 violations; the only new
  needs-review items are the legend's ← → keycaps (axe's `nonBmp`: symbols
  are not measured), 17.4:1 by hand.
- **The two forms report mistakes clearly** (`SiteForm.astro` — Contact and
  Community Spotlight). The summary said the missing fields were "marked
  below" while sitting below every field, and "still empty" when the only
  fault was a mistyped email; it now names the fields to check ("Please check
  these 5 fields: …"). "Must be valid" became "Enter an email address in the
  correct format, like name@example.org" (WCAG 3.3.3). Field messages are no
  longer `role="alert"`: an empty submit fired seven alerts at once; the
  summary is now the one announcement and each message is read at its field.
  A corrected field's error clears as it is fixed, and the summary once
  nothing is left. The **Clear** button is gone (next after Submit in the Tab
  order, it erased everything with one press). New SiteForm script hash in
  all three `script-src` blocks. Tests first: `forms.feature` gains two
  scenarios and three steps; 239 browser tests. axe-core 4.13.0 on both
  forms, desktop and mobile, as loaded and with errors shown: 8 runs, 0
  violations, 0 needs-review.
- **The Resources dropdown is a list of links, not an ARIA menu.** Its
  `role="menu"`/`menuitem` promised arrow-key navigation it never had, so
  screen readers announced a menu their users could not operate as one.
  Scanners do not flag this; the pattern is a known manual-review failure.
- Tests: `buildContext.test.ts`; `archivedDate` in `archive.test.ts`; the
  graduations link in `navConfig.test.ts`; in `build.test.ts` the
  content-gap checks now run on the kind of build they are about, plus checks
  for no scaffolding on a production build, no ARIA menu roles in the header,
  the footer's archive link, and dated archive notices (run by
  `ARCHIVE_FORCE=… pnpm build`). Verified on a draft, a production and an
  archive-preview build: unit 287 / 282 / 288 of 289 passing, the rest skipping
  themselves by design; 142 browser tests (navigation, site-wide, pages);
  `astro check` 0 errors.

### Added

- **`/docs/` portal** (`astro/docs-portal/`), modelled on
  [ICJIA/icjia-docs](https://github.com/ICJIA/icjia-docs).
  `https://v3--i2i.netlify.app/docs/v3/` shows the progress report, the IDS
  accessibility assessment and the health check as cards, and opens each
  report inside a dark shell — breadcrumb, Word download, back link — with dark
  versions of everything the reports use (spreadsheets with sticky headers and
  CSV buttons, status icons, callouts, the red **draft** tag). No password;
  `noindex, nofollow` by meta tag and by `X-Robots-Tag` header, and no
  `robots.txt` Disallow, which would hide the noindex from crawlers.
- Generated by `astro/docs-portal/build.mjs` from `docs.json` into
  `public/docs/` before `astro build`. **Production builds skip it**, so it can
  never reach i2i.illinois.gov (MERGE-CHECKLIST §7). It publishes an allowlist
  only, and fails the build on any `<script>` in a published page or any email
  address in a published HTML, Markdown, JSON, CSV or text file.
- The progress report's card shows its newest diary week, read from the report
  on every build. Links from the progress report to the password-protected
  i2i-docs.netlify.app are pointed at the portal's own copies, except the
  annotations `.docx`, which stays behind the password.
- Self-hosted Public Sans and IBM Plex Mono (the CSP rules out Google Fonts),
  four designed covers that double as `og:image`, so shared links unfurl.
- Every portal page passes axe (0 violations) and contrastcap (every element),
  with no contrast item left for review: wide tables grow into the article's
  padding rather than past its box, which had left axe unable to see what was
  behind 69 table cells.
- Tests: unit tests for the generator (fixtures plus the real manifest);
  `docs-portal.feature` with eight local scenarios and two live ones
  (`pnpm test:portal`), including "the portal never reaches the live site".
- **An infographic layer on every report page**, for managers who scan: a
  gold "Last updated" bar; "At a glance" tiles with the report's headline
  numbers (copied from its own summary); "Take it with you" tiles for the Word
  version, an AI-ready text edition and the Markdown source, plus, where a
  report has them, the raw data (JSON), all tables (CSV zip) and the screenshot
  gallery (which opens as a page); "In this report", a tile for every section,
  and a floating ↑ Contents button back to them; each section opens with a
  banner. The section landing gains a "how to use these reports" strip, and
  every report card shows when the report was last updated and the formats it
  comes in. `docs.json` gains `updated` (required — the
  portal is the managers' changelog), `downloads` and `highlights`.
- **The health check comes as AI-ready text and Markdown too**, made with
  pandoc from its HTML, each chart replaced by its written description.
- **Tables size to their content**: pandoc's fixed column widths are dropped
  (in the assessment's spreadsheets they were one column out of step), long
  text keeps a readable 16rem floor, spreadsheets use the full width, and a
  cell that opens with ✅ reads green.
- **The assessment**: a ✅ Result column first in every results table
  (Lighthouse, axe-core, contrast, Pa11y), "Mobile" instead of "Phone" for the
  test mode, a "How this was tested" note at the top (three industry-standard
  scanners, all used, manual testing still recommended), and no duplicated
  row-number column (`sheetify.py`). The progress report's Week 8 records the
  portal under "Also new".

- **A new health check of the live site** (September 2026 edition of
  `docs/v3/i2i-website-health-check.*`), measured again the way July's was,
  with July's figures alongside: Plausible analytics for the 12 months to
  September 23 (exact counts from Plausible's export), Google Lighthouse 13.4.0
  and axe-core 4.13.0 on the ten most-visited pages, desktop and phone
  (accessibility, best practices and SEO 100 in all 20 runs; performance 100 in
  18 and 99 in two; 0 axe violations), and a check of each July recommendation
  on the live site and the draft. Visitors are up 28% on the year before;
  bounce is unchanged at 58%; Grant Opportunities is genuinely better since the
  May rebuild; the content refresh has not reached the live site. New finding:
  the draft shares the live site's analytics tag, so from August reviewers are
  counted as live visitors. The report stripes those months, uses a clean
  window (May 24 to July 31) for its before-and-after comparisons, and
  recommends counting only the live site. July's "today's baseline" became
  "the July 2026 baseline".
- **The health check has a source now**: the report
  (`i2i-website-health-check.md`); its numbers
  (`i2i-website-health-check.json`, also the portal's new raw-data download);
  `health-charts.py`, which draws its eight data charts from the JSON in the
  July edition's style (striping months that include draft reviews, marking
  July's figure on each page's bar, and a status board for the phased plan);
  and `build-health.sh`, which redraws the charts and builds the `.html`,
  `.docx` and a generated `.llm.md`, with 12 checks. The portal's card and cover
  say September 2026, and `llms.txt` lists the JSON.
- **Visitor analytics count the live site only.** `BaseLayout.astro` renders
  the Plausible tag only when Netlify's `CONTEXT` is `production`, so the v3
  draft, deploy previews and local builds no longer report to the
  i2i.illinois.gov dashboard — the health check had found reviewers of the
  draft counted as live visitors since August. Checked both ways
  (`build.test.ts`: every page tagged on a production build, none otherwise).
  Nothing to change at merge. The health check marks the recommendation done,
  and the progress report records it in Week 8.
- The progress report's Week 8 lists the new health check, and its claim that
  the site's "speed and code did not change over that year" is corrected: the
  site moved to new technology in May 2026 and became far faster, and visitors
  still did not stay longer.

### Changed

- `astro/package.json` `build` runs the portal generator first; new
  `docs:portal` and `test:portal` scripts.
- `astro/src/styles/global.css` excludes `docs-portal/` from Tailwind's class
  scan (the site's CSS is byte-identical, verified by hash).
- `tests/unit/build.test.ts` leaves `dist/docs/` out of the sitemap and SEO
  checks — the portal is outside that contract on purpose.
- `netlify.toml`: `X-Robots-Tag` for `/docs/*`; cross-origin CORP for the
  portal's covers.
- **i2i-docs.netlify.app serves the portal.** The password-protected docs
  site (production branch `v3`) served the progress report at `/`, with the
  assessment, their editions and their pictures and tables beside it.
  `docs/v3/publish.sh` now runs the portal generator
  (`build.mjs --out _site/docs --ignore-context`: the production skip exists
  for i2i.illinois.gov, and this site's production branch is `v3`) and stages
  the same portal under `/docs/`, behind the same password. `/` goes to
  `/docs/v3/` (302). Every file the site served before (the reports, their
  editions, the tables, the screenshots, the report's pictures) moves
  permanently (301) to the portal's copy through a generated `_redirects`, one
  rule for each file the portal publishes plus `/index.html`, so saved and
  emailed links keep working. The annotations `.docx`, `llms.txt` and
  `robots.txt` stay at the root; the `.docx` is published only there.
  `docs/v3/netlify.toml`: the CSP allows same-origin styles and fonts (the
  portal's stylesheet and self-hosted fonts), and `NODE_VERSION` is 22.
- `docs-site.feature` rewritten for the portal: fourteen live scenarios
  (`DOCS_SITE_PASSWORD='…' pnpm test:docs`), among them every page
  byte-for-byte against a local build (a failed Netlify build keeps serving the
  last good deploy), the old addresses, internal files absent at the root and
  under `/docs/v3/`, an email sweep that follows every link, and the portal
  rendered in a browser under the site's real CSP.
- `docs.json` publishes the progress report's five pictures (two banners, the
  two site screenshots and a chart) and the assessment's two inline pictures
  as companions: their Markdown downloads link them by path. The header's
  "Open the v3 draft" link takes the site URL from the manifest
  (`{{SITE_URL}}`), so it opens the draft from either site.
- **Status icons explain themselves at once.** In the portal, pointing at
  ✅ ⚠️ ℹ️ ❌ shows what the icon means straight away. The reports kept that in
  a `title`, which a browser shows only after a second's rest and never on a
  click, so the question-mark cursor promised more than it gave. It becomes
  `data-tip` for a tooltip anchored to the icon and fixed to the viewport, so
  a table's scroll box cannot clip it; it flips above or leftward when there
  is no room (CSS anchor positioning, with a plain fallback). The icons'
  aria-labels are unchanged.
- **A fix reads at a glance.** Short "before → after" cells (⚠️ 14 · 18 → ✅ 0,
  94 → 100, run times; 155 in the assessment) stay on one line, and a change
  that ends in ✅ shows its after side in green.
- **Dates instead of "today".** The assessment said "today" 13 times, each
  meaning the audit day; each now gives the date, September 22, 2026 (section
  14 is "What was fixed and built on September 22, 2026";
  `gen-patch-dates.py` in the gitignored audit folder applies it). The progress
  report's "this week" became the week's number. Two of the assessment's CSVs
  are renamed with their tables' titles, and the docs site redirects their old
  addresses.
- **i2i-docs.netlify.app serves exactly what was built.** Netlify's "Pretty
  URLs" post-processing was on for the docs site and rewrote every page's
  links on the way out, lowercasing some paths; `docs/v3/netlify.toml` turns
  post-processing off. The byte-for-byte scenario found it on its first live
  run. `build-audit.sh` now checks that the portal publishes the audit (its
  manifest names it and `publish.sh` runs the portal), replacing a check on
  `publish.sh`'s old list of files.
- `tests/e2e/site-wide.test.ts` covers `/archive/` and `/grant-opportunities/`
  too, so every top-level route gets the site-wide checks, as the README says
  (eight more tests).
- README checked against the code: build figures (38 pages, ~10 s with CMS
  images cached), production's HTML/CSS/JS (~2.7 MB, not ~44 KB) and deploy
  time (21 s) measured, the project tree brought up to date, the interactive
  pieces described as the plain `<script>`s they are, and the docs site
  described as it now works.
- `docs/v3/llms.txt` lists the health check, the tables zip and the portal.
  The progress report's Week 8 "Also new" says the report's own address now
  opens all three reports.

## [v3 branch] - 2026-09-22 — unreleased (Week 8)

Full accessibility audit of the draft and the work that came out of it. The
audit itself is `docs/v3/IDS-accessibility-assessment-i2i-v3draft.md` (+ .html, .docx, .json,
a `.llm.md` plain-text edition and a screenshot gallery), built by
`docs/v3/build-audit.sh` and published by `publish.sh`.

### Added

- **Media-library alt text, end to end.** All 96 images in the Strapi library
  were given `alternativeText` (none had any). New `src/lib/mediaAlt.ts` loads
  the library once per build (GraphQL `uploadFiles`) and exposes `cmsAlt()` /
  `mediaAltForUrl()`; every content query now fetches `alternativeText`, and
  every image path — headshots, logos, splash, gallery thumbs and stage, the
  resource cards, the Contact hero, MDC shortcodes and raw `<img>` in CMS
  markdown — prefers it over the page's own wording. Verified in the built
  HTML: 57 of 57 placed library images carry their text.
- **`isArchived` archive feature** (`src/lib/archive.ts`, `/archive/`,
  `ArchivedNotice` / `ArchivedCard` / `ArchivedChip`, `/archive/manifest.json`).
  Every collection type can be archived: the old address becomes a `noindex`
  placeholder with a link, list cards are replaced, the entry is listed in full
  with a contents list on `/archive/`, search points at the archive anchor, the
  sitemap omits placeholders, the footer links to the archive. The field is
  requested only where the CMS has it (`strapiTypeHasField()`), so builds
  succeed before the CMS gains it; `ARCHIVE_FORCE=kind:slug` previews the flow.
  The field was added to the CMS the same day (all seven collection types,
  every entry set to `false`) — `docs/v3/CMS-ARCHIVE-FIELD.md`.
- **`/grant-opportunities/` is a page again**, at i2i's request (it was a
  forced 301 to Training & Technical Assistance). Built from its Strapi entry;
  the redirect is gone from `netlify.toml`; its card is back on `/resources/`;
  in the sitemap and the search index. Tests flipped accordingly.
- `getCmsImage()` takes a `width` cap (aspect-correct via `inferRemoteSize`),
  used by `MediaSlider` to serve gallery stage images at ≤1280 px instead of
  the original upload (one was 3024×4032, 2.6 MB).
- `BaseLayout` `noindex` prop (handed to astro-seo).
- **A caption under every picture from the content system — switched off**
  the same day at i2i's request (`src/lib/captions.ts`, `SHOW_CAPTIONS =
  false`; one line turns them back on; alt text unaffected). `CmsImage`
  takes `caption` (+ `figureClass`) and renders a `<figure>`/`<figcaption>`,
  left-aligned to the picture; `MediaSlider` captions the full-size photo
  (not the thumbnails) and updates it on swap; `DetailHero` captions the
  logo; markdown bodies caption MDC pictures and standalone `<img>`s. Text
  comes from the library's caption field via `cmsCaption()` /
  `mediaCaptionForUrl()`, else the alt text — and a caption identical to
  the alt is `aria-hidden` so screen readers hear it once.
- **Siteimprove-readable stylesheet** (`src/integrations/checkerFriendlyCss.ts`,
  run after every build). Siteimprove's engine (Alfa) rejects a whole `<style>`
  block that contains a CSS `@property` rule — Tailwind 4 registers 37 of its
  variables that way — and so read the white footer links as the browser's
  default blue on navy (1.51:1) while every browser shows 14:1. The build now
  gives those registrations their own `<style>` block; browsers treat it
  identically, and Alfa (run locally on all 37 pages) goes from 4 contrast
  failures per page to 0. The footer link colour is also stated in plain
  global CSS. Unit test: `tests/unit/checkerFriendlyCss.test.ts`.
- **The assessment's tables are spreadsheets** (`docs/v3/sheetify.py`, run by
  `build-audit.sh`): toolbar with name, size and a CSV download per table,
  row numbers, gridlines, a sticky header, plus `all-tables.zip`; static
  files under `docs/v3/assets/audit/tables/` because the docs site's CSP
  allows no scripts.
- `docs/v3/llms.txt`, `build-audit.sh`, the `.llm.md` editions of both reports,
  and the screenshot gallery `IDS-accessibility-assessment-i2i-v3draft-screens.html`.
  The assessment is named `IDS-accessibility-assessment-i2i-v3draft` (the
  official IDS assessment, not a personal audit) and carries two independent
  re-runs beside the MCP results: the official `lighthouse` and `axe-core`
  packages (section 7) and Pa11y / HTML_CodeSniffer, a second rule engine with
  no shared code (section 8), each on all 35 pages × phone/desktop × light/dark.

### Fixed

- **Every HTML_CodeSniffer (Pa11y) warning, 2,884 → 0**, without changing how
  a page looks. Warnings are not failures — the engine asking a person to
  check what it cannot compute — but they came from ten repeated markup
  patterns, each with a harmless fix: inline colour styles moved into
  stylesheet rules (page and button colours as custom properties); menu items
  carry their own white; the biography name is the visible h1 and the search
  label is visible; "(opens in new tab)" moved into aria-labels; the footer
  line, the home Directory, the card grids, the Contact buttons and the
  biography back-links are lists; the decorative gradient washes are elements
  behind the content so each section carries a solid colour; the header is
  sticky instead of fixed (main loses its padding hack, html gains
  scroll-padding-top); lead-in lines are bold by rule, not `<strong>`; a
  notice above the page's h1 carries its title as a paragraph; the splash logo
  says "i2i logo". The one CMS body with bold-only labels (Urban Male Network)
  was merged with its text in Strapi.
- `/search/`: the search form had no submit control (HTML_CodeSniffer H32.2,
  WCAG 3.2.2), found by the Pa11y third-engine run. A "Search" submit button
  re-runs the search in place; a browser test asserts it.
- `/program-overview/`: the "The PARLOR Process" link in the "Next:" line was
  distinguishable by colour alone (navy in near-black, 1.7:1, no underline —
  WCAG 1.4.1). Underlined.
- Contact hero alt was "Contact Us", duplicating the h1; now the library's
  description. The missing-photo placeholder headshot says "No photograph yet
  of <name>" instead of the name.
- CMS titles are trimmed in the Zod schemas, so trailing spaces no longer reach
  `<title>`, alt text or gallery labels.
- Report pages (`docs/v3/report.css`) widen to `min(84rem, 96vw)`.

## [v3 branch] - 2026-08-12 — unreleased

Presentation rebuild against the **i2i Website Annotations** document. Not
merged; see [`docs/v3/MERGE-CHECKLIST.md`](./docs/v3/MERGE-CHECKLIST.md) for
what must happen first — form mail still routes to the mailer's `/test`
endpoint, and a deliberately-failing test enforces that.

### Added

- **Content-gap notices** (`ContentNotice.astro`). Alert-red panels, full-bleed
  to the viewport edges, that state what content is still outstanding and
  delete themselves as it arrives. Used on `/cohorts/` and — as
  `TestModeNotice.astro` — on both form pages. Colours are tokens
  (`--color-i2i-alert*`) with contrast asserted in `palette.test.ts`.
- **Staleness notice on `/announcements/`**, computing the newest post's age at
  build time rather than hardcoding it, and hiding itself once anything newer
  is published.
- **Full-text site search.** `searchFullText.ts` (an `astro:build:done`
  integration) reads each emitted page and fills `rawText`, so search covers
  words actually on the page instead of a hand-typed keyword list. Scaffolding
  is excluded via a `data-search-skip` attribute.
- **Gherkin specifications** in `astro/tests/features/` for site search, the two
  email forms, and progress-report publishing. No Cucumber:
  `tests/unit/features.test.ts` fails if a scenario has no equally-named test,
  if an outline stops expanding, or if two scenarios share a name.
- **Progress-report docs site** — a second Netlify site off this repo
  (`docs/v3/netlify.toml`, staged by `docs/v3/publish.sh`), password-protected,
  serving `docs/v3/i2i-v3-progress-report-v1.1.html`. `publish.sh` is an
  **allowlist**, because `docs/v3` also holds `MERGE-CHECKLIST.md` with staff
  email addresses. (Since 2026-09-23 the site serves the documentation portal,
  and the allowlist is the portal's `astro/docs-portal/docs.json`.)
- `docs/v3/readability.py` — Flesch-Kincaid scoring for the progress report,
  gated in `build-report.sh`.

### Changed

- Site search: `fuse.js` 7.3.0 → 7.5.0, and `ignoreLocation: true` with
  `threshold` 0.4 → 0.2. The old settings discarded any match more than ~500
  characters into a field and returned 31 of 35 pages for "graduation".
- Result cards now excerpt the page around the match instead of always showing
  a fixed summary.
- CMS `rawText`/`summary` render through markdown-it rather than a
  strip-everything regex, so entities decode and case and punctuation survive.
- `/program-overview/`: the Executive Director's portrait replaces a stock
  photograph, floated inside the quotation.
- `.gitignore` widened to `.env.*` (`!.env.sample`), plus `__pycache__/` and
  `docs/*-email.md`.

### Fixed

- **Pressing Enter in the site search wiped the results** — on the live site
  too. The search form's inline `onsubmit="event.preventDefault();"` is
  refused by the hash-locked CSP (no `'unsafe-inline'`), so Enter fell through
  to a native GET to `/search/?` and reloaded the page. Every test passed
  because `astro preview` sends no CSP. The handler now lives in the bundled
  module (no hash change). Guards: `build.test.ts` fails on any `on*=`
  attribute in `dist/`, and the new Gherkin scenario *Pressing Enter keeps the
  results on screen* runs with the production CSP injected via `page.route`
  (confirmed to fail on the old page).
- **Both forms were dead in production** whenever `submitForm.ts` changed: the
  CSP script hash in `netlify.toml` went stale, the browser refused the script,
  and the page still rendered perfectly. Now guarded by a build test comparing
  every inline script against the allow-list.
- **`pnpm audit:axe` reported "0 total violations" while auditing zero pages** —
  an absolute path handed to `--save`. All 35 pages audit for real, and a page
  that cannot be checked now exits non-zero.
- **The CSS size cap measured nothing.** It read `dist/_astro/*.css`, empty
  since `inlineStylesheets: 'always'`, and cleared its 80 KB limit on zero
  bytes. Real figure is 66 KB.
- `**Dr. Tasha Williams**` reached the meta description and og:description as
  literal asterisks, on Google and social previews.
- `/program-approach/` was unreachable — no menu link and no search entry.
- Content notices said "this section is not finished", which reads as unfinished
  build work; they now name what is needed and who from.

### Security

- Pre-merge red/blue security review (v3 vs main): no new vulnerabilities; see
  `docs/v3/security-review.md`. A **second independent pass on 2026-08-21**
  reached the same verdict (no high or medium findings), fixed two low items
  and corrected two conclusions of the first pass — same document, "Second
  pass".
- Public forms now carry `method="post"`. If the SiteForm bundle ever fails to
  run (JS off, or its CSP hash going stale), the browser's default submit was a
  GET that put the visitor's name, phone, email and message into the URL and
  the server logs. A POST to the static page goes nowhere and leaks nothing.
- The three plain-text `set:html={summary}` sinks (biography cards and page,
  announcement cards) are plain `{summary}` interpolation. `plainText()`
  decodes entities after stripping tags, so a CMS summary containing
  `&lt;img …&gt;` rendered as a live tag; it is now words.
- `pnpm audit` advisories (22, none reachable on a static deploy) are
  classified in `security-review.md`; the in-range `pnpm update` and the
  `sharp ^0.35` bump are a merge-checklist item.
- CMS markdown is now sanitized (`sanitize-html`) in `renderMarkdown()` before
  it reaches `set:html`, as a second layer behind the hash-locked CSP. Allowlist
  matches what the pipeline emits (figures, responsive `<img>`, heading
  anchors); drops `<script>`, `<iframe>`, `on*`, and `javascript:`/`data:` URLs.
- CSP script hashes re-derived and pinned by test.
- `.env` now holds a full-access Strapi API token; ignore rules widened so a
  backup copy of it cannot be committed. Verified absent from all history.
- Docs site: `default-src 'none'` CSP, `X-Robots-Tag: noindex`, an in-document
  `<meta name="robots">`, and password protection on production and branch
  deploys.

## [Astro 0.1.0] - 2026-05-08

### Fixed

- Page background extends to footer site-wide on every page that has a colored content wrapper. `announcements/index` (`#eee`), `announcements/[slug]` (`#eee`), `spotlights/index` (`#eee`), `index` (homepage, `#f5e7de`), `resources` (`#f5e7de`), and `program-overview` (`#f5e7de`) now all pass `pageBackground` to `BaseLayout` so the color reaches the footer with no white gap on short pages.
- Heading styling on every page matches the original Nuxt/Vuetify site. Added explicit font-size rules (h1 = 2em/32px, h2 = 1.5em/24px, h3 = 1.25em/20px) to restore Vuetify's default typography scale that Tailwind 4's preflight had reset to `inherit`. Added `.markdown-body h1/h2/h3/h4` rules to `astro/src/styles/global.css` matching the Nuxt site's `github-markdown.css` (34px/24px/20px/16px, Roboto, font-weight 900, color #000). All heading elements also get `border: 0` to match the Nuxt `h1 { border: 0 !important }` rule.

## [0.4.4] - 2026-04-15

### Fixed

- Resolve Siteimprove WCAG 2.5.3 "Visible label and accessible name do not match" on `/docs/index.html` by moving decorative `→`/`←` arrow glyphs from inline `aria-hidden` spans to CSS `::before`/`::after` pseudo-elements, so the visible text and accessible name are identical

## [0.4.3] - 2026-04-11

### Fixed

- Resolve WCAG 2.5.3 `label-content-name-mismatch` on `/docs/index.html` by removing mismatched `aria-label` and hiding decorative arrow characters from a11y tree
- Fix WCAG 2.5.8 `target-size` violation on docs portal footer link by increasing padding
- Eliminate CLS on `/privacy` and other catch-all pages by setting TOC column width from SSR data instead of `onMounted`
- Reduce CLS on announcements detail pages by adding `aspect-ratio` and `min-height` to splash images
- Reduce CLS on graduation detail pages by reserving gallery container height during loading
- Change back-to-top button from `v-if` to `v-show` with `contain: layout` to reduce layout shift contribution
- Apply same TOC SSR column fix to announcements and graduations detail page templates

### Added

- Brute-force black/white contrast overrides for all Vuetify form elements (labels, inputs, placeholders, outlines, icons) to satisfy SiteImprove contrast checks
- Meta description on `/docs/index.html` for SEO (Lighthouse SEO 91 → 100)
- Reserved min-height on content containers across catch-all, announcements, and graduations detail pages

## [0.4.2] - 2026-04-08

### Fixed

- Resolve WCAG 2.5.3 `label-content-name-mismatch` on nav logo link by removing mismatched `aria-label` (a11y 100/100 with 0 issues on all pages)
- Reduce homepage CLS from 0.70 to 0.19 by removing unnecessary `isMounted` guards on HomeSplash, HomeDirectory, and TheFooter
- Add `aspect-ratio` to HomeSplash banner images and HomeDirectory card images to reserve layout space during load
- Add explicit `height` to footer ICJIA logo image to prevent layout shift
- Wrap nav menu items in `<ClientOnly>` to prevent Vuetify tooltip/menu hydration mismatch on SSG
- Remove dead `isMounted` code from HomeSplash, HomeDirectory, TheNav, and index page
- Remove `Math.random()` key on HomeSplash that forced unnecessary re-renders

### Added

- Twitter Card meta tags (`twitter:card`, `twitter:image`) for social sharing previews
- Canonical URL (`<link rel="canonical">`) and `og:url` using computed route path
- Schema.org `WebSite` JSON-LD structured data with `GovernmentOrganization` publisher
- Meta author tag for Illinois Criminal Justice Information Authority
- `article:published_time` and `article:modified_time` meta tags for content freshness
- `/llms.txt` file for LLM discoverability per llmstxt.org specification
- `og:type` meta tag (`website`) for precise social sharing behavior
- `og:image:alt` and `twitter:image:alt` meta tags for image accessibility
- `hreflang` tags (`en` + `x-default`) for internationalization signaling
- `preconnect` and `dns-prefetch` resource hints for `i2i.icjia-api.cloud` (CMS images) and `plausible.icjia.cloud` (analytics)
- Unit tests for nav logo accessible name, `<ClientOnly>` wrapper, meta tag completeness, JSON-LD, `llms.txt`, and resource hints
- E2E tests for nav menu rendering after hydration and more options menu functionality

### Fixed

- Normalize trailing slash on canonical URL and `og:url` across all 18 page files to prevent duplicate content / split ranking signals

### Changed

- Shorten homepage meta description from 182 to 131 characters (under 160 limit)

## [0.4.1] - 2026-03-23

### Fixed

- Add `tag="h2"` / `tag="h3"` heading markup to all `v-card-title` elements across HomeResources, HomeDirectory, HomeCohorts, HomeProgramApproach, announcements, biographies, and graduations index pages (WCAG 1.3.1, axe `advanced/heading-markup`)
- Fix heading hierarchy on `/cohorts` page (`h3` → `h2` to follow `h1` without skipping levels, axe `heading-order`)
- Fix `const ref()` assignment bug in 4 slug pages - `sections.value` instead of direct `sections` reassignment (caused runtime crash on graduation/spotlight/announcement detail pages)
- Add explicit `background-color: #fff` to `.markdown-body` to resolve `advanced/text-contrast` false positive from nav bar overlap (axe `advanced/text-contrast`)
- Fix remaining generic "Progress bar: Loading" aria-labels in HomeProgramOverview and HomeProgramHistory

## [0.4.0] - 2026-03-23

### Fixed

- Fix broken privacy policy link in cookie warning (`href="#"` → `to="/privacy"`)
- Fix `localStorage` boolean bug in cookie warning (stored `"false"` string, always truthy)
- Fix `form.validate()` not awaited in email form submission (race condition)
- Fix `url = null` ref assignment bug in `TextModal.vue` (should be `url.value = null`)
- Add `DOMPurify.sanitize()` to `TextModal.vue` `v-html` content from event bus
- Remove unused variables and dead imports from `TextModal.vue`
- Standardize all `let ref()` → `const ref()` across 35 files
- Remove deprecated `request` package from dependencies (unmaintained since 2020)
- Remove stale commented-out `moment`/`lodash` imports from spotlights and biographies index
- Remove TODO comment from Attachments.vue CSS
- Set ESLint `no-console` rule to `warn` (was `off`)

### Added

- `aria-current="page"` to all navigation links (TheNav, TheSidebar, TheBreadcrumbBar)
- Semantic `<nav aria-label="Breadcrumb">` wrapper for breadcrumb bar
- 42 Playwright e2e tests: navigation, search, email form, axe-core audit on all 13 pages
- Descriptive gallery/slider alt text using CMS caption data

## [0.3.0] - 2026-03-23

### Changed

- Remove all `console.log` statements from production code (22 files cleaned)
- Migrate `email.vue`, `TheCookieWarning.vue`, `TheFooter.vue`, `ThePageLoader.vue` from Options API to `<script setup>` Composition API
- Replace `moment.js` (330KB) with native `Intl.DateTimeFormat` and `Intl.RelativeTimeFormat` via `useDateFormat` composable
- Replace `lodash` full import with native `Array.sort()` in `Attachments.vue`
- Improve gallery/slider image alt text to use CMS caption data when available, with descriptive fallbacks including gallery name and position
- Gallery thumbnails are now keyboard-accessible (role, tabindex, keydown handlers)
- Clean up stale `moment`/`lodash` references from Vite optimizeDeps config
- Remove unused `slugify` import from `MediaSlider.vue`

### Added

- Vitest test suite with 119 tests across 6 test files (`yarn test`)
- `useDateFormat` composable with `timeAgo`, `formatDateShort`, `formatDateMonthYear` utilities
- `yarn test` and `yarn test:watch` scripts

### Removed

- `moment` dependency from `package.json`
- `lodash` import from `Attachments.vue`
- GitHub Actions CI workflow (Netlify handles build/deploy on push)

## [0.2.0] - 2026-03-23

### Fixed

- Resolve all axe-core accessibility violations across 15 pages (0 violations sitewide)
- Add missing `alt` text to spotlight organization logo images (WCAG 2.0 A, SC 1.1.1)
- Fix `label-title-only` violation on email contact form inputs (WCAG 2.0 AA, SC 3.3.2)
- Improve color contrast on spotlight cards from 2.77:1 to 4.5:1+ (WCAG 2.0 AA, SC 1.4.3)
- Improve Vuetify overlay container landmark handling with MutationObserver
- Restore focus outlines on markdown anchor links (WCAG 2.4.7 Focus Visible)
- Respect `prefers-reduced-motion` for all smooth scrolling and CSS transitions (WCAG 2.3.3)
- Add new-window warnings to all external `target="_blank"` links (WCAG 3.2.5)
- Make table of contents items keyboard accessible with `tabindex`, `role`, and keydown handlers (WCAG 2.1.1)
- Add `aria-live` form error summary to email contact form (WCAG 3.3.1)
- Improve splash banner alt text from generic "Splash image" to descriptive text (WCAG 1.1.1)
- Fix error page heading contrast from #bbb to #555 on #eaeaea background (WCAG 1.4.3)
- Correct all progress indicator `aria-label` values to match their context
- Improve search results announcement to "X search results found" (screen reader clarity)
- Add `role="alertdialog"`, `aria-labelledby`, and `aria-describedby` to cookie warning
- Add `aria-label` to cookie dismiss button and file attachments table
- Add `rel="noopener noreferrer"` to all external links
- Fix footer logo alt text to be descriptive

### Added

- CHANGELOG.md based on full git history
- Version number tracking in package.json

### Changed

- Updated README with changelog reference and version badge

## [0.1.0] - 2026-01-18

### Fixed

- High contrast styles for `/email` form (WCAG AAA compliance)
- Accessibility fixes across entire site (86a1b37)
- Skip links implementation (22fc610)

### Added

- Brand new axe-core accessibility checker with multi-viewport testing (c278a42)
- Automated accessibility audit script (`yarn audit:a11y`)

### Changed

- Documentation cleanup and README updates

## [0.0.9] - 2025-12-26

### Fixed

- Add accessibility axe-core tests (3398769)

## [0.0.8] - 2025-11-08

### Added

- Documentation portal with card-based layout
- Comprehensive accessibility audit report
- Nuxt 4.2.1 migration guide
- Automated accessibility and performance audit scripts
- Documentation maintenance reminder

### Fixed

- Documentation portal layout and routing
- Netlify publish directory configuration
- Creator scripts path updates
- Nuxt update and Netlify deploy fixes

### Changed

- Upgraded to Nuxt 4.2.1 with patch-package 8.0.1
- Migrated to Nuxt 4 directory structure
- Updated .env.sample with organized sections
- Redesigned documentation portal with dark mode

## [0.0.7] - 2025-10-15

### Added

- Nuxt 4 compatibility mode
- Node.js 20 compatibility

### Fixed

- Nuxt 4 / Node 20 migration (86f892c)
- Sass deprecation warnings
- Node.js version compatibility (undici issue)
- Netlify publish directory for Nuxt 4
- Many accessibility improvements (3670fc3)

### Changed

- Migrated to Nuxt 4 directory structure
- Phase 0-3 migration completed

## [0.0.6] - 2025-09-06

### Fixed

- First round of accessibility fixes (509c954)

## [0.0.5] - 2025-07-11

### Added

- Documentation route (1e3f8c0)

### Fixed

- robots.txt configuration
- Environment variable fixes

## [0.0.4] - 2025-05-21

### Added

- Translation page and modal
- Graduation content type and pages
- Cookie warning component
- Table of contents component

### Fixed

- Sidebar navigation improvements
- Multiple content rendering fixes
- Search functionality improvements

## [0.0.3] - 2024-11-05

### Added

- Biographies content type and pages
- Announcements content type and pages
- Spotlights content type and pages
- Search page with Fuse.js integration
- Sitemap generation
- Contact form with DOMPurify sanitization

### Fixed

- Card component layouts
- Navigation improvements
- Content query fixes

## [0.0.2] - 2024-01-15

### Added

- Dynamic content pages from Strapi CMS
- Breadcrumb navigation
- Media gallery and slider components
- Content creator scripts

### Fixed

- Route validation middleware
- Responsive layout issues
- Navigation dropdown menus

## [0.0.1] - 2023-07-26

### Added

- Initial project setup with Nuxt 3
- Home page with hero splash, directory, program overview sections
- Vuetify 3 integration
- Strapi CMS integration
- Basic navigation and footer
- OG meta tags
- Netlify deployment configuration
