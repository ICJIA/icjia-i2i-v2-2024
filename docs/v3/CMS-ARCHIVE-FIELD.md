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
to **true** leaves its normal place — its old address and its card in any list
show a "This content is archived" notice with a link — and is listed, in full,
with an "Archived" chip and a contents list, on **/archive/**. Code:
`astro/src/lib/archive.ts`, `astro/src/pages/archive.astro`, the
`ArchivedNotice` / `ArchivedCard` components, and the `ARCHIVE_FORCE` preview
switch used to verify the flow before the field existed.

**To archive something:** open the entry in Strapi, switch `isArchived` on,
save and publish. The site picks it up on its next build.

## The recipe, kept for another environment

The rest of this note is the original recipe, in case the field ever has to
be added again (a fresh Strapi instance, or a project restored from a source
tree that predates the change).

## What has to happen in the CMS

Adding a field to a Strapi v4 content type is a change to the CMS project's
source, not something the API can do. The i2i Strapi source is not in this
repository and was not found under the ICJIA GitHub organisation, so this is
the recipe for whoever holds it.

For **each** of the six content types, add to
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
   on, save, and rebuild (or wait for the next scheduled build).

## What the visitor sees

- **At the old address:** a page headed "This content is archived", naming
  the entry and the date it was archived ("*Title* moved to the archive on
  Sep 23, 2026, where it is still available in full"), with one link: "Read
  *Title* in the archive". The page is marked `noindex` so it does not compete
  with the archive in search results; the address itself keeps working.
- **In lists** (team, spotlights, announcements, graduations): a dashed card
  with the "Archived" chip, the title, "Archived on *date*" and the same link,
  in the entry's place.
- **On /archive/:** an explanation, a **Contents** list of every archived
  title (so a reader can still find a page by name), then each entry in full —
  chip, title, the date it was archived, its picture, its text and its photo
  gallery — with an orange divider before the next. Search results for an
  archived entry open the archive directly.
- **In the footer:** an "Archive" link on every page, **once anything is
  archived**. While the archive is empty it only says "Nothing has been
  archived yet", so it gets no link.

**The date is the entry's last save in Strapi.** There is no separate
archive-date field, and none is needed: switching `isArchived` on is itself a
save, so `updatedAt` is the day the entry was archived (IDS's definition of
ARCHIVE asks for a *dated* banner). **Do not edit an entry after archiving
it.** The date would move with the edit — and the DOJ Title II rule's
archived-content exception covers only content that stays unaltered after it
is archived. To correct archived content, switch it back to active first.

**Cohorts are the exception.** A cohort switched to archived is listed on
`/archive/`, but `/cohorts/` is built from `astro/src/lib/cohorts.ts`, not from
the CMS, so that page keeps listing it until the roster in code changes. The
menu's "Cohort Graduations" link opens the graduations list, so archiving the
2023 graduation leaves the menu working.
