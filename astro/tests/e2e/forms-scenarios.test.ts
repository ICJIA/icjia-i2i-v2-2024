// Implements tests/features/forms.feature. One test per scenario, titled with
// the scenario name verbatim — tests/unit/features.test.ts fails if a scenario
// has no test of the same name.
//
// Scenario Outlines expand to one test per Examples row, titled
// "<scenario name> [<first column value>]".
//
// Both endpoints are stubbed via page.route, so nothing here sends mail or
// writes to Strapi. That is not only politeness: an earlier probe of the live
// mailer, POSTed to check whether a route existed, delivered a real email to
// two state employees. /internet/* has no dry-run mode.

import { test, expect, type Page } from '@playwright/test';

// TEST MODE: submitForm.ts routes both forms to /test while TEST_MODE_ROUTE is
// set. Reverts to the real routes at merge — see docs/v3/MERGE-CHECKLIST.md.
const MAIL_TEST = '**/mail.icjia.cloud/test';
const MAIL_ANY = '**/mail.icjia.cloud/**';
const STRAPI = '**/api/forms';

const form = (page: Page) => page.locator('[data-site-form]');
const submit = (page: Page) => page.getByRole('button', { name: /^submit$/i });
const successText = /successfully submitted/i;

/** Field label -> value, per page. Keyed by route so outlines can drive both. */
const FIELDS: Record<string, Array<[string | RegExp, string]>> = {
  '/contact/': [
    ['Subject', 'Question about Cohort 4'],
    ['First Name', 'Jane'],
    ['Last Name', 'Doe'],
    ['Email', 'jane@example.org'],
    ['Phone Number', '555-0100'],
    ['Message', 'When does the next cohort open?'],
  ],
  '/spotlight-submission/': [
    ['Organization Name', 'Free Lunch Academy'],
    ['Contact Name', 'Jane Doe'],
    ['Contact Email', 'jane@flacademy.org'],
    [/What would you like featured/i, 'Detention event recap'],
    ['Details', 'We held a community event last month.'],
  ],
};

async function fillEvery(page: Page, route: string, value?: string) {
  const f = form(page);
  for (const [label, v] of FIELDS[route]!) {
    await f.getByLabel(label).fill(value ?? v);
  }
}

/** Background: the mailer and the Strapi archive both accept submissions. */
async function stubBothOk(page: Page) {
  const state = { mailed: false, archived: false, paths: [] as string[] };
  await page.route(STRAPI, (r) => {
    state.archived = true;
    return r.fulfill({ status: 200, body: '{}' });
  });
  await page.route(MAIL_ANY, (r) => {
    state.mailed = true;
    state.paths.push(new URL(r.request().url()).pathname);
    return r.fulfill({ status: 200, body: '{}' });
  });
  return state;
}

const ROUTES = Object.keys(FIELDS);

test.describe('Sending a message to i2i', () => {
  for (const route of ROUTES) {
    test(`A complete submission is emailed to staff and archived [${route}]`, async ({ page }) => {
      const state = await stubBothOk(page);
      await page.goto(route);
      await fillEvery(page, route);
      await submit(page).click();

      await expect(page.getByText(successText)).toBeVisible();
      expect(state.mailed, 'the mailer was never called').toBe(true);
      expect(state.archived, 'nothing was archived to Strapi').toBe(true);
    });
  }

  for (const [route, expected] of [
    ['/contact/', 'i2i'],
    ['/spotlight-submission/', 'i2i-spotlight'],
  ] as Array<[string, string]>) {
    test(`Each form sends to its own mailbox [${route}]`, async ({ page }) => {
      // In test mode both land on /test, so the route each form ASKS for is
      // read from the component's own data attribute rather than the URL. That
      // keeps this scenario meaningful now and correct after the merge flip.
      const state = await stubBothOk(page);
      await page.goto(route);
      await expect(form(page)).toHaveAttribute('data-mail-route', expected);

      await fillEvery(page, route);
      await submit(page).click();
      await expect(page.getByText(successText)).toBeVisible();

      expect(new Set(state.paths).size, 'more than one mail route was hit').toBe(1);
    });
  }

  for (const route of ROUTES) {
    test(`An incomplete form sends nothing and says which fields are missing [${route}]`, async ({
      page,
    }) => {
      const state = await stubBothOk(page);
      await page.goto(route);
      await submit(page).click();

      expect(state.mailed, 'an empty form was sent').toBe(false);
      const banner = page.locator('[data-error-banner]');
      await expect(banner).toBeVisible();
      await expect(banner).toContainText(/has been sent|not been sent/i);
      expect(await form(page).locator('[aria-invalid="true"]').count()).toBe(
        FIELDS[route]!.length,
      );
      // It names what is missing, rather than pointing somewhere on the page:
      // it used to say "marked below" while sitting below every field.
      const text = (await banner.textContent()) ?? '';
      for (const [label] of FIELDS[route]!) {
        const name = typeof label === 'string' ? label : 'What would you like featured';
        expect(text, `the summary does not name ${name}`).toContain(name);
      }
      expect(text).not.toMatch(/\b(below|above)\b/i);
    });
  }

  test('A field containing only spaces does not count as filled in', async ({ page }) => {
    const state = await stubBothOk(page);
    await page.goto('/contact/');
    await fillEvery(page, '/contact/', '   ');
    await submit(page).click();

    expect(state.mailed).toBe(false);
    await expect(page.locator('[data-error-banner]')).toBeVisible();
  });

  test('A malformed email address is rejected', async ({ page }) => {
    const state = await stubBothOk(page);
    await page.goto('/contact/');
    await fillEvery(page, '/contact/');
    await form(page).getByLabel('Email').fill('not-an-email');
    await submit(page).click();

    expect(state.mailed).toBe(false);
    const email = form(page).getByLabel('Email');
    await expect(email).toHaveAttribute('aria-invalid', 'true');
    // WCAG 3.3.3: when the fix is known, say it. "Must be valid" did not.
    const message = page.locator(`#${await email.getAttribute('aria-describedby')}`);
    await expect(message).toContainText(/like name@example\.org/);
    // Every field is filled in, so nothing may say otherwise.
    const banner = page.locator('[data-error-banner]');
    await expect(banner).toBeVisible();
    await expect(banner).toContainText('Email');
    await expect(banner).not.toContainText(/empty|missing|required/i);
  });

  test('The submit button stays usable so the block can be explained', async ({ page }) => {
    await stubBothOk(page);
    await page.goto('/contact/');
    await submit(page).click();

    await expect(submit(page)).toBeEnabled();
    await submit(page).focus();
    await expect(submit(page)).toBeFocused();
  });

  test('A failed send is reported as a failure, not as success', async ({ page }) => {
    await page.route(STRAPI, (r) => r.fulfill({ status: 200, body: '{}' }));
    await page.route(MAIL_ANY, (r) => r.fulfill({ status: 500, body: '{}' }));

    await page.goto('/contact/');
    await fillEvery(page, '/contact/');
    await submit(page).click();

    const banner = page.locator('[data-error-banner]');
    await expect(banner).toBeVisible();
    await expect(banner).toContainText(/could not be submitted/i);
    await expect(page.locator('[data-success]')).toBeHidden();
    // The answers must survive, or a failed send costs the visitor their message.
    await expect(form(page).getByLabel('Message')).toHaveValue(
      'When does the next cohort open?',
    );
  });

  test('A submission that reached staff is not reported as failed just because archiving failed', async ({
    page,
  }) => {
    await page.route(STRAPI, (r) => r.fulfill({ status: 403, body: '{}' }));
    await page.route(MAIL_ANY, (r) => r.fulfill({ status: 200, body: '{}' }));

    await page.goto('/contact/');
    await fillEvery(page, '/contact/');
    await submit(page).click();

    await expect(page.getByText(successText)).toBeVisible();
  });

  test("Submissions go to the test mailbox while the site is in preview", async ({ page }) => {
    // EXPECTED TO FAIL AT MERGE, when TEST_MODE_ROUTE goes back to null. That
    // is the point: it is item 1 on docs/v3/MERGE-CHECKLIST.md, and this makes
    // shipping the branch with form mail still pointed at /test impossible.
    const state = await stubBothOk(page);
    await page.goto('/contact/');
    await expect(page.locator('.cn__title', { hasText: /test mode/i })).toBeVisible();

    await fillEvery(page, '/contact/');
    await submit(page).click();
    await expect(page.getByText(successText)).toBeVisible();

    expect(state.paths).toEqual(['/test']);
  });

  test("Every submission leaves a record in the browser's log", async ({ page }) => {
    const messages: string[] = [];
    page.on('console', (m) => messages.push(`${m.type()}:${m.text()}`));
    await page.route(STRAPI, (r) => r.fulfill({ status: 200, body: '{}' }));
    await page.route(MAIL_TEST, (r) => r.fulfill({ status: 200, body: '{}' }));

    await page.goto('/contact/');
    await fillEvery(page, '/contact/');
    await submit(page).click();
    await expect(page.getByText(successText)).toBeVisible();

    expect(messages.some((m) => m.startsWith('log:') && /email sent/i.test(m))).toBe(true);
  });

  test('A blocked submission is recorded in the log too', async ({ page }) => {
    const messages: string[] = [];
    page.on('console', (m) => messages.push(m.text()));
    await stubBothOk(page);

    await page.goto('/contact/');
    await submit(page).click();

    const blocked = messages.find((m) => /required fields are empty/i.test(m));
    expect(blocked, 'no console warning named the empty fields').toBeTruthy();
  });

  test('An automated spam submission is dropped without telling the sender', async ({
    page,
  }) => {
    const state = await stubBothOk(page);
    await page.goto('/contact/');
    await fillEvery(page, '/contact/');
    await form(page).locator('input[name="company-website"]').fill('http://spam.example');
    await submit(page).click();

    await expect(page.getByText(successText)).toBeVisible();
    expect(state.mailed, 'a honeypot submission was forwarded').toBe(false);
  });

  test('Error messages are announced to screen readers', async ({ page }) => {
    await stubBothOk(page);
    await page.goto('/contact/');
    await submit(page).click();

    const email = form(page).getByLabel('Email');
    const describedBy = await email.getAttribute('aria-describedby');
    expect(describedBy, 'the input names no error message').toBeTruthy();
    await expect(page.locator(`#${describedBy}`)).toContainText(/required/i);

    // Focus lands on the first field needing attention, so a screen-reader user
    // is taken to the problem rather than told one exists somewhere above.
    await expect(form(page).locator('[aria-invalid="true"]').first()).toBeFocused();

    // One announcement, not seven: the field messages are read when each field
    // is reached (aria-describedby); only the summary is a live alert.
    const liveAlerts = await page
      .locator('[data-site-form] [role="alert"]')
      .evaluateAll((els) => els.filter((e) => !(e as HTMLElement).hidden).length);
    expect(liveAlerts).toBe(1);
  });

  test('Fixing a field clears its error straight away', async ({ page }) => {
    await stubBothOk(page);
    await page.goto('/contact/');
    await submit(page).click();

    const subject = form(page).getByLabel('Subject');
    await subject.fill('Question about Cohort 4');
    await expect(subject).toHaveAttribute('aria-invalid', 'false');
    await expect(page.getByText('Subject is required')).toBeHidden();
    await expect(page.locator('[data-error-banner]')).toBeVisible();

    for (const [label, value] of FIELDS['/contact/']!.slice(1)) {
      await form(page).getByLabel(label).fill(value);
    }
    await expect(page.locator('[data-error-banner]')).toBeHidden();
  });

  for (const route of ROUTES) {
    test(`There is no button that wipes the form [${route}]`, async ({ page }) => {
      await page.goto(route);
      await expect(form(page).locator('button[type="reset"], input[type="reset"]')).toHaveCount(0);
      await expect(form(page).getByRole('button', { name: /clear|reset/i })).toHaveCount(0);
    });
  }
});
