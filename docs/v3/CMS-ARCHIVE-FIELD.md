# The `isArchived` toggle — what the CMS needs

The site now understands an **`isArchived`** toggle on every collection type
in the i2i Strapi (v4) at `i2i.icjia-api.cloud`: **Page, Announcement,
Spotlight, Graduation, Biography, Cohort**. Default **false**. An entry switched
to **true** leaves its normal place — its old address and its card in any list
show a "This content is archived" notice with a link — and is listed, in full,
with an "Archived" chip and a contents list, on **/archive/**.

The site side is complete and tested (see `astro/src/lib/archive.ts`,
`astro/src/pages/archive.astro`, the `ArchivedNotice` / `ArchivedCard`
components, and the `ARCHIVE_FORCE` preview switch used to verify the flow).
It detects at build time whether the CMS has the field and behaves sensibly
either way: **until the field exists, nothing is archived and the archive page
shows "Nothing has been archived yet."**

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
  the entry, with one link: "Read *Title* in the archive". The page is marked
  `noindex` so it does not compete with the archive in search results; the
  address itself keeps working.
- **In lists** (team, spotlights, announcements, graduations): a dashed card
  with the "Archived" chip, the title and the same link, in the entry's place.
- **On /archive/:** an explanation, a **Contents** list of every archived
  title (so a reader can still find a page by name), then each entry in full —
  chip, title, its picture, its text and its photo gallery — with an orange
  divider before the next. Search results for an archived entry open the
  archive directly. The footer links to the archive on every page.
