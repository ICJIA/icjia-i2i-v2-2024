# The `isArchived` toggle — done in the CMS on September 22, 2026

**Status: the field exists.** On 2026-09-22 an `isArchived` Boolean (default
`false`, not required) was added to **all seven** collection types of the i2i
Strapi (v4.9.0) at `i2i.icjia-api.cloud` — Page, Announcement, Spotlight,
Graduation, Biography, Cohort, and Form — through the Content-Type Builder API
with an admin login (the instance runs in development mode with auto-reload
on, so each change was applied and the server restarted itself, about 6–16 s
per type; schema backups before and after are in
`astro/reports/audit-2026-09-22/strapi-admin/`). Every existing entry, drafts
included (56 rows: 4 pages, 1 announcement, 8 spotlights, 1 graduation,
14 biographies, 1 cohort, 27 form submissions), was then written with an
explicit `isArchived: false` and read back through GraphQL — nothing is null.
The site's next build queried the field on every type (it detects the field by
introspection) and archived nothing, as expected.

**One caveat for whoever keeps the CMS.** The Content-Type Builder writes the
change into the running project's `src/api/<type>/content-types/<type>/schema.json`
files on the server. If the Strapi project is kept in git and redeployed from
there, those seven files must be committed, or the field disappears at the
next deploy. The attribute to carry is exactly:

```json
"isArchived": { "type": "boolean", "default": false, "required": false }
```

## How the site uses it

The site understands the toggle on every collection type. An entry switched
to **true** leaves its normal place: its old address and its card in any list
say that the page has been archived, since when, and that it is available on
request by email to ICJIA's published contact address (the email link fills in
the page's address), in an accessible format if needed. The full entry is kept
on **/archive/**, which nothing links to and which is left out of the sitemap,
search engines (`noindex`) and site search, so archived material is never
presented as current content. Code: `astro/src/lib/archive.ts` and
`archiveManifest.ts`, `astro/src/pages/archive.astro` (with
`archive/manifest.json.ts`, a public list of archived paths and of list pages
taken out of view), the
`ArchivedNotice` / `ArchivedCard` / `ArchivedChip` components, and the
`ARCHIVE_FORCE` preview switch used to verify the flow before the field existed.

Until September 24, 2026 the notices linked to the archive, search results for
an archived entry opened it, and the footer linked to `/archive/` once anything
was archived. That was reversed by design on September 24: archived pages are
offered on request instead, and the archive is unlinked.

**Archived so far (September 24, 2026):** the "i2i Team Growth" announcement
and the 2023 graduation, and with the graduation the Cohort Graduations list,
which held nothing else.

**To archive something:** open the entry in Strapi, switch `isArchived` on,
save and publish. The site picks it up at its next build, which the webmaster
starts: saving in Strapi does not rebuild either site (the draft or the live
one), and there is no scheduled build or build hook.

## The recipe, kept for another environment

The rest of this note is the original recipe, in case the field ever has to
be added again (a fresh Strapi instance, or a project restored from a source
tree that predates the change).

## What has to happen in the CMS

Adding a field to a Strapi v4 content type is a change to the CMS project's
source, not something the API can do. The i2i Strapi source is not in this
repository and was not found under the ICJIA GitHub organisation, so this is
the recipe for whoever holds it.

For **each** of the seven content types, add to
`src/api/<type>/content-types/<type>/schema.json` under `"attributes"`:

```json
"isArchived": {
  "type": "boolean",
  "default": false,
  "required": false
}
```

(Or, on a development instance, add a *Boolean* field named `isArchived` with
default `false` through the Content-Type Builder in the admin UI, which writes
the same thing.)

Then restart / redeploy the CMS. Strapi adds the column; the GraphQL schema
gains the field automatically.

## After the field exists

1. **Existing rows will read as `null`, not `false`.** Strapi applies a
   default when a row is *created*; rows saved before the field existed come
   back as `null`. The site treats anything but `true` as not archived, so this
   is harmless — but if a clean "everything is false" is wanted in the admin
   UI, run one bulk update per type with the API token (`PUT /api/<type>/:id`
   with `{ "data": { "isArchived": false } }`), or simply resave each entry.
2. **Rebuild the site.** The next build queries the field and the archive comes
   alive. No code change is needed.
3. **To archive something:** open the entry in Strapi, switch `isArchived`
   on, save, and rebuild the site. Saving in Strapi does not start a build:
   the site rebuilds when its code repository is pushed or when the webmaster
   starts a deploy in Netlify.

## What the visitor sees

- **At the old address:** a page headed "This page has been archived", with the
  "Archived" chip, naming the entry and the date ("*Title* was archived on
  Sep 24, 2026. It is kept for reference and is no longer updated. It is
  available on request."), how to ask for it (an email link to ICJIA's
  published contact address that fills in the page's address, and "Say if you
  need it in an accessible format"), and the page's address written out. The
  page is `noindex`; the address itself keeps working.
- **In lists** (team, spotlights, announcements, graduations): a card with the
  "Archived" chip, the kind of item, the title, "Archived on *date*" and
  "Available on request: email … with the page's address", in the entry's
  place.
- **The "Archived" chip explains itself.** A tooltip (WCAG 1.4.13: it opens on
  hover, focus or tap, the pointer can move onto it, and Escape dismisses it)
  says the item is no longer one of the site's current pages, that it is still
  available on request, and that archived content is exempt from the web
  accessibility standard under the federal rule, which is why it is provided
  on request. In the code, the tooltip is the chip's accessible description
  (`aria-describedby`).
- **On /archive/:** an explanation, a **Contents** list of every archived
  title, then each entry in full — chip, title, the date it was archived, its
  picture, its text and its photo gallery — with an orange divider before the
  next. The page is `noindex` (meta tag and `X-Robots-Tag` header), left out of
  the sitemap and the search index, and linked from nowhere; the build's crawl
  check confirms no page links to it.
- **A list page whose every entry is archived** (the graduations list, since
  September 24, 2026) shows the same archived notice at its own address, and
  its menu link and its card on the Resources page are withdrawn until the
  first build after a new entry is published (`archiveManifest.ts`).
- **A news list with no current post** (Announcements, since September 25,
  2026) is not archived, because it is where new posts go. Its page still
  opens at its own address, with the archived post's card, but it is withdrawn
  from the menu and the Resources page, left out of the sitemap and site
  search, and `noindex`, until the first build after a new post is published
  (`unlisted` in `archiveManifest.ts`).
- **In search:** archived entries are not in the search index.
- **In the footer:** no archive link.

**The date is the entry's last save in Strapi.** There is no separate
archive-date field, and none is needed: switching `isArchived` on is itself a
save, so `updatedAt` is the day the entry was archived (IDS's definition of
ARCHIVE asks for a *dated* banner). **Do not edit an entry after archiving
it.** The date would move with the edit — and the DOJ Title II rule's
archived-content exception covers only content that stays unaltered after it
is archived. To correct archived content, switch it back to active first.

**Cohorts are the exception.** A cohort switched to archived is listed on
`/archive/`, but `/cohorts/` is built from `astro/src/lib/cohorts.ts`, not from
the CMS, so that page keeps listing it until the roster in code changes.
