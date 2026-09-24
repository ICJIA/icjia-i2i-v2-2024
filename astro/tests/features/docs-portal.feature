# Behaviour of the /docs/ documentation portal on the v3 preview:
# astro/docs-portal/, generated into public/docs/ by `pnpm build`.
#
# The first eight scenarios run against the local build that `pnpm test:e2e`
# serves. The last two are deploy-time properties a local build cannot show —
# response headers come from netlify.toml, and "never on the live site" is a
# property of the production deploy — so they run only against the real sites,
# with PORTAL_LIVE=1 (`pnpm test:portal`).
#
# Implemented in tests/e2e/docs-portal.test.ts, one test per scenario, matched
# by name. tests/unit/features.test.ts fails if a scenario has no test.

Feature: The documentation portal

  As a manager following the i2i rebuild
  I want the v3 reports at one public address that search engines leave alone
  So that I can read them without a password, and nothing internal is exposed

  Scenario: The portal home lists the v3 section
    When I open "/docs/"
    Then I see a card for "i2i v3 website rebuild" that opens "/docs/v3/"

  Scenario: The v3 landing page shows the five documents in reading order
    When I open "/docs/v3/"
    Then I see cards for What i2i Needs to Do, the Merge Checklist, the Progress Report, the IDS Accessibility Assessment and the Website Health Check, in that order

  Scenario: Each report opens inside the portal with its Word version
    When I open each report from its card
    Then I see the report's own title under the portal's breadcrumb
    And a link to download its Word version, which downloads

  Scenario: Every download on a report page works
    When I open each report
    Then every file in its "Take it with you" tiles downloads
    And the page says when the report was last updated

  Scenario: Every section tile jumps to its section
    When I open each report
    Then every tile under "In this report" points at a heading on the page
    And the Contents button leads back to the tiles

  Scenario: The assessment's companion files are published beside it
    When I follow every link from the assessment to a file beside it
    Then every one of them loads

  Scenario: Internal working documents are not published by the portal
    When I request the files that live beside the reports but are not in the manifest
    Then every one of them is not found

  Scenario: Every portal page fits a phone screen
    When I open each portal page at 375 pixels wide
    Then nothing is wider than the screen

  Scenario: The deployed portal asks search engines not to index it
    When I request the deployed portal pages and a download
    Then each response carries "X-Robots-Tag: noindex, nofollow"
    And the site's Content-Security-Policy

  Scenario: The portal never reaches the live site
    When I open "https://i2i.illinois.gov/docs/"
    Then it is not found
