# i2i v3 — Design Foundation & Page Shells Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Rebuild the i2i site's visual layer on the `v3` branch to match the intern's approved mockups — new palette, card-based section primitives, and rebuilt Home / Overview / PARLOR / Training & Technical Assistance pages — using only content that already exists on the site.

**Architecture:** Three layers, bottom-up. (1) A v3 color/spacing token set added to the existing Tailwind 4 `@theme` block in `src/styles/global.css`, guarded by an automated WCAG contrast test so the new orange can never regress into a text color. (2) Two reusable `.astro` primitives — `Section` (full-bleed heading band) and `Card` (white rounded panel with colored left rail) — that every rebuilt page composes. (3) Page rebuilds that consume those primitives. No new runtime dependencies; no SVG assets ship.

**Tech Stack:** Astro 6.3.1, Tailwind CSS 4.2.4 (`@theme` block, no `tailwind.config`), vitest (unit), Playwright (e2e), pnpm 10.33.0, Node 22.22.2, Netlify.

## Global Constraints

- **Branch:** all work lands on `v3`. Never commit to `main`.
- **No UI frameworks.** `astro.config.ts:13` states: "No UI-framework integrations: per the migration brief, this site stays [framework-free]." Do not add Alpine, Vue, React, or Svelte. Interactive behavior is vanilla JS in an Astro component `<script>`.
- **Palette (verbatim from annotations):** Orange `#fea517`, Dark blue `#041f60`, Pastel orange `#ffde88`.
- **Contrast law (derived and enforced by Task 1):** `#fea517` on white is **1.98:1** and fails every WCAG threshold. Orange is permitted **only** as a background behind navy text, or as non-informational decoration (rules, rails, dividers). Navy `#041f60` is safe on all three surfaces (15.33:1 on white, 7.74:1 on orange, 11.72:1 on pastel).
- **Discard the `.docx` T&TA mockup (image11).** It renders the banner and CTA as white-on-orange (1.98:1). The `assets/Training & Technical Assistance.svg` version corrects this to navy-on-orange (7.74:1). The SVG is authoritative.
- **Trailing slashes required** on all internal links (`astro.config.ts: trailingSlash: 'always'`). Bare paths split analytics rows.
- **Routes are preserved.** `/program-overview/` and `/program-approach/` stay separate pages. Page *titles* and *nav labels* change; URLs do not.
- **The three SVGs in `docs/v3/assets/` are comps, not assets.** Text is outlined to paths (0 `<text>` elements), rasters are embedded base64, total 15 MB. Nothing from them ships. Read them for layout, spacing, and copy only.
- **Mobile is the priority viewport.** The site currently scores 99 mobile Performance. No task may regress it. There are no mobile comps — every layout is authored mobile-first and the desktop comp is the ≥960px case.
- **Commit after every task.** Conventional Commits. No AI co-author trailer.

---

## File Structure

**Created:**
- `src/lib/contrast.ts` — pure WCAG relative-luminance / contrast-ratio math. No DOM, no deps.
- `tests/unit/contrast.test.ts` — unit tests for the math.
- `tests/unit/palette.test.ts` — parses `global.css` and enforces the contrast law against real token values.
- `src/components/Section.astro` — full-bleed navy heading band with orange underline.
- `src/components/Card.astro` — white rounded panel, colored left rail, shadow.
- `src/components/ParlorProcess.astro` — CSS-only vertical PARLOR spine. Replaces both SVG variants.
- `src/pages/training-and-technical-assistance.astro` — merged T&TA + Grant Opportunities.
- `tests/e2e/v3-pages.test.ts` — Playwright coverage of the rebuilt pages.

**Modified:**
- `src/styles/global.css:16-32` — v3 tokens added to `@theme`.
- `src/pages/index.astro` — Directory card grid.
- `src/pages/program-overview.astro` — card-based rebuild.
- `src/pages/program-approach.astro` — consumes `ParlorProcess.astro`.
- `src/pages/[...slug].astro` — exclude the two slugs now served by static routes.
- `src/lib/navConfig.ts` — renames, T&TA/Grant merge.
- `netlify.toml` — 301 for `/grant-opportunities/`.

---

## Task 1: v3 palette tokens with an automated contrast guard

The palette is the foundation every later task builds on, and the one place a mistake propagates everywhere. The guard test is written first so the tokens can never drift into a failing combination.

**Files:**
- Create: `astro/src/lib/contrast.ts`
- Create: `astro/tests/unit/contrast.test.ts`
- Create: `astro/tests/unit/palette.test.ts`
- Modify: `astro/src/styles/global.css:16-32`

**Interfaces:**
- Produces: `relativeLuminance(hex: string): number`, `contrastRatio(hexA: string, hexB: string): number` from `~/lib/contrast`. Task 8 reuses `contrastRatio`.
- Produces CSS custom properties consumed by every later task: `--color-i2i-orange`, `--color-i2i-navy`, `--color-i2i-pastel`, `--color-i2i-cream`, `--color-i2i-ink`.

- [ ] **Step 1: Write the failing test for the contrast math**

Create `astro/tests/unit/contrast.test.ts`:

```ts
// Unit tests for src/lib/contrast.ts — WCAG 2.1 relative luminance + contrast ratio.

import { describe, it, expect } from 'vitest';
import { relativeLuminance, contrastRatio } from '~/lib/contrast';

describe('relativeLuminance', () => {
  it('returns 0 for black and 1 for white', () => {
    expect(relativeLuminance('#000000')).toBeCloseTo(0, 5);
    expect(relativeLuminance('#ffffff')).toBeCloseTo(1, 5);
  });

  it('accepts hex with or without the leading hash', () => {
    expect(relativeLuminance('fea517')).toBeCloseTo(relativeLuminance('#fea517'), 10);
  });

  it('accepts 3-digit shorthand hex', () => {
    expect(relativeLuminance('#fff')).toBeCloseTo(1, 5);
  });

  it('throws on malformed input rather than returning NaN', () => {
    expect(() => relativeLuminance('#gggggg')).toThrow(/invalid hex/i);
    expect(() => relativeLuminance('#ff')).toThrow(/invalid hex/i);
  });
});

describe('contrastRatio', () => {
  it('is 21:1 for black on white', () => {
    expect(contrastRatio('#000000', '#ffffff')).toBeCloseTo(21, 2);
  });

  it('is 1:1 for a color against itself', () => {
    expect(contrastRatio('#fea517', '#fea517')).toBeCloseTo(1, 5);
  });

  it('is order-independent', () => {
    expect(contrastRatio('#041f60', '#ffde88')).toBeCloseTo(
      contrastRatio('#ffde88', '#041f60'), 10,
    );
  });

  // These four values are the whole reason this module exists — they are the
  // arithmetic behind the v3 "contrast law" in the plan's Global Constraints.
  it('computes the v3 palette pairings', () => {
    expect(contrastRatio('#fea517', '#ffffff')).toBeCloseTo(1.98, 1);
    expect(contrastRatio('#041f60', '#ffffff')).toBeCloseTo(15.33, 1);
    expect(contrastRatio('#041f60', '#fea517')).toBeCloseTo(7.74, 1);
    expect(contrastRatio('#041f60', '#ffde88')).toBeCloseTo(11.72, 1);
  });
});
```

- [ ] **Step 2: Run the test to verify it fails**

Run: `cd astro && pnpm vitest run tests/unit/contrast.test.ts`
Expected: FAIL — `Failed to resolve import "~/lib/contrast"`.

- [ ] **Step 3: Write the contrast module**

Create `astro/src/lib/contrast.ts`:

```ts
// WCAG 2.1 relative luminance and contrast ratio.
// https://www.w3.org/TR/WCAG21/#dfn-relative-luminance
//
// Exists so the v3 palette rules are executable rather than a comment: #fea517
// on white is 1.98:1, so orange may only ever be a background behind navy or a
// decorative rule. tests/unit/palette.test.ts enforces that against global.css.

function parseHex(input: string): [number, number, number] {
  const hex = input.trim().replace(/^#/, '');
  const full =
    hex.length === 3 ? hex.split('').map((c) => c + c).join('') : hex;
  if (!/^[0-9a-f]{6}$/i.test(full)) {
    throw new Error(`invalid hex color: ${input}`);
  }
  return [
    parseInt(full.slice(0, 2), 16),
    parseInt(full.slice(2, 4), 16),
    parseInt(full.slice(4, 6), 16),
  ];
}

/** Linearize one 0-255 sRGB channel to its light-intensity value. */
function linearize(channel8Bit: number): number {
  const c = channel8Bit / 255;
  return c <= 0.04045 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
}

/** Relative luminance, 0 (black) to 1 (white). */
export function relativeLuminance(hex: string): number {
  const [r, g, b] = parseHex(hex);
  return (
    0.2126 * linearize(r) + 0.7152 * linearize(g) + 0.0722 * linearize(b)
  );
}

/** WCAG contrast ratio, 1 to 21. Order-independent. */
export function contrastRatio(hexA: string, hexB: string): number {
  const a = relativeLuminance(hexA);
  const b = relativeLuminance(hexB);
  const lighter = Math.max(a, b);
  const darker = Math.min(a, b);
  return (lighter + 0.05) / (darker + 0.05);
}
```

- [ ] **Step 4: Run the test to verify it passes**

Run: `cd astro && pnpm vitest run tests/unit/contrast.test.ts`
Expected: PASS, 8 tests.

- [ ] **Step 5: Write the failing palette-guard test**

Create `astro/tests/unit/palette.test.ts`:

```ts
// Reads the real token values out of src/styles/global.css and asserts the v3
// contrast law. This test is the reason a later refactor cannot quietly turn
// #fea517 into a text color.

import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { contrastRatio } from '~/lib/contrast';

const cssPath = fileURLToPath(new URL('../../src/styles/global.css', import.meta.url));
const css = readFileSync(cssPath, 'utf8');

function token(name: string): string {
  const match = css.match(new RegExp(`--${name}:\\s*(#[0-9a-fA-F]{3,6})\\s*;`));
  if (!match) throw new Error(`token --${name} not found in global.css`);
  return match[1];
}

describe('v3 palette tokens', () => {
  it('defines all five v3 tokens', () => {
    expect(token('color-i2i-orange')).toBe('#fea517');
    expect(token('color-i2i-navy')).toBe('#041f60');
    expect(token('color-i2i-pastel')).toBe('#ffde88');
    expect(() => token('color-i2i-cream')).not.toThrow();
    expect(() => token('color-i2i-ink')).not.toThrow();
  });

  it('navy body text clears AA (4.5:1) on every v3 surface', () => {
    const navy = token('color-i2i-navy');
    for (const surface of ['#ffffff', token('color-i2i-cream'), token('color-i2i-pastel'), token('color-i2i-orange')]) {
      expect(contrastRatio(navy, surface)).toBeGreaterThanOrEqual(4.5);
    }
  });

  it('ink body text clears AA (4.5:1) on white and cream', () => {
    const ink = token('color-i2i-ink');
    expect(contrastRatio(ink, '#ffffff')).toBeGreaterThanOrEqual(4.5);
    expect(contrastRatio(ink, token('color-i2i-cream'))).toBeGreaterThanOrEqual(4.5);
  });

  // The guard rail. If someone "fixes" the design by setting orange text on a
  // light surface, this fails and explains why.
  it('documents that orange is unusable as text on light surfaces', () => {
    const orange = token('color-i2i-orange');
    expect(contrastRatio(orange, '#ffffff')).toBeLessThan(3);
    expect(contrastRatio(orange, token('color-i2i-cream'))).toBeLessThan(3);
  });
});
```

- [ ] **Step 6: Run it to verify it fails**

Run: `cd astro && pnpm vitest run tests/unit/palette.test.ts`
Expected: FAIL — `token --color-i2i-orange not found in global.css`.

- [ ] **Step 7: Add the v3 tokens**

In `astro/src/styles/global.css`, inside the existing `@theme { ... }` block (after the `--color-brand-yellow` line at :27, before the breakpoints at :29), add:

```css
  /* ---- v3 palette (docs/v3 annotations, Aug 6 2026) -------------------
   * Hues are verbatim from the annotations. The contrast arithmetic behind
   * the usage rules lives in tests/unit/palette.test.ts, which fails the
   * build if these values drift.
   *
   *   navy   on white  = 15.33:1   navy on orange = 7.74:1
   *   navy   on pastel = 11.72:1   navy on cream  = 12.68:1
   *   orange on white  =  1.98:1  <-- fails everything
   *
   * So: orange is a BACKGROUND (behind navy) or DECORATION (rules, rails).
   * Orange is never a text color and never a lone status indicator. */
  --color-i2i-orange: #fea517;
  --color-i2i-navy: #041f60;
  --color-i2i-pastel: #ffde88;
  /* Page ground — the pale wash the annotations asked for in place of the
   * current bright-orange field. Value is the ground already shipping on the
   * homepage Directory (index.astro:83), reused rather than duplicated with a
   * near-identical new hue. navy on it = 12.68:1, ink on it = 14.39:1. */
  --color-i2i-cream: #f5e7de;
  /* Body copy. Not pure black; matches the mockups' near-black body text. */
  --color-i2i-ink: #1a1a1a;
```

- [ ] **Step 8: Run both unit tests to verify they pass**

Run: `cd astro && pnpm vitest run tests/unit/contrast.test.ts tests/unit/palette.test.ts`
Expected: PASS, 12 tests total.

- [ ] **Step 9: Verify the build still succeeds**

Run: `cd astro && pnpm build`
Expected: build completes with no CSS errors. Tokens are additive — no existing page should change appearance yet.

- [ ] **Step 10: Commit**

```bash
git add astro/src/lib/contrast.ts astro/tests/unit/contrast.test.ts \
        astro/tests/unit/palette.test.ts astro/src/styles/global.css
git commit -m "feat(v3): add v3 palette tokens with automated WCAG contrast guard"
```

---

## Task 2: Section and Card primitives

Every rebuilt page in this plan is these two components repeated. Building them once, correctly and mobile-first, is what keeps the page tasks short.

**Files:**
- Create: `astro/src/components/Section.astro`
- Create: `astro/src/components/Card.astro`

**Interfaces:**
- Consumes: the `--color-i2i-*` tokens from Task 1.
- Produces: `<Section title="..." id?="...">` (renders a full-bleed navy band with an orange underline, then its slot on the cream ground) and `<Card rail?="orange"|"navy"|"pastel"|"none" tone?="white"|"orange"|"navy" title?="...">`. Tasks 3–6 use these exact prop names.

- [ ] **Step 1: Write `Section.astro`**

Create `astro/src/components/Section.astro`:

```astro
---
// Full-bleed navy heading band + orange rule, matching the "i2i Overview",
// "The PARLOR Process", and "TRAINING & TECHNICAL ASSISTANCE" bands in the
// docs/v3 comps. Content follows on the cream ground.
interface Props {
  title: string;
  /** Optional anchor id so in-page links and the TOC component can target it. */
  id?: string;
}
const { title, id } = Astro.props;
---

<section class="v3-section" id={id}>
  <div class="v3-section__band">
    <h2 class="v3-section__title">{title}</h2>
  </div>
  <div class="v3-section__body">
    <slot />
  </div>
</section>

<style>
  .v3-section__band {
    background: var(--color-i2i-navy);
    border-bottom: 3px solid var(--color-i2i-orange);
    padding: 1.25rem 1rem;
    text-align: center;
  }

  .v3-section__title {
    color: #fff; /* 15.3:1 on navy */
    font-size: clamp(1.5rem, 4vw, 2.25rem);
    font-weight: 700;
    line-height: 1.3;
    margin: 0;
    display: inline-block;
    padding-bottom: 0.4rem;
    border-bottom: 3px solid var(--color-i2i-orange);
  }

  .v3-section__body {
    background: var(--color-i2i-cream);
    padding: 2rem 1rem;
  }

  @media (min-width: 960px) {
    .v3-section__body {
      padding: 3rem 2rem;
    }
  }
</style>
```

- [ ] **Step 2: Write `Card.astro`**

Create `astro/src/components/Card.astro`:

```astro
---
// White (or orange / navy) rounded panel with an optional colored left rail —
// the repeating unit in every docs/v3 comp.
//
// `tone` controls the fill; every tone pairs its text color so no caller can
// produce the 1.98:1 orange-on-white combination that tests/unit/palette.test.ts
// forbids.
interface Props {
  title?: string;
  rail?: 'orange' | 'navy' | 'pastel' | 'none';
  tone?: 'white' | 'orange' | 'navy';
}
const { title, rail = 'none', tone = 'white' } = Astro.props;
---

<article class:list={['v3-card', `v3-card--${tone}`, rail !== 'none' && `v3-card--rail-${rail}`]}>
  {title && <h3 class="v3-card__title">{title}</h3>}
  <div class="v3-card__body">
    <slot />
  </div>
</article>

<style>
  .v3-card {
    border-radius: 14px;
    padding: 1.5rem;
    box-shadow: var(--i2i-shadow-card);
    height: 100%;
  }

  .v3-card--white {
    background: #fff;
    color: var(--color-i2i-ink);
  }

  /* Navy on orange = 7.74:1. */
  .v3-card--orange {
    background: var(--color-i2i-orange);
    color: var(--color-i2i-navy);
  }

  /* White on navy = 15.3:1. */
  .v3-card--navy {
    background: var(--color-i2i-navy);
    color: #fff;
  }

  .v3-card--rail-orange { border-left: 10px solid var(--color-i2i-orange); }
  .v3-card--rail-navy   { border-left: 10px solid var(--color-i2i-navy); }
  .v3-card--rail-pastel { border-left: 10px solid var(--color-i2i-pastel); }

  .v3-card__title {
    font-size: clamp(1.15rem, 2.5vw, 1.5rem);
    font-weight: 700;
    line-height: 1.3;
    margin: 0 0 0.5rem;
    padding-bottom: 0.4rem;
    border-bottom: 3px solid var(--color-i2i-orange);
    display: inline-block;
  }

  /* Title color follows the tone so it inherits a passing pairing. */
  .v3-card--white .v3-card__title { color: var(--color-i2i-navy); }
  .v3-card--orange .v3-card__title { color: var(--color-i2i-navy); border-bottom-color: var(--color-i2i-navy); }
  .v3-card--navy .v3-card__title { color: #fff; }

  .v3-card__body :global(p) { line-height: 1.6; }
  .v3-card__body :global(li) { line-height: 1.6; }
</style>
```

Note: `line-height: 1.6` on paragraphs and list items is deliberate — commit `349162d` raised sub-1.5 line-heights to satisfy WCAG 1.4.8, and `pnpm audit:lineheight` (run in Task 8) enforces it.

- [ ] **Step 3: Verify the components compile**

Run: `cd astro && pnpm build`
Expected: build succeeds. The components are unreferenced so far, so output is unchanged.

- [ ] **Step 4: Commit**

```bash
git add astro/src/components/Section.astro astro/src/components/Card.astro
git commit -m "feat(v3): add Section and Card layout primitives"
```

---

## Task 3: Training & Technical Assistance — merged page

Done first among the pages because it is the highest-value fix in the annotations ("the page with the least viewer retention — 93% leave in around 5 seconds"), it is the only page whose replacement copy the intern actually wrote out in full, and it has no content blocker.

**Files:**
- Create: `astro/src/pages/training-and-technical-assistance.astro`
- Modify: `astro/src/pages/[...slug].astro`
- Modify: `astro/src/lib/navConfig.ts:38-43`
- Modify: `netlify.toml`

**Interfaces:**
- Consumes: `Section.astro`, `Card.astro` from Task 2.

- [ ] **Step 1: Find how `[...slug].astro` builds its paths**

Run: `cd astro && grep -n "getStaticPaths" -A 25 src/pages/\[...slug\].astro`

You need the name of the array of Strapi pages it maps over. `/training-and-technical-assistance/` and `/grant-opportunities/` currently resolve through this dynamic route; creating a static page at the same path is a duplicate-route build error in Astro. Note the variable name for Step 3.

- [ ] **Step 2: Write the failing e2e test**

Create `astro/tests/e2e/v3-pages.test.ts`:

```ts
import { test, expect } from '@playwright/test';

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

  test('redirects the retired /grant-opportunities/ URL', async ({ page }) => {
    const res = await page.goto('/grant-opportunities/');
    expect(res?.url()).toContain('/training-and-technical-assistance/');
  });
});
```

- [ ] **Step 3: Run it to verify it fails**

Run: `cd astro && pnpm build && pnpm test:e2e tests/e2e/v3-pages.test.ts`
Expected: FAIL — the old Strapi-rendered page has no "Crack the Code" heading.

- [ ] **Step 4: Exclude the two slugs from the dynamic route**

In `astro/src/pages/[...slug].astro`, inside `getStaticPaths`, filter the page list before mapping. Using the variable name found in Step 1 (shown here as `pages`):

```ts
// These two slugs are served by first-class Astro pages in v3
// (src/pages/training-and-technical-assistance.astro; /grant-opportunities/
// 301s to it in netlify.toml). Leaving them in the dynamic route would be a
// duplicate-route build error.
const V3_STATIC_SLUGS = new Set([
  'training-and-technical-assistance',
  'grant-opportunities',
]);

const routable = pages.filter((p) => !V3_STATIC_SLUGS.has(p.data.slug));
```

Then map over `routable` instead of `pages`.

- [ ] **Step 5: Write the merged page**

Create `astro/src/pages/training-and-technical-assistance.astro`. Copy is transcribed from `docs/v3/assets/Training & Technical Assistance.svg` (the navy-on-orange version — **not** the docx image):

```astro
---
import BaseLayout from '~/layouts/BaseLayout.astro';
import Section from '~/components/Section.astro';
import Card from '~/components/Card.astro';
import { gitLastModifiedISO } from '~/lib/gitDates';

const courseObjectives = [
  'Prepare for state grant applications (NOFO).',
  'Find available grant opportunities.',
  'Craft a winning grant application.',
  'Navigate submission guidelines.',
  'Understand outcomes of grant awards.',
  'Navigate the post-agreement phase.',
];
---

<BaseLayout
  title="Training & Technical Assistance"
  breadcrumbTitle="Training & Technical Assistance"
  dateModified={gitLastModifiedISO('src/pages/training-and-technical-assistance.astro')}
>
  <Section title="Training & Technical Assistance">
    <p class="tta-lede">
      i2i strives to make the grant process clearer and simpler for the Illinois
      community. Look below for available resources, opportunities, and training
      services to aid you in your journey!
    </p>

    <div class="tta-stack">
      <Card title="Crack the Code to Grant Success" rail="orange">
        <p>
          Simplify the state grant application process with <strong>Your Recipe for
          Grant Success,</strong> a self-paced online course by ICJIA. Gain insights
          into the ICJIA grant process, budgeting, program narrative creation, and
          compliance with the Grant Accountability and Transparency Act (GATA)
          requirements.
        </p>
        <p><strong>In this course, you will learn to:</strong></p>
        <ul>{courseObjectives.map((o) => <li>{o}</li>)}</ul>
        <p>
          <strong>Discover the steps of the grant process, meet GATA requirements,
          and stay in good standing with pre-qualification requirements.</strong>
        </p>
        <a class="tta-cta tta-cta--orange" href="https://icjia.illinois.gov/grants/training/">
          Learn More &amp; Register Here
        </a>
      </Card>

      <Card title="Grant Opportunities" rail="navy">
        <p class="tta-subhead">
          Empowering Change: ICJIA Funding Opportunities for a Safer and More Just Illinois
        </p>
        <p>
          ICJIA is currently providing funding opportunities for initiatives aligned
          with its mission to improve the criminal justice system in Illinois. These
          opportunities support projects related to <strong>crime prevention, victim
          services, law enforcement, and more.</strong>
        </p>
        <p>
          By offering these funds, ICJIA aims to foster innovation and collaboration,
          encouraging individuals and organizations to contribute to the enhancement
          of the criminal justice landscape in the state. <strong>Interested parties
          should review the specific guidelines for each opportunity to ensure
          compatibility with their proposed projects.</strong>
        </p>
        <p>
          Engaging with ICJIA's funding opportunities provides a platform for making
          meaningful contributions to building a safer and more just society in Illinois.
        </p>
        <a class="tta-cta tta-cta--navy" href="https://icjia.illinois.gov/grants/funding/">
          Learn More &amp; Apply Here
        </a>
      </Card>
    </div>
  </Section>
</BaseLayout>

<style>
  /* Navy on orange = 7.74:1. */
  .tta-lede {
    background: var(--color-i2i-orange);
    color: var(--color-i2i-navy);
    font-weight: 700;
    line-height: 1.6;
    text-align: center;
    padding: 1rem;
    margin: -2rem -1rem 2rem;
  }

  .tta-stack {
    display: grid;
    gap: 2rem;
    max-width: 60rem;
    margin: 0 auto;
  }

  .tta-subhead {
    font-weight: 700;
    text-transform: uppercase;
    line-height: 1.6;
  }

  .tta-cta {
    display: inline-block;
    margin-top: 1.25rem;
    padding: 0.85rem 1.5rem;
    border-radius: 12px;
    font-weight: 700;
    text-align: center;
    text-decoration: none;
  }

  /* Navy on orange = 7.74:1. */
  .tta-cta--orange {
    background: var(--color-i2i-orange);
    color: var(--color-i2i-navy);
  }

  /* White on navy = 15.3:1. */
  .tta-cta--navy {
    background: var(--color-i2i-navy);
    color: #fff;
  }

  .tta-cta:focus-visible {
    outline: 3px solid var(--color-i2i-navy);
    outline-offset: 3px;
  }

  @media (min-width: 960px) {
    .tta-lede { margin: -3rem -2rem 3rem; }
  }
</style>
```

- [ ] **Step 6: Add the redirect**

In `netlify.toml`, after the `[images]` block, add:

```toml
# /grant-opportunities/ merged into /training-and-technical-assistance/ in v3
# (docs/v3 annotations: "Consider combining this section with Grant
# Opportunities"). 301 so the retired URL keeps its search equity.
[[redirects]]
  from = "/grant-opportunities/*"
  to = "/training-and-technical-assistance/"
  status = 301
  force = true
```

- [ ] **Step 7: Update the nav**

In `astro/src/lib/navConfig.ts`, replace the two separate children (lines 38-43) with one entry:

```ts
      {
        title: 'Training & Technical Assistance',
        link: '/training-and-technical-assistance/',
      },
```

Delete the `{ title: 'Grant Opportunities', link: '/grant-opportunities/' }` line.

- [ ] **Step 8: Run the e2e test to verify it passes**

Run: `cd astro && pnpm build && pnpm test:e2e tests/e2e/v3-pages.test.ts`
Expected: PASS, 3 tests. (The redirect test requires `netlify dev` or a deploy; if `astro preview` does not honor `netlify.toml` redirects, mark that one `test.skip` with a comment pointing at Task 8's branch-deploy verification, and confirm it on the live branch URL instead.)

- [ ] **Step 9: Commit**

```bash
git add astro/src/pages/training-and-technical-assistance.astro \
        "astro/src/pages/[...slug].astro" astro/src/lib/navConfig.ts \
        astro/tests/e2e/v3-pages.test.ts netlify.toml
git commit -m "feat(v3): merge Grant Opportunities into Training & Technical Assistance"
```

---

## Task 4: PARLOR process component

Replaces both SVG variants with CSS. The S-curve variant in the comp cannot reflow below ~900px; the stacked variant is the approved design and needs no asset at all.

**Files:**
- Create: `astro/src/components/ParlorProcess.astro`
- Modify: `astro/src/pages/program-approach.astro`
- Modify: `astro/tests/e2e/v3-pages.test.ts`

**Interfaces:**
- Consumes: `Card.astro`, `Section.astro` from Task 2.
- Produces: `<ParlorProcess />` — no props. Task 5 does not use it; only `/program-approach/` does.

- [ ] **Step 1: Add the failing e2e test**

Append to `astro/tests/e2e/v3-pages.test.ts`:

```ts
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
```

- [ ] **Step 2: Run it to verify it fails**

Run: `cd astro && pnpm build && pnpm test:e2e tests/e2e/v3-pages.test.ts`
Expected: FAIL — `.parlor__step` resolves to 0 elements.

- [ ] **Step 3: Write the component**

Create `astro/src/components/ParlorProcess.astro`:

```astro
---
// The PARLOR Process, as the stacked-spine variant from
// docs/v3/assets/Overview.svg. Pure CSS: the comp's alternative S-curve
// treatment is a fixed-geometry drawing that cannot reflow on mobile, and this
// version needs no shipped asset at all.
//
// Semantically an <ol> — PARLOR is a sequence, and the letters spell the
// acronym in order.
const steps = [
  { letter: 'P', name: 'Planning', detail: 'Mission, Vision, and Strategic Plan Development' },
  { letter: 'A', name: 'Administration', detail: 'Board and Executive Staff Establishment' },
  { letter: 'R', name: 'Resources', detail: 'Proven Fiscal Management and Financial Standards' },
  { letter: 'L', name: 'Learning', detail: 'Human Capital / Staff Needs Assessment' },
  { letter: 'O', name: 'Optimization', detail: 'Protocols for Effectiveness and Program Outcomes' },
  { letter: 'R', name: 'Relationships', detail: 'Expansion of External Networks and Partnerships' },
];
---

<ol class="parlor">
  {steps.map((s) => (
    <li class="parlor__step">
      {/* Decorative: the letter restates the step name's initial. */}
      <span class="parlor__letter" aria-hidden="true">{s.letter}</span>
      <div class="parlor__text">
        <h3 class="parlor__name">{s.name}</h3>
        <p class="parlor__detail">{s.detail}</p>
      </div>
    </li>
  ))}
</ol>

<style>
  .parlor {
    list-style: none;
    margin: 2rem auto 0;
    padding: 0 0 0 1.75rem;
    max-width: 52rem;
    position: relative;
  }

  /* The orange spine. Decorative, so it is a pseudo-element with no
   * accessible presence. */
  .parlor::before {
    content: '';
    position: absolute;
    left: 1.75rem;
    top: 1.5rem;
    bottom: 1.5rem;
    width: 14px;
    border-radius: 7px;
    background: var(--color-i2i-orange);
  }

  .parlor__step {
    position: relative;
    display: flex;
    align-items: center;
    gap: 1rem;
    margin-bottom: 1.25rem;
  }

  .parlor__letter {
    flex: 0 0 auto;
    width: 3.25rem;
    height: 3.25rem;
    border-radius: 50%;
    display: grid;
    place-items: center;
    background: var(--color-i2i-navy);
    color: #fff; /* 15.3:1 */
    font-weight: 700;
    font-size: 1.4rem;
    position: relative;
    z-index: 1;
    margin-left: -1.75rem;
  }

  .parlor__text {
    background: var(--color-i2i-pastel);
    border-radius: 999px;
    padding: 0.85rem 1.5rem;
    flex: 1 1 auto;
    min-width: 0;
  }

  /* Navy on pastel = 11.72:1. */
  .parlor__name {
    color: var(--color-i2i-navy);
    font-size: 1.05rem;
    font-weight: 700;
    text-transform: uppercase;
    line-height: 1.5;
    margin: 0;
  }

  .parlor__detail {
    color: var(--color-i2i-ink);
    line-height: 1.6;
    margin: 0.15rem 0 0;
  }

  @media (min-width: 960px) {
    .parlor__text { padding: 1rem 2rem; }
    .parlor__name { font-size: 1.2rem; }
  }
</style>
```

- [ ] **Step 4: Wire it into the page**

In `astro/src/pages/program-approach.astro`, replace the existing approach-diagram markup with the component. Keep the page's existing `BaseLayout` wrapper and frontmatter; change the body to:

```astro
<Section title="The PARLOR Process">
  <Card rail="orange">
    <p>
      The PARLOR Process is an evidence-informed approach used as the primary
      base of all i2i training. The process is designed to address the
      <strong>comprehensive needs</strong> of organizations
      <strong>through addressing specific needs</strong> to strengthen the
      organization's infrastructure.
    </p>
  </Card>
  <ParlorProcess />
</Section>
```

Add the three imports to the frontmatter: `Section`, `Card`, `ParlorProcess`.

- [ ] **Step 5: Run the e2e test to verify it passes**

Run: `cd astro && pnpm build && pnpm test:e2e tests/e2e/v3-pages.test.ts`
Expected: PASS, 6 tests.

- [ ] **Step 6: Commit**

```bash
git add astro/src/components/ParlorProcess.astro astro/src/pages/program-approach.astro \
        astro/tests/e2e/v3-pages.test.ts
git commit -m "feat(v3): replace PARLOR SVG with responsive CSS component"
```

---

## Task 5: Home page splash and Directory

Two halves of the same page, both governed by one principle: **text is text, images are images.**

**The splash.** The comp redesigns it — logo in a ring, "INSTITUTE to INNOVATE", and the tagline "Capacity. Equity. Grassroots. Community." with orange periods, over a photograph of a group meeting, closed by a navy rule. Build it from three real parts: the photo as an `<img>`, the logo as an `<img>`, and both text lines as live HTML.

Do **not** ship `docs/v3/assets/Home Page.svg` for this. It is 4.5 MB with every glyph outlined to a path, and it would replace one baked-text raster with a much larger baked-text vector. Note that the *current* `splash.png` has the same flaw for the same reason — 704 KB with "CAPACITY", "EQUITY", "GRASSROOTS", "COMMUNITY", and "INSTITUTE 2 INNOVATE" flattened into the pixels, invisible to search and to screen readers, and unable to reflow when the image scales down on a 375px viewport. Rebuilding from parts fixes a defect that predates v3:

- the wordmark and tagline become selectable, translatable, and announced;
- the type reflows at small viewports instead of shrinking to unreadable;
- the photo alone compresses far smaller than photo-plus-baked-text, because sharp letterforms are what defeat lossy compression;
- the LCP element becomes a plain photograph that Astro can serve as responsive WebP.

**The Directory.** Today each of the four cards is topped by a remote iStock photo pulled from Strapi via `CmsImage` with `loading="lazy"` (`index.astro:19-46`). The comp replaces those with a small icon in a pale disc and lets the text carry the card — **deleting four remote image requests** and removing the homepage's only runtime dependency on the Strapi image origin.

The comp's pale-orange wave field behind the Directory is decorative vector shape, not photography. It ships as a CSS gradient at zero bytes and zero requests. Do not export it from the SVG.

**Files:**
- Create: `astro/src/components/HomeSplash.astro`
- Create: `astro/src/components/DirectoryIcon.astro`
- Add: `astro/src/assets/splash-photo.jpg` (the background photograph, no text baked in)
- Modify: `astro/src/pages/index.astro`
- Modify: `astro/tests/e2e/v3-pages.test.ts`

**Interfaces:**
- Consumes: `Card.astro` from Task 2.
- Produces: `<HomeSplash />` — no props.
- Produces: `<DirectoryIcon name="book" | "people" | "folder" | "envelope" />` — decorative inline SVG glyph, `aria-hidden`, sized in `em` so it tracks the card's font size.

**Asset prerequisite:** this task needs the splash photograph as a clean image with no text on it. Source it either from the original stock photo behind the current `splash.png`, or by exporting just the raster layer from `docs/v3/assets/Home Page.svg` — its 10 embedded base64 images include the comp's meeting photo. Extract with:

```bash
cd /Volumes/satechi/webdev/icjia-i2i-v2-2024/docs/v3/assets
node --input-type=module -e "import fs from 'node:fs'; \
  const svg = fs.readFileSync('Home Page.svg','utf8'); \
  const rx = /data:image\/(png|jpeg);base64,([A-Za-z0-9+/=]+)/g; let m, i = 0; \
  while ((m = rx.exec(svg)) !== null) { \
    fs.writeFileSync(\`/tmp/splash-embed-\${i}.\${m[1] === 'jpeg' ? 'jpg' : 'png'}\`, Buffer.from(m[2],'base64')); \
    i++; } \
  console.log(i + ' images extracted to /tmp/');"
```

Pick the meeting photograph from the extracted set, and save it to `astro/src/assets/splash-photo.jpg`. Astro's `<Image>` handles WebP conversion and responsive variants at build time, so no manual optimization is needed.

- [ ] **Step 1: Add the failing e2e test**

Append to `astro/tests/e2e/v3-pages.test.ts`:

```ts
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
    // asserts the perf win holds: no <img> inside any directory card, and no
    // request to the Strapi image origin from the homepage.
    await expect(page.locator('.directory__card img')).toHaveCount(0);
  });

  test('keeps the splash photo as an eager, high-priority LCP image', async ({ page }) => {
    await page.goto('/');
    const splash = page.locator('img.splash__photo');
    await expect(splash).toHaveAttribute('loading', 'eager');
    await expect(splash).toHaveAttribute('fetchpriority', 'high');
  });
});

test.describe('v3 home splash', () => {
  test('renders the wordmark and tagline as real text, not baked pixels', async ({ page }) => {
    await page.goto('/');
    // The pre-v3 splash.png had all of this flattened into the raster.
    await expect(page.getByRole('heading', { name: /institute to innovate/i })).toBeVisible();
    for (const word of ['Capacity', 'Equity', 'Grassroots', 'Community']) {
      await expect(page.getByText(word, { exact: false }).first()).toBeVisible();
    }
  });

  test('the tagline is selectable text in the DOM', async ({ page }) => {
    await page.goto('/');
    const text = await page.locator('.splash__tagline').innerText();
    expect(text).toMatch(/Capacity.*Equity.*Grassroots.*Community/s);
  });

  test('the splash photo is decorative and carries an empty alt', async ({ page }) => {
    await page.goto('/');
    // All meaning is now in the adjacent live text, so the photo repeating it
    // would be noise for a screen reader.
    await expect(page.locator('img.splash__photo')).toHaveAttribute('alt', '');
  });

  test('the wordmark does not shrink below 375px', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 800 });
    await page.goto('/');
    const size = await page
      .locator('.splash__wordmark')
      .evaluate((el) => parseFloat(getComputedStyle(el).fontSize));
    expect(size).toBeGreaterThanOrEqual(20);
  });

  test('marks the directory icons decorative', async ({ page }) => {
    await page.goto('/');
    // The icons restate the card heading; announcing them duplicates the label.
    await expect(page.locator('.directory__icon').first()).toHaveAttribute('aria-hidden', 'true');
  });
});
```

- [ ] **Step 2: Run it to verify it fails**

Run: `cd astro && pnpm build && pnpm test:e2e tests/e2e/v3-pages.test.ts`
Expected: FAIL — `.directory__card` resolves to 0 elements.

- [ ] **Step 3: Write the splash component**

Create `astro/src/components/HomeSplash.astro`:

```astro
---
// The v3 splash, per docs/v3/assets/Home Page.svg — but assembled from a
// photograph, a logo, and live text rather than shipped as one flattened
// image. The pre-v3 splash.png baked the wordmark and tagline into the raster;
// this makes them selectable, translatable, announced by screen readers, and
// able to reflow instead of shrink.
import { Image } from 'astro:assets';
import splashPhoto from '~/assets/splash-photo.jpg';
import logo from '~/assets/i2iSmallFB.png';

const tagline = ['Capacity', 'Equity', 'Grassroots', 'Community'];
---

<section class="splash">
  {/* Decorative: every word in this section is live text below. */}
  <Image
    class="splash__photo"
    src={splashPhoto}
    alt=""
    widths={[640, 960, 1366, 1920]}
    sizes="100vw"
    loading="eager"
    fetchpriority="high"
    decoding="sync"
  />

  <div class="splash__content">
    <Image class="splash__logo" src={logo} alt="i2i" width={150} height={150} loading="eager" />
    <h1 class="splash__wordmark">Institute <span class="splash__to">to</span> Innovate</h1>
    <p class="splash__tagline">
      {tagline.map((word) => (
        <span class="splash__word">{word}<span class="splash__dot" aria-hidden="true">.</span></span>
      ))}
    </p>
  </div>
</section>

<style>
  .splash {
    position: relative;
    isolation: isolate;
    border-bottom: 6px solid var(--color-i2i-navy);
    display: grid;
    place-items: center;
    min-height: 60vh;
    padding: 2.5rem 1rem;
  }

  /* The photo fills the section behind the content. It stays a real <img>
   * (not a CSS background) so it is preload-discoverable and can carry
   * srcset — it is this page's LCP element.
   *
   * :global() is required. Astro's scoped styles do not reach the <img> that
   * <Image> renders, exactly as index.astro:165 already documents for
   * <CmsImage>. Without it these rules silently do nothing and the photo
   * renders inline at intrinsic size. */
  .splash :global(.splash__photo) {
    position: absolute;
    inset: 0;
    z-index: -2;
    width: 100%;
    height: 100%;
    object-fit: cover;
  }

  /* Scrim. The comp washes the photo out heavily behind the text; this both
   * matches it and guarantees the text contrast below is met against a real
   * surface rather than against whatever pixels happen to be underneath. */
  .splash::before {
    content: '';
    position: absolute;
    inset: 0;
    z-index: -1;
    background: rgba(253, 246, 236, 0.88);
  }

  .splash__content { text-align: center; max-width: 46rem; }

  /* :global() for the same reason as .splash__photo above. */
  .splash :global(.splash__logo) {
    width: clamp(6rem, 18vw, 9.5rem);
    height: auto;
    margin: 0 auto 1rem;
  }

  /* Navy on the scrimmed cream ground clears 12:1. Floor of 1.5rem keeps the
   * wordmark legible at 375px instead of scaling into nothing the way the
   * baked-text PNG did. */
  .splash__wordmark {
    color: var(--color-i2i-navy);
    font-size: clamp(1.5rem, 6vw, 3.25rem);
    font-weight: 900;
    letter-spacing: 0.01em;
    text-transform: uppercase;
    line-height: 1.2;
    margin: 0 0 0.5rem;
  }

  .splash__to { text-transform: lowercase; font-weight: 700; }

  .splash__tagline {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 0 0.6rem;
    color: var(--color-i2i-navy);
    font-size: clamp(0.95rem, 2.8vw, 1.5rem);
    line-height: 1.6;
    margin: 0;
  }

  /* Orange is decoration only — the period, never the word. #fea517 on this
   * ground is 1.9:1 and would fail as text. */
  .splash__dot { color: var(--color-i2i-orange); font-weight: 900; }

  @media (min-width: 960px) {
    .splash { min-height: 70vh; }
  }
</style>
```

- [ ] **Step 4: Write the icon component**

Create `astro/src/components/DirectoryIcon.astro`. These are hand-authored inline SVGs, not extracted from the comp — the comp's glyphs are outlined paths buried in a 4.5 MB file, and redrawing them at this size is faster than extracting and cheaper than any icon package.

```astro
---
// Decorative glyphs for the homepage Directory cards. Inline SVG so they cost
// no extra request; `em` sizing so they track the card's font size; stroke
// uses currentColor so the caller controls the hue.
interface Props {
  name: 'book' | 'people' | 'folder' | 'envelope';
}
const { name } = Astro.props;

const paths: Record<Props['name'], string> = {
  book: 'M3 5.5A1.5 1.5 0 0 1 4.5 4H10a2 2 0 0 1 2 2v13a2 2 0 0 0-2-2H4.5A1.5 1.5 0 0 1 3 15.5zM21 5.5A1.5 1.5 0 0 0 19.5 4H14a2 2 0 0 0-2 2v13a2 2 0 0 1 2-2h5.5a1.5 1.5 0 0 0 1.5-1.5z',
  people: 'M9 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM3 20a6 6 0 0 1 12 0M17 11a3 3 0 1 0 0-6M17.5 14A5.5 5.5 0 0 1 22 20',
  folder: 'M3 7a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.6.8l1 1.4a2 2 0 0 0 1.6.8H19a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z',
  envelope: 'M3 7a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2zM3.5 7.5l8.5 6 8.5-6',
};
---

<svg
  class="directory__icon"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="1.75"
  stroke-linecap="round"
  stroke-linejoin="round"
  aria-hidden="true"
  focusable="false"
><path d={paths[name]} /></svg>

<style>
  .directory__icon {
    width: 1.6em;
    height: 1.6em;
    flex: 0 0 auto;
  }
</style>
```

- [ ] **Step 5: Rebuild the page body**

In `astro/src/pages/index.astro`:

1. Replace the `<Image>` splash block at :64-80 with `<HomeSplash />`, and drop the now-unused `import splash from '~/assets/splash.png'` at :10. Leave `splash.png` on disk for now — Task 8 confirms nothing else references it before deletion.
2. Replace the Directory section (the `<section class="pt-0 pb-12" style="background-color: #f5e7de; ...">` block at :83 and the `CmsImage` cards inside it) with the markup below.
3. Delete the four `img:` entries from the card data array at :19-46 — those remote iStock URLs are no longer referenced. If `CmsImage` becomes unused in this file, drop its import too.

Copy is transcribed from `docs/v3/assets/Home Page.svg`:

```astro
---
// ...existing frontmatter imports...
import HomeSplash from '~/components/HomeSplash.astro';
import Card from '~/components/Card.astro';
import DirectoryIcon from '~/components/DirectoryIcon.astro';

const directory = [
  { title: 'Overview & History', href: '/program-overview/', cta: 'Start Learning',
    blurb: "Learn how i2i supports new and emerging localized ‘grassroots’ community organizations.",
    icon: 'book' as const, rail: 'orange' as const },
  { title: 'The i2i Cohorts', href: '/cohorts/', cta: 'Check It Out',
    blurb: "Read about the community organizations that have participated in i2i’s capacity training program.",
    icon: 'people' as const, rail: 'pastel' as const },
  { title: 'Resources', href: '/resources/', cta: 'Get Ahead',
    blurb: 'Discover information and opportunities that will help your organization thrive.',
    icon: 'folder' as const, rail: 'navy' as const },
  { title: 'Contact Us', href: '/contact/', cta: 'Let’s Hear It',
    blurb: 'Reach out to us with any questions or subscribe to our newsletter!',
    icon: 'envelope' as const, rail: 'navy' as const },
];
---

<section class="directory">
  <h2 class="directory__title">Directory</h2>
  <p class="directory__lede">
    Explore our resources and programs to learn, connect, and get involved.
  </p>
  <div class="directory__grid">
    {directory.map((d) => (
      <div class="directory__card">
        <Card rail={d.rail}>
          <div class="directory__head">
            <span class="directory__disc"><DirectoryIcon name={d.icon} /></span>
            <h3 class="directory__card-title">{d.title}</h3>
          </div>
          <p>{d.blurb}</p>
          <a class="directory__cta" href={d.href}>{d.cta} <span aria-hidden="true">→</span></a>
        </Card>
      </div>
    ))}
  </div>
</section>

<style>
  /* The comp's pale-orange wave field. Decorative vector shape, so it ships as
   * a gradient: no request, no bytes, no LCP cost. Deliberately NOT a
   * background-image — a CSS background is discovered only after the CSSOM
   * builds, so it cannot be preloaded and would compete with the splash <img>
   * that is this page's LCP element. */
  .directory {
    background:
      radial-gradient(120% 65% at 12% 0%, var(--color-i2i-pastel) 0%, transparent 55%),
      radial-gradient(90% 55% at 95% 42%, rgba(254, 165, 23, 0.22) 0%, transparent 60%),
      var(--color-i2i-cream);
    padding: 3rem 1rem;
  }

  .directory__title {
    color: var(--color-i2i-navy);
    font-size: clamp(2rem, 6vw, 3rem);
    font-weight: 700;
    text-align: center;
    line-height: 1.3;
    margin: 0 auto 0.5rem;
    padding-bottom: 0.5rem;
    border-bottom: 4px solid var(--color-i2i-orange);
    width: fit-content;
  }

  .directory__lede {
    text-align: center;
    color: var(--color-i2i-ink);
    line-height: 1.6;
    margin: 0 0 2.5rem;
  }

  /* Mobile-first: one column, widening to two at the md breakpoint. */
  .directory__grid {
    display: grid;
    grid-template-columns: 1fr;
    gap: 1.75rem;
    max-width: 62rem;
    margin: 0 auto;
  }

  @media (min-width: 960px) {
    .directory__grid { grid-template-columns: repeat(2, 1fr); }
  }

  /* Icon + heading row, replacing the photo that used to top each card. */
  .directory__head {
    display: flex;
    align-items: center;
    gap: 0.85rem;
    margin-bottom: 0.75rem;
  }

  /* Pale disc behind the glyph, per the comp. Navy glyph on pastel = 11.72:1,
   * comfortably past the 3:1 that WCAG 1.4.11 asks of meaningful graphics —
   * though these are aria-hidden decoration, so it is belt-and-braces. */
  .directory__disc {
    display: grid;
    place-items: center;
    flex: 0 0 auto;
    width: 3rem;
    height: 3rem;
    border-radius: 50%;
    background: var(--color-i2i-pastel);
    color: var(--color-i2i-navy);
  }

  .directory__card-title {
    color: var(--color-i2i-navy);
    font-size: clamp(1.15rem, 2.5vw, 1.5rem);
    font-weight: 700;
    line-height: 1.3;
    margin: 0;
    padding-bottom: 0.35rem;
    border-bottom: 3px solid var(--color-i2i-orange);
  }

  /* White on navy = 15.3:1. */
  .directory__cta {
    display: inline-block;
    margin-top: 1rem;
    padding: 0.7rem 1.5rem;
    border-radius: 999px;
    background: var(--color-i2i-navy);
    color: #fff;
    font-weight: 700;
    text-decoration: none;
  }

  .directory__cta:focus-visible {
    outline: 3px solid var(--color-i2i-orange);
    outline-offset: 3px;
  }
</style>
```

Note the card title is rendered here rather than via `Card`'s `title` prop, because the comp puts the icon disc and the heading on one row.

- [ ] **Step 6: Run the e2e tests to verify they pass**

Run: `cd astro && pnpm build && pnpm test:e2e tests/e2e/v3-pages.test.ts`
Expected: PASS, 14 tests (3 from Task 3, 3 from Task 4, 8 added here).

- [ ] **Step 7: Confirm the four remote image requests are gone**

Run: `cd astro && grep -c "i2i.icjia-api.cloud/uploads" dist/index.html`
Expected: `0`. Before this task the homepage referenced four `small_i_Stock_*` / `i_Stock_*` uploads; none should remain.

- [ ] **Step 8: Confirm the splash text is in the HTML, not in an image**

Run: `cd astro && grep -o "Institute to Innovate\|Capacity\|Grassroots" dist/index.html | sort -u`
Expected: all three strings present as markup. Before this task they existed only as pixels inside `splash.png`.

- [ ] **Step 9: Compare the homepage image payload before and after**

```bash
cd astro && du -ch dist/_astro/*.webp dist/_astro/*.png 2>/dev/null | tail -1
```

Record the number. The splash photograph without baked-in text should compress substantially smaller than the 704 KB `splash.png` it replaces, and four remote iStock fetches are gone entirely. If the total went *up*, the extracted photo is likely oversized — check its intrinsic dimensions before proceeding.

- [ ] **Step 10: Commit**

```bash
git add astro/src/pages/index.astro astro/src/components/HomeSplash.astro \
        astro/src/components/DirectoryIcon.astro astro/src/assets/splash-photo.jpg \
        astro/tests/e2e/v3-pages.test.ts
git commit -m "feat(v3): rebuild home splash and Directory with live text, drop baked-text raster"
```

---

## Task 6: Overview page rebuild

**Files:**
- Modify: `astro/src/pages/program-overview.astro`
- Modify: `astro/tests/e2e/v3-pages.test.ts`

**Interfaces:**
- Consumes: `Section.astro`, `Card.astro` from Task 2.

- [ ] **Step 1: Add the failing e2e test**

Append to `astro/tests/e2e/v3-pages.test.ts`:

```ts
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
```

- [ ] **Step 2: Run it to verify it fails**

Run: `cd astro && pnpm build && pnpm test:e2e tests/e2e/v3-pages.test.ts`
Expected: FAIL — the "What exactly is capacity building?" heading does not exist.

- [ ] **Step 3: Rebuild the page body**

In `astro/src/pages/program-overview.astro`, keep the existing `BaseLayout` wrapper and frontmatter, add `Section` / `Card` imports, and replace the body. All copy is transcribed from `docs/v3/assets/Overview.svg` — it is existing site content, re-chunked. Per the annotations, the page title changes to "i2i Overview" and the National Council of Nonprofits passage stays but moves into its own card.

```astro
---
// ...existing imports...
import Section from '~/components/Section.astro';
import Card from '~/components/Card.astro';

const cbExamples = [
  'Leadership development',
  'Financial Management',
  'Technology Improvements',
  'Strategic Planning',
];

const cbServices = [
  'Vision and Impact',
  'Governance and leadership',
  'Program Delivery',
  'Resource Generation',
  'Internal Operations and Management',
  'Evaluation and learning',
  'Strategic Management',
];

const qualifications = [
  'Has an established presence as a grassroots organization (budget under $2 million)',
  'Serves an average of 100+ individuals in the last 3 years',
  'Exhibits a dedication to serve the community and reduce violence',
  'Demonstrates a commitment to participating in the 18-month program requirement',
];

const applicationSteps = [
  'Complete a Request for Information (RFI) on the i2i website.',
  'Attend the i2i orientation to learn more about the program structure, requirements, timeline, and expectations.',
  'Meet with an i2i coach to further assess capacity-building needs.',
  'i2i matches each organization with coaches who can provide support aligned with its goals and needs.',
  'Once matched with a coach, the organization officially becomes part of the cohort and begins the training process.',
];
---

<Section title="i2i Overview">
  <div class="ov-grid">
    <Card title="Welcome to Institute to Innovate (i2i)" rail="orange">
      <p>
        i2i, an initiative launched by the Illinois Criminal Justice Information
        Authority (ICJIA), is an innovative <strong>capacity-building hub</strong>
        that empowers statewide community-based organizations by providing tailored
        support to <strong>strengthen infrastructure, increase sustainability, and
        address critical capacity needs</strong>.
      </p>
    </Card>

    <Card title="What exactly is capacity building?" tone="orange">
      <p>
        Capacity building is the intentional process of <strong>developing and
        strengthening the skills, systems, processes, and resources</strong> an
        organization needs to operate effectively and sustainably.
      </p>
      <p>
        <strong>i2i is dedicated to providing support to "grassroots" organizations
        and community groups by strengthening their capacity.</strong>
      </p>
    </Card>

    <Card tone="navy">
      <blockquote class="ov-quote">
        <p>
          "Our commitment to public safety starts with an ongoing investment in you,
          ensuring lasting impact."
        </p>
        <footer>&ndash; Delrice Adams, ICJIA Executive Director</footer>
      </blockquote>
    </Card>

    <Card rail="pastel">
      <div class="ov-lists">
        <div>
          <h3 class="ov-list-head">Examples of Capacity Building</h3>
          <ul>{cbExamples.map((x) => <li>{x}</li>)}</ul>
        </div>
        <div>
          <h3 class="ov-list-head">i2i Capacity Building Services</h3>
          <ul>{cbServices.map((x) => <li>{x}</li>)}</ul>
        </div>
      </div>
    </Card>

    <Card title="An Inclusive Cohort Approach" rail="orange">
      <p>
        i2i welcomes cohort members, including <strong>local organizations interested
        in funding from the state of Illinois and current grantees facing capacity
        constraints.</strong> Our commitment lies in fostering an inclusive environment,
        ensuring that organizations at various stages of development benefit from our
        expertise. Drawing from the wisdom of the National Council of Nonprofits,
        <strong>we define nonprofit capacity building as more than a one-time effort;
        it's a continuous improvement strategy.</strong> This strategic approach serves
        as the key to bringing a nonprofit to the next level of operational, programmatic,
        financial, and organizational maturity, enabling more effective and efficient
        advancement of their mission into the future.
      </p>
    </Card>

    <Card title="Program Structure" rail="orange">
      <div class="ov-phases">
        <div>
          <h4 class="ov-phase-head">Phase One: Institute Program (6 months)</h4>
          <ul>
            <li>Biweekly 3-hour capacity building workshops</li>
            <li>One-on-one coaching</li>
          </ul>
        </div>
        <div>
          <h4 class="ov-phase-head">Phase Two: Assisted Implementation (12 months)</h4>
          <ul>
            <li>Continued one-on-one coaching</li>
            <li>Monthly workshops tailored to specific needs</li>
          </ul>
        </div>
      </div>
    </Card>

    <Card title="How do I know if I qualify for i2i support?" rail="orange">
      <p><strong>If your organization&hellip;</strong></p>
      <ul class="ov-checklist">
        {qualifications.map((q) => <li>{q}</li>)}
      </ul>
      <p><strong>&hellip;you qualify for participation in the i2i cohort training process.</strong></p>
    </Card>

    <Card title="Application Process" tone="navy">
      <ol class="app-process">
        {applicationSteps.map((s) => <li class="app-process__step">{s}</li>)}
      </ol>
    </Card>
  </div>
</Section>

<style>
  .ov-grid {
    display: grid;
    grid-template-columns: 1fr;
    gap: 1.75rem;
    max-width: 62rem;
    margin: 0 auto;
  }

  .ov-lists, .ov-phases {
    display: grid;
    grid-template-columns: 1fr;
    gap: 1.5rem;
  }

  @media (min-width: 960px) {
    .ov-lists, .ov-phases { grid-template-columns: repeat(2, 1fr); }
  }

  .ov-list-head, .ov-phase-head {
    color: var(--color-i2i-navy);
    font-weight: 700;
    line-height: 1.5;
    margin: 0 0 0.5rem;
  }

  .ov-quote { margin: 0; }
  .ov-quote p { font-size: 1.15rem; font-weight: 700; line-height: 1.6; margin: 0 0 0.75rem; }
  .ov-quote footer { font-style: italic; line-height: 1.6; }

  .ov-checklist { list-style: none; padding-left: 0; }
  .ov-checklist li {
    position: relative;
    padding-left: 2rem;
    margin-bottom: 0.75rem;
    line-height: 1.6;
  }
  /* Decorative check glyph — the list semantics already convey membership. */
  .ov-checklist li::before {
    content: '✓';
    position: absolute;
    left: 0;
    color: var(--color-i2i-navy);
    font-weight: 700;
  }

  .app-process { padding-left: 1.25rem; }
  .app-process__step { line-height: 1.6; margin-bottom: 0.85rem; }
</style>
```

Note: the checkmark uses navy, not orange — an orange `✓` on the navy card would be 3.9:1 and on white would be 1.98:1.

- [ ] **Step 4: Run the e2e test to verify it passes**

Run: `cd astro && pnpm build && pnpm test:e2e tests/e2e/v3-pages.test.ts`
Expected: PASS, 18 tests.

- [ ] **Step 5: Commit**

```bash
git add astro/src/pages/program-overview.astro astro/tests/e2e/v3-pages.test.ts
git commit -m "feat(v3): rebuild Overview as card-based sections"
```

---

## Task 7: Navigation renames

Pure label changes — every URL in this task is unchanged, so no redirects are needed.

**Files:**
- Modify: `astro/src/lib/navConfig.ts`

- [ ] **Step 1: Apply the renames from the annotations**

In `astro/src/lib/navConfig.ts`, apply exactly these label changes. Leave every `link` value alone.

| Current label | v3 label | Location |
|---|---|---|
| `Special Announcements` | `Announcements` | `navMenu` child, `footerMenu` |
| `2023 Inaugural cohort` | `The i2i Cohorts` | `navMenu` child |
| `2023 I2I Graduation` | `Cohort Graduations` | `navMenu` child |
| `Inaugural Cohort` | `The i2i Cohorts` | `footerMenu` |
| `Program Overview` | `i2i Overview` | `footerMenu` |

- [ ] **Step 2: Update the page titles to match**

Set the `title` prop on each `BaseLayout` to the new label:
- `src/pages/program-overview.astro` → `i2i Overview`
- `src/pages/program-approach.astro` → `The PARLOR Process`

- [ ] **Step 3: Verify no dead internal links**

Run: `cd astro && pnpm build && pnpm check:links:internal`
Expected: no broken internal links. (Labels changed; hrefs did not.)

- [ ] **Step 4: Commit**

```bash
git add astro/src/lib/navConfig.ts astro/src/pages/program-overview.astro \
        astro/src/pages/program-approach.astro
git commit -m "feat(v3): apply annotation nav and page-title renames"
```

---

## Task 8: Full verification gate

Nothing in this plan is done until this task passes. The repo already carries every tool needed.

**Files:**
- None modified unless a check fails.

- [ ] **Step 1: Unit tests**

Run: `cd astro && pnpm test`
Expected: all suites pass, including `contrast.test.ts` and `palette.test.ts`.

- [ ] **Step 2: Full e2e suite**

Run: `cd astro && pnpm build && pnpm test:e2e`
Expected: `navigation.test.ts`, `search.test.ts`, and `v3-pages.test.ts` all pass. `navigation.test.ts` may assert old nav labels — if it fails on a renamed label, update the test to the v3 label; that is an intended change, not a regression.

- [ ] **Step 3: Accessibility audit**

Run: `cd astro && pnpm audit:axe`
Expected: zero violations. Any contrast violation here means a token pairing escaped Task 1's guard — fix the CSS, do not suppress the rule.

- [ ] **Step 4: Line-height audit**

Run: `cd astro && pnpm audit:lineheight`
Expected: zero sub-1.5 paragraph line-heights (WCAG 1.4.8, the subject of commit `349162d`).

- [ ] **Step 5: Lighthouse**

Run: `cd astro && pnpm audit:lh`
Expected: mobile Performance ≥ 95 and Accessibility 100 on `/`, `/program-overview/`, `/program-approach/`, and `/training-and-technical-assistance/`. The pre-v3 baseline is 99 mobile Performance — investigate any drop before merging.

- [ ] **Step 6: Link check**

Run: `cd astro && pnpm check:links`
Expected: no broken links, internal or external.

- [ ] **Step 7: Regenerate CSP script hashes if the build emitted new inline scripts**

`netlify.toml` allow-lists inline scripts by SHA-256 hash rather than using `'unsafe-inline'`. Nothing in this plan adds a client script, so the existing three hashes should still cover every page — but Astro re-bundles on upgrade, so verify rather than assume.

Run the hash recipe documented in `netlify.toml` against a rebuilt page:

```bash
cd astro && node --input-type=module -e "import fs from 'node:fs'; \
  import c from 'node:crypto'; \
  const rx = /<script(?: type=\"module\")?>([\s\S]*?)<\/script>/g; \
  const html = fs.readFileSync(process.argv[1], 'utf8'); \
  let m; while ((m = rx.exec(html)) !== null) console.log( \
    'sha256-' + c.createHash('sha256').update(m[1],'utf8').digest('base64')); \
" dist/training-and-technical-assistance/index.html
```

Every hash printed must already appear in all three CSP blocks in `netlify.toml` (`[[headers]]`, `[[context.deploy-preview.headers]]`, `[[context.branch-deploy.headers]]`). Add any that do not — to **all three**.

- [ ] **Step 8: Remove the orphaned baked-text splash**

Task 5 replaced `splash.png` with a photograph plus live text, but left the file on disk.

Run: `cd astro && grep -rn "splash.png" src/ && echo "STILL REFERENCED"`
Expected: no matches. If nothing references it:

```bash
cd astro && git rm src/assets/splash.png
```

That reclaims 704 KB from the repo and removes the last baked-text image on the homepage.

- [ ] **Step 9: Push and verify the branch deploy**

```bash
git push origin v3
```

Then on the `v3--<site>.netlify.app` URL, confirm by hand:
1. `/grant-opportunities/` 301s to `/training-and-technical-assistance/` (the one assertion `astro preview` cannot make).
2. No CSP violations in the browser console on `/`, `/program-overview/`, `/program-approach/`, `/training-and-technical-assistance/`.
3. The pages render at 375px with no horizontal scroll.
4. The splash wordmark and tagline can be selected with the cursor and found with browser Find — the check that the baked-text raster is genuinely gone.

- [ ] **Step 10: Commit any fixes**

```bash
git add -A
git commit -m "fix(v3): resolve verification-gate findings"
git push origin v3
```

---

## Out of scope — follow-up plans

**Plan 2 — Forms (contact + Community Spotlight).** Blocked on you creating the `forms` content type in i2i Strapi. Design is settled: dual POST, mirroring `icjia-infonet-astro/src/pages/contact.astro` — a best-effort archive POST to `https://i2i.icjia-api.cloud/api/forms`, then the POST that gates the success state to `https://mail.icjia.cloud/internet/i2i`. Three things this plan already established:
- The `internet/i2i` mail route **already exists** (`icjia-nodemailer/app.js:111`, cc'ing andrea.gatewood@illinois.gov and webster.vital@illinois.gov) and is currently unused — i2i's `/contact/` page is only a `mailto:` link. The contact form is a client-side build with zero backend work.
- The Community Spotlight form needs a **new** route (`internet/i2i-spotlight`) added to `icjia-nodemailer/app.js`, with its own recipients. That repo auto-deploys on push to `master`.
- `netlify.toml`'s `connect-src` currently allows `'self' https://plausible.icjia.cloud https://i2i.icjia-api.cloud`. **`https://mail.icjia.cloud` must be added to all three CSP blocks** or the mail POST is blocked — `fetch()` is governed by `connect-src`, not `form-action`. The Strapi origin is already allowed.
- The InfoNet form is Alpine-based and cannot be ported verbatim; it needs a vanilla rewrite, which will emit a new inline script and therefore a new CSP hash in all three blocks.

**Plan 3 — Cohorts accordion.** Blocked on content: ~35 unique organizations across Cohorts II and III, needing a logo and URL each. Note for the data model — several orgs (A&L Youth and Family Services, And Rise Women Inc, Box United, Chicago Cultural Performing Arts & Media Alliance, House of Hope Foundation, Kidz Express) appear in **both** cohorts, so organizations must be first-class entities with a cohort-membership relation rather than a list nested under each cohort. ~35 logos is also a real performance risk on a site at 99 mobile; route them through the Netlify Image CDN, whose remote-image allowlist for the Strapi origin is already configured in `netlify.toml`.

**Also deferred, all content-blocked:** the Impact section (testimonials, UIC Evaluation findings), the 2026 NOFO announcement, Partner Spotlights, FAQ subsection, team photo/bio refresh, and graduation content for Cohorts 2–3.
