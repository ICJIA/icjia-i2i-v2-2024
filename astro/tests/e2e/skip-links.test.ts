// Skip links on every page (the user's check, September 24, 2026): the first
// Tab shows "Skip to main content", Enter takes you to the page's main content
// and the next Tab lands inside it; the second skip link does the same for the
// site navigation. Every page: the sitemap's, the archive, every archived
// address and the 404 page.

import { test, expect, type Page } from '@playwright/test';

async function everyPage(page: Page): Promise<string[]> {
  const xml = await (await page.request.get('/sitemap-0.xml')).text();
  const listed = [...xml.matchAll(/<loc>https:\/\/i2i\.illinois\.gov([^<]*)<\/loc>/g)].map((m) => m[1]!);
  const { archived, vacated } = (await (await page.request.get('/archive/manifest.json')).json()) as {
    archived: { path: string }[];
    vacated: { path: string }[];
  };
  return [...new Set([...listed, '/archive/', ...archived.map((a) => a.path), ...vacated.map((v) => v.path), '/404.html'])];
}

const LINKS = [
  { name: 'Skip to main content', target: 'main-content', tabs: 1 },
  { name: 'Skip to navigation', target: 'main-navigation', tabs: 2 },
] as const;

test('every page: the skip links are the first Tab stops, show when focused, and go where they say', async ({ page }) => {
  test.setTimeout(240_000);
  const routes = await everyPage(page);
  expect(routes.length).toBeGreaterThanOrEqual(37);
  const failures: string[] = [];
  for (const route of routes) {
    for (const { name, target, tabs } of LINKS) {
      await page.goto(route);
      for (let i = 0; i < tabs; i++) await page.keyboard.press('Tab');
      const link = page.getByRole('link', { name, exact: true });
      const focused = await link.evaluate((el) => el === document.activeElement);
      // It slides into view over 0.3 s when focused (none with reduced motion).
      const shown = await expect
        .poll(async () => {
          const box = await link.boundingBox();
          return !!box && box.width > 0 && box.height > 0 && box.y >= 0;
        }, { timeout: 1500 })
        .toBe(true)
        .then(() => true, () => false);
      // Following the link puts focus on the target (the main content takes
      // focus), or at least moves the Tab starting point there, so the next
      // Tab lands inside it. (/program-approach/'s main content has nothing
      // to Tab to: there, focus on <main> itself is the proof.)
      await page.keyboard.press('Enter');
      const inTarget = (id: string) => !!document.activeElement?.closest(`#${id}`);
      let landed = await page.evaluate(inTarget, target);
      if (!landed) {
        await page.keyboard.press('Tab');
        landed = await page.evaluate(inTarget, target);
      }
      if (!focused || !shown || !landed) failures.push(`${route} "${name}": focused=${focused} shown=${shown} landed=${landed}`);
    }
  }
  expect(failures).toEqual([]);
});
