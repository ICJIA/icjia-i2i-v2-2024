# Drafts: pages written and checked, but not published

Nothing in this folder is routed. Astro builds pages only from `src/pages/`,
so a draft here is not on the site, not in the sitemap, not in the search
index and not linked from anywhere — and not counted among the site's pages
(IDS's ADA classification workbook of September 2026 lists the draft site's
37 pages; a page that appeared unannounced would be a discrepancy).
`tests/unit/drafts.test.ts` fails if a draft is copied into `src/pages/`,
linked from any file under `src/`, or turns up in a build.

## `accessibility/index.astro` — the accessibility statement

Modelled on ICJIA's statement at <https://icjia.illinois.gov/accessibility/>:
the commitment, the standard (WCAG 2.1 Level AA, named by IITAA 2.1 and ADA
Title II), what the site does, how it is tested, what it is built with, and
how to report a barrier (cja.info@illinois.gov and the contact form). Every
claim is true of the site as built on September 24, 2026. The testing section
says that screen-reader testing has not been done yet; do not change that
until it has been.

It was checked the way every page is — axe-core, Lighthouse and Pa11y on a
local build, at phone and desktop sizes — with 0 violations, 100 and 0 errors /
0 warnings.

### To publish it

1. Move the file: `git mv src/drafts/accessibility/index.astro src/pages/accessibility/index.astro`.
   The sitemap picks it up on the next build (`astro.config.ts` filters only
   sandbox, email, translate, 404 and archived addresses).
2. Update the two constants at the top of the file: `REVIEWED_ON` /
   `REVIEWED_ON_TEXT` to the day of publication, and re-read the testing
   paragraph — if screen-reader testing has happened by then, say so instead.
3. Link it, or nothing will find it: the footer's links are written out in
   `src/components/SiteFooter.astro` (a "Privacy" link sits next to "Contact";
   put "Accessibility" beside it — `footerMenu` in `src/lib/navConfig.ts` is
   not what the footer renders, but add the entry there too, since the nav
   tests read it), and add a `manualPages` entry in `src/lib/manualPages.ts`
   so the site search and the search index know the page.
4. Remove its entry from the `DRAFTS` list in `tests/unit/drafts.test.ts` and
   this section; then update the page counts wherever they are stated (the
   IDS accessibility assessment, the progress report, the health check, the
   README, and IDS's workbook: 37 → 38), and run `pnpm test`, `pnpm build` and
   the accessibility checks on the deployed page.

If it should instead be reachable by address but unlisted, the way
`/archive/` is: pass `noindex` to `BaseLayout`, add the path to the sitemap
filter in `astro.config.ts`, set `hideFromSearch` and `hideFromSitemap` on its
`manualPages` entry, and skip step 3.
