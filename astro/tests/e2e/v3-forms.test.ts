import { test, expect, type Page } from '@playwright/test';

// TEST MODE: submitForm redirects every form to the mailer's /test route
// while TEST_MODE_ROUTE is set in src/lib/submitForm.ts. See
// docs/v3/MERGE-CHECKLIST.md — this reverts to '**/internet/i2i' at merge.
const MAIL = '**/mail.icjia.cloud/test';
const STRAPI = '**/api/forms';

// Scoped to the form: /contact/ also carries a mailto link whose aria-label
// ("Send an email to ICJIA") matches getByLabel('Email') at page level.
const formOf = (page: Page) => page.locator('[data-site-form]');

async function fill(page: Page) {
  const f = formOf(page);
  await f.getByLabel('Subject').fill('Question about Cohort 4');
  await f.getByLabel('First Name').fill('Jane');
  await f.getByLabel('Last Name').fill('Doe');
  await f.getByLabel('Email').fill('jane@example.org');
  await f.getByLabel('Phone Number').fill('555-0100');
  await f.getByLabel('Message').fill('When does the next cohort open?');
}

test.describe('v3 contact form', () => {
  test('shows validation errors and does not submit when empty', async ({ page }) => {
    let posted = false;
    await page.route(MAIL, (r) => {
      posted = true;
      return r.fulfill({ status: 200, body: '{}' });
    });

    await page.goto('/contact/');
    await page.getByRole('button', { name: /^submit$/i }).click();

    await expect(page.getByText('Subject is required')).toBeVisible();
    await expect(page.getByText('Email is required')).toBeVisible();
    expect(posted).toBe(false);
  });

  test('rejects a malformed email address', async ({ page }) => {
    await page.goto('/contact/');
    await fill(page);
    await formOf(page).getByLabel('Email').fill('not-an-address');
    await page.getByRole('button', { name: /^submit$/i }).click();
    await expect(page.getByText('Email must be valid')).toBeVisible();
  });

  test('submits to both endpoints and shows success', async ({ page }) => {
    const hits: string[] = [];
    await page.route(STRAPI, (r) => {
      hits.push('strapi');
      return r.fulfill({ status: 200, body: '{}' });
    });
    await page.route(MAIL, (r) => {
      hits.push('mail');
      return r.fulfill({ status: 200, body: '{}' });
    });

    await page.goto('/contact/');
    await fill(page);
    await page.getByRole('button', { name: /^submit$/i }).click();

    await expect(page.getByText(/successfully submitted/i)).toBeVisible();
    expect(hits).toEqual(['strapi', 'mail']);
  });

  // The regression guard for the old Nuxt bug.
  test('shows an error, not success, when the mail service fails', async ({ page }) => {
    await page.route(STRAPI, (r) => r.fulfill({ status: 200, body: '{}' }));
    await page.route(MAIL, (r) => r.fulfill({ status: 500, body: '{}' }));

    await page.goto('/contact/');
    await fill(page);
    await page.getByRole('button', { name: /^submit$/i }).click();

    // Visibility, not presence: both nodes are always in the DOM and toggled
    // with `hidden`, so toHaveCount/toContainText would pass either way.
    await expect(page.locator('[data-error-banner]')).toBeVisible();
    await expect(page.locator('[data-error-banner]')).toContainText(/could not be submitted/i);
    await expect(page.locator('[data-success]')).toBeHidden();
  });

  test('still succeeds when only the Strapi archive fails', async ({ page }) => {
    await page.route(STRAPI, (r) => r.fulfill({ status: 403, body: '{}' }));
    await page.route(MAIL, (r) => r.fulfill({ status: 200, body: '{}' }));

    await page.goto('/contact/');
    await fill(page);
    await page.getByRole('button', { name: /^submit$/i }).click();

    await expect(page.getByText(/successfully submitted/i)).toBeVisible();
  });

  test('associates every error message with its input for screen readers', async ({ page }) => {
    await page.goto('/contact/');
    await page.getByRole('button', { name: /^submit$/i }).click();
    const email = formOf(page).getByLabel('Email');
    await expect(email).toHaveAttribute('aria-invalid', 'true');
    const describedBy = await email.getAttribute('aria-describedby');
    expect(describedBy).toBeTruthy();
    await expect(page.locator(`#${describedBy}`)).toContainText('Email is required');
  });

  test('silently drops a submission that fills the honeypot', async ({ page }) => {
    let posted = false;
    await page.route(MAIL, (r) => {
      posted = true;
      return r.fulfill({ status: 200, body: '{}' });
    });

    await page.goto('/contact/');
    await fill(page);
    await page.locator('input[name="company-website"]').fill('http://spam.example');
    await page.getByRole('button', { name: /^submit$/i }).click();

    await expect(page.getByText(/successfully submitted/i)).toBeVisible();
    expect(posted).toBe(false);
  });

  test('sends the submitter email under a key the mailer uses for Reply-To', async ({ page }) => {
    let body: Record<string, string> = {};
    await page.route(STRAPI, (r) => r.fulfill({ status: 200, body: '{}' }));
    await page.route(MAIL, (r) => {
      body = JSON.parse(r.request().postData() ?? '{}');
      return r.fulfill({ status: 200, body: '{}' });
    });

    await page.goto('/contact/');
    await fill(page);
    await page.getByRole('button', { name: /^submit$/i }).click();
    await expect(page.getByText(/successfully submitted/i)).toBeVisible();

    // icjia-nodemailer's findSubmitterEmail() prefers a key matching /e-?mail/i.
    const emailKey = Object.keys(body).find((k) => /e-?mail/i.test(k));
    expect(emailKey).toBeTruthy();
    expect(body[emailKey!]).toBe('jane@example.org');
  });
});

test.describe('v3 community spotlight form', () => {
  const spotlightForm = (page: Page) => page.locator('[data-site-form]');

  async function fillSpotlight(page: Page) {
    const f = spotlightForm(page);
    await f.getByLabel('Organization Name').fill('Free Lunch Academy');
    await f.getByLabel('Contact Name').fill('Jane Doe');
    await f.getByLabel('Contact Email').fill('jane@flacademy.org');
    await f.getByLabel(/What would you like featured/i).fill('Detention event recap');
    await f.getByLabel('Details').fill('We held a community event last month.');
  }

  test('renders at /spotlight-submission/', async ({ page }) => {
    await page.goto('/spotlight-submission/');
    await expect(page.getByRole('heading', { name: /community spotlight/i })).toBeVisible();
  });

  test('posts to the spotlight mail route, not the contact route', async ({ page }) => {
    const hit: string[] = [];
    await page.route(STRAPI, (r) => r.fulfill({ status: 200, body: '{}' }));
    await page.route('**/mail.icjia.cloud/**', (r) => {
      hit.push(new URL(r.request().url()).pathname);
      return r.fulfill({ status: 200, body: '{}' });
    });

    await page.goto('/spotlight-submission/');
    await fillSpotlight(page);
    await page.getByRole('button', { name: /^submit$/i }).click();

    await expect(page.getByText(/successfully submitted/i)).toBeVisible();
    // TEST MODE: /test, not /internet/i2i-spotlight. Reverts at merge.
    expect(hit).toEqual(['/test']);
  });

  test('uses inbox-readable field keys in the mail payload', async ({ page }) => {
    let body: Record<string, string> = {};
    await page.route(STRAPI, (r) => r.fulfill({ status: 200, body: '{}' }));
    await page.route('**/mail.icjia.cloud/test', (r) => {
      body = JSON.parse(r.request().postData() ?? '{}');
      return r.fulfill({ status: 200, body: '{}' });
    });

    await page.goto('/spotlight-submission/');
    await fillSpotlight(page);
    await page.getByRole('button', { name: /^submit$/i }).click();
    await expect(page.getByText(/successfully submitted/i)).toBeVisible();

    // These keys become the <li> labels in the notification email.
    expect(Object.keys(body)).toContain('Organization Name');
    expect(Object.keys(body)).toContain('Contact Email');
    expect(body['Organization Name']).toBe('Free Lunch Academy');
  });

  test('reports failure when the spotlight mail route errors', async ({ page }) => {
    await page.route(STRAPI, (r) => r.fulfill({ status: 200, body: '{}' }));
    await page.route('**/mail.icjia.cloud/test', (r) => r.fulfill({ status: 500, body: '{}' }));

    await page.goto('/spotlight-submission/');
    await fillSpotlight(page);
    await page.getByRole('button', { name: /^submit$/i }).click();

    await expect(page.locator('[data-error-banner]')).toBeVisible();
    await expect(page.locator('[data-success]')).toBeHidden();
  });
});
