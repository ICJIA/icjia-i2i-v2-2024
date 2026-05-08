# Nuxt-era tests (archived)

Tests from the Nuxt build, kept here for reference but **not run** by the
Astro `yarn test`. The active test suite lives in `astro/tests/`.

## Mapping to the new Astro test suite

| Nuxt test | Astro equivalent |
| --- | --- |
| `unit/useDateFormat.test.js` | `astro/tests/unit/dateFormat.test.ts` (ported, all assertions intact) |
| `unit/accessibility.test.js` | n/a — checks for `console.log` in `.vue` files which no longer exist |
| `unit/appConfig.test.js` | n/a — tests Nuxt-specific `app.config.js` |
| `unit/components.test.js` | n/a — tests `.vue` files; the Astro `.astro` equivalents are different |
| `unit/composables.test.js` | n/a — Nuxt composables don't exist in Astro |
| `unit/contentData.test.js` | n/a — tests JSON fixtures from `/creators` (removed) |
| `e2e/navigation.test.js` | `astro/tests/e2e/navigation.test.ts` (selectors adapted, no `#textfield` etc.) |
| `e2e/search.test.js` | `astro/tests/e2e/search.test.ts` (uses `#search-input` instead of `#textfield`) |
| `e2e/accessibility.test.js` | n/a — uses `@axe-core/playwright`; consider re-adding if a deeper a11y suite is needed |
| `e2e/email-form.test.js` | n/a — `/email` page was not migrated |

## Why kept

These files document the test surface the old Nuxt site had. If a future
contributor needs to re-add coverage for something that disappeared in the
migration (e.g. an `/email` form), the assertion patterns here are a useful
starting point.
