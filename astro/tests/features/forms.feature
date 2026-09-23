# Behaviour of the site's two email forms — Contact, and Community Spotlight
# Submission. Both are the same component (SiteForm.astro) over different field
# lists and different mailer routes, so nearly everything here is an outline
# that must hold for each.
#
# Every submission does two things: it emails i2i staff through the shared
# ICJIA mailer, and it archives a copy to Strapi. Those can fail independently,
# and the difference matters — a submission that reached staff but failed to
# archive has NOT been lost, and must not be reported to the visitor as a
# failure they should retry.
#
# WHILE THE SITE IS IN PREVIEW, submitForm.ts routes both forms to the mailer's
# /test endpoint instead of real staff. The scenario "Submissions go to the test
# mailbox while the site is in preview" pins that, and is EXPECTED TO FAIL at
# merge, when TEST_MODE_ROUTE is set back to null. That failure is the point:
# it is item 1 on docs/v3/MERGE-CHECKLIST.md and this is what makes forgetting
# it impossible.
#
# Implemented in tests/e2e/forms-scenarios.test.ts, one test per scenario,
# matched by name. tests/unit/features.test.ts fails if a scenario here has no
# implementation.

Feature: Sending a message to i2i

  As someone with a question or a story to share
  I want to know whether my message actually went
  So that I am never left guessing, and never told to retry something that worked

  Background:
    Given the mailer and the Strapi archive both accept submissions

  Scenario Outline: A complete submission is emailed to staff and archived
    Given I am on "<page>"
    When I fill in every field and submit
    Then I am told the message was sent
    And the mailer received it
    And a copy was archived

    Examples:
      | page                    |
      | /contact/               |
      | /spotlight-submission/  |

  Scenario Outline: Each form sends to its own mailbox
    Given I am on "<page>"
    When I fill in every field and submit
    Then it is sent to the "<route>" route and no other

    Examples:
      | page                    | route            |
      | /contact/               | i2i              |
      | /spotlight-submission/  | i2i-spotlight    |

  Scenario Outline: An incomplete form sends nothing and says which fields are missing
    Given I am on "<page>"
    When I submit without filling anything in
    Then nothing is sent to the mailer
    And I am told the message has not been sent yet
    And the empty fields are marked
    And the message names each missing field, without pointing up or down the page

    Examples:
      | page                    |
      | /contact/               |
      | /spotlight-submission/  |

  Scenario: A field containing only spaces does not count as filled in
    Given I am on "/contact/"
    When I fill every field with a single space and submit
    Then nothing is sent to the mailer

  Scenario: A malformed email address is rejected
    Given I am on "/contact/"
    When I fill in every field but give "not-an-email" as the email
    Then nothing is sent to the mailer
    And the email field is marked as needing attention
    And I am told what a valid email address looks like
    And nothing claims that a field is empty

  Scenario: The submit button stays usable so the block can be explained
    Given I am on "/contact/"
    When I submit without filling anything in
    Then the submit button is still enabled and focusable
    # A disabled button cannot be focused and states no reason for itself, so a
    # screen-reader user meets a form that silently will not send.

  Scenario: A failed send is reported as a failure, not as success
    Given the mailer is refusing submissions
    And I am on "/contact/"
    When I fill in every field and submit
    Then I am told the message could not be submitted
    And I am not told it was sent
    And my answers are still on screen so I can try again

  Scenario: A submission that reached staff is not reported as failed just because archiving failed
    Given the Strapi archive is refusing submissions
    And the mailer accepts submissions
    And I am on "/contact/"
    When I fill in every field and submit
    Then I am told the message was sent

  Scenario: Submissions go to the test mailbox while the site is in preview
    Given I am on "/contact/"
    When I fill in every field and submit
    Then it is sent to the mailer's test endpoint, not to i2i staff
    And the page says so before the form

  Scenario: Every submission leaves a record in the browser's log
    Given I am on "/contact/"
    When I fill in every field and submit
    Then the log records that the email was sent, where it went, and how long it took

  Scenario: A blocked submission is recorded in the log too
    Given I am on "/contact/"
    When I submit without filling anything in
    Then the log names the fields that were empty

  Scenario: An automated spam submission is dropped without telling the sender
    Given I am on "/contact/"
    When a bot fills in the hidden field as well as the visible ones
    Then nothing is sent to the mailer
    And the sender is shown the ordinary success message
    # Telling a bot it was detected teaches whoever wrote it to avoid the trap.

  Scenario: Error messages are announced to screen readers
    Given I am on "/contact/"
    When I submit without filling anything in
    Then each field points at its own error message
    And focus moves to the first field needing attention
    And only the summary is announced, not every field at once

  Scenario: Fixing a field clears its error straight away
    Given I am on "/contact/"
    When I submit without filling anything in
    And I fill in the subject
    Then the subject is no longer marked, before I submit again
    When I fill in every other field
    Then the summary goes away too

  Scenario Outline: There is no button that wipes the form
    Given I am on "<page>"
    Then there is no Clear or Reset button next to Submit
    # One stray press of a Clear button erased everything typed, with no undo.

    Examples:
      | page                    |
      | /contact/               |
      | /spotlight-submission/  |
