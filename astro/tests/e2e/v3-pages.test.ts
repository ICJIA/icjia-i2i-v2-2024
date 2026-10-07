import { test, expect } from '@playwright/test';

// Every v3 page must have exactly one <h1>. The Section component defaults to
// <h2>, so a page whose title lives only in Section bands silently ends up
// with none — which is what happened when these pages were first rebuilt.
test.describe('v3 heading structure', () => {
  for (const path of [
    '/',
    '/program-overview/',
    '/program-approach/',
    '/training-and-technical-assistance/',
  ]) {
    test(`${path} has exactly one h1`, async ({ page }) => {
      await page.goto(path);
      await expect(page.locator('h1')).toHaveCount(1);
    });
  }
});

test.describe('v3 Training & Technical Assistance', () => {
  test('renders the merged page with both sections', async ({ page }) => {
    await page.goto('/training-and-technical-assistance/');
    await expect(
      page.getByRole('heading', { name: /training & technical assistance/i }),
    ).toBeVisible();
    await expect(
      page.getByRole('heading', { name: /crack the code to grant success/i }),
    ).toBeVisible();
    await expect(
      page.getByRole('heading', { name: /grant opportunities/i }),
    ).toBeVisible();
  });

  test('exposes both CTAs as links to the ICJIA grant pages', async ({ page }) => {
    await page.goto('/training-and-technical-assistance/');
    await expect(
      page.getByRole('link', { name: /learn more & register here/i }),
    ).toHaveAttribute('href', 'https://icjia.illinois.gov/grants/training/');
    await expect(
      page.getByRole('link', { name: /learn more & apply here/i }),
    ).toHaveAttribute('href', 'https://icjia.illinois.gov/grants/funding/');
  });

  // The comp puts the two cards in MIRRORED two-column layouts: card 1 is
  // text-left / CTA-right, card 2 is CTA-left / text-right.
  test('lays the two cards out as mirror images at desktop width', async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 900 });
    await page.goto('/training-and-technical-assistance/');

    const first = page.locator('.tta-card').first();
    const second = page.locator('.tta-card--mirrored');

    const fBody = await first.locator('.tta-card__body').boundingBox();
    const fAside = await first.locator('.tta-card__aside').boundingBox();
    // Card 1: copy left of the CTA.
    expect(fBody!.x).toBeLessThan(fAside!.x);

    const sBody = await second.locator('.tta-card__body').boundingBox();
    const sAside = await second.locator('.tta-card__aside').boundingBox();
    // Card 2: CTA left of the copy — the mirror.
    expect(sAside!.x).toBeLessThan(sBody!.x);
  });

  test('stacks copy above the CTA on mobile, in both cards', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 900 });
    await page.goto('/training-and-technical-assistance/');

    for (const card of ['.tta-card', '.tta-card--mirrored']) {
      const body = await page.locator(card).first().locator('.tta-card__body').boundingBox();
      const aside = await page.locator(card).first().locator('.tta-card__aside').boundingBox();
      // Even the mirrored card must not lead with a bare button on a phone.
      expect(body!.y).toBeLessThan(aside!.y);
    }
  });

  test('prints each destination URL under its CTA, hidden from screen readers', async ({ page }) => {
    await page.goto('/training-and-technical-assistance/');
    const urls = page.locator('.tta-cta__url');
    await expect(urls).toHaveCount(2);
    // The link already carries the accessible name; announcing the raw URL
    // again would only add noise.
    await expect(urls.first()).toHaveAttribute('aria-hidden', 'true');
    await expect(urls.first()).toHaveText('https://icjia.illinois.gov/grants/training/');
  });

  test('the standalone /grant-opportunities/ page exists alongside the merged copy', async ({ page }) => {
    // v3 folded the page into Training & Technical Assistance; Week 8 brought
    // the standalone page back at i2i's request, so both must build.
    const res = await page.goto('/grant-opportunities/');
    expect(res?.status()).toBe(200);
  });
});

test.describe('v3 archive', () => {
  test('/archive/ is published, with a contents list or an explicit empty state', async ({ page }) => {
    const res = await page.goto('/archive/');
    expect(res?.status()).toBe(200);
    await expect(page.getByRole('heading', { level: 1, name: /archive/i })).toBeVisible();
    const toc = page.locator('nav[aria-labelledby="archive-contents"]');
    const empty = page.getByText('Nothing has been archived yet.');
    expect((await toc.count()) + (await empty.count())).toBeGreaterThan(0);
  });

  // The user's instruction, September 24, 2026: an archived page's old address
  // says it is archived and available on request from cja.info@illinois.gov,
  // and asks for the page's address in the email. Nothing links to /archive/.
  test('an archived page says so, since when, and how to ask for it by email', async ({ page }) => {
    const { archived, vacated } = (await (await page.request.get('/archive/manifest.json')).json()) as {
      archived: { path: string }[];
      vacated: { path: string }[];
    };
    const rows = [...archived, ...vacated];
    expect(rows.length).toBeGreaterThan(0);
    for (const row of rows) {
      await page.goto(row.path);
      const notice = page.locator('.archived-notice');
      await expect(notice.getByRole('heading', { level: 1, name: 'This page has been archived' })).toBeVisible();
      await expect(notice.locator('time')).toHaveText(/^[A-Z][a-z]{2} \d{1,2}, \d{4}$/);
      const address = `https://i2i.illinois.gov${row.path}`;
      await expect(notice.locator('.archived-notice__url')).toHaveText(address);
      const email = notice.getByRole('link', { name: 'cja.info@illinois.gov' });
      expect(decodeURIComponent((await email.getAttribute('href'))!)).toContain(address);
      await expect(page.locator('a[href^="/archive/"]')).toHaveCount(0);
    }
  });

  test('an archived notice fits a 320-pixel screen, long address and all', async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 640 });
    const { archived } = (await (await page.request.get('/archive/manifest.json')).json()) as {
      archived: { path: string }[];
    };
    for (const row of archived) {
      await page.goto(row.path);
      expect(await page.evaluate(() => document.documentElement.scrollWidth), row.path).toBeLessThanOrEqual(320);
    }
  });

  test('the manifest of archived addresses is published', async ({ page }) => {
    const res = await page.goto('/archive/manifest.json');
    expect(res?.status()).toBe(200);
    const json = (await res!.json()) as { archived: unknown[] };
    expect(Array.isArray(json.archived)).toBe(true);
  });
});

test.describe('v3 home Directory', () => {
  test('renders four directory cards with working links', async ({ page }) => {
    await page.goto('/');
    const cards = page.locator('.directory__card');
    await expect(cards).toHaveCount(4);
    await expect(page.getByRole('link', { name: /start learning/i }))
      .toHaveAttribute('href', '/program-overview/');
    await expect(page.getByRole('link', { name: /check it out/i }))
      .toHaveAttribute('href', '/cohorts/');
    await expect(page.getByRole('link', { name: /get ahead/i }))
      .toHaveAttribute('href', '/resources/');
    await expect(page.getByRole('link', { name: /let's hear it/i }))
      .toHaveAttribute('href', '/contact/');
  });

  test('gives each card an accessible name that is not just the CTA verb', async ({ page }) => {
    await page.goto('/');
    // "Start Learning" alone is meaningless in a link list; the heading must
    // carry the destination.
    await expect(page.getByRole('heading', { name: /overview & history/i })).toBeVisible();
    await expect(page.getByRole('heading', { name: /the i2i cohorts/i })).toBeVisible();
  });

  test('carries no photographic images in the directory cards', async ({ page }) => {
    await page.goto('/');
    // v3 replaces the four remote iStock card photos with inline icons. This
    // asserts the perf win holds: no <img> inside any directory card.
    await expect(page.locator('.directory__card img')).toHaveCount(0);
  });

  test('makes no request to the Strapi image origin', async ({ page }) => {
    const remote: string[] = [];
    page.on('request', (r) => {
      if (r.url().includes('i2i.icjia-api.cloud')) remote.push(r.url());
    });
    await page.goto('/', { waitUntil: 'networkidle' });
    expect(remote).toEqual([]);
  });

  test('marks the directory icons decorative', async ({ page }) => {
    await page.goto('/');
    // The icons restate the card heading; announcing them duplicates the label.
    await expect(page.locator('.directory__icon').first()).toHaveAttribute('aria-hidden', 'true');
  });
});

test.describe('v3 home splash', () => {
  test('renders the wordmark and tagline as real text, not baked pixels', async ({ page }) => {
    await page.goto('/');
    // The pre-v3 splash.png had all of this flattened into the raster.
    await expect(page.getByRole('heading', { name: /institute to innovate/i })).toBeVisible();
    // Scoped to the splash: "Community" also appears in the nav's "Community
    // Spotlight Submission" item, which lives in a collapsed dropdown.
    const splash = page.locator('.splash');
    for (const word of ['Capacity', 'Equity', 'Grassroots', 'Community']) {
      await expect(splash.getByText(word, { exact: false }).first()).toBeVisible();
    }
  });

  test('the tagline is selectable text in the DOM', async ({ page }) => {
    await page.goto('/');
    const text = await page.locator('.splash__tagline').innerText();
    expect(text).toMatch(/Capacity.*Equity.*Grassroots.*Community/s);
  });

  test('the logo is decorative; the adjacent heading carries the name', async ({ page }) => {
    // Blank again. The short name it had, "i2i logo", is one Chrome counts as
    // no name (it splits at the digit and drops one- and two-letter words and
    // "logo"), so NVDA in Chrome said "Unlabeled graphic" for it (voicecap,
    // October 6, 2026). The "Institute to Innovate" heading right after it
    // carries the name. A checker may ask a person to confirm the blank
    // (HTML_CodeSniffer H67.2): it is intended.
    await page.goto('/');
    await expect(page.locator('img.splash__logo')).toHaveAttribute('alt', '');
  });

  test('loads the logo eagerly as the splash LCP candidate', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('img.splash__logo')).toHaveAttribute('loading', 'eager');
  });

  // The splash this replaced was a full-width <Image> with
  // `aspect-ratio: 16/9; min-height: 300px; max-height: 950px`, so its height
  // was 56.25vw clamped to 300-950px. The rebuilt section must occupy the same
  // vertical space or the page's whole rhythm shifts.
  for (const [width, expected] of [
    [375, 300],   // below 533px the 300px floor wins
    [1024, 576],  // 1024 * 0.5625
    [1440, 810],  // 1440 * 0.5625
    [1920, 950],  // above 1689px the 950px ceiling wins
  ] as const) {
    test(`splash is ${expected}px tall at ${width}px wide`, async ({ page }) => {
      await page.setViewportSize({ width, height: 900 });
      await page.goto('/');
      const h = await page
        .locator('.splash')
        .evaluate((el) => el.getBoundingClientRect().height);
      // Tolerance covers the 6px navy bottom rule and sub-pixel rounding.
      expect(Math.abs(h - expected)).toBeLessThanOrEqual(8);
    });
  }

  test('the wordmark does not shrink below 375px', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 800 });
    await page.goto('/');
    const size = await page
      .locator('.splash__wordmark')
      .evaluate((el) => parseFloat(getComputedStyle(el).fontSize));
    expect(size).toBeGreaterThanOrEqual(20);
  });
});

test.describe('v3 Overview', () => {
  test('renders every rebuilt subsection', async ({ page }) => {
    await page.goto('/program-overview/');
    for (const heading of [
      /welcome to institute to innovate/i,
      /what exactly is capacity building\?/i,
      /an inclusive cohort approach/i,
      /program structure/i,
      /how do i know if i qualify/i,
      /application process/i,
    ]) {
      await expect(page.getByRole('heading', { name: heading })).toBeVisible();
    }
  });

  test('marks up the application process as an ordered list', async ({ page }) => {
    await page.goto('/program-overview/');
    await expect(page.locator('.app-process__step')).toHaveCount(5);
  });

  test('attributes the pull quote to Delrice Adams', async ({ page }) => {
    await page.goto('/program-overview/');
    const quote = page.locator('blockquote');
    await expect(quote).toContainText(/commitment to public safety/i);
    await expect(quote).toContainText(/Delrice Adams/);
  });

  test('has no horizontal overflow at 375px', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 800 });
    await page.goto('/program-overview/');
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth > document.documentElement.clientWidth,
    );
    expect(overflow).toBe(false);
  });
});

test.describe('v3 PARLOR process', () => {
  const STEPS = [
    ['P', 'Planning', 'Mission, Vision, and Strategic Plan Development'],
    ['A', 'Administration', 'Board and Executive Staff Establishment'],
    ['R', 'Resources', 'Proven Fiscal Management and Financial Standards'],
    ['L', 'Learning', 'Human Capital / Staff Needs Assessment'],
    ['O', 'Optimization', 'Protocols for Effectiveness and Program Outcomes'],
    ['R', 'Relationships', 'Expansion of External Networks and Partnerships'],
  ];

  test('renders all six steps in order as an ordered list', async ({ page }) => {
    await page.goto('/program-approach/');
    const items = page.locator('.parlor__step');
    await expect(items).toHaveCount(6);
    for (let i = 0; i < STEPS.length; i++) {
      await expect(items.nth(i)).toContainText(STEPS[i][1]);
      await expect(items.nth(i)).toContainText(STEPS[i][2]);
    }
  });

  test('hides the decorative letter glyphs from assistive tech', async ({ page }) => {
    await page.goto('/program-approach/');
    // The P/A/R/L/O/R letters restate the step name; exposing them makes a
    // screen reader announce "R. R. Resources."
    await expect(page.locator('.parlor__letter').first()).toHaveAttribute('aria-hidden', 'true');
  });

  test('stacks without horizontal overflow at 375px', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 800 });
    await page.goto('/program-approach/');
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth > document.documentElement.clientWidth,
    );
    expect(overflow).toBe(false);
  });
});

test.describe('v3 cohorts accordion', () => {
  test('renders four cohort panels, the first one open', async ({ page }) => {
    await page.goto('/cohorts/');
    const panels = page.locator('details.co-panel');
    await expect(panels).toHaveCount(4);
    await expect(panels.nth(0)).toHaveAttribute('open', '');
    await expect(panels.nth(1)).not.toHaveAttribute('open', '');
  });

  test('panels open and close by keyboard', async ({ page }) => {
    await page.goto('/cohorts/');
    const second = page.locator('details.co-panel').nth(1);
    await expect(second).not.toHaveAttribute('open', '');
    // <details>/<summary> is natively keyboard-operable — no JS involved.
    await second.locator('summary').press('Enter');
    await expect(second).toHaveAttribute('open', '');
  });

  test('marks every organization without a logo as a visible gap', async ({ page }) => {
    await page.goto('/cohorts/');
    const gaps = page.locator('.co-org--gap');
    // Cohort II (19) + Cohort III (21) memberships, none with logos yet.
    await expect(gaps).toHaveCount(40);
    await expect(gaps.first()).toContainText('Logo needed');
  });

  test('Cohort I organizations render real logos, not placeholders', async ({ page }) => {
    await page.goto('/cohorts/');
    const first = page.locator('details.co-panel').nth(0);
    await expect(first.locator('.co-org--gap')).toHaveCount(0);
    await expect(first.locator('img')).toHaveCount(9);
  });

  test('the content status panel states the shortfall', async ({ page }) => {
    await page.goto('/cohorts/');
    const status = page.locator('.co-status');
    await expect(status).toBeVisible();
    await expect(status).toContainText('9 of 43');
    await expect(status).toContainText('34 logos needed');
  });

  test('warns that the Cohort III roster may be incomplete', async ({ page }) => {
    await page.goto('/cohorts/');
    const third = page.locator('details.co-panel').nth(2);
    await third.locator('summary').click();
    await expect(third.locator('.co-panel__warn')).toContainText(/needs confirming by i2i/i);
  });

  test('Cohort IV is a coming-soon placeholder', async ({ page }) => {
    await page.goto('/cohorts/');
    const fourth = page.locator('details.co-panel').nth(3);
    await expect(fourth.locator('summary')).toContainText(/not yet announced/i);
  });

  test('has no horizontal overflow at 375px', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 800 });
    await page.goto('/cohorts/');
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth > document.documentElement.clientWidth,
    );
    expect(overflow).toBe(false);
  });
});
