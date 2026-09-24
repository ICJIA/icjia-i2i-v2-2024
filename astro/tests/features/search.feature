# Behaviour of the site's own search page.
#
# Written after two faults that stacked, both reported by the site owner rather
# than caught here:
#
#   1. Eleven hand-coded pages were indexed with no body text at all — only a
#      one-line summary and a few hand-typed keywords — so nothing written on
#      them was findable. All 43 cohort organizations were unsearchable by name.
#   2. Fuse then discarded matches anyway, because its default scoring penalizes
#      a match by its distance from the start of a field. "Delrice" sits ~2,000
#      characters into her page and scored past the threshold however exact it
#      was.
#
# Fault 2 is why these run in a real browser against real Fuse. searchIndex.json
# contained "Delrice" the whole time, so any test that only inspected the data
# would have passed while the site stayed broken.
#
# Implemented in tests/e2e/search-scenarios.test.ts, one test per scenario,
# matched by name. tests/unit/features.test.ts fails if a scenario here has no
# implementation.

Feature: Searching the site

  As a visitor who half-remembers something on the site
  I want to find the page by any words that are actually on it
  And to see why each result was returned
  So that I trust the results instead of scrolling past them

  Background:
    Given the search index has finished loading

  Scenario: A person is found by a name written only in a page's body
    When I search for "delrice"
    Then "/program-overview/" is among the results

  Scenario Outline: A cohort organization is found by its name
    When I search for "<organization>"
    Then "/cohorts/" is among the results

    Examples:
      | organization |
      | Bella Ease   |
      | Kidz Express |
      | Moran Center |

  Scenario: A page that does not contain the term is not returned
    When I search for "delrice"
    Then "/training-and-technical-assistance/" is not among the results

  Scenario: A common word does not return nearly the whole site
    When I search for "graduation"
    Then at least one page is returned
    And at most 10 pages are returned

  Scenario Outline: A misspelled query still finds the right page
    When I search for "<typo>"
    Then "<page>" is among the results

    Examples:
      | typo      | page                |
      | delrise   | /program-overview/  |
      | spotlihgts | /spotlights/       |
      | parlour   | /program-approach/  |

  Scenario: Temporary content notices do not make a page findable
    Given "/cohorts/" shows a red notice reading "Logo needed" 34 times
    When I search for "Logo needed"
    Then "/cohorts/" is not among the results

  Scenario: Every result shows the text that matched
    When I search for "delrice"
    Then each result highlights the search term in its excerpt

  Scenario: Pressing Enter keeps the results on screen
    Given the page is served with the production Content-Security-Policy
    When I search for "parlor"
    And I press Enter
    Then the results are still on screen
    And the address has not changed
