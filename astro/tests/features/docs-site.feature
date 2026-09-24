# Behaviour of the password-protected docs site, i2i-docs.netlify.app.
#
# A second Netlify site built from this repo (base directory docs/v3, config in
# docs/v3/netlify.toml, staged by docs/v3/publish.sh). It began as the progress
# report on its own; it now serves the documentation portal (astro/docs-portal/)
# — the same pages the v3 preview shows publicly at /docs/v3/ — behind the
# site password. Everything here was being checked by hand with curl after each
# deploy, which is how the missing Content-Security-Policy on "/" went
# unnoticed through a whole deploy: the header rule was written for "/*.html"
# and the request path for the landing page is "/".
#
# The scenario that actually matters is "Internal working documents are never
# published". docs/v3 holds MERGE-CHECKLIST.md, which names two state employees
# by email address. The portal publishes an allowlist for that reason, and the
# day someone "simplifies" it into a directory copy, those addresses become a
# URL. That is the failure this file exists to catch.
#
# Implemented in tests/e2e/docs-site.test.ts, one test per scenario, matched by
# name. tests/unit/features.test.ts fails if a scenario here has no
# implementation, so this cannot quietly become documentation.

Feature: Publishing the reports behind the password

  As the person accountable for the i2i rebuild
  I want the reports published at one stable, closed address
  So that managers always read the current versions
  And nothing internal is ever exposed by publishing them

  Background:
    Given the docs site is deployed at "https://i2i-docs.netlify.app"
    And I have the site password

  Scenario: The landing page opens the documentation portal
    When I open "/"
    Then I land on "/docs/v3/"
    And it shows the five documents, What i2i Needs to Do first

  Scenario: The portal is the one built from this repository
    When I open each page of the portal
    Then it is byte-for-byte the page the portal generator builds from this repository
    # Netlify keeps serving the last good deploy when a build fails, so a
    # broken build looks exactly like a quiet week.

  Scenario: Old report addresses reach the portal's copy
    When I open addresses the site served before the portal
      | path                                            |
      | /i2i-v3-progress-report-v1.1.html               |
      | /i2i-v3-progress-report-v1.1.docx               |
      | /i2i-v3-progress-report-v1.1.llm.md             |
      | /IDS-accessibility-assessment-i2i-v3draft.html  |
      | /IDS-accessibility-assessment-i2i-v3draft.json  |
      | /assets/audit/tables/all-tables.zip             |
      | /assets/report/preview-strip.png                |
    Then each one moves permanently to the same file under "/docs/v3/"
    And that file is there

  Scenario: The annotations document stays at the address the report links to
    When I open "/i2i-v3-website-annotations.docx"
    Then I receive the Word document

  Scenario: Internal working documents are never published
    When I request each of the files that live beside the reports, at the root and under "/docs/v3/"
      | path                                   |
      | CMS-ARCHIVE-FIELD.md                   |
      | security-review.md                     |
      | report.css                             |
      | publish.sh                             |
      | build-report.sh                        |
      | build-audit.sh                         |
      | netlify.toml                           |
      | i2i%20v3%20Website%20Annotations.docx  |
    Then every one of them is not found

  Scenario: No staff email address is reachable anywhere on the site
    When I open every page and text file the portal links to
    Then no email address appears in any of them

  Scenario: The site is closed to anyone without the password
    When I open "/", a report and an old report address without the password
    Then I am refused every time
    And no report text is in the responses

  Scenario: The branch address is closed too
    When I open "https://v3--i2i-docs.netlify.app/" without the password
    Then I am refused

  Scenario: Search engines are told not to index the reports
    When I open the portal, a report and a Word download
    Then each response carries a "noindex" instruction in its headers
    And each portal page carries a "noindex" instruction, so it travels with the file

  Scenario: Every portal page carries the same security headers
    When I open each page of the portal
    Then each carries the same Content-Security-Policy
    And that policy lets the portal load its own stylesheet and fonts
    And each carries "X-Frame-Options: DENY"

  Scenario: The portal renders in its own styles under that policy
    When I open the portal and a report in a browser
    Then the browser reports no Content-Security-Policy violation
    And the portal's dark theme and fonts are applied

  Scenario: The report's pictures survive publishing
    When I open the progress report
    Then the draft-address pictures are present
    And every one of them is a link
    And every one of them loads

  Scenario: The two site pictures each open their own site
    Given the report shows the live site and the draft side by side
    When I open the progress report
    Then the left picture opens "https://i2i.illinois.gov"
    And the right picture opens "https://v3--i2i.netlify.app"
    # Swapped, the page looks entirely correct while teaching the exact
    # confusion the pair exists to remove.

  Scenario: Links to the draft are visibly marked as the draft
    Given every link in the report opens the draft, which looks finished
    When I open the progress report
    Then each link carries a "draft" marker
    And the report explains which of the two websites is which
