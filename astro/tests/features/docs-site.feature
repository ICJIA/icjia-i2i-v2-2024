# Behaviour of the published progress-report site, i2i-docs.netlify.app.
#
# A second Netlify site built from this repo (base directory docs/v3, config in
# docs/v3/netlify.toml, staged by docs/v3/publish.sh). Everything here was being
# checked by hand with curl after each deploy, which is how the missing
# Content-Security-Policy on "/" went unnoticed through a whole deploy: the
# header rule was written for "/*.html" and the request path for the landing
# page is "/".
#
# The scenario that actually matters is "Internal working documents are never
# published". docs/v3 holds MERGE-CHECKLIST.md, which names two state employees
# by email address. publish.sh is an allowlist for that reason, and the day
# someone "simplifies" it into a directory copy, those addresses become a public
# URL. That is the failure this file exists to catch.
#
# Implemented in tests/e2e/docs-site.test.ts, one test per scenario, matched by
# name. tests/unit/features.test.ts fails if a scenario here has no
# implementation, so this cannot quietly become documentation.

Feature: Publishing the progress report

  As the person accountable for the i2i rebuild
  I want the progress report published at one stable, closed address
  So that managers always read the current version
  And nothing internal is ever exposed by publishing it

  Background:
    Given the docs site is deployed at "https://i2i-docs.netlify.app"
    And I have the site password

  Scenario: The landing page serves the current report
    When I open "/"
    Then I receive the report
    And it is byte-for-byte the report built in this repository

  Scenario: The report keeps a stable versioned address
    When I open "/i2i-v3-progress-report-v1.1.html"
    Then I receive the same report the landing page serves

  Scenario: Internal working documents are never published
    When I request each of the files that live beside the report
      | path                  |
      | MERGE-CHECKLIST.md    |
      | report.css            |
      | publish.sh            |
      | build-report.sh       |
      | netlify.toml          |
    Then every one of them is not found

  Scenario: No staff email address is reachable anywhere on the site
    When I open "/"
    Then no email address appears in the page

  Scenario: The site is closed to anyone without the password
    When I open "/" without the password
    Then I am refused
    And the report text is not in the response

  Scenario: The branch address is closed too
    When I open "https://v3--i2i-docs.netlify.app/" without the password
    Then I am refused

  Scenario: Search engines are told not to index the report
    When I open "/"
    Then the response carries a "noindex" instruction in its headers
    And the report itself carries a "noindex" instruction, so it travels with the file

  Scenario: The landing page carries the same security headers as any other path
    When I open "/"
    Then it carries a Content-Security-Policy
    And it carries "X-Frame-Options: DENY"
    And the versioned address carries the same headers

  Scenario: The report's pictures survive publishing
    When I open "/"
    Then the draft-address pictures are present
    And every one of them is a link

  Scenario: The two site pictures each open their own site
    Given the report shows the live site and the draft side by side
    When I open "/"
    Then the left picture opens "https://i2i.illinois.gov"
    And the right picture opens "https://v3--i2i.netlify.app"
    # Swapped, the page looks entirely correct while teaching the exact
    # confusion the pair exists to remove.

  Scenario: Links to the draft are visibly marked as the draft
    Given every link in the report opens the draft, which looks finished
    When I open "/"
    Then each link carries a "draft" marker
    And the report explains which of the two websites is which
