// Implements tests/features/search.feature. One test per scenario, titled with
// the scenario name verbatim — tests/unit/features.test.ts fails if a scenario
// has no test of the same name, so the feature file cannot drift into fiction.
//
// Scenario Outlines expand to one test per Examples row, titled
// "<scenario name> [<first column value>]".
//
// Real browser, real Fuse, on purpose. The bug that prompted this had correct
// data and a search that could not reach it: searchIndex.json contained
// "Delrice" throughout while the page stayed unfindable. Asserting against the
// JSON would have passed the whole time.

import { test, expect, type Page } from '@playwright/test';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

/**
 * The production Content-Security-Policy, read from the repo-root netlify.toml
 * so the test cannot drift from what the deploy actually sends. Only the first
 * (production) block is taken; the TOML multi-line string's `\` continuations
 * are folded back into one header value.
 */
const productionCsp = (): string => {
  const toml = readFileSync(
    fileURLToPath(new URL('../../../netlify.toml', import.meta.url)),
    'utf8',
  );
  const m = toml.match(/Content-Security-Policy = """([\s\S]*?)"""/);
  if (!m) throw new Error('netlify.toml: no Content-Security-Policy block found');
  return m[1]!.replace(/\\\s*\n\s*/g, '').replace(/\s+/g, ' ').trim();
};

test.describe('Searching the site', () => {
  /** Background: the search index has finished loading. */
  const searchPage = async (page: Page) => {
    await page.goto('/search/');
    await expect(page.locator('#search-status')).toContainText(/Index ready/i, {
      timeout: 10_000,
    });
    return page;
  };

  const resultsFor = async (page: Page, term: string): Promise<string[]> => {
    await page.locator('#search-input').fill(term);
    // Fuse runs on input with no debounce of its own; this is the render wait.
    await page.waitForTimeout(400);
    return page
      .locator('#search-results .search-result-card a')
      .evaluateAll((cards) => cards.map((c) => c.getAttribute('href') ?? ''));
  };

  test('A person is found by a name written only in a page\'s body', async ({ page }) => {
    await searchPage(page);
    expect(await resultsFor(page, 'delrice')).toContain('/program-overview/');
  });

  for (const organization of ['Bella Ease', 'Kidz Express', 'Moran Center']) {
    test(`A cohort organization is found by its name [${organization}]`, async ({ page }) => {
      await searchPage(page);
      expect(await resultsFor(page, organization)).toContain('/cohorts/');
    });
  }

  test('A page that does not contain the term is not returned', async ({ page }) => {
    // /training-and-technical-assistance/ holds no form of "delrice" and was
    // returned anyway, at threshold 0.4.
    await searchPage(page);
    expect(await resultsFor(page, 'delrice')).not.toContain(
      '/training-and-technical-assistance/',
    );
  });

  test('A common word does not return nearly the whole site', async ({ page }) => {
    // "graduation" returned 31 of 35 pages before the threshold was tightened.
    await searchPage(page);
    const hits = await resultsFor(page, 'graduation');
    expect(hits.length).toBeGreaterThan(0);
    expect(hits.length).toBeLessThanOrEqual(10);
  });

  for (const [typo, expected] of [
    ['delrise', '/program-overview/'],
    // Was graduaton -> /graduations/, until the graduations were archived
    // (September 24, 2026), which takes them out of search.
    ['spotlihgts', '/spotlights/'],
    ['parlour', '/program-approach/'],
  ] as Array<[string, string]>) {
    // The reason to run fuzzy search at all. If tightening the threshold ever
    // kills these, it has been tightened too far.
    test(`A misspelled query still finds the right page [${typo}]`, async ({ page }) => {
      await searchPage(page);
      expect(await resultsFor(page, typo)).toContain(expected);
    });
  }

  test('Temporary content notices do not make a page findable', async ({ page }) => {
    // Those notices delete themselves as content arrives. Indexed, /cohorts/
    // would rank for a phrase about to stop existing — and 34 copies of "Logo
    // needed" would outweigh the 43 organization names people actually search.
    await searchPage(page);
    expect(await resultsFor(page, 'Logo needed')).not.toContain('/cohorts/');
  });

  test('Every result shows the text that matched', async ({ page }) => {
    // The homepage matches "Delrice" deep in its body; its fixed summary does
    // not mention her. A card showing only that summary reads as a result with
    // no business being there, which is exactly how it was reported.
    await searchPage(page);
    await page.locator('#search-input').fill('delrice');
    await page.waitForTimeout(400);

    const cards = page.locator('#search-results .search-result-card');
    const count = await cards.count();
    expect(count).toBeGreaterThan(0);

    for (let i = 0; i < count; i++) {
      await expect(cards.nth(i).locator('mark').first()).toContainText(/delrice/i);
    }
  });

  test('Pressing Enter keeps the results on screen', async ({ page }) => {
    // The one scenario that runs under the production CSP, because the fault
    // it guards against only exists under one. `astro preview` sends no CSP,
    // so the old inline onsubmit="event.preventDefault();" worked in every
    // test — while on the deployed site script-src (no 'unsafe-inline')
    // refused to run it, Enter submitted the form as a GET to /search/?, and
    // the page reloaded with the results gone. Serving the page with the real
    // header makes this test fail for that bug and pass for the fix.
    const csp = productionCsp();
    await page.route('**/search/', async (route) => {
      const response = await route.fetch();
      await route.fulfill({
        response,
        headers: { ...response.headers(), 'content-security-policy': csp },
      });
    });

    await searchPage(page);
    const hits = await resultsFor(page, 'parlor');
    expect(hits.length).toBeGreaterThan(0);

    await page.locator('#search-input').press('Enter');
    await page.waitForTimeout(500);

    expect(new URL(page.url()).search).toBe('');
    await expect(page.locator('#search-input')).toHaveValue('parlor');
    await expect(page.locator('#search-results .search-result-card a')).toHaveCount(hits.length);
  });
});
