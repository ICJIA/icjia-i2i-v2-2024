# i2i v3 Documentation Portal Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Publish a public, unindexed, dark-only documentation portal at `/docs/` on the v3 preview that shows the three v3 reports as cards and opens each inside the portal — and never reaches the live site.

**Architecture:** A port of ICJIA/icjia-docs' plain-Node generator lives in `astro/docs-portal/`. `pnpm build` runs it before `astro build`: it validates `docs.json`, wraps each report's body in a dark shell, copies an allowlist of companion files, and writes everything to `astro/public/docs/` (gitignored), which Astro copies into `dist/` untouched. When Netlify's `CONTEXT` is `production` it deletes that folder and writes nothing.

**Tech Stack:** Node 22 (plain ESM `.mjs`, no new dependencies), plain CSS with self-hosted Public Sans + IBM Plex Mono, vitest 4 (unit), Playwright 1.58 (e2e), Astro 6.3 (host build), Netlify, pnpm 10.33.

**Spec:** `docs/superpowers/specs/2026-09-23-docs-portal-design.md`

## Global Constraints

- Branch `v3` only; never commit to `main`.
- Commit messages: Conventional Commits with the `(v3)` scope. **No `Co-Authored-By`, `Claude-Session`, or any AI attribution trailer** (the user's global rule).
- No `<script>` in anything the portal publishes; no JavaScript on any portal page.
- No new npm dependencies.
- Portal output only in `astro/public/docs/`, which must be gitignored.
- `CONTEXT=production` → the portal is removed and nothing is written.
- Every generated page carries `<meta name="robots" content="noindex, nofollow" />`; `robots.txt` is not changed.
- Publish an allowlist only: manifest pages + each page's `download` + `companions` + the portal's own assets. Never copy `docs/v3/` wholesale. `MERGE-CHECKLIST.md` must never be published.
- Fonts self-hosted (the site's CSP is `font-src 'self' data:`). No Google Fonts, no analytics.
- Each report's original filename is its output filename (its relative links depend on it).
- The progress report's card badge is its newest diary week label (`Week 8 · September 20–26, 2026`), never a day-level date of its own.
- Internal links keep trailing slashes (`/docs/`, `/docs/v3/`).
- Refinements of the spec adopted here: the spec's `lib.mjs` is split into `lib/dates.mjs`, `lib/transform.mjs`, `lib/manifest.mjs`, `lib/render.mjs`; a section's `source` is resolved relative to `docs.json` (so it is `../../docs/v3`); `site.image` is required (the portal home's `og:image`); cards are `<h2>` on a landing with no category headings so heading levels never skip; `astro/src/styles/global.css` gets `@source not "../../docs-portal";` so the portal's files never feed Tailwind; the `build.test.ts` exclusion lands with the generator (Task 7), the first moment `dist/docs/` exists.

**Shell variables used below:** `REPO=/Volumes/satechi/webdev/icjia-i2i-v2-2024` and `SCRATCH=/private/tmp/claude-501/-Volumes-satechi-webdev-icjia-i2i-v2-2024/9a498957-8883-4e8f-8ee7-fdc6cd59d79c/scratchpad`. Commands run from `$REPO/astro` unless a step says otherwise.

---

## File Structure

**Created**

| File | Responsibility |
|---|---|
| `astro/docs-portal/docs.json` | The manifest: site, the `v3` section, its three reports |
| `astro/docs-portal/build.mjs` | `generate()` — reads, validates, renders, copies, guards; CLI entry |
| `astro/docs-portal/lib/dates.mjs` | `formatDate()`, `latestWeek()` |
| `astro/docs-portal/lib/transform.mjs` | Report HTML transforms: body extraction, table wrapping, link repointing |
| `astro/docs-portal/lib/manifest.mjs` | `validateManifest()`, `PortalError`, `isSafeRelativePath()` |
| `astro/docs-portal/lib/render.mjs` | Cards, landings, report page, layout fill |
| `astro/docs-portal/layout.html` | Page shell (no `<script>`) |
| `astro/docs-portal/styles.css` | The dark theme, including the reports' components |
| `astro/docs-portal/assets/icjia-logo.png` | Header wordmark (from icjia-docs) |
| `astro/docs-portal/assets/fonts/*` | Public Sans (variable) + IBM Plex Mono 400/600, OFL licences |
| `astro/docs-portal/assets/og/*.png` | Four covers: `v3`, `v3-progress-report`, `v3-accessibility`, `v3-health-check` |
| `astro/docs-portal/design/cover.html` | Cover template (never published) |
| `astro/docs-portal/README.md` | How the portal works and how to change it |
| `astro/tests/unit/docsPortal{Dates,Transform,Manifest,Render,Build}.test.ts` | Unit + integration tests |
| `astro/tests/features/docs-portal.feature` | Gherkin scenarios |
| `astro/tests/e2e/docs-portal.test.ts` | One Playwright test per scenario |

**Modified**

| File | Change |
|---|---|
| `astro/.gitignore` | `/public/docs/` |
| `astro/src/styles/global.css` | `@source not "../../docs-portal";` |
| `astro/package.json` | `build` runs the generator first; `docs:portal`, `test:portal` |
| `astro/tests/unit/build.test.ts` | `builtPages()` skips `dist/docs/` |
| `netlify.toml` | `X-Robots-Tag` for `/docs/*`; CORP for `/docs/assets/og/*` |
| `docs/v3/MERGE-CHECKLIST.md` | §7 — the portal stays off the live site |
| `CHANGELOG.md`, `README.md` | Entry and sections for the portal |

---

### Task 1: Isolation first — gitignore the output, keep the portal out of Tailwind

**Files:**
- Modify: `astro/.gitignore`
- Modify: `astro/src/styles/global.css:1`

**Interfaces:** Produces `$SCRATCH/css-baseline.txt` — the SHA-256 of the homepage's inline CSS before the portal exists; Task 7 compares against it.

- [ ] **Step 1: Record the site's CSS baseline (before any portal file exists)**

```bash
cd $REPO/astro
pnpm build
node -e "const h=require('fs').readFileSync('dist/index.html','utf8');const css=(h.match(/<style[^>]*>[\s\S]*?<\/style>/g)||[]).join('');console.log(require('crypto').createHash('sha256').update(css).digest('hex'))" | tee "$SCRATCH/css-baseline.txt"
```
Expected: one 64-character hex hash.

- [ ] **Step 2: Gitignore the generated portal** — append to `astro/.gitignore`:

```
# The /docs/ portal, regenerated by docs-portal/build.mjs on every build.
/public/docs/
```

- [ ] **Step 3: Keep the portal out of Tailwind's class scan** — in `astro/src/styles/global.css`, replace the first line `@import 'tailwindcss';` with:

```css
@import 'tailwindcss';

/* The /docs/ portal (docs-portal/) is plain HTML and CSS of its own. Keep its
 * templates and scripts out of Tailwind's class scan, so nothing in them can
 * ever add a rule to the site's stylesheet. */
@source not "../../docs-portal";
```

- [ ] **Step 4: Rebuild and confirm the site CSS is byte-identical**

```bash
pnpm build
node -e "const h=require('fs').readFileSync('dist/index.html','utf8');const css=(h.match(/<style[^>]*>[\s\S]*?<\/style>/g)||[]).join('');console.log(require('crypto').createHash('sha256').update(css).digest('hex'))" | diff - "$SCRATCH/css-baseline.txt" && echo "CSS unchanged"
```
Expected: `CSS unchanged`.

- [ ] **Step 5: Commit**

```bash
cd $REPO
git add astro/.gitignore astro/src/styles/global.css
git commit -m "chore(v3): make room for the /docs/ portal — ignore its output, keep it out of Tailwind's scan"
```

---

### Task 2: Dates — card dates and the progress report's diary week

**Files:**
- Create: `astro/docs-portal/lib/dates.mjs`
- Test: `astro/tests/unit/docsPortalDates.test.ts`

**Interfaces:**
- Produces: `MONTHS: string[]`, `DATE_RE: RegExp`, `formatDate(iso: string): string`, `latestWeek(html: string): { label: string, week: number, start: string } | null` (`start` is `YYYY-MM-DD`).

- [ ] **Step 1: Write the failing test** — `astro/tests/unit/docsPortalDates.test.ts`:

```ts
import { describe, expect, it } from 'vitest';
import { formatDate, latestWeek } from '../../docs-portal/lib/dates.mjs';

// The progress report's card shows the newest diary week, read from the report
// itself — current on every rebuild, and never a day-level date of its own
// (docs/v3/build-report.sh allows day-level dates only inside week labels).
describe('docs portal: dates', () => {
  it('formats an ISO date the way the cards show it', () => {
    expect(formatDate('2026-07-23')).toBe('July 23, 2026');
    expect(formatDate('2026-09-02')).toBe('September 2, 2026');
  });

  it('finds the newest diary week, whatever order the weeks appear in', () => {
    const html =
      '<h3 id="a">Week 8 · September 20–26, 2026</h3>' +
      '<h3 id="b">Week 3 · August 16–22, 2026</h3>' +
      '<h3 id="c">Week 1 · August 2–8, 2026</h3>';
    expect(latestWeek(html)).toEqual({
      label: 'Week 8 · September 20–26, 2026',
      week: 8,
      start: '2026-09-20',
    });
  });

  it('reads a week that crosses a month', () => {
    expect(latestWeek('<h3>Week 5 · August 30 – September 5, 2026</h3>')).toEqual({
      label: 'Week 5 · August 30 – September 5, 2026',
      week: 5,
      start: '2026-08-30',
    });
  });

  it('reads a week that crosses a year, dating it from its first day', () => {
    expect(latestWeek('<h3>Week 22 · December 27, 2026 – January 2, 2027</h3>')).toEqual({
      label: 'Week 22 · December 27, 2026 – January 2, 2027',
      week: 22,
      start: '2026-12-27',
    });
  });

  it('returns null when the document names no week', () => {
    expect(latestWeek('<p>No diary here.</p>')).toBeNull();
    // A single day is not one of the permitted week shapes.
    expect(latestWeek('<p>Week 9 · September 28, 2026</p>')).toBeNull();
  });
});
```

- [ ] **Step 2: Run it to verify it fails**

Run: `pnpm exec vitest run tests/unit/docsPortalDates.test.ts`
Expected: FAIL — cannot resolve `../../docs-portal/lib/dates.mjs`.

- [ ] **Step 3: Implement** — `astro/docs-portal/lib/dates.mjs`:

```js
// dates.mjs — how the portal shows dates, and the progress report's diary
// weeks. Pure; unit-tested in tests/unit/docsPortalDates.test.ts.

export const MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];

export const DATE_RE = /^(\d{4})-(\d{2})-(\d{2})$/;

/** "2026-07-23" → "July 23, 2026". */
export function formatDate(iso) {
  const m = DATE_RE.exec(iso);
  return `${MONTHS[Number(m[2]) - 1]} ${Number(m[3])}, ${m[1]}`;
}

const MONTH = `(?:${MONTHS.join('|')})`;

// A diary week label, in the only three shapes docs/v3/build-report.sh lets
// through its day-level-date check:
//   Week 8 · September 20–26, 2026
//   Week 5 · August 30 – September 5, 2026
//   Week 22 · December 27, 2026 – January 2, 2027
// Groups: 1 week number, 2 first month, 3 first day, 4 first year (third shape
// only), 5 closing year.
const WEEK_LABEL = new RegExp(
  `Week (\\d+) · (${MONTH}) (\\d{1,2})(?:, (\\d{4}))?(?:–\\d{1,2}| – ${MONTH} \\d{1,2}), (\\d{4})`,
  'g',
);

/**
 * The newest diary week named anywhere in a document: the label verbatim, its
 * number, and its first day as YYYY-MM-DD. null when the document names none.
 */
export function latestWeek(html) {
  let best = null;
  for (const m of html.matchAll(WEEK_LABEL)) {
    const week = Number(m[1]);
    if (best && week <= best.week) continue;
    const month = String(MONTHS.indexOf(m[2]) + 1).padStart(2, '0');
    best = { label: m[0], week, start: `${m[4] ?? m[5]}-${month}-${m[3].padStart(2, '0')}` };
  }
  return best;
}
```

- [ ] **Step 4: Run it to verify it passes**

Run: `pnpm exec vitest run tests/unit/docsPortalDates.test.ts`
Expected: PASS, 5 tests.

- [ ] **Step 5: Commit**

```bash
cd $REPO
git add astro/docs-portal/lib/dates.mjs astro/tests/unit/docsPortalDates.test.ts
git commit -m "feat(v3): docs portal dates — card dates and the progress report's newest diary week"
```

---

### Task 3: Report transforms

**Files:**
- Create: `astro/docs-portal/lib/transform.mjs`
- Test: `astro/tests/unit/docsPortalTransform.test.ts`

**Interfaces:**
- Produces: `extractBody(html)`, `wrapTables(html)`, `focusableCodeBlocks(html)`, `colorTrends(html)`, `repointLinks(html, origins: string[], published: Set<string>)`, `prepareReport(html, { origins?: string[], published?: Set<string> }): string` — all return strings.

- [ ] **Step 1: Write the failing test** — `astro/tests/unit/docsPortalTransform.test.ts`:

```ts
import { describe, expect, it } from 'vitest';
import {
  colorTrends,
  extractBody,
  focusableCodeBlocks,
  prepareReport,
  repointLinks,
  wrapTables,
} from '../../docs-portal/lib/transform.mjs';

describe('docs portal: report transforms', () => {
  it('keeps only the body of a standalone document, dropping its styles', () => {
    const html =
      '<!DOCTYPE html><html><head><style>body{background:#f5e7de}</style></head><body class="x">\n<p>Hi</p>\n</body></html>';
    expect(extractBody(html)).toBe('<p>Hi</p>');
    expect(extractBody('<p>fragment</p>')).toBe('<p>fragment</p>');
  });

  it('wraps a bare table in a keyboard-scrollable region', () => {
    expect(wrapTables('<table><tr><td>1</td></tr></table>')).toBe(
      '<div class="table-scroll" tabindex="0"><table><tr><td>1</td></tr></table></div>',
    );
  });

  it('does not wrap a table the report already wrapped — it adds the missing tabindex', () => {
    // build-report.sh and sheetify.py wrap their tables, without a tabindex.
    expect(wrapTables('<div class="table-scroll"><table><tr><td>1</td></tr></table></div>')).toBe(
      '<div class="table-scroll" tabindex="0"><table><tr><td>1</td></tr></table></div>',
    );
    expect(
      wrapTables('<div class="sheet__scroll table-scroll"><table><tr><td>2</td></tr></table></div>'),
    ).toBe(
      '<div class="sheet__scroll table-scroll" tabindex="0"><table><tr><td>2</td></tr></table></div>',
    );
  });

  it('handles wrapped and bare tables in the same document', () => {
    const html =
      '<div class="table-scroll">\n<table><tr><td>a</td></tr></table></div><p>x</p><table><tr><td>b</td></tr></table>';
    expect(wrapTables(html)).toBe(
      '<div class="table-scroll" tabindex="0">\n<table><tr><td>a</td></tr></table></div><p>x</p>' +
        '<div class="table-scroll" tabindex="0"><table><tr><td>b</td></tr></table></div>',
    );
  });

  it('makes code blocks focusable unless they already say otherwise', () => {
    expect(focusableCodeBlocks('<pre class="sourceCode json"><code>{}</code></pre>')).toBe(
      '<pre tabindex="0" class="sourceCode json"><code>{}</code></pre>',
    );
    expect(focusableCodeBlocks('<pre tabindex="-1">x</pre>')).toBe('<pre tabindex="-1">x</pre>');
  });

  it('colours trend arrows in text but never inside an attribute', () => {
    expect(colorTrends('<td title="up ▲">770 (▲ 13%) and ▼ 2</td>')).toBe(
      '<td title="up ▲">770 (<span class="trend-up">▲</span> 13%) and <span class="trend-down">▼</span> 2</td>',
    );
  });

  it('points links at the portal copy of a file the portal publishes', () => {
    const published = new Set(['audit.html', 'audit.llm.md', 'assets/tables/one.csv']);
    const html =
      '<a href="https://docs.example.org/audit.html" target="_blank" rel="noopener">audit</a> ' +
      '<a href="https://docs.example.org/audit.llm.md#top">text</a> ' +
      '<a href="https://docs.example.org/assets/tables/one.csv">csv</a>';
    expect(repointLinks(html, ['https://docs.example.org'], published)).toBe(
      '<a href="audit.html" target="_blank" rel="noopener">audit</a> ' +
        '<a href="audit.llm.md#top">text</a> ' +
        '<a href="assets/tables/one.csv">csv</a>',
    );
  });

  it('leaves links to unpublished files, and the bare site address, alone', () => {
    const html =
      '<a href="https://docs.example.org/notes.docx">notes</a> ' +
      '<a href="https://docs.example.org">docs.example.org</a> ' +
      '<a href="https://other.example.org/audit.html">elsewhere</a>';
    expect(repointLinks(html, ['https://docs.example.org'], new Set(['audit.html']))).toBe(html);
  });

  it('prepares a report end to end', () => {
    const html =
      '<html><head><style>x{}</style></head><body><p><a href="https://docs.example.org/a.html">a</a> ▲</p>' +
      '<table><tr><td>1</td></tr></table><pre>code</pre></body></html>';
    expect(
      prepareReport(html, { origins: ['https://docs.example.org'], published: new Set(['a.html']) }),
    ).toBe(
      '<p><a href="a.html">a</a> <span class="trend-up">▲</span></p>' +
        '<div class="table-scroll" tabindex="0"><table><tr><td>1</td></tr></table></div>' +
        '<pre tabindex="0">code</pre>',
    );
  });
});
```

- [ ] **Step 2: Run it to verify it fails**

Run: `pnpm exec vitest run tests/unit/docsPortalTransform.test.ts`
Expected: FAIL — cannot resolve `../../docs-portal/lib/transform.mjs`.

- [ ] **Step 3: Implement** — `astro/docs-portal/lib/transform.mjs`:

```js
// transform.mjs — what happens to a report's HTML before it is wrapped in the
// portal shell. Pure string in, string out; unit-tested in
// tests/unit/docsPortalTransform.test.ts. extractBody, focusableCodeBlocks and
// colorTrends are ICJIA/icjia-docs build.js unchanged; wrapTables and
// repointLinks are new to this portal.

/**
 * The contents of <body> in a standalone pandoc document. Its <head> and
 * <style> blocks are dropped, so the portal's theme drives presentation.
 */
export function extractBody(html) {
  const m = /<body[^>]*>([\s\S]*)<\/body>/i.exec(html);
  return m ? m[1].trim() : html.trim();
}

// A `.table-scroll` wrapper's opening tag, as the last thing before a table.
const WRAPPER_OPEN = /<div\b[^>]*\bclass="[^"]*\btable-scroll\b[^"]*"[^>]*>\s*$/i;

/**
 * Every table scrolls on its own on a phone, reachable by keyboard.
 *
 * tabindex="0" is required, not decorative: a scrollable region only a mouse
 * can pan fails WCAG 2.1.1 (axe's scrollable-region-focusable). The reports'
 * build scripts already wrap their tables — build-report.sh in
 * `div.table-scroll`, sheetify.py in `div.sheet__scroll.table-scroll` — but
 * without the tabindex, so existing wrappers gain the attribute and are not
 * wrapped twice. Bare tables (the health check's) get the whole wrapper.
 * Assumes tables are not nested, which holds for pandoc output.
 */
export function wrapTables(html) {
  const focusable = html.replace(
    /<div\b([^>]*\bclass="[^"]*\btable-scroll\b[^"]*"[^>]*)>/gi,
    (tag, attrs) => (/\btabindex\s*=/i.test(attrs) ? tag : `<div${attrs} tabindex="0">`),
  );
  return focusable.replace(/<table\b[\s\S]*?<\/table>/gi, (table, offset, whole) =>
    WRAPPER_OPEN.test(whole.slice(Math.max(0, offset - 400), offset))
      ? table
      : `<div class="table-scroll" tabindex="0">${table}</div>`,
  );
}

/**
 * Code blocks scroll sideways too (`.prose-doc pre` has overflow-x: auto), so
 * they need the same tabindex. Skips any <pre> that already declares one.
 */
export function focusableCodeBlocks(html) {
  return html.replace(/<pre\b([^>]*)>/gi, (tag, attrs) =>
    /\btabindex\s*=/i.test(attrs) ? tag : `<pre tabindex="0"${attrs}>`,
  );
}

/**
 * Colour the trend arrows in report tables: ▲ up = green, ▼ down = red.
 * Rewrites text only, never tags, so an arrow inside an attribute
 * (alt="Visitors ▲ 9%") cannot corrupt the markup.
 */
export function colorTrends(html) {
  return html.replace(/<[^>]*>|[^<]+/g, (chunk) =>
    chunk.startsWith('<')
      ? chunk
      : chunk
          .replace(/▲/g, '<span class="trend-up">▲</span>')
          .replace(/▼/g, '<span class="trend-down">▼</span>'),
  );
}

const escapeRegExp = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

/**
 * Point links at the portal's own copy of a file instead of another site's.
 *
 * The progress report links to the assessment, its plain-text editions and the
 * screenshot gallery on i2i-docs.netlify.app, which is password-protected; a
 * manager reading the public portal would hit a password prompt mid-read. A
 * link to `<origin>/<path>` becomes `<path>` — relative, because published
 * files sit beside the page — when `published` holds that path. Everything else
 * is left alone: files the portal does not publish (the annotations .docx), and
 * the bare origin, which the report names in its own link text.
 */
export function repointLinks(html, origins, published) {
  let out = html;
  for (const origin of origins) {
    const rx = new RegExp(`href="${escapeRegExp(origin)}/([^"?#]+)([?#][^"]*)?"`, 'g');
    out = out.replace(rx, (attr, file, suffix = '') =>
      published.has(file) ? `href="${file}${suffix}"` : attr,
    );
  }
  return out;
}

/** Every transform, in order, for one standalone report. */
export function prepareReport(html, { origins = [], published = new Set() } = {}) {
  return colorTrends(
    focusableCodeBlocks(wrapTables(repointLinks(extractBody(html), origins, published))),
  );
}
```

- [ ] **Step 4: Run it to verify it passes**

Run: `pnpm exec vitest run tests/unit/docsPortalTransform.test.ts`
Expected: PASS, 9 tests.

- [ ] **Step 5: Commit**

```bash
cd $REPO
git add astro/docs-portal/lib/transform.mjs astro/tests/unit/docsPortalTransform.test.ts
git commit -m "feat(v3): docs portal report transforms — body, tables, code blocks, trend arrows, links"
```

---

### Task 4: Manifest rules

**Files:**
- Create: `astro/docs-portal/lib/manifest.mjs`
- Test: `astro/tests/unit/docsPortalManifest.test.ts`

**Interfaces:**
- Consumes: `DATE_RE` from `lib/dates.mjs`.
- Produces: `class PortalError extends Error`, `isSafeRelativePath(p): boolean`, `validateManifest(manifest): void` (throws `PortalError`).

- [ ] **Step 1: Write the failing test** — `astro/tests/unit/docsPortalManifest.test.ts`:

```ts
import { describe, expect, it } from 'vitest';
import {
  PortalError,
  isSafeRelativePath,
  validateManifest,
} from '../../docs-portal/lib/manifest.mjs';

const valid = () => ({
  site: {
    title: 'i2i v3 Documentation',
    description: 'Reports.',
    url: 'https://v3--i2i.netlify.app',
    image: '/docs/assets/og/v3.png',
    rewriteOrigins: ['https://i2i-docs.netlify.app'],
  },
  sections: [
    {
      slug: 'v3',
      title: 'i2i v3 website rebuild',
      description: 'The rebuild.',
      category: 'Websites',
      source: '../../docs/v3',
      url: 'https://v3--i2i.netlify.app',
      image: '/docs/assets/og/v3.png',
      pages: [
        {
          slug: 'progress-report',
          title: 'Progress Report',
          description: 'Weekly.',
          file: 'report.html',
          badge: 'latest-week',
          download: 'report.docx',
          companions: ['report.md'],
        },
        {
          slug: 'audit',
          title: 'Audit',
          description: 'Audit.',
          file: 'audit.html',
          date: '2026-09-22',
          companions: ['assets/audit/tables'],
        },
      ],
    },
  ],
});

/** A valid manifest with one change applied. */
const withChange = (change: (m: any) => void) => {
  const m: any = valid();
  change(m);
  return m;
};

describe('docs portal: manifest rules', () => {
  it('accepts the shape docs.json uses', () => {
    expect(() => validateManifest(valid())).not.toThrow();
  });

  it.each([
    ['site.url is required', (m: any) => delete m.site.url],
    ['site.image is required', (m: any) => delete m.site.image],
    ['site.url must be an https:// origin', (m: any) => (m.site.url = 'https://v3--i2i.netlify.app/')],
    ['site.rewriteOrigins must be an array of https:// origins', (m: any) => (m.site.rewriteOrigins = ['http://x.org'])],
    ['non-empty sections', (m: any) => (m.sections = [])],
    ['sections[0].source is required', (m: any) => delete m.sections[0].source],
    ['"assets" is reserved', (m: any) => (m.sections[0].slug = 'assets')],
    ['duplicate section slug', (m: any) => m.sections.push(structuredClone(m.sections[0]))],
    ['url must be an https:// URL', (m: any) => (m.sections[0].url = 'ftp://x')],
    ['image must be a path under /docs/assets/og/', (m: any) => (m.sections[0].image = '/assets/og/v3.png')],
    ['pages[1].file is required', (m: any) => delete m.sections[0].pages[1].file],
    ['plain .html file name', (m: any) => (m.sections[0].pages[1].file = 'sub/audit.html')],
    ['plain .html file name', (m: any) => (m.sections[0].pages[1].file = 'index.html')],
    ['duplicate page file', (m: any) => (m.sections[0].pages[1].file = 'REPORT.html')],
    ['duplicate page slug', (m: any) => (m.sections[0].pages[1].slug = 'progress-report')],
    ['date must be YYYY-MM-DD', (m: any) => delete m.sections[0].pages[1].date],
    ['date must be YYYY-MM-DD', (m: any) => (m.sections[0].pages[1].date = '9/22/2026')],
    ['remove "date"', (m: any) => (m.sections[0].pages[0].date = '2026-09-22')],
    ['badge must be "latest-week"', (m: any) => (m.sections[0].pages[0].badge = 'newest')],
    ['download must be a relative path to a .docx file', (m: any) => (m.sections[0].pages[0].download = 'report.pdf')],
    ['must be a relative path inside the section', (m: any) => (m.sections[0].pages[1].companions = ['../MERGE-CHECKLIST.md'])],
    ['must be a relative path inside the section', (m: any) => (m.sections[0].pages[1].companions = ['/etc/passwd'])],
    ['must not be index.html', (m: any) => (m.sections[0].pages[1].companions = ['index.html'])],
  ])('rejects a manifest where: %s', (message, change) => {
    expect(() => validateManifest(withChange(change))).toThrow(PortalError);
    expect(() => validateManifest(withChange(change))).toThrow(message);
  });

  it('knows a path that stays inside its directory', () => {
    expect(isSafeRelativePath('assets/audit/tables')).toBe(true);
    expect(isSafeRelativePath('report.md')).toBe(true);
    for (const bad of ['', '/abs', '../up', 'a/../b', 'a//b', 'a/', './a', 'c:\\x', 'a\\b', 'https://x']) {
      expect(isSafeRelativePath(bad), bad).toBe(false);
    }
  });
});
```

- [ ] **Step 2: Run it to verify it fails**

Run: `pnpm exec vitest run tests/unit/docsPortalManifest.test.ts`
Expected: FAIL — cannot resolve `../../docs-portal/lib/manifest.mjs`.

- [ ] **Step 3: Implement** — `astro/docs-portal/lib/manifest.mjs`:

```js
// manifest.mjs — the rules docs.json must follow. Pure: it checks shape and
// values; build.mjs checks that the files named here exist. Unit-tested in
// tests/unit/docsPortalManifest.test.ts. The messages follow icjia-docs'
// build.js, so a broken manifest says exactly which field is wrong.
import { DATE_RE } from './dates.mjs';

export class PortalError extends Error {
  constructor(message) {
    super(message);
    this.name = 'PortalError';
  }
}

const fail = (message) => {
  throw new PortalError(message);
};

const ORIGIN_RE = /^https:\/\/[a-z0-9.-]+$/i; // an origin: no path, no trailing slash
const HTTPS_RE = /^https:\/\/\S+$/;
const SLUG_RE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const OG_PREFIX = '/docs/assets/og/';

/** A relative path that stays inside the directory it is relative to. */
export function isSafeRelativePath(p) {
  return (
    typeof p === 'string' &&
    p.length > 0 &&
    !p.startsWith('/') &&
    !p.includes('\\') &&
    !p.includes(':') &&
    p.split('/').every((seg) => seg !== '' && seg !== '.' && seg !== '..')
  );
}

function requireFields(obj, fields, where) {
  for (const f of fields) {
    if (typeof obj[f] !== 'string' || obj[f].trim() === '') fail(`${where}.${f} is required`);
  }
}

function checkImage(value, where) {
  if (value === undefined) return;
  if (
    typeof value !== 'string' ||
    !value.startsWith(OG_PREFIX) ||
    !isSafeRelativePath(value.slice(OG_PREFIX.length))
  ) {
    fail(`${where}.image must be a path under ${OG_PREFIX}, got "${value}"`);
  }
}

export function validateManifest(manifest) {
  if (!manifest || typeof manifest !== 'object' || Array.isArray(manifest)) {
    fail('docs.json is not an object');
  }
  const site = manifest.site ?? {};
  requireFields(site, ['title', 'description', 'url', 'image'], 'site');
  if (!ORIGIN_RE.test(site.url)) {
    fail(`site.url must be an https:// origin with no path or trailing slash, got "${site.url}"`);
  }
  checkImage(site.image, 'site');
  if (
    site.rewriteOrigins !== undefined &&
    (!Array.isArray(site.rewriteOrigins) ||
      site.rewriteOrigins.some((o) => typeof o !== 'string' || !ORIGIN_RE.test(o)))
  ) {
    fail('site.rewriteOrigins must be an array of https:// origins with no path or trailing slash');
  }
  if (!Array.isArray(manifest.sections) || manifest.sections.length === 0) {
    fail('docs.json needs a non-empty sections[] array');
  }

  const seenSections = new Set();
  manifest.sections.forEach((s, i) => {
    const where = `sections[${i}]`;
    requireFields(s, ['slug', 'title', 'description', 'category', 'source'], where);
    if (!SLUG_RE.test(s.slug)) {
      fail(`${where}.slug must be lowercase letters, digits and hyphens, got "${s.slug}"`);
    }
    // /docs/assets/ holds the portal's stylesheet, fonts and covers.
    if (s.slug === 'assets') fail(`${where}.slug "assets" is reserved for the portal's own files`);
    if (seenSections.has(s.slug)) {
      fail(`duplicate section slug "${s.slug}" — ${where} would overwrite /docs/${s.slug}/`);
    }
    seenSections.add(s.slug);
    if (s.url !== undefined && (typeof s.url !== 'string' || !HTTPS_RE.test(s.url))) {
      fail(`${where}.url must be an https:// URL (section "${s.slug}")`);
    }
    checkImage(s.image, where);
    if (!Array.isArray(s.pages) || s.pages.length === 0) {
      fail(`section "${s.slug}" needs a non-empty pages[] array`);
    }

    const seenSlugs = new Set();
    const seenFiles = new Set();
    s.pages.forEach((p, j) => {
      const at = `${where}.pages[${j}]`;
      requireFields(p, ['slug', 'title', 'description', 'file'], at);
      if (!SLUG_RE.test(p.slug)) {
        fail(`${at}.slug must be lowercase letters, digits and hyphens, got "${p.slug}"`);
      }
      if (seenSlugs.has(p.slug)) fail(`duplicate page slug "${p.slug}" in section "${s.slug}"`);
      seenSlugs.add(p.slug);
      // The source file name is also the output name, beside the section's
      // index.html: a plain .html name, unique regardless of case (two names
      // differing only in case collide on a default macOS filesystem).
      if (!/^[^/\\]+\.html$/i.test(p.file) || p.file.toLowerCase() === 'index.html') {
        fail(`${at}.file must be a plain .html file name other than index.html, got "${p.file}"`);
      }
      if (seenFiles.has(p.file.toLowerCase())) {
        fail(`duplicate page file "${p.file}" in section "${s.slug}"`);
      }
      seenFiles.add(p.file.toLowerCase());

      if (p.badge !== undefined) {
        if (p.badge !== 'latest-week') fail(`${at}.badge must be "latest-week", got "${p.badge}"`);
        if (p.date !== undefined) {
          fail(`${at} has badge "latest-week", so its date comes from the document — remove "date"`);
        }
      } else if (typeof p.date !== 'string' || !DATE_RE.test(p.date)) {
        fail(`${at}.date must be YYYY-MM-DD, got "${p.date}"`);
      }
      if (p.download !== undefined && (!isSafeRelativePath(p.download) || !/\.docx$/i.test(p.download))) {
        fail(`${at}.download must be a relative path to a .docx file, got "${p.download}"`);
      }
      if (p.companions !== undefined) {
        if (!Array.isArray(p.companions)) fail(`${at}.companions must be an array`);
        for (const c of p.companions) {
          if (!isSafeRelativePath(c)) {
            fail(`${at}.companions entry "${c}" must be a relative path inside the section's source`);
          }
          if (c.toLowerCase() === 'index.html') {
            fail(`${at}.companions entry "${c}" must not be index.html — it would replace the section's landing page`);
          }
        }
      }
      if (p.category !== undefined && (typeof p.category !== 'string' || !p.category.trim())) {
        fail(`${at}.category must be a non-empty string`);
      }
      checkImage(p.image, at);
    });
  });
}
```

- [ ] **Step 4: Run it to verify it passes**

Run: `pnpm exec vitest run tests/unit/docsPortalManifest.test.ts`
Expected: PASS, 25 tests (1 + 23 table rows + 1).

- [ ] **Step 5: Commit**

```bash
cd $REPO
git add astro/docs-portal/lib/manifest.mjs astro/tests/unit/docsPortalManifest.test.ts
git commit -m "feat(v3): docs portal manifest rules — every field checked, companions kept inside their source"
```

---

### Task 5: Markup

**Files:**
- Create: `astro/docs-portal/lib/render.mjs`
- Test: `astro/tests/unit/docsPortalRender.test.ts`

**Interfaces:**
- Consumes: `formatDate` from `lib/dates.mjs`.
- Produces: `esc`, `escAttr`, `hueFrom`, `monogram`, `formatBytes(bytes)`, `siteTitleLink(url, title, className)`, `coverHtml({ imageSrc, monogramText, stampText, seed })`, `cardHtml({ href, cover, eyebrow, badge, title, summary, titleHref?, level? })`, `groupCards(items)`, `renderGroups(groups, showHeadings)`, `homeMain(site, sections)`, `sectionMain(section)`, `docMain(section, page, body)`, `renderLayout(layout, { title, description, canonical, ogImage, main, year, cssVersion })`.
- Resolved shapes (Task 7's `generate()` builds them):
  - page: `{ slug, title, description, file, category?, image?, date: 'YYYY-MM-DD', badge: { iso: string | null, text: string }, download: { href: string, bytes: number } | null }`
  - section: `{ slug, title, description, category, url?, image?, date: 'YYYY-MM-DD', pages: page[] }`

- [ ] **Step 1: Write the failing test** — `astro/tests/unit/docsPortalRender.test.ts`:

```ts
import { describe, expect, it } from 'vitest';
import {
  cardHtml,
  docMain,
  formatBytes,
  homeMain,
  renderLayout,
  sectionMain,
} from '../../docs-portal/lib/render.mjs';

const page = (over: Record<string, unknown> = {}) => ({
  slug: 'progress-report',
  title: 'Progress Report',
  description: 'Weekly.',
  file: 'report.html',
  image: '/docs/assets/og/pr.png',
  date: '2026-09-20',
  badge: { iso: null, text: 'Week 8 · September 20–26, 2026' },
  download: { href: 'report.docx', bytes: 372297 },
  ...over,
});

const section = () => ({
  slug: 'v3',
  title: 'i2i v3 website rebuild',
  description: 'The rebuild & its reports.',
  category: 'Websites',
  url: 'https://v3--i2i.netlify.app',
  image: '/docs/assets/og/v3.png',
  date: '2026-09-22',
  pages: [
    page(),
    page({
      slug: 'audit',
      title: 'IDS Accessibility Assessment',
      file: 'audit.html',
      date: '2026-09-22',
      badge: { iso: '2026-09-22', text: 'September 22, 2026' },
      download: null,
    }),
    page({
      slug: 'health',
      title: 'Website Health Check',
      file: 'health.html',
      date: '2026-07-23',
      badge: { iso: '2026-07-23', text: 'July 23, 2026' },
      download: null,
    }),
  ],
});

const card = (over: Record<string, unknown> = {}) =>
  cardHtml({
    href: '/docs/v3/a.html',
    cover: '',
    eyebrow: '',
    badge: { iso: '2026-09-22', text: 'September 22, 2026' },
    title: 'A',
    summary: 'S',
    level: 2,
    ...over,
  });

describe('docs portal: markup', () => {
  it('sizes a download the way Finder does', () => {
    expect(formatBytes(372297)).toBe('364 KB');
    expect(formatBytes(512)).toBe('1 KB');
    expect(formatBytes(6 * 1024 * 1024)).toBe('6.0 MB');
  });

  it('dates a card with <time>, and shows a week label as plain text', () => {
    expect(card()).toContain(
      '<p class="doc-card__date"><time datetime="2026-09-22">September 22, 2026</time></p>',
    );
    expect(card({ badge: { iso: null, text: 'Week 8 · September 20–26, 2026' } })).toContain(
      '<p class="doc-card__date">Week 8 · September 20–26, 2026</p>',
    );
  });

  it('gives a card one link, named for screen readers, at the heading level asked for', () => {
    const html = card({ title: 'Report & more' });
    expect(html).toContain('<h2 class="doc-card__title">Report &amp; more</h2>');
    expect(html).toContain(
      '<a class="doc-card__cta" href="/docs/v3/a.html">Read more<span class="u-visually-hidden">: Report &amp; more</span>',
    );
    expect(html.match(/<a /g)).toHaveLength(1);
  });

  it('lists a section’s reports in manifest order, as h2 cards when there are no category headings', () => {
    const html = sectionMain(section());
    const titles = [...html.matchAll(/<h2 class="doc-card__title">([^<]*)<\/h2>/g)].map((m) => m[1]);
    expect(titles).toEqual(['Progress Report', 'IDS Accessibility Assessment', 'Website Health Check']);
    expect(html).toContain('<a href="/docs/">Docs</a>');
    expect(html).toContain(
      '<span class="breadcrumb__current" aria-current="page">i2i v3 website rebuild</span>',
    );
    expect(html).toContain('href="/docs/v3/report.html"');
    expect(html).not.toContain('card-group__head');
  });

  it('builds the portal home: counts, newest date, one card per section under its category', () => {
    const html = homeMain({ description: 'Reports, collected.' }, [section()]);
    expect(html).toContain('<h1>Documentation</h1>');
    expect(html).toContain('<p class="hero__lead">Reports, collected.</p>');
    expect(html).toContain('<b>1</b> section');
    expect(html).toContain('<b>3</b> documents');
    expect(html).toContain('Updated <b><time datetime="2026-09-22">September 22, 2026</time></b>');
    expect(html).toContain('<h2 class="card-group__title">Websites</h2>');
    expect(html).toContain('<h3 class="doc-card__title">');
    expect(html).toContain('<a class="doc-card__cta" href="/docs/v3/">');
    expect(html).toContain('<p class="doc-card__eyebrow">3 documents</p>');
  });

  it('wraps a report: breadcrumb, Word download, the report, a way back', () => {
    const s = section();
    const html = docMain(s, s.pages[0], '<p>Body</p>');
    expect(html).toContain('<a href="/docs/v3/">i2i v3 website rebuild</a>');
    expect(html).toContain('<span class="breadcrumb__current" aria-current="page">Progress Report</span>');
    expect(html).toContain('<a class="doc-tools__download" href="report.docx" download>');
    expect(html).toContain('.docx · 364 KB');
    expect(html).toContain('<article class="prose-doc">\n<p>Body</p>\n</article>');
    expect(html).toContain('<a href="/docs/v3/">&larr; Back to i2i v3 website rebuild</a>');
    expect(docMain(s, s.pages[1], '<p>x</p>')).not.toContain('doc-tools');
  });

  it('fills the layout, inserting a report’s "$" literally', () => {
    const layout =
      '<title>{{TITLE}}</title><link href="{{CANONICAL}}"><i>{{CSSV}}</i><main>{{MAIN}}</main>' +
      '<p>{{YEAR}}</p><meta content="{{DESCRIPTION}}"><meta content="{{OG_IMAGE}}">';
    const out = renderLayout(layout, {
      title: 'A & B',
      description: 'Say "hi"',
      canonical: 'https://x.org/docs/',
      ogImage: 'https://x.org/o.png',
      main: '<p>$1 and $& cost</p>',
      year: 2026,
      cssVersion: 'abc123',
    });
    expect(out).toBe(
      '<title>A &amp; B</title><link href="https://x.org/docs/"><i>abc123</i><main><p>$1 and $& cost</p></main>' +
        '<p>2026</p><meta content="Say &quot;hi&quot;"><meta content="https://x.org/o.png">',
    );
  });
});
```

- [ ] **Step 2: Run it to verify it fails**

Run: `pnpm exec vitest run tests/unit/docsPortalRender.test.ts`
Expected: FAIL — cannot resolve `../../docs-portal/lib/render.mjs`.

- [ ] **Step 3: Implement** — `astro/docs-portal/lib/render.mjs`:

```js
// render.mjs — the portal's markup: cards, the portal home, a section's
// landing page, the wrapped report page, and the layout fill. Pure;
// unit-tested in tests/unit/docsPortalRender.test.ts.
//
// Ported from ICJIA/icjia-docs build.js. The card markup and its accessibility
// reasoning are unchanged; differences are noted where they happen.
import { formatDate } from './dates.mjs';

export const esc = (s) =>
  String(s).replace(/[&<>]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' })[c]);

export const escAttr = (s) =>
  String(s).replace(
    /[&<>"']/g,
    (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c],
  );

/** Deterministic navy-blue hue (200–259), so each placeholder cover differs slightly. */
export function hueFrom(seed) {
  let h = 0;
  for (const ch of String(seed)) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
  return 200 + (h % 60);
}

/** A short monogram: a short slug as-is, otherwise the initials of the title. */
export function monogram(str) {
  const words = String(str).trim().split(/\s+/);
  if (words.length === 1) return words[0].length <= 4 ? words[0] : words[0].slice(0, 3);
  return words.slice(0, 3).map((w) => w[0]).join('').toUpperCase();
}

/** 372297 → "364 KB" (1024-based and rounded, as Finder shows it). */
export function formatBytes(bytes) {
  if (bytes >= 1024 * 1024) return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  return `${Math.max(1, Math.round(bytes / 1024))} KB`;
}

// Inline icons carry width and height, so they stay small even before the
// stylesheet loads. icjia-docs once shipped unsized icons that rendered
// page-sized for visitors holding a stale cached stylesheet.
const ARROW =
  '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" ' +
  'stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>';
const DOWNLOAD =
  '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" ' +
  'stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 4v11M7 10l5 5 5-5M5 20h14" /></svg>';

const SEP = '<span class="breadcrumb__sep" aria-hidden="true">/</span>';

/**
 * A title that links to a website in a new tab. The visually hidden suffix
 * tells screen readers about the new tab; visually the affordance is a quiet
 * underline (CSS), not an icon. <wbr> after each slash lets an address break at
 * the path on a phone.
 */
export function siteTitleLink(url, title, className) {
  return (
    `<a class="${className}" href="${escAttr(url)}" target="_blank" rel="noopener noreferrer">` +
    `${esc(title).replace(/\//g, '/<wbr>')}<span class="u-visually-hidden"> (opens the site in a new tab)</span></a>`
  );
}

/** A card cover: the manifest's image, or a generated placeholder. */
export function coverHtml({ imageSrc, monogramText, stampText, seed }) {
  if (imageSrc) {
    return (
      `<div class="doc-card__cover"><img src="${escAttr(imageSrc)}" alt="" width="1072" height="563" ` +
      `decoding="async" /></div>`
    );
  }
  return (
    `<div class="doc-card__cover doc-card__cover--placeholder" style="--ph-hue:${hueFrom(seed)}" aria-hidden="true">` +
    `<span class="doc-card__stamp">${esc(stampText)}</span>` +
    `<span class="doc-card__monogram">${esc(monogramText)}</span></div>`
  );
}

/**
 * One card. The date badge sits outside the cover, because a placeholder
 * cover is aria-hidden and the date must stay in the accessibility tree; a
 * week label is text, not a <time>. The CTA's ::after stretches over the whole
 * card, so the card holds one link — plus, on section cards, the site-title
 * link, which the CSS lifts above that overlay. `level` is 3 under a category
 * heading and 2 without one, so heading levels never skip.
 */
export function cardHtml({ href, cover, eyebrow, badge, title, summary, titleHref = null, level = 3 }) {
  const date = badge.iso
    ? `<time datetime="${escAttr(badge.iso)}">${esc(badge.text)}</time>`
    : esc(badge.text);
  const eb = eyebrow ? `<p class="doc-card__eyebrow">${esc(eyebrow)}</p>` : '';
  const name = titleHref ? siteTitleLink(titleHref, title, 'doc-card__title-link') : esc(title);
  return `<article class="doc-card">
  <div class="doc-card__media">${cover}<p class="doc-card__date">${date}</p></div>
  <div class="doc-card__body">
    ${eb}<h${level} class="doc-card__title">${name}</h${level}>
    <p class="doc-card__summary">${esc(summary)}</p>
    <a class="doc-card__cta" href="${escAttr(href)}">Read more<span class="u-visually-hidden">: ${esc(title)}</span>${ARROW}</a>
  </div>
</article>`;
}

/**
 * Cards grouped by category: groups in order of first appearance, cards in
 * manifest order. (icjia-docs sorts newest-first; for a fixed set of reports
 * the manifest's reading order is the better order.)
 */
export function groupCards(items) {
  const groups = new Map();
  for (const item of items) {
    const key = item.category || '';
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key).push(item);
  }
  return [...groups].map(([category, list]) => ({ category, items: list }));
}

export function renderGroups(groups, showHeadings) {
  const level = showHeadings ? 3 : 2;
  return groups
    .map((g) => {
      const head =
        showHeadings && g.category
          ? `<div class="card-group__head"><h2 class="card-group__title">${esc(g.category)}</h2>` +
            `<span class="card-group__rule" aria-hidden="true"></span>` +
            `<span class="card-group__count">${g.items.length}</span></div>`
          : '';
      const cards = g.items.map((item) => cardHtml({ ...item, level })).join('\n');
      return `<section class="card-group">${head}<div class="card-grid">${cards}</div></section>`;
    })
    .join('\n');
}

/** The portal home: hero, counts, one card per section. */
export function homeMain(site, sections) {
  const cards = sections.map((s) => ({
    category: s.category,
    href: `/docs/${s.slug}/`,
    cover: coverHtml({ imageSrc: s.image || null, monogramText: monogram(s.slug), stampText: 'Section', seed: s.slug }),
    eyebrow: `${s.pages.length} ${s.pages.length === 1 ? 'document' : 'documents'}`,
    badge: { iso: s.date, text: formatDate(s.date) },
    title: s.title,
    summary: s.description,
    titleHref: s.url || null,
  }));
  const docs = sections.reduce((n, s) => n + s.pages.length, 0);
  const newest = sections.reduce((max, s) => (s.date > max ? s.date : max), '0000-00-00');
  return `<div class="hero">
  <p class="eyebrow">ICJIA Web Team</p>
  <h1>Documentation</h1>
  <p class="hero__lead">${esc(site.description)}</p>
  <div class="index-meta">
    <span><b>${sections.length}</b> ${sections.length === 1 ? 'section' : 'sections'}</span>
    <span><b>${docs}</b> ${docs === 1 ? 'document' : 'documents'}</span>
    <span>Updated <b><time datetime="${newest}">${formatDate(newest)}</time></b></span>
  </div>
</div>
${renderGroups(groupCards(cards), true)}`;
}

/** A section's landing page: breadcrumb, heading, one card per report. */
export function sectionMain(section) {
  const cards = section.pages.map((p) => ({
    category: p.category || '',
    href: `/docs/${section.slug}/${p.file}`,
    cover: coverHtml({
      imageSrc: p.image || null,
      monogramText: monogram(p.title),
      stampText: 'Document',
      seed: `${section.slug}/${p.slug}`,
    }),
    eyebrow: '',
    badge: p.badge,
    title: p.title,
    summary: p.description,
  }));
  // The heading doubles as the link to the site itself (new tab) when the
  // manifest gives one; the reports keep linking from their cards.
  const h1 = section.url
    ? siteTitleLink(section.url, section.title, 'section-head__site-link')
    : esc(section.title);
  return `<nav class="breadcrumb" aria-label="Breadcrumb">
  <a href="/docs/">Docs</a>${SEP}<span class="breadcrumb__current" aria-current="page">${esc(section.title)}</span>
</nav>
<div class="section-head">
  <p class="eyebrow">${esc(section.category)}</p>
  <h1>${h1}</h1>
  <p class="section-head__lead">${esc(section.description)}</p>
</div>
${renderGroups(groupCards(cards), section.pages.some((p) => p.category))}`;
}

/** A report inside the portal: breadcrumb, Word download, the report, a way back. */
export function docMain(section, page, body) {
  const tools = page.download
    ? `<p class="doc-tools"><a class="doc-tools__download" href="${escAttr(page.download.href)}" download>` +
      `${DOWNLOAD}Download Word version<span class="doc-tools__meta">.docx · ${formatBytes(page.download.bytes)}</span></a></p>\n`
    : '';
  return `<nav class="breadcrumb" aria-label="Breadcrumb">
  <a href="/docs/">Docs</a>${SEP}<a href="/docs/${section.slug}/">${esc(section.title)}</a>${SEP}<span class="breadcrumb__current" aria-current="page">${esc(page.title)}</span>
</nav>
${tools}<article class="prose-doc">
${body}
</article>
<p class="doc-foot"><a href="/docs/${section.slug}/">&larr; Back to ${esc(section.title)}</a></p>`;
}

const TOKENS = /\{\{(?:TITLE|DESCRIPTION|CANONICAL|OG_IMAGE|YEAR|CSSV|MAIN)\}\}/g;

/**
 * Fill the page shell. A function replacement inserts every value literally,
 * so a "$" in a report (a dollar figure) is never read as a replacement
 * pattern, and text inside a report is never scanned for tokens.
 */
export function renderLayout(layout, { title, description, canonical, ogImage, main, year, cssVersion }) {
  const map = {
    '{{TITLE}}': esc(title),
    '{{DESCRIPTION}}': escAttr(description),
    '{{CANONICAL}}': escAttr(canonical),
    '{{OG_IMAGE}}': escAttr(ogImage),
    '{{YEAR}}': String(year),
    '{{CSSV}}': escAttr(cssVersion),
    '{{MAIN}}': main,
  };
  return layout.replace(TOKENS, (token) => map[token]);
}
```

- [ ] **Step 4: Run it to verify it passes**

Run: `pnpm exec vitest run tests/unit/docsPortalRender.test.ts`
Expected: PASS, 7 tests.

- [ ] **Step 5: Commit**

```bash
cd $REPO
git add astro/docs-portal/lib/render.mjs astro/tests/unit/docsPortalRender.test.ts
git commit -m "feat(v3): docs portal markup — cards, landings, the wrapped report page"
```

---

### Task 6: Brand assets — logo, fonts, cover template, four covers

**Files:**
- Create: `astro/docs-portal/assets/icjia-logo.png`
- Create: `astro/docs-portal/assets/fonts/public-sans-latin-wght-normal.woff2`, `public-sans-latin-wght-italic.woff2`, `ibm-plex-mono-latin-400-normal.woff2`, `ibm-plex-mono-latin-600-normal.woff2`, `LICENSE-public-sans.txt`, `LICENSE-ibm-plex-mono.txt`
- Create: `astro/docs-portal/design/cover.html`
- Create: `astro/docs-portal/assets/og/v3.png`, `v3-progress-report.png`, `v3-accessibility.png`, `v3-health-check.png`

**Interfaces:** Produces the four covers at `/docs/assets/og/<name>.png` (1072×563) that `docs.json` (Task 7) references, and the font files `styles.css` (Task 7) loads.

- [ ] **Step 1: Copy the logo and fetch the fonts (fontsource 5.3.0, SIL OFL 1.1)**

```bash
cd $REPO/astro
[ -d "$SCRATCH/icjia-docs" ] || gh repo clone ICJIA/icjia-docs "$SCRATCH/icjia-docs" -- --depth 1
mkdir -p docs-portal/assets/fonts docs-portal/assets/og docs-portal/design
cp "$SCRATCH/icjia-docs/assets/icjia-logo.png" docs-portal/assets/icjia-logo.png
J=https://cdn.jsdelivr.net/npm
D=docs-portal/assets/fonts
curl -sfL "$J/@fontsource-variable/public-sans@5.3.0/files/public-sans-latin-wght-normal.woff2" -o $D/public-sans-latin-wght-normal.woff2
curl -sfL "$J/@fontsource-variable/public-sans@5.3.0/files/public-sans-latin-wght-italic.woff2" -o $D/public-sans-latin-wght-italic.woff2
curl -sfL "$J/@fontsource/ibm-plex-mono@5.3.0/files/ibm-plex-mono-latin-400-normal.woff2" -o $D/ibm-plex-mono-latin-400-normal.woff2
curl -sfL "$J/@fontsource/ibm-plex-mono@5.3.0/files/ibm-plex-mono-latin-600-normal.woff2" -o $D/ibm-plex-mono-latin-600-normal.woff2
curl -sfL "$J/@fontsource-variable/public-sans@5.3.0/LICENSE" -o $D/LICENSE-public-sans.txt
curl -sfL "$J/@fontsource/ibm-plex-mono@5.3.0/LICENSE" -o $D/LICENSE-ibm-plex-mono.txt
file $D/*.woff2 docs-portal/assets/icjia-logo.png
```
Expected: four lines `Web Open Font Format (Version 2)` and `PNG image data, 250 x 175`.

- [ ] **Step 2: Write the cover template** — `astro/docs-portal/design/cover.html`:

```html
<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <!-- Cover template for the /docs/ portal: each card's cover and each page's
       og:image. Adapted from ICJIA/icjia-docs design/og-card.html. Never
       published. To make a cover, serve astro/docs-portal/ over http, open
       this page with query params at 1072×563, screenshot it to
       assets/og/<name>.png and compress it with pngquant — README.md has the
       exact commands. Params: kind, title, sub, foot, tag, mono. -->
  <style>
    @font-face { font-family: "Public Sans"; font-weight: 100 900; src: url("../assets/fonts/public-sans-latin-wght-normal.woff2") format("woff2"); }
    @font-face { font-family: "IBM Plex Mono"; font-weight: 400; src: url("../assets/fonts/ibm-plex-mono-latin-400-normal.woff2") format("woff2"); }
    @font-face { font-family: "IBM Plex Mono"; font-weight: 600; src: url("../assets/fonts/ibm-plex-mono-latin-600-normal.woff2") format("woff2"); }
    * { margin: 0; padding: 0; box-sizing: border-box; }
    :root { --navy: #0e4474; --gold: #e8c46a; --brand: #74b4ff; --text: #eaf0f7; --muted: #9fb0c3; }
    html, body { width: 1072px; height: 563px; overflow: hidden; background: #0b1524; }
    .frame {
      width: 1200px; height: 630px;
      transform: scale(0.893333); transform-origin: top left;
      font-family: "Public Sans", system-ui, sans-serif; color: var(--text);
      background:
        radial-gradient(115% 150% at 90% 6%, rgba(116, 180, 255, 0.15), transparent 46%),
        radial-gradient(90% 120% at 2% 108%, rgba(232, 196, 106, 0.10), transparent 52%),
        linear-gradient(135deg, #0b1524, #0e2036 60%, #0a1830);
      position: relative; overflow: hidden;
      padding: 62px 70px; display: flex; flex-direction: column; justify-content: space-between;
    }
    .frame::before {
      content: ""; position: absolute; inset: 0;
      background: repeating-linear-gradient(0deg, transparent 0 46px, rgba(255, 255, 255, 0.03) 46px 47px);
      -webkit-mask: linear-gradient(90deg, transparent, #000 30%); mask: linear-gradient(90deg, transparent, #000 30%);
    }
    .watermark {
      position: absolute; right: -30px; top: 50%; transform: translateY(-50%);
      font-weight: 800; font-size: 300px; line-height: 1; letter-spacing: -0.04em;
      color: rgba(174, 203, 235, 0.06); white-space: nowrap;
    }
    .top { display: flex; align-items: center; gap: 15px; position: relative; z-index: 2; }
    .mark {
      width: 52px; height: 52px; border-radius: 14px; display: grid; place-items: center;
      background: linear-gradient(150deg, var(--navy), #08203a); border: 1px solid rgba(232, 196, 106, 0.5); color: var(--gold);
    }
    .mark svg { width: 28px; height: 28px; }
    .brand { font-family: "IBM Plex Mono", monospace; letter-spacing: 0.13em; font-size: 19px; }
    .brand b { color: var(--text); font-weight: 600; } .brand span { color: var(--muted); }
    .center { position: relative; z-index: 2; max-width: 900px; }
    .kick {
      font-family: "IBM Plex Mono", monospace; text-transform: uppercase; letter-spacing: 0.26em;
      font-size: 15px; color: var(--brand); display: flex; align-items: center; gap: 14px; margin-bottom: 22px;
    }
    .kick::before { content: ""; width: 42px; height: 1px; background: var(--gold); flex: none; }
    h1 { font-weight: 800; font-size: 78px; line-height: 0.98; letter-spacing: -0.035em; }
    .sub { color: var(--muted); font-size: 25px; margin-top: 20px; max-width: 760px; line-height: 1.4; }
    .bottom {
      display: flex; align-items: center; justify-content: space-between; position: relative; z-index: 2;
      font-family: "IBM Plex Mono", monospace; font-size: 15px; letter-spacing: 0.1em; color: var(--muted); text-transform: uppercase;
    }
  </style>
</head>
<body>
  <div class="frame">
    <div class="watermark" id="wm"></div>
    <div class="top">
      <div class="mark">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">
          <path d="M6 3.5h8L18.5 8v11.5a1 1 0 0 1-1 1h-11a1 1 0 0 1-1-1V4.5a1 1 0 0 1 1-1Z" />
          <path d="M14 3.5V8h4.5" /><path d="M8.5 12.5h7M8.5 15.5h7M8.5 18h4" />
        </svg>
      </div>
      <div class="brand"><b>ICJIA</b> <span>/ Documentation</span></div>
    </div>
    <div class="center">
      <div class="kick" id="kind">DOCUMENT</div>
      <h1 id="title">Untitled</h1>
      <p class="sub" id="sub"></p>
    </div>
    <div class="bottom">
      <span id="foot">v3--i2i.netlify.app/docs/v3</span>
      <span id="tag">i2i v3 rebuild</span>
    </div>
  </div>
  <script>
    (function () {
      var p = new URLSearchParams(location.search);
      var title = p.get("title") || "Untitled";
      document.getElementById("title").textContent = title;
      document.getElementById("kind").textContent = p.get("kind") || "DOCUMENT";
      var sub = p.get("sub"), subEl = document.getElementById("sub");
      if (sub) subEl.textContent = sub; else subEl.style.display = "none";
      if (p.get("foot")) document.getElementById("foot").textContent = p.get("foot");
      if (p.get("tag")) document.getElementById("tag").textContent = p.get("tag");
      var mono = p.get("mono");
      if (!mono) {
        var w = title.trim().split(/\s+/);
        mono = w.length === 1 ? (w[0].length <= 4 ? w[0] : w[0].slice(0, 3)) : w.slice(0, 3).map(function (x) { return x[0]; }).join("").toUpperCase();
      }
      document.getElementById("wm").textContent = mono;
    })();
  </script>
</body>
</html>
```

- [ ] **Step 3: Serve the portal folder for the screenshots**

```bash
cd $REPO/astro/docs-portal && (python3 -m http.server 8765 --bind 127.0.0.1 >/dev/null 2>&1 & echo $! > "$SCRATCH/cover-server.pid")
curl -s -o /dev/null -w '%{http_code}\n' http://127.0.0.1:8765/design/cover.html
```
Expected: `200`.

- [ ] **Step 4: Render the four covers with viewcap** — call `mcp__viewcap__take_screenshot` four times with `width: 1072`, `height: 563`, `fullPage: false`, `waitUntil: "networkidle0"`, `waitFor: 500`, each into its own directory:

| directory | url |
|---|---|
| `$SCRATCH/covers/v3` | `http://127.0.0.1:8765/design/cover.html?kind=WEBSITE%20REBUILD&title=i2i%20v3&sub=Progress%2C%20accessibility%20and%20health%20reports%20for%20the%20new%20i2i%20website&mono=v3` |
| `$SCRATCH/covers/v3-progress-report` | `http://127.0.0.1:8765/design/cover.html?kind=PROGRESS%20REPORT&title=The%20New%20i2i%20Website&sub=Where%20the%20rebuild%20stands%20%E2%80%94%20updated%20week%20by%20week&mono=PR` |
| `$SCRATCH/covers/v3-accessibility` | `http://127.0.0.1:8765/design/cover.html?kind=ACCESSIBILITY&title=IDS%20Accessibility%20Assessment&sub=Every%20page%20of%20the%20draft%2C%20checked%20three%20ways&mono=IDS` |
| `$SCRATCH/covers/v3-health-check` | `http://127.0.0.1:8765/design/cover.html?kind=HEALTH%20CHECK&title=Website%20Health%20Check&sub=i2i.illinois.gov%20in%20July%202026%20%E2%80%94%20the%20baseline%20for%20the%20rebuild&mono=HC` |

- [ ] **Step 5: Move, size-check and compress them; stop the server**

```bash
cd $REPO/astro
for n in v3 v3-progress-report v3-accessibility v3-health-check; do
  src=$(ls -t "$SCRATCH/covers/$n"/*.png | head -1)
  cp "$src" "docs-portal/assets/og/$n.png"
  # A 2× capture comes out 2144×1126; bring it to the 1072×563 the pages declare.
  sips -g pixelWidth "docs-portal/assets/og/$n.png" | grep -q 'pixelWidth: 1072' || sips -z 563 1072 "docs-portal/assets/og/$n.png" >/dev/null
  pngquant --quality=85-98 --speed 1 --strip --force --output "docs-portal/assets/og/$n.png" "docs-portal/assets/og/$n.png"
done
kill "$(cat "$SCRATCH/cover-server.pid")"
file docs-portal/assets/og/*.png && du -h docs-portal/assets/og/*.png
```
Expected: four `PNG image data, 1072 x 563`, each under ~120 KB.

- [ ] **Step 6: Look at each cover** — open each PNG with the Read tool. Check: title fully visible (the assessment title wraps to two lines and stays clear of the footer), watermark faint, brand and footer legible. If a subtitle collides with the footer, shorten `sub` and re-render that cover.

- [ ] **Step 7: Commit**

```bash
cd $REPO
git add astro/docs-portal/assets astro/docs-portal/design
git commit -m "feat(v3): docs portal assets — ICJIA wordmark, self-hosted fonts, cover template and four covers"
```

---

### Task 7: The generator — manifest, layout, base theme, build wiring

**Files:**
- Create: `astro/docs-portal/layout.html`, `astro/docs-portal/styles.css`, `astro/docs-portal/docs.json`, `astro/docs-portal/build.mjs`
- Modify: `astro/package.json` (scripts), `astro/tests/unit/build.test.ts:157-172`
- Test: `astro/tests/unit/docsPortalBuild.test.ts`

**Interfaces:**
- Consumes: everything from Tasks 2–5; the assets from Task 6.
- Produces: `generate({ portalDir?, outDir?, context?, log? }) → { skipped: boolean, files: string[] }` — `files` are output paths relative to `outDir`, forward slashes, sorted. Scripts `pnpm docs:portal` and `pnpm test:portal`.

- [ ] **Step 1: Write the failing integration test** — `astro/tests/unit/docsPortalBuild.test.ts`:

```ts
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { generate } from '../../docs-portal/build.mjs';
import { PortalError } from '../../docs-portal/lib/manifest.mjs';

// The generator end to end, from a small fixture: what it publishes, what it
// refuses to publish, and that a production build publishes nothing. The last
// test builds the real docs.json against the real reports in docs/v3/.

const REAL_PORTAL = fileURLToPath(new URL('../../docs-portal/', import.meta.url));
const quiet = () => {};

let root: string;
let portalDir: string;
let sourceDir: string;
let outDir: string;

const put = (file: string, content: string | Buffer) => {
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, content);
};

beforeEach(() => {
  root = fs.mkdtempSync(path.join(os.tmpdir(), 'docs-portal-'));
  portalDir = path.join(root, 'portal');
  sourceDir = path.join(root, 'source');
  outDir = path.join(root, 'out');

  // The real templates, so the fixture exercises what ships.
  for (const f of ['layout.html', 'styles.css']) {
    put(path.join(portalDir, f), fs.readFileSync(path.join(REAL_PORTAL, f)));
  }
  put(path.join(portalDir, 'assets/og/cover.png'), Buffer.from('png'));
  put(
    path.join(portalDir, 'docs.json'),
    JSON.stringify({
      site: {
        title: 'Fixture Docs',
        description: 'Fixture reports.',
        url: 'https://preview.example.org',
        image: '/docs/assets/og/cover.png',
        rewriteOrigins: ['https://docs.example.org'],
      },
      sections: [
        {
          slug: 'v3',
          title: 'Fixture section',
          description: 'Two fixture reports.',
          category: 'Websites',
          source: '../source',
          url: 'https://preview.example.org',
          image: '/docs/assets/og/cover.png',
          pages: [
            { slug: 'report', title: 'Report', description: 'Weekly.', file: 'report.html', badge: 'latest-week', download: 'report.docx' },
            { slug: 'audit', title: 'Audit', description: 'Audit.', file: 'audit.html', date: '2026-09-22', companions: ['audit-screens.html', 'tables'] },
          ],
        },
      ],
    }),
  );

  put(
    path.join(sourceDir, 'report.html'),
    `<!DOCTYPE html><html><head><style>body{background:#f5e7de}</style></head><body>
<header id="title-block-header"><h1 class="title">Fixture Report</h1></header>
<h3 id="w2">Week 2 · August 9–15, 2026</h3>
<h3 id="w1">Week 1 · August 2–8, 2026</h3>
<p>See <a href="https://docs.example.org/audit.html">the audit</a> and <a href="https://docs.example.org/notes.docx">the notes</a>.</p>
<table><tr><td>1</td></tr></table>
</body></html>`,
  );
  put(path.join(sourceDir, 'report.docx'), Buffer.alloc(2048));
  put(
    path.join(sourceDir, 'audit.html'),
    `<!DOCTYPE html><html><head></head><body>
<header id="title-block-header"><h1 class="title">Fixture Audit</h1></header>
<p><a href="audit-screens.html">gallery</a> <a href="tables/one.csv" download>csv</a></p>
</body></html>`,
  );
  put(path.join(sourceDir, 'audit-screens.html'), '<!DOCTYPE html><html><body><p>Screens</p></body></html>');
  put(path.join(sourceDir, 'tables/one.csv'), 'a,b\n1,2\n');
  // Beside the reports but not in the manifest — must never be published.
  put(path.join(sourceDir, 'MERGE-CHECKLIST.md'), 'cc someone@illinois.gov\n');
});

afterEach(() => {
  fs.rmSync(root, { recursive: true, force: true });
});

const build = (context = 'branch-deploy') => generate({ portalDir, outDir, context, log: quiet });
const read = (rel: string) => fs.readFileSync(path.join(outDir, rel), 'utf8');

describe('docs portal: generator', () => {
  it('writes nothing on a production build, and clears what an earlier build left', () => {
    put(path.join(outDir, 'stale.html'), 'old');
    expect(build('production')).toEqual({ skipped: true, files: [] });
    expect(fs.existsSync(outDir)).toBe(false);
  });

  it('publishes the pages, the download and the companions — and nothing else', () => {
    expect(build().files).toEqual([
      'assets/og/cover.png',
      'assets/portal.css',
      'index.html',
      'v3/audit-screens.html',
      'v3/audit.html',
      'v3/index.html',
      'v3/report.docx',
      'v3/report.html',
      'v3/tables/one.csv',
    ]);
  });

  it('wraps each report in the portal shell, without the report’s own styles', () => {
    build();
    const html = read('v3/report.html');
    expect(html).toContain('<meta name="robots" content="noindex, nofollow" />');
    expect(html).toContain('<link rel="canonical" href="https://preview.example.org/docs/v3/report.html" />');
    expect(html).toContain('<nav class="breadcrumb" aria-label="Breadcrumb">');
    expect(html).toContain('<article class="prose-doc">');
    expect(html).toContain('Fixture Report');
    expect(html).toContain('<div class="table-scroll" tabindex="0"><table>');
    expect(html).not.toContain('#f5e7de');
    expect(html).not.toMatch(/<script\b/i);
  });

  it('points links at the portal’s copy only when the portal publishes the file', () => {
    build();
    const html = read('v3/report.html');
    expect(html).toContain('<a href="audit.html">the audit</a>');
    expect(html).toContain('<a href="https://docs.example.org/notes.docx">the notes</a>');
  });

  it('badges the weekly report with its newest diary week, and dates the rest', () => {
    build();
    const landing = read('v3/index.html');
    expect(landing).toContain('<p class="doc-card__date">Week 2 · August 9–15, 2026</p>');
    expect(landing).toContain('<time datetime="2026-09-22">September 22, 2026</time>');
    expect(read('index.html')).toContain('Updated <b><time datetime="2026-09-22">September 22, 2026</time></b>');
  });

  it('offers the Word version on the report page', () => {
    build();
    expect(read('v3/report.html')).toContain('<a class="doc-tools__download" href="report.docx" download>');
    expect(read('v3/report.html')).toContain('.docx · 2 KB');
  });

  it('refuses to publish an email address, and leaves nothing behind', () => {
    put(path.join(sourceDir, 'tables/two.csv'), 'contact\na.person@illinois.gov\n');
    expect(() => build()).toThrow(PortalError);
    expect(() => build()).toThrow(/v3\/tables\/two\.csv: contains an email address/);
    expect(fs.existsSync(outDir)).toBe(false);
  });

  it('refuses to publish a script', () => {
    put(path.join(sourceDir, 'audit.html'), '<html><body><p>x</p><script>alert(1)</script></body></html>');
    expect(() => build()).toThrow(/v3\/audit\.html: contains a <script>/);
  });

  it('fails when a file the manifest names is missing', () => {
    fs.rmSync(path.join(sourceDir, 'audit-screens.html'));
    expect(() => build()).toThrow(/companion not found: .*audit-screens\.html/);
  });

  it('fails when the weekly report names no week', () => {
    put(path.join(sourceDir, 'report.html'), '<html><body><p>No diary.</p></body></html>');
    expect(() => build()).toThrow(/names no diary week/);
  });

  it('builds the real docs.json against the real reports', () => {
    const real = path.join(root, 'real');
    const { files } = generate({ outDir: real, context: 'dev', log: quiet });
    for (const f of [
      'index.html',
      'v3/index.html',
      'v3/i2i-v3-progress-report-v1.1.html',
      'v3/i2i-v3-progress-report-v1.1.docx',
      'v3/IDS-accessibility-assessment-i2i-v3draft.html',
      'v3/IDS-accessibility-assessment-i2i-v3draft-screens.html',
      'v3/assets/audit/tables/all-tables.zip',
      'v3/i2i-website-health-check.html',
      'assets/portal.css',
      'assets/og/v3.png',
    ]) {
      expect(files).toContain(f);
    }
    expect(files.some((f) => /MERGE-CHECKLIST|annotations|publish\.sh|report\.css/i.test(f))).toBe(false);
    const landing = fs.readFileSync(path.join(real, 'v3/index.html'), 'utf8');
    const titles = [...landing.matchAll(/<h2 class="doc-card__title">([^<]*)<\/h2>/g)].map((m) => m[1]);
    expect(titles).toEqual(['Progress Report', 'IDS Accessibility Assessment', 'Website Health Check']);
  });
});
```

- [ ] **Step 2: Run it to verify it fails**

Run: `pnpm exec vitest run tests/unit/docsPortalBuild.test.ts`
Expected: FAIL — cannot resolve `../../docs-portal/build.mjs`.

- [ ] **Step 3: Write the page shell** — `astro/docs-portal/layout.html`:

```html
<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>{{TITLE}}</title>
  <meta name="description" content="{{DESCRIPTION}}" />
  <!-- Public, but not for search engines. netlify.toml sends the same as an
       X-Robots-Tag header for /docs/*, which also covers the downloads. -->
  <meta name="robots" content="noindex, nofollow" />
  <meta name="color-scheme" content="dark" />
  <meta name="theme-color" content="#0b1524" />
  <link rel="canonical" href="{{CANONICAL}}" />
  <link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect width='32' height='32' rx='7' fill='%230e4474'/%3E%3Cg stroke='%23e8c46a' stroke-width='2.2' stroke-linecap='round'%3E%3Cpath d='M10 11h12M10 16h12M10 21h7'/%3E%3C/g%3E%3C/svg%3E" />

  <!-- Link previews (Teams, Slack, email). The portal is public, so these
       unfurl — unlike icjia-docs, whose password hides its covers. -->
  <meta property="og:type" content="website" />
  <meta property="og:site_name" content="i2i v3 Documentation" />
  <meta property="og:title" content="{{TITLE}}" />
  <meta property="og:description" content="{{DESCRIPTION}}" />
  <meta property="og:url" content="{{CANONICAL}}" />
  <meta property="og:image" content="{{OG_IMAGE}}" />
  <meta property="og:image:width" content="1072" />
  <meta property="og:image:height" content="563" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="{{TITLE}}" />
  <meta name="twitter:description" content="{{DESCRIPTION}}" />
  <meta name="twitter:image" content="{{OG_IMAGE}}" />

  <!-- Self-hosted fonts: the site's CSP allows font-src 'self' only. -->
  <link rel="preload" href="/docs/assets/fonts/public-sans-latin-wght-normal.woff2" as="font" type="font/woff2" crossorigin />
  <link rel="stylesheet" href="/docs/assets/portal.css?v={{CSSV}}" />
</head>
<body>
  <a class="skip-link" href="#main">Skip to content</a>

  <header class="site-header">
    <div class="wrap site-header__inner">
      <a class="brand" href="/docs/" aria-label="ICJIA Documentation — portal home">
        <img class="brand__logo" src="/docs/assets/icjia-logo.png" alt="" width="41" height="29" />
        <span class="brand__text">
          <span class="brand__sep" aria-hidden="true">/</span>
          <span class="brand__name">Documentation</span>
        </span>
      </a>
      <a class="header-link" href="/" target="_blank" rel="noopener"><span class="header-link__long">Open the </span>v3 draft<span aria-hidden="true"> ↗</span><span class="u-visually-hidden"> (opens in a new tab)</span></a>
    </div>
  </header>

  <main id="main" class="main">
    <div class="wrap">
      {{MAIN}}
    </div>
  </main>

  <footer class="site-footer">
    <div class="wrap site-footer__inner">
      <p class="site-footer__line">ICJIA Web Team · Temporary documentation portal</p>
      <p class="site-footer__meta">Not indexed by search engines · © {{YEAR}}</p>
    </div>
  </footer>
</body>
</html>
```

- [ ] **Step 4: Write the base theme** — `astro/docs-portal/styles.css` (Task 8 appends the reports' components to this file):

```css
/* The /docs/ portal's stylesheet — dark only.
 *
 * Ported from ICJIA/icjia-docs src/styles.css. Its dark palette is the only
 * palette here, and this is plain CSS: icjia-docs compiles through Tailwind but
 * uses almost none of it, and the portal stays out of the i2i site's Tailwind
 * build entirely. Without Tailwind there is no preflight reset, so the few
 * resets the port relied on are written out (box-sizing, footer margins, the
 * skip link's underline, code-block font).
 *
 * Served as /docs/assets/portal.css; build.mjs stamps the URL with a content
 * hash. Layers as in icjia-docs: base, then components. The print blocks at
 * the end are unlayered on purpose — unlayered rules outrank layered ones. */

@layer base, components;

/* ---- Fonts ----------------------------------------------------------------
 * Self-hosted: the site's CSP is font-src 'self' data:. Public Sans is a
 * variable font, so one file per style covers every weight. */
@font-face {
  font-family: "Public Sans";
  font-style: normal;
  font-weight: 100 900;
  font-display: swap;
  src: url("fonts/public-sans-latin-wght-normal.woff2") format("woff2");
}
@font-face {
  font-family: "Public Sans";
  font-style: italic;
  font-weight: 100 900;
  font-display: swap;
  src: url("fonts/public-sans-latin-wght-italic.woff2") format("woff2");
}
@font-face {
  font-family: "IBM Plex Mono";
  font-style: normal;
  font-weight: 400;
  font-display: swap;
  src: url("fonts/ibm-plex-mono-latin-400-normal.woff2") format("woff2");
}
@font-face {
  font-family: "IBM Plex Mono";
  font-style: normal;
  font-weight: 600;
  font-display: swap;
  src: url("fonts/ibm-plex-mono-latin-600-normal.woff2") format("woff2");
}

/* ---- Design tokens: icjia-docs' dark palette, derived from ICJIA navy ----- */
:root {
  --font-display: "Public Sans", "Helvetica Neue", Helvetica, Arial, system-ui, sans-serif;
  --font-sans: "Public Sans", "Helvetica Neue", Helvetica, Arial, system-ui, sans-serif;
  --font-mono: "IBM Plex Mono", ui-monospace, "SF Mono", Menlo, Consolas, monospace;

  --bg: #0b1524;
  --surface: #101f33;
  --surface-2: #15263d;
  --surface-3: #1b3049;
  --border: #24344b;
  --border-strong: #35496380;
  --text: #eaf0f7;
  --muted: #a2b3c6;
  --brand: #74b4ff;
  --brand-strong: #9ecbff;
  --on-brand: #0b1524;
  --gold: #e8c46a;
  --ring: #74b4ff;
  --up: #57cf82;
  --down: #f2827a;
  --draft: #b3261e;
  --row-alt: #13243a;
  --row-hover: #1c3150;

  --ph-l1: 0.34;
  --ph-l2: 0.19;
  --ledger-line: rgba(233, 240, 247, 0.05);
  --ph-fg: rgba(174, 203, 235, 0.14);

  --shadow: 0 1px 2px rgba(0, 0, 0, 0.4), 0 12px 34px rgba(0, 0, 0, 0.34);
  --shadow-hover: 0 2px 6px rgba(0, 0, 0, 0.45), 0 22px 54px rgba(0, 0, 0, 0.5);

  --radius: 14px;
  --radius-sm: 9px;
  --maxw: 1120px;
  /* The report reading column. icjia-docs uses 44rem; these reports carry
     wide tables, so a little more. */
  --measure: 52rem;
}

/* ---- Base ------------------------------------------------------------------ */
@layer base {
  *, *::before, *::after { box-sizing: border-box; }
  html {
    background-color: var(--bg);
    color: var(--text);
    font-family: var(--font-sans);
    -webkit-text-size-adjust: 100%;
    color-scheme: dark;
  }
  body {
    margin: 0;
    min-height: 100dvh;
    display: flex;
    flex-direction: column;
    line-height: 1.6;
    -webkit-font-smoothing: antialiased;
    text-rendering: optimizeLegibility;
  }
  h1, h2, h3, h4 {
    font-family: var(--font-display);
    font-weight: 700;
    line-height: 1.1;
    letter-spacing: -0.018em;
    margin: 0;
    text-wrap: balance;
  }
  a { color: var(--brand); text-underline-offset: 3px; }
  img, svg { max-width: 100%; display: block; }
  img { height: auto; }
  ::selection { background: color-mix(in oklab, var(--brand) 30%, transparent); }
  :focus-visible { outline: 2px solid var(--ring); outline-offset: 2px; border-radius: 4px; }

  .u-visually-hidden {
    position: absolute;
    width: 1px;
    height: 1px;
    padding: 0;
    margin: -1px;
    overflow: hidden;
    clip: rect(0, 0, 0, 0);
    white-space: nowrap;
    border: 0;
  }

  .skip-link {
    position: absolute;
    left: 12px;
    top: -60px;
    z-index: 50;
    background: var(--surface);
    color: var(--text);
    border: 1px solid var(--border-strong);
    padding: 10px 16px;
    border-radius: var(--radius-sm);
    box-shadow: var(--shadow);
    text-decoration: none;
    transition: top 0.18s ease;
  }
  .skip-link:focus { top: 12px; }

  @media (prefers-reduced-motion: reduce) {
    *, ::before, ::after {
      animation-duration: 0.001ms !important;
      animation-iteration-count: 1 !important;
      transition-duration: 0.001ms !important;
      scroll-behavior: auto !important;
    }
  }
}

/* ---- Components ----------------------------------------------------------- */
@layer components {
  .wrap {
    width: 100%;
    max-width: var(--maxw);
    margin-inline: auto;
    padding-inline: clamp(1rem, 4vw, 2.5rem);
  }

  /* Header */
  .site-header {
    position: sticky;
    top: 0;
    z-index: 20;
    background: color-mix(in oklab, var(--bg) 82%, transparent);
    backdrop-filter: saturate(1.4) blur(10px);
    border-bottom: 1px solid var(--border);
  }
  .site-header__inner {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 1rem;
    height: 64px;
  }
  .brand {
    display: inline-flex;
    align-items: center;
    gap: 0.7rem;
    color: var(--text);
    text-decoration: none;
    font-weight: 600;
  }
  /* The ICJIA wordmark is a navy chip; a hairline ring lifts it off the header. */
  .brand__logo {
    height: 29px;
    width: auto;
    flex: none;
    border-radius: 6px;
    box-shadow: 0 0 0 1px rgba(255, 255, 255, 0.14), 0 1px 3px rgba(0, 0, 0, 0.3);
  }
  .brand__text { display: inline-flex; align-items: baseline; gap: 0.45rem; font-size: 0.98rem; letter-spacing: 0.01em; }
  .brand__sep { color: var(--border-strong); font-weight: 400; }
  .brand__name { color: var(--muted); font-weight: 500; }
  /* Where icjia-docs keeps its theme toggle. This portal is dark only, and the
     place a reader most often wants next is the draft itself. */
  .header-link {
    display: inline-flex;
    align-items: center;
    height: 38px;
    padding-inline: 0.9rem;
    background: var(--surface);
    color: var(--text);
    border: 1px solid var(--border);
    border-radius: 999px;
    font-family: var(--font-mono);
    font-size: 0.72rem;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    text-decoration: none;
    white-space: nowrap;
    transition: border-color 0.18s ease, background 0.18s ease;
  }
  .header-link:hover { border-color: var(--border-strong); background: var(--surface-2); }
  @media (max-width: 30rem) {
    .header-link__long { display: none; }
  }

  .main { flex: 1 0 auto; padding-block: clamp(2.25rem, 6vw, 4.5rem); }

  /* Footer */
  .site-footer { border-top: 1px solid var(--border); background: var(--surface); color: var(--muted); }
  .site-footer__inner {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 0.5rem;
    padding-block: 1.25rem;
    font-family: var(--font-mono);
    font-size: 0.72rem;
    letter-spacing: 0.05em;
  }
  .site-footer__inner p { margin: 0; }

  /* Hero (portal home) */
  .hero { max-width: 46rem; margin-bottom: clamp(2rem, 5vw, 3.25rem); }
  .eyebrow {
    font-family: var(--font-mono);
    font-size: 0.74rem;
    letter-spacing: 0.16em;
    text-transform: uppercase;
    color: var(--brand);
    margin: 0 0 0.9rem;
    display: inline-flex;
    align-items: center;
    gap: 0.6rem;
  }
  .eyebrow::before { content: ""; width: 26px; height: 1px; background: var(--gold); }
  .hero h1 { font-size: clamp(2.2rem, 6vw, 3.5rem); font-weight: 800; letter-spacing: -0.03em; }
  .hero__lead { color: var(--muted); font-size: clamp(1.05rem, 2.4vw, 1.25rem); margin: 1rem 0 0; max-width: 40rem; }
  .index-meta {
    display: flex;
    flex-wrap: wrap;
    gap: 0.5rem 1.4rem;
    margin-top: 1.6rem;
    padding-top: 1.3rem;
    border-top: 1px solid var(--border);
    font-family: var(--font-mono);
    font-size: 0.78rem;
    letter-spacing: 0.04em;
    color: var(--muted);
  }
  .index-meta b { color: var(--text); font-weight: 600; }

  /* Breadcrumb + section head */
  .breadcrumb {
    font-family: var(--font-mono);
    font-size: 0.76rem;
    letter-spacing: 0.05em;
    color: var(--muted);
    margin-bottom: 1.4rem;
    display: flex;
    align-items: center;
    gap: 0.5rem;
    flex-wrap: wrap;
  }
  .breadcrumb a { color: var(--muted); text-decoration: none; }
  .breadcrumb a:hover { color: var(--brand); }
  .breadcrumb__sep { color: var(--border-strong); }
  .breadcrumb__current { color: var(--text); }

  .section-head { max-width: 46rem; margin-bottom: clamp(1.75rem, 4vw, 2.75rem); }
  .section-head h1 { font-size: clamp(2rem, 5vw, 3rem); }
  .section-head__site-link {
    color: inherit;
    overflow-wrap: anywhere; /* a site address is one unbreakable word (WCAG 1.4.10) */
    text-decoration: underline;
    text-decoration-color: var(--border-strong);
    text-decoration-thickness: 2px;
    text-underline-offset: 8px;
  }
  .section-head__site-link:hover { color: var(--brand); text-decoration-color: currentColor; }
  .section-head__site-link:focus-visible { outline: 2px solid var(--ring); outline-offset: 4px; border-radius: 6px; }
  .section-head__lead { color: var(--muted); font-size: clamp(1.02rem, 2.2vw, 1.18rem); margin: 0.9rem 0 0; }

  /* Card groups */
  .card-group { margin-top: clamp(2rem, 5vw, 3rem); }
  .card-group:first-of-type { margin-top: 0; }
  .card-group__head { display: flex; align-items: center; gap: 1rem; margin-bottom: 1.3rem; }
  .card-group__title {
    font-family: var(--font-mono);
    font-size: 0.78rem;
    font-weight: 600;
    letter-spacing: 0.14em;
    text-transform: uppercase;
    color: var(--muted);
    white-space: nowrap;
  }
  .card-group__rule { flex: 1; height: 1px; background: var(--border); }
  .card-group__count { font-family: var(--font-mono); font-size: 0.72rem; color: var(--muted); opacity: 0.8; }
  @media (max-width: 30rem) {
    .card-group__title { white-space: normal; }
  }

  /* Card grid: 1 / 2 / 3 columns */
  .card-grid { display: grid; gap: clamp(1.1rem, 2.4vw, 1.6rem); grid-template-columns: 1fr; }
  @media (min-width: 640px) {
    .card-grid { grid-template-columns: repeat(2, 1fr); }
  }
  @media (min-width: 1000px) {
    .card-grid { grid-template-columns: repeat(3, 1fr); }
  }

  /* The card */
  .doc-card {
    position: relative;
    display: flex;
    flex-direction: column;
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: var(--radius);
    overflow: hidden;
    box-shadow: var(--shadow);
    transition: transform 0.2s ease, box-shadow 0.2s ease, border-color 0.2s ease;
  }
  .doc-card:hover { transform: translateY(-4px); box-shadow: var(--shadow-hover); border-color: var(--border-strong); }
  .doc-card:has(.doc-card__cta:focus-visible) { outline: 2px solid var(--ring); outline-offset: 2px; }
  .doc-card__media { position: relative; }
  .doc-card__cover {
    position: relative;
    aspect-ratio: 1200 / 630;
    background: var(--surface-2);
    border-bottom: 1px solid var(--border);
  }
  .doc-card__cover img { width: 100%; height: 100%; object-fit: cover; }
  /* Gold hairline seam under the cover — icjia-docs' signature accent. */
  .doc-card__cover::after {
    content: "";
    position: absolute;
    left: 0;
    right: 0;
    bottom: -1px;
    height: 2px;
    background: linear-gradient(90deg, var(--gold), transparent 65%);
    opacity: 0.55;
    transition: opacity 0.2s ease;
  }
  .doc-card:hover .doc-card__cover::after { opacity: 1; }
  /* Managers scan these to see when each report was produced, so the date rides
     the cover as a near-opaque chip that reads on any cover. */
  .doc-card__date {
    position: absolute;
    top: 0.7rem;
    right: 0.7rem;
    z-index: 2;
    margin: 0;
    padding: 0.34rem 0.62rem;
    border-radius: 9px;
    background: rgba(9, 18, 32, 0.9);
    border: 1px solid rgba(232, 196, 106, 0.65);
    color: #f4f7fb;
    font-family: var(--font-mono);
    font-size: 0.72rem;
    font-weight: 600;
    letter-spacing: 0.05em;
    text-transform: uppercase;
    white-space: nowrap;
    box-shadow: 0 2px 10px rgba(0, 0, 0, 0.35);
    pointer-events: none;
  }
  .doc-card__cover--placeholder {
    --_h: var(--ph-hue, 224);
    background:
      repeating-linear-gradient(0deg, transparent 0 21px, var(--ledger-line) 21px 22px),
      linear-gradient(140deg, oklch(var(--ph-l1) 0.055 var(--_h)), oklch(var(--ph-l2) 0.05 var(--_h)));
    display: grid;
    place-items: center;
  }
  .doc-card__monogram {
    font-family: var(--font-display);
    font-weight: 600;
    font-size: clamp(2.4rem, 7vw, 3.4rem);
    letter-spacing: 0.02em;
    color: var(--ph-fg);
    line-height: 1;
    user-select: none;
  }
  .doc-card__stamp {
    position: absolute;
    top: 0.75rem;
    left: 0.85rem;
    font-family: var(--font-mono);
    font-size: 0.6rem;
    letter-spacing: 0.14em;
    text-transform: uppercase;
    color: var(--ph-fg);
  }
  .doc-card__body { display: flex; flex-direction: column; flex: 1; padding: 1.15rem 1.25rem 1.35rem; }
  .doc-card__eyebrow {
    font-family: var(--font-mono);
    font-size: 0.71rem;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    color: var(--muted);
    margin: 0 0 0.6rem;
  }
  .doc-card__title { font-size: 1.32rem; color: var(--text); margin: 0; }
  /* Section-card titles link to the site in a new tab; the card's stretched CTA
     sits at z-index 1, so the title link rides above it. */
  .doc-card__title-link {
    position: relative;
    z-index: 2;
    color: inherit;
    text-decoration: underline;
    text-decoration-color: var(--border-strong);
    text-decoration-thickness: 1px;
    text-underline-offset: 4px;
  }
  .doc-card__title-link:hover { color: var(--brand); text-decoration-color: currentColor; }
  .doc-card__title-link:focus-visible { outline: 2px solid var(--ring); outline-offset: 3px; border-radius: 4px; }
  .doc-card__summary { color: var(--muted); margin: 0.55rem 0 0; font-size: 0.96rem; }
  .doc-card__cta {
    margin-top: auto;
    padding-top: 1.1rem;
    display: inline-flex;
    align-items: center;
    gap: 0.4rem;
    align-self: flex-start;
    color: var(--brand);
    font-weight: 600;
    font-size: 0.9rem;
    text-decoration: none;
  }
  .doc-card__cta svg { width: 16px; height: 16px; transition: transform 0.2s ease; }
  .doc-card:hover .doc-card__cta svg { transform: translateX(4px); }
  .doc-card__cta::after { content: ""; position: absolute; inset: 0; z-index: 1; }
  .doc-card__cta:focus-visible { outline: none; }

  /* ---- The wrapped report --------------------------------------------------- */
  .doc-tools { max-width: var(--measure); margin: -0.4rem auto 1.8rem; }
  .doc-tools__download {
    display: inline-flex;
    align-items: center;
    gap: 0.55rem;
    padding: 0.5rem 0.95rem;
    background: var(--surface);
    color: var(--text);
    border: 1px solid var(--border-strong);
    border-radius: 999px;
    font-size: 0.9rem;
    font-weight: 600;
    text-decoration: none;
    transition: border-color 0.18s ease, background 0.18s ease;
  }
  .doc-tools__download:hover { border-color: var(--brand); background: var(--surface-2); }
  .doc-tools__download svg { width: 16px; height: 16px; color: var(--gold); flex: none; }
  .doc-tools__meta { font-family: var(--font-mono); font-size: 0.72rem; letter-spacing: 0.04em; color: var(--muted); font-weight: 400; }

  .prose-doc {
    max-width: var(--measure);
    margin-inline: auto;
    font-size: 1.02rem;
    line-height: 1.72;
    color: var(--text);
    overflow-wrap: break-word;
  }
  .prose-doc > :first-child { margin-top: 0; }

  /* pandoc's title block */
  #title-block-header { margin-bottom: 2.4rem; padding-bottom: 1.6rem; border-bottom: 1px solid var(--border); }
  .prose-doc .title {
    overflow-wrap: anywhere;
    font-family: var(--font-display);
    font-size: clamp(2rem, 5vw, 2.9rem);
    font-weight: 800;
    line-height: 1.06;
    letter-spacing: -0.03em;
    margin: 0;
  }
  .prose-doc .subtitle { color: var(--muted); font-size: 1.15rem; font-weight: 400; margin: 0.75rem 0 0; }
  .prose-doc .author { font-family: var(--font-mono); font-size: 0.79rem; letter-spacing: 0.03em; color: var(--muted); margin: 0.9rem 0 0; }
  /* The report date is load-bearing: a gold-accented badge with a calendar icon. */
  .prose-doc .date {
    display: inline-flex;
    align-items: center;
    gap: 0.5rem;
    margin: 1.15rem 0 0;
    padding: 0.5rem 0.95rem;
    border-radius: 11px;
    border: 1px solid var(--border-strong);
    border-left: 4px solid var(--gold);
    background: var(--surface-2);
    font-family: var(--font-display);
    font-size: 1.2rem;
    font-weight: 700;
    color: var(--text);
  }
  .prose-doc .date::before {
    content: "";
    flex: none;
    width: 1.15em;
    height: 1.15em;
    background-color: var(--gold);
    -webkit-mask: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Crect x='3' y='4.5' width='18' height='17' rx='2.5'/%3E%3Cpath d='M3 9.5h18M8 2.5v4M16 2.5v4'/%3E%3C/svg%3E") center / contain no-repeat;
    mask: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Crect x='3' y='4.5' width='18' height='17' rx='2.5'/%3E%3Cpath d='M3 9.5h18M8 2.5v4M16 2.5v4'/%3E%3C/svg%3E") center / contain no-repeat;
  }

  .prose-doc :is(h1, h2, h3, h4) {
    font-family: var(--font-display);
    color: var(--text);
    line-height: 1.2;
    letter-spacing: -0.01em;
    margin: 2.4rem 0 0.7rem;
    overflow-wrap: anywhere;
  }
  .prose-doc h1 { font-size: 1.8rem; }
  .prose-doc h2 { font-size: 1.4rem; }
  .prose-doc h3 { font-size: 1.16rem; }
  .prose-doc h4 { font-size: 1.04rem; }
  .prose-doc :is(h1, h2, h3, h4) + * { margin-top: 0.45rem; }

  .prose-doc p { margin: 1.05rem 0; }
  .prose-doc strong { color: var(--text); font-weight: 700; }
  .prose-doc em { color: var(--text); }
  .prose-doc .trend-up { color: var(--up); font-weight: 700; }
  .prose-doc .trend-down { color: var(--down); font-weight: 700; }
  .prose-doc a {
    color: var(--brand);
    text-decoration: underline;
    text-underline-offset: 2px;
    text-decoration-color: color-mix(in oklab, var(--brand) 45%, transparent);
  }
  .prose-doc a:hover { text-decoration-color: var(--brand); }
  .prose-doc :is(ul, ol) { margin: 1.05rem 0; padding-left: 1.45rem; }
  .prose-doc li { margin: 0.4rem 0; }
  .prose-doc li::marker { color: var(--gold); }
  .prose-doc hr { border: 0; border-top: 1px solid var(--border); margin: 2rem 0; }

  /* Charts and screenshots are drawn for white paper: frame them on white. */
  .prose-doc img {
    margin: 1.6rem auto;
    background: #fff;
    border: 1px solid var(--border);
    border-radius: 10px;
  }

  .prose-doc code {
    font-family: var(--font-mono);
    font-size: 0.86em;
    background: var(--surface-2);
    border: 1px solid var(--border);
    border-radius: 5px;
    padding: 0.1em 0.4em;
  }
  .prose-doc :is(p, li, td) code { overflow-wrap: anywhere; }
  .prose-doc pre {
    font-family: var(--font-mono);
    background: var(--surface-2);
    border: 1px solid var(--border);
    border-radius: 10px;
    padding: 1rem 1.1rem;
    overflow-x: auto;
    margin: 1.3rem 0;
  }
  .prose-doc pre code { background: none; border: 0; padding: 0; font-size: 0.85rem; }
  .prose-doc pre:focus-visible { border-radius: 10px; }

  .table-scroll { overflow-x: auto; margin: 1.5rem 0; border: 1px solid var(--border); border-radius: 10px; }
  .table-scroll:focus-visible { border-radius: 10px; }
  .prose-doc table { border-collapse: collapse; width: 100%; font-size: 0.9rem; }
  .prose-doc :is(th, td) { padding: 0.6rem 0.85rem; text-align: left; vertical-align: top; border-bottom: 1px solid var(--border); }
  .prose-doc thead th {
    background: var(--surface-2);
    font-family: var(--font-mono);
    font-size: 0.71rem;
    text-transform: uppercase;
    letter-spacing: 0.05em;
    color: var(--muted);
  }
  .prose-doc tbody tr:last-child td { border-bottom: 0; }

  .doc-foot { max-width: var(--measure); margin: 2.5rem auto 0; padding-top: 1.4rem; border-top: 1px solid var(--border); }
  .doc-foot a { color: var(--brand); text-decoration: none; font-weight: 600; font-size: 0.94rem; }
  .doc-foot a:hover { text-decoration: underline; }
}

/* ---- Print ------------------------------------------------------------------
 * These reports get printed and PDF'd for meetings. Browsers drop background
 * colours by default but always print text colour, so the dark theme would put
 * near-white text on white paper. Force light tokens for print and strip the
 * screen chrome. Unlayered, so it outranks everything above. */
@media print {
  :root {
    --bg: #ffffff;
    --surface: #ffffff;
    --surface-2: #f2f5f9;
    --surface-3: #eef2f8;
    --border: #c9d2dd;
    --border-strong: #9aabbd;
    --text: #16202e;
    --muted: #454f5e;
    --brand: #0e4474;
    --brand-strong: #0e4474;
    --on-brand: #ffffff;
    --gold: #7d5f10;
    --up: #10592a;
    --down: #a81f1f;
    --row-alt: #f6f8fb;
    --row-hover: #ffffff;
    --shadow: none;
    --shadow-hover: none;
    color-scheme: light;
  }
  html, body { background: #fff; color: var(--text); }
  @page { margin: 0.75in; }
  .site-header, .site-footer, .skip-link, .header-link, .breadcrumb, .doc-tools, .doc-foot { display: none; }
  .main { padding-block: 0; }
  .wrap { max-width: none; padding-inline: 0; }
  .prose-doc { max-width: none; font-size: 10.5pt; }
  .table-scroll { overflow: visible; border: 0; margin: 0.9rem 0; }
  .prose-doc table { font-size: 8.5pt; }
  .prose-doc thead th { background: none; border-bottom: 1.5px solid var(--muted); }
  .prose-doc thead { display: table-header-group; }
  .prose-doc :is(tr, img, blockquote) { break-inside: avoid; }
  .prose-doc :is(h1, h2, h3) { break-after: avoid; }
  .prose-doc :is(p, li) { orphans: 3; widows: 3; }
  .prose-doc .date::before { display: none; }
  .doc-card__date { background: none; color: var(--text); border-color: var(--border-strong); box-shadow: none; }
  .doc-card { break-inside: avoid; box-shadow: none; }
  .prose-doc a[href^="http"]::after {
    content: " (" attr(href) ")";
    font-size: 0.8em;
    font-weight: 400;
    color: var(--muted);
    word-break: break-all;
  }
}
```

- [ ] **Step 5: Write the manifest** — `astro/docs-portal/docs.json`:

```json
{
  "site": {
    "title": "i2i v3 Documentation",
    "description": "Progress, accessibility and health reports for the rebuild of the i2i website, collected in one place.",
    "url": "https://v3--i2i.netlify.app",
    "image": "/docs/assets/og/v3.png",
    "rewriteOrigins": ["https://i2i-docs.netlify.app"]
  },
  "sections": [
    {
      "slug": "v3",
      "title": "i2i v3 website rebuild",
      "url": "https://v3--i2i.netlify.app",
      "description": "The rebuild of i2i.illinois.gov: where the work stands, how accessible the draft is, and the health check it started from.",
      "category": "Websites",
      "source": "../../docs/v3",
      "image": "/docs/assets/og/v3.png",
      "pages": [
        {
          "slug": "progress-report",
          "title": "Progress Report",
          "description": "Where the rebuild stands — what is done, what comes next, and what i2i still needs to provide. Written for managers, updated in place.",
          "file": "i2i-v3-progress-report-v1.1.html",
          "badge": "latest-week",
          "image": "/docs/assets/og/v3-progress-report.png",
          "download": "i2i-v3-progress-report-v1.1.docx",
          "companions": ["i2i-v3-progress-report-v1.1.md", "i2i-v3-progress-report-v1.1.llm.md"]
        },
        {
          "slug": "accessibility-assessment",
          "title": "IDS Accessibility Assessment",
          "description": "The official accessibility assessment of the draft site — every page checked with Lighthouse, axe-core and Pa11y, in plain language.",
          "file": "IDS-accessibility-assessment-i2i-v3draft.html",
          "date": "2026-09-22",
          "image": "/docs/assets/og/v3-accessibility.png",
          "download": "IDS-accessibility-assessment-i2i-v3draft.docx",
          "companions": [
            "IDS-accessibility-assessment-i2i-v3draft-screens.html",
            "IDS-accessibility-assessment-i2i-v3draft.md",
            "IDS-accessibility-assessment-i2i-v3draft.llm.md",
            "IDS-accessibility-assessment-i2i-v3draft.json",
            "assets/audit/tables",
            "assets/audit/screens"
          ]
        },
        {
          "slug": "health-check",
          "title": "Website Health Check",
          "description": "The July 2026 baseline for the current i2i.illinois.gov — traffic, engagement, accessibility, and a phased plan.",
          "file": "i2i-website-health-check.html",
          "date": "2026-07-23",
          "image": "/docs/assets/og/v3-health-check.png",
          "download": "i2i-website-health-check.docx"
        }
      ]
    }
  ]
}
```

- [ ] **Step 6: Write the generator** — `astro/docs-portal/build.mjs`:

```js
// build.mjs — generate the /docs/ documentation portal from docs.json.
//
// A port of ICJIA/icjia-docs build.js; README.md beside this file explains
// the portal. `pnpm build` runs this before `astro build`, and Astro copies
// public/ into dist/ untouched — so the portal deploys with the site without
// being part of it: no Astro layout, no Tailwind, not in the sitemap, not in
// site search.
//
// NEVER ON THE LIVE SITE. Netlify's build of main (i2i.illinois.gov) runs
// with CONTEXT=production; there this removes public/docs/ and writes nothing
// (docs/v3/MERGE-CHECKLIST.md §7).
//
// Run from astro/:  node docs-portal/build.mjs   (or: pnpm docs:portal)

import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { formatDate, latestWeek } from './lib/dates.mjs';
import { PortalError, validateManifest } from './lib/manifest.mjs';
import { docMain, homeMain, renderLayout, sectionMain } from './lib/render.mjs';
import { prepareReport } from './lib/transform.mjs';

const PORTAL_DIR = path.dirname(fileURLToPath(import.meta.url));
const ASSET_PREFIX = '/docs/assets/';

// What the guard reads as text; everything else (Word, PNG, zip, fonts) is binary.
const TEXT_EXT = new Set(['.html', '.md', '.json', '.csv', '.txt']);
const EMAIL_RE = /[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/;

/** Every file under `dir`, as sorted paths relative to it, with forward slashes. */
function listFiles(dir, prefix = '') {
  return fs
    .readdirSync(dir, { withFileTypes: true })
    .flatMap((e) =>
      e.isDirectory() ? listFiles(path.join(dir, e.name), `${prefix}${e.name}/`) : [`${prefix}${e.name}`],
    )
    .sort();
}

/**
 * What a section publishes, and nothing more: its pages (rendered, not
 * copied), their Word downloads and their companions. Returns the files to
 * copy and the set of every published path, which link repointing consults.
 */
function sectionFiles(section, sourceDir) {
  const copies = new Map(); // path relative to /docs/<slug>/ → absolute source path
  const published = new Set();
  const taken = new Set(['index.html']); // lower-cased; the landing page owns index.html

  const claim = (rel, label) => {
    if (taken.has(rel.toLowerCase())) {
      throw new PortalError(`${label} would overwrite /docs/${section.slug}/${rel}`);
    }
    taken.add(rel.toLowerCase());
    published.add(rel);
  };
  const need = (rel, label) => {
    const abs = path.join(sourceDir, rel);
    if (!fs.existsSync(abs)) throw new PortalError(`${label} not found: ${path.join(section.source, rel)}`);
    return abs;
  };

  for (const p of section.pages) {
    const at = `page "${section.slug}/${p.slug}"`;
    need(p.file, `${at} file`);
    claim(p.file, `${at} file`);
    if (p.download) {
      copies.set(p.download, need(p.download, `${at} download`));
      claim(p.download, `${at} download`);
    }
    for (const c of p.companions ?? []) {
      const abs = need(c, `${at} companion`);
      const entries = fs.statSync(abs).isDirectory()
        ? listFiles(abs).map((f) => [`${c}/${f}`, path.join(abs, f)])
        : [[c, abs]];
      for (const [rel, src] of entries) {
        claim(rel, `${at} companion`);
        copies.set(rel, src);
      }
    }
  }
  return { copies, published };
}

/**
 * The last check before the portal can ship to a public, unauthenticated
 * audience. No published HTML may contain a script: the site's CSP would
 * block it anyway, and this says so at build time instead of in a browser
 * console. No published text may contain an email address: docs/v3 holds
 * MERGE-CHECKLIST.md, which names state employees by address, and this is the
 * backstop behind the manifest's allowlist.
 */
function guard(outDir, files) {
  const problems = [];
  for (const rel of files) {
    const ext = path.extname(rel).toLowerCase();
    if (!TEXT_EXT.has(ext)) continue;
    const text = fs.readFileSync(path.join(outDir, rel), 'utf8');
    if (ext === '.html' && /<script\b/i.test(text)) problems.push(`${rel}: contains a <script>`);
    const email = EMAIL_RE.exec(text);
    if (email) problems.push(`${rel}: contains an email address (${email[0]})`);
  }
  if (problems.length) throw new PortalError(`refusing to publish:\n  ${problems.join('\n  ')}`);
}

export function generate({ portalDir = PORTAL_DIR, outDir, context = process.env.CONTEXT, log = console.log } = {}) {
  const out = outDir ?? path.resolve(portalDir, '..', 'public', 'docs');
  fs.rmSync(out, { recursive: true, force: true });
  if (context === 'production') {
    log('docs portal: skipped — production build (CONTEXT=production). /docs/ is published on the v3 preview only.');
    return { skipped: true, files: [] };
  }

  const manifest = JSON.parse(fs.readFileSync(path.join(portalDir, 'docs.json'), 'utf8'));
  validateManifest(manifest);
  const { site } = manifest;
  const origins = site.rewriteOrigins ?? [];

  /** A cover path from the manifest, checked against docs-portal/assets/. */
  const asset = (webPath, label) => {
    if (!fs.existsSync(path.join(portalDir, 'assets', webPath.slice(ASSET_PREFIX.length)))) {
      throw new PortalError(`${label} not found: ${webPath}`);
    }
  };
  asset(site.image, 'site image');

  // Read every report, date it and settle what each section publishes before
  // writing anything, so a bad manifest leaves no half-built portal.
  const sections = manifest.sections.map((s) => {
    const sourceDir = path.resolve(portalDir, s.source);
    if (!fs.existsSync(sourceDir)) throw new PortalError(`section "${s.slug}" source not found: ${s.source}`);
    if (s.image) asset(s.image, `section "${s.slug}" image`);
    const { copies, published } = sectionFiles(s, sourceDir);
    const pages = s.pages.map((p) => {
      if (p.image) asset(p.image, `page "${s.slug}/${p.slug}" image`);
      const html = fs.readFileSync(path.join(sourceDir, p.file), 'utf8');
      const week = p.badge === 'latest-week' ? latestWeek(html) : null;
      if (p.badge === 'latest-week' && !week) {
        throw new PortalError(`page "${s.slug}/${p.slug}" has badge "latest-week", but ${p.file} names no diary week`);
      }
      return {
        ...p,
        html,
        date: week ? week.start : p.date,
        badge: week ? { iso: null, text: week.label } : { iso: p.date, text: formatDate(p.date) },
        download: p.download
          ? { href: p.download, bytes: fs.statSync(path.join(sourceDir, p.download)).size }
          : null,
      };
    });
    const date = pages.reduce((max, p) => (p.date > max ? p.date : max), '0000-00-00');
    return { ...s, copies, published, pages, date };
  });

  const layout = fs.readFileSync(path.join(portalDir, 'layout.html'), 'utf8');
  const css = fs.readFileSync(path.join(portalDir, 'styles.css'), 'utf8');
  // In the stylesheet URL, so a deploy never renders against an older cached
  // stylesheet — the hazard icjia-docs' ?v= guards against.
  const cssVersion = crypto.createHash('sha256').update(css).digest('hex').slice(0, 10);
  const year = new Date().getFullYear();
  const emit = (rel, fields) => {
    const abs = path.join(out, rel);
    fs.mkdirSync(path.dirname(abs), { recursive: true });
    fs.writeFileSync(abs, renderLayout(layout, { ...fields, year, cssVersion }));
  };

  emit('index.html', {
    title: site.title,
    description: site.description,
    canonical: `${site.url}/docs/`,
    ogImage: `${site.url}${site.image}`,
    main: homeMain(site, sections),
  });

  for (const s of sections) {
    emit(`${s.slug}/index.html`, {
      title: `${s.title} · ${site.title}`,
      description: s.description,
      canonical: `${site.url}/docs/${s.slug}/`,
      ogImage: `${site.url}${s.image ?? site.image}`,
      main: sectionMain(s),
    });
    for (const p of s.pages) {
      emit(`${s.slug}/${p.file}`, {
        title: `${p.title} · ${s.title}`,
        description: p.description,
        canonical: `${site.url}/docs/${s.slug}/${p.file}`,
        ogImage: `${site.url}${p.image ?? s.image ?? site.image}`,
        main: docMain(s, p, prepareReport(p.html, { origins, published: s.published })),
      });
    }
    for (const [rel, src] of s.copies) {
      const dest = path.join(out, s.slug, rel);
      fs.mkdirSync(path.dirname(dest), { recursive: true });
      fs.copyFileSync(src, dest);
    }
  }

  // The portal's own files: fonts, logo, covers, and the stylesheet.
  fs.cpSync(path.join(portalDir, 'assets'), path.join(out, 'assets'), { recursive: true });
  fs.writeFileSync(path.join(out, 'assets', 'portal.css'), css);

  const files = listFiles(out);
  try {
    guard(out, files);
  } catch (err) {
    fs.rmSync(out, { recursive: true, force: true });
    throw err;
  }

  const docs = sections.reduce((n, s) => n + s.pages.length, 0);
  log(
    `✓ docs portal: ${sections.length} section${sections.length === 1 ? '' : 's'} · ` +
      `${docs} document${docs === 1 ? '' : 's'} · ${files.length} files → ${path.relative(process.cwd(), out) || out}`,
  );
  return { skipped: false, files };
}

// Run as a script; stay quiet when imported by the tests.
if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  try {
    generate();
  } catch (err) {
    if (!(err instanceof PortalError)) throw err;
    console.error(`\n✗ docs portal: ${err.message}\n`);
    process.exit(1);
  }
}
```

- [ ] **Step 7: Run the integration tests to verify they pass**

Run: `pnpm exec vitest run tests/unit/docsPortalBuild.test.ts`
Expected: PASS, 11 tests.

- [ ] **Step 8: Wire it into the build** — in `astro/package.json`, change `"build": "astro build",` to:

```json
    "build": "node docs-portal/build.mjs && astro build",
```
and replace the last script line `"test:docs": "playwright test tests/e2e/docs-site.test.ts"` with:

```json
    "test:docs": "playwright test tests/e2e/docs-site.test.ts",
    "docs:portal": "node docs-portal/build.mjs",
    "test:portal": "PORTAL_LIVE=1 playwright test tests/e2e/docs-portal.test.ts"
```

- [ ] **Step 9: Generate the real portal and confirm git ignores it**

```bash
pnpm docs:portal
git -C $REPO status --short astro/public
```
Expected: `✓ docs portal: 1 section · 3 documents · <about 130> files → public/docs`, and no `astro/public/docs` line from `git status`.

- [ ] **Step 10: Full build, then see the site's own tests object to the portal**

```bash
pnpm build && pnpm test
```
Expected: FAIL in `tests/unit/build.test.ts` — "built but not in the sitemap" lists `https://i2i.illinois.gov/docs/` and `…/docs/v3/`, and the canonical test flags the portal's canonicals.

- [ ] **Step 11: Exclude the portal from the site's sitemap/SEO contract** — in `astro/tests/unit/build.test.ts`, inside `builtPages()`, replace `if (entry.isDirectory()) walk(full);` with:

```ts
        if (entry.isDirectory()) {
          // The /docs/ portal (astro/docs-portal/) is copied in from public/:
          // noindex, deliberately outside the sitemap, its own canonicals. It
          // is not part of the site's SEO contract, so these checks skip it.
          if (full === path.join(distPath, 'docs')) continue;
          walk(full);
        }
```

- [ ] **Step 12: Run everything**

Run: `pnpm test`
Expected: PASS — every unit test, including the five new docs-portal files.

- [ ] **Step 13: Prove the portal cannot touch the site's CSS**

```bash
node -e "const h=require('fs').readFileSync('dist/index.html','utf8');const css=(h.match(/<style[^>]*>[\s\S]*?<\/style>/g)||[]).join('');console.log(require('crypto').createHash('sha256').update(css).digest('hex'))" | diff - "$SCRATCH/css-baseline.txt" && echo "CSS unchanged"
```
Expected: `CSS unchanged`.

- [ ] **Step 14: Commit**

```bash
cd $REPO
git add astro/docs-portal/build.mjs astro/docs-portal/docs.json astro/docs-portal/layout.html astro/docs-portal/styles.css astro/package.json astro/tests/unit/docsPortalBuild.test.ts astro/tests/unit/build.test.ts
git commit -m "feat(v3): the /docs/ portal generator — manifest, dark shell, allowlist, guards, skipped on production"
```

---

### Task 8: The reports' own components, in the dark — and a visual pass

**Files:**
- Modify: `astro/docs-portal/styles.css` (append)

**Interfaces:** Consumes the classes the reports ship: `.table-scroll`, `.sheet`, `.sheet__bar`, `.sheet__name`, `.sheet__meta`, `.sheet__csv`, `.sheet__scroll`, `.sheet__n`, `.sheet__key`, `.sheet__key--top`, `.sheet__key-list`, `.ico`, `.ico-key`, `.sourceCode` (+ `.dt .st .fu .ot`), `blockquote`, `details/summary`, links to `https://v3--i2i.netlify.app`.

- [ ] **Step 1: Append the component styles** — add to the end of `astro/docs-portal/styles.css`:

```css
/* ---- The reports' own components, in the dark -----------------------------
 * The reports ship light CSS — docs/v3/report.css, sheetify.py's spreadsheet
 * styles, pandoc's defaults — which build.mjs drops with their <head>. These
 * are dark equivalents of everything they use. */
@layer components {
  /* Wide tables and spreadsheets may use the page's full width. At 70rem the
     content box is 65rem and the column 52rem, leaving 6.5rem either side. */
  @media (min-width: 70rem) {
    .prose-doc > :is(.table-scroll, .sheet) { margin-inline: -6rem; }
  }

  /* Callouts. In these reports a blockquote is a boxed note, often with a
     heading — not a pull quote, so no italics. */
  .prose-doc blockquote {
    margin: 1.6rem 0;
    padding: 1rem 1.25rem;
    background: var(--surface);
    border: 1px solid var(--border);
    border-left: 4px solid var(--gold);
    border-radius: 0 10px 10px 0;
  }
  .prose-doc blockquote > :first-child { margin-top: 0; }
  .prose-doc blockquote > :last-child { margin-bottom: 0; }
  .prose-doc blockquote p { margin: 0.55rem 0; }
  /* The progress report's one call to action — the draft's address — as a pill. */
  .prose-doc blockquote h3 a {
    display: inline-block;
    padding: 0.55rem 1.05rem;
    border-radius: 999px;
    background: var(--brand);
    color: var(--on-brand);
    font-weight: 800;
    text-decoration: none;
    overflow-wrap: anywhere;
  }
  .prose-doc blockquote h3 a:hover { background: var(--brand-strong); }

  /* The draft tag. Every link to the draft site is tagged, because the draft
     looks finished and a reader cannot otherwise tell they are not on
     i2i.illinois.gov (docs/v3/report.css has the full reasoning). The selector
     follows the address, so no link can miss it; pictures carry the wording
     themselves. inline-block keeps the link's underline off the tag. */
  .prose-doc a[href^="https://v3--i2i.netlify.app"]:not(:has(img))::after {
    content: "draft";
    display: inline-block;
    margin-left: 0.35em;
    padding: 0.1em 0.45em;
    border-radius: 4px;
    background: var(--draft);
    color: #fff;
    font-family: var(--font-mono);
    font-size: 0.62em;
    font-weight: 600;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    vertical-align: 0.12em;
    white-space: nowrap;
  }

  /* Pictures that are links: the side-by-side site pictures and the banners. */
  .prose-doc a:hover > img { filter: brightness(1.08); }
  .prose-doc a:focus-visible > img { outline: 3px solid var(--ring); outline-offset: 3px; }

  /* Spreadsheets (sheetify.py): a bar with name, size and CSV download over a
     scrolling grid with a sticky header row and sticky row numbers. */
  .prose-doc .sheet {
    margin: 1.5rem 0 2rem;
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: 10px;
    overflow: hidden;
    box-shadow: var(--shadow);
  }
  .prose-doc .sheet__bar {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 0.5rem 1rem;
    padding: 0.6rem 0.85rem;
    background: var(--surface-2);
    border-bottom: 1px solid var(--border);
    font-size: 0.84rem;
    line-height: 1.35;
  }
  .prose-doc .sheet__name { font-weight: 700; color: var(--text); }
  .prose-doc .sheet__meta {
    font-family: var(--font-mono);
    font-size: 0.72rem;
    letter-spacing: 0.03em;
    color: var(--muted);
    font-variant-numeric: tabular-nums;
  }
  .prose-doc .sheet__csv {
    margin-left: auto;
    padding: 0.3rem 0.75rem;
    border: 1px solid var(--brand);
    border-radius: 999px;
    color: var(--brand);
    font-size: 0.8rem;
    font-weight: 600;
    text-decoration: none;
    white-space: nowrap;
  }
  .prose-doc .sheet__csv:hover,
  .prose-doc .sheet__csv:focus-visible { background: var(--brand); color: var(--on-brand); }
  .prose-doc .sheet .table-scroll { max-height: 75vh; overflow: auto; margin: 0; border: 0; border-radius: 0; }
  .prose-doc .sheet table {
    width: max-content;
    min-width: 100%;
    border-collapse: separate;
    border-spacing: 0;
    font-size: 0.82rem;
    line-height: 1.4;
    font-variant-numeric: tabular-nums;
  }
  .prose-doc .sheet :is(th, td) {
    max-width: 36ch;
    padding: 0.36rem 0.6rem;
    background: var(--surface);
    color: var(--text);
    border-right: 1px solid var(--border);
    border-bottom: 1px solid var(--border);
  }
  .prose-doc .sheet :is(th, td):last-child { border-right: 0; }
  .prose-doc .sheet tr:last-child td { border-bottom: 0; }
  .prose-doc .sheet thead th {
    position: sticky;
    top: 0;
    z-index: 1;
    background: var(--surface-3);
    font-family: var(--font-sans);
    font-size: 0.8rem;
    font-weight: 700;
    letter-spacing: 0;
    text-transform: none;
    border-bottom: 2px solid var(--border-strong);
  }
  .prose-doc .sheet tbody tr:nth-child(even) td { background: var(--row-alt); }
  .prose-doc .sheet tbody tr:hover td { background: var(--row-hover); }
  .prose-doc .sheet .sheet__n {
    position: sticky;
    left: 0;
    z-index: 1;
    min-width: 2.2em;
    text-align: right;
    font-family: var(--font-mono);
    font-size: 0.72rem;
    color: var(--muted);
    background: var(--surface-2);
  }
  .prose-doc .sheet thead th.sheet__n { z-index: 2; }

  /* Keys: "What the icons mean", and each spreadsheet's own key. */
  .prose-doc .sheet__key { flex-basis: 100%; font-size: 0.82rem; color: var(--muted); }
  .prose-doc .sheet__key--top {
    margin: 0 0 1.6rem;
    padding: 0.75rem 1rem;
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: 10px;
    font-size: 0.92rem;
    color: var(--text);
  }
  .prose-doc .sheet__key-list { margin: 0.45rem 0 0.2rem; padding-left: 1.25rem; line-height: 1.55; }
  .prose-doc .sheet__key-list li { margin: 0 0 0.2rem; }
  .prose-doc .ico-key { display: inline-block; min-width: 1.6em; }
  .prose-doc .ico { cursor: help; border-bottom: 1px dotted var(--muted); }

  /* Expanders */
  .prose-doc summary { cursor: pointer; color: var(--brand); font-weight: 600; }
  .prose-doc summary:focus-visible { outline: 2px solid var(--ring); outline-offset: 2px; }

  /* pandoc's highlighted code (the assessment's JSON block). */
  .prose-doc div.sourceCode { margin: 1.3rem 0; }
  .prose-doc pre.sourceCode { margin: 0; }
  .prose-doc .sourceCode :is(.dt, .kw) { color: var(--brand); }
  .prose-doc .sourceCode .st { color: var(--up); }
  .prose-doc .sourceCode :is(.fu, .ot, .op) { color: var(--muted); }
  .prose-doc pre.sourceCode a { text-decoration: none; }
}

/* Print, for the components above (unlayered, like the main print block). */
@media print {
  .prose-doc > :is(.table-scroll, .sheet) { margin-inline: 0; }
  .prose-doc .sheet { box-shadow: none; }
  .prose-doc .sheet .table-scroll { max-height: none; overflow: visible; }
  .prose-doc .sheet__csv, .prose-doc .sheet__key { display: none; }
  .prose-doc .sheet thead th { position: static; }
  /* White text on a background that will not print is invisible: outline the tag instead. */
  .prose-doc a[href^="https://v3--i2i.netlify.app"]:not(:has(img))::after {
    background: none;
    color: #a81f1f;
    border: 1px solid #a81f1f;
  }
}
```

- [ ] **Step 2: Regenerate and serve the portal on its own**

```bash
cd $REPO/astro && pnpm docs:portal
(python3 -m http.server 4330 --bind 127.0.0.1 --directory public >/dev/null 2>&1 & echo $! > "$SCRATCH/portal-server.pid")
```

- [ ] **Step 3: Screenshot every page at both widths (viewcap)** — `mcp__viewcap__take_screenshot` with `fullPage: false` for: `http://127.0.0.1:4330/docs/`, `…/docs/v3/`, and each report (`…/docs/v3/i2i-v3-progress-report-v1.1.html`, `…/IDS-accessibility-assessment-i2i-v3draft.html`, `…/i2i-website-health-check.html`), at `width: 1072` and at `width: 390`. Then `mcp__viewcap__capture_selector` on the assessment for `.sheet__key--top`, `#sheet-1`, and `.sourceCode`, and on the progress report for `blockquote` and `.doc-tools`.

  Check, and fix in `styles.css` whatever fails:
  - Home: hero, one section card with cover and date chip; header link readable; nothing overlaps at 390 px.
  - Landing: three cards in one row at 1072 px, one column at 390 px; covers loaded; badge text fits the chip.
  - Reports: title block legible; tables bordered and readable; charts on white frames; red **DRAFT** tags visible; callouts boxed with the gold rule; the Word download pill above the report.
  - Assessment: the icon key opens and closes; `#sheet-1` scrolls inside its frame with the header row stuck; the CSV button is visible; row numbers stay left when scrolling sideways.

- [ ] **Step 4: Check contrast on every page** — `mcp__contrastcap__check_page_contrast` for the five URLs above. Expected: no failing text. Fix any token that fails and repeat Steps 2–4.

- [ ] **Step 5: Stop the server and commit**

```bash
kill "$(cat "$SCRATCH/portal-server.pid")"
cd $REPO
git add astro/docs-portal/styles.css
git commit -m "feat(v3): the reports' spreadsheets, callouts, draft tags and code, restyled for the dark portal"
```

---

### Task 9: Deploy surface — Netlify headers, feature file, e2e tests

**Files:**
- Modify: `netlify.toml` (after the `/favicon.ico` block)
- Create: `astro/tests/features/docs-portal.feature`
- Create: `astro/tests/e2e/docs-portal.test.ts`

**Interfaces:** Consumes the built portal (the Playwright `webServer` runs `pnpm build`, which now generates it) and the scripts from Task 7.

- [ ] **Step 1: Write the feature file** — `astro/tests/features/docs-portal.feature`:

```gherkin
# Behaviour of the /docs/ documentation portal on the v3 preview:
# astro/docs-portal/, generated into public/docs/ by `pnpm build`.
#
# The first six scenarios run against the local build that `pnpm test:e2e`
# serves. The last two are deploy-time properties a local build cannot show —
# response headers come from netlify.toml, and "never on the live site" is a
# property of the production deploy — so they run only against the real sites,
# with PORTAL_LIVE=1 (`pnpm test:portal`).
#
# Implemented in tests/e2e/docs-portal.test.ts, one test per scenario, matched
# by name. tests/unit/features.test.ts fails if a scenario has no test.

Feature: The documentation portal

  As a manager following the i2i rebuild
  I want the v3 reports at one public address that search engines leave alone
  So that I can read them without a password, and nothing internal is exposed

  Scenario: The portal home lists the v3 section
    When I open "/docs/"
    Then I see a card for "i2i v3 website rebuild" that opens "/docs/v3/"

  Scenario: The v3 landing page shows the three reports in reading order
    When I open "/docs/v3/"
    Then I see cards for the Progress Report, the IDS Accessibility Assessment and the Website Health Check, in that order

  Scenario: Each report opens inside the portal with its Word version
    When I open each report from its card
    Then I see the report's own title under the portal's breadcrumb
    And a link to download its Word version, which downloads

  Scenario: The assessment's companion files are published beside it
    When I follow every link from the assessment to a file beside it
    Then every one of them loads

  Scenario: Internal working documents are not published by the portal
    When I request the files that live beside the reports but are not in the manifest
    Then every one of them is not found

  Scenario: Every portal page fits a phone screen
    When I open each portal page at 375 pixels wide
    Then nothing is wider than the screen

  Scenario: The deployed portal asks search engines not to index it
    When I request the deployed portal pages and a download
    Then each response carries "X-Robots-Tag: noindex, nofollow"
    And the site's Content-Security-Policy

  Scenario: The portal never reaches the live site
    When I open "https://i2i.illinois.gov/docs/"
    Then it is not found
```

- [ ] **Step 2: Confirm the scenarios are unimplemented**

Run: `pnpm exec vitest run tests/unit/features.test.ts`
Expected: FAIL — "every scenario has a test implementing it" lists the eight `docs-portal.feature` scenarios.

- [ ] **Step 3: Implement them** — `astro/tests/e2e/docs-portal.test.ts`:

```ts
// Implements tests/features/docs-portal.feature. One test per scenario, titled
// with the scenario name verbatim — tests/unit/features.test.ts fails if a
// scenario has no test of the same name.
//
// The local scenarios run against the build `pnpm test:e2e` serves (the
// webServer in playwright.config.ts runs `pnpm build`, which generates the
// portal). The deployed ones need the network and the real deploys, so they
// skip unless PORTAL_LIVE=1; `pnpm test:portal` sets it.

import { test, expect, request as pwRequest } from '@playwright/test';

const PREVIEW = 'https://v3--i2i.netlify.app';
const LIVE_SITE = 'https://i2i.illinois.gov';

const REPORTS = [
  {
    card: 'Progress Report',
    file: 'i2i-v3-progress-report-v1.1.html',
    title: 'The New i2i Website — Progress Report',
    word: 'i2i-v3-progress-report-v1.1.docx',
  },
  {
    card: 'IDS Accessibility Assessment',
    file: 'IDS-accessibility-assessment-i2i-v3draft.html',
    title: 'IDS Accessibility Assessment — i2i v3 draft',
    word: 'IDS-accessibility-assessment-i2i-v3draft.docx',
  },
  {
    card: 'Website Health Check',
    file: 'i2i-website-health-check.html',
    title: 'i2i.illinois.gov — Website Health Check',
    word: 'i2i-website-health-check.docx',
  },
];

const escapeRegExp = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

test.describe('The documentation portal — local build', () => {
  test('The portal home lists the v3 section', async ({ page }) => {
    await page.goto('/docs/');
    const card = page.locator('.doc-card', { hasText: 'i2i v3 website rebuild' });
    await expect(card).toHaveCount(1);
    await expect(card.locator('.doc-card__cta')).toHaveAttribute('href', '/docs/v3/');
  });

  test('The v3 landing page shows the three reports in reading order', async ({ page }) => {
    await page.goto('/docs/v3/');
    await expect(page.locator('.doc-card__title')).toHaveText(REPORTS.map((r) => r.card));
  });

  test('Each report opens inside the portal with its Word version', async ({ page }) => {
    for (const r of REPORTS) {
      await page.goto('/docs/v3/');
      await page.locator('.doc-card', { hasText: r.card }).locator('.doc-card__cta').click();
      await expect(page).toHaveURL(new RegExp(`/docs/v3/${escapeRegExp(r.file)}$`));
      await expect(page.locator('.breadcrumb__current')).toHaveText(r.card);
      await expect(page.locator('.prose-doc h1.title')).toHaveText(r.title);
      const download = page.locator('.doc-tools__download');
      await expect(download).toHaveAttribute('href', r.word);
      const res = await page.request.get(new URL(r.word, page.url()).toString());
      expect(res.status(), r.word).toBe(200);
    }
  });

  test("The assessment's companion files are published beside it", async ({ page }) => {
    await page.goto(`/docs/v3/${REPORTS[1]!.file}`);
    const hrefs = await page
      .locator('.prose-doc a[href]')
      .evaluateAll((links) =>
        links
          .map((a) => a.getAttribute('href') ?? '')
          .filter((h) => h !== '' && !/^(?:[a-z]+:|#|\/)/i.test(h)),
      );
    const files = [...new Set(hrefs)];
    // The gallery, the Markdown and LLM-ready editions, the JSON, 24 CSVs and
    // their zip. Checked first, so an empty list cannot pass by accident.
    expect(files.length).toBeGreaterThanOrEqual(28);
    for (const href of files) {
      const res = await page.request.get(new URL(href, page.url()).toString());
      expect(res.status(), href).toBe(200);
    }
  });

  test('Internal working documents are not published by the portal', async ({ request }) => {
    for (const file of [
      'MERGE-CHECKLIST.md',
      'publish.sh',
      'build-report.sh',
      'build-audit.sh',
      'report.css',
      'netlify.toml',
      'security-review.md',
      'i2i-v3-website-annotations.docx',
      'i2i%20v3%20Website%20Annotations.docx',
    ]) {
      const res = await request.get(`/docs/v3/${file}`);
      expect(res.status(), file).toBe(404);
    }
  });

  test('Every portal page fits a phone screen', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 800 });
    for (const route of ['/docs/', '/docs/v3/', ...REPORTS.map((r) => `/docs/v3/${r.file}`)]) {
      await page.goto(route);
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - window.innerWidth,
      );
      expect(overflow, route).toBeLessThanOrEqual(0);
    }
  });
});

test.describe('The documentation portal — deployed', () => {
  test.skip(process.env['PORTAL_LIVE'] !== '1', 'set PORTAL_LIVE=1 (pnpm test:portal) to check the deployed portal');
  test.setTimeout(60_000);

  test('The deployed portal asks search engines not to index it', async () => {
    const ctx = await pwRequest.newContext();
    try {
      for (const route of ['/docs/', '/docs/v3/', `/docs/v3/${REPORTS[0]!.file}`, `/docs/v3/${REPORTS[1]!.word}`]) {
        const res = await ctx.get(PREVIEW + route);
        expect(res.status(), route).toBe(200);
        expect(res.headers()['x-robots-tag'], route).toBe('noindex, nofollow');
        expect(res.headers()['content-security-policy'], route).toContain("default-src 'self'");
      }
    } finally {
      await ctx.dispose();
    }
  });

  test('The portal never reaches the live site', async () => {
    const ctx = await pwRequest.newContext();
    try {
      const res = await ctx.get(`${LIVE_SITE}/docs/`, { maxRedirects: 0 });
      expect(res.status()).toBe(404);
    } finally {
      await ctx.dispose();
    }
  });
});
```

- [ ] **Step 4: The feature check passes**

Run: `pnpm exec vitest run tests/unit/features.test.ts`
Expected: PASS.

- [ ] **Step 5: Run the portal's e2e locally**

Run: `pnpm exec playwright test tests/e2e/docs-portal.test.ts`
Expected: 6 passed, 2 skipped (the deployed scenarios).

- [ ] **Step 6: Add the Netlify headers** — in `netlify.toml`, directly after the `[[headers]] for = "/favicon.ico"` block, insert:

```toml
# ---------------------------------------------------------------------------
# /docs/ — the temporary documentation portal (astro/docs-portal/). Built on
# the v3 preview only; production builds skip it (docs/v3/MERGE-CHECKLIST.md
# §7). Public by design, but not for search engines: every page also carries
# <meta name="robots" content="noindex, nofollow">, and this header covers the
# files a meta tag cannot reach — the Word, CSV, Markdown and JSON downloads
# and the screenshots. Deliberately NO robots.txt Disallow: a crawler that
# obeys Disallow never fetches the page, so it never sees the noindex.
[[headers]]
  for = "/docs/*"
  [headers.values]
    X-Robots-Tag = "noindex, nofollow"

# The portal's covers double as og:image, so a shared link unfurls with its
# picture. The same per-path relaxation /og-template.* gets above.
[[headers]]
  for = "/docs/assets/og/*"
  [headers.values]
    Cross-Origin-Resource-Policy = "cross-origin"
```

- [ ] **Step 7: Commit**

```bash
cd $REPO
git add netlify.toml astro/tests/features/docs-portal.feature astro/tests/e2e/docs-portal.test.ts
git commit -m "test(v3): docs portal scenarios — local build and live deploy; noindex and CORP headers for /docs/"
```

---

### Task 10: Paperwork — portal README, merge checklist, changelog, project README

**Files:**
- Create: `astro/docs-portal/README.md`
- Modify: `docs/v3/MERGE-CHECKLIST.md` (append §7), `CHANGELOG.md` (new top entry), `README.md`

- [ ] **Step 1: Write the portal README** — `astro/docs-portal/README.md`:

````markdown
# The /docs/ documentation portal

A public, unindexed, dark-only portal for the v3 reports, at
**<https://v3--i2i.netlify.app/docs/v3/>**. A port of
[ICJIA/icjia-docs](https://github.com/ICJIA/icjia-docs): the same manifest,
the same cards, each report wrapped in the same kind of dark shell — without
the password, the light theme, or Tailwind.

- `/docs/` — the portal home: one card per section.
- `/docs/v3/` — the three report cards: Progress Report, IDS Accessibility
  Assessment, Website Health Check.
- `/docs/v3/<report file>` — each report inside the portal, with a Word
  download and a way back.

## How it builds

`pnpm build` runs `node docs-portal/build.mjs` before `astro build`. The
generator reads `docs.json`, wraps each report's body (from `docs/v3/`) in
`layout.html`, copies each report's Word file and companion files, and writes
it all to `astro/public/docs/` (gitignored). Astro copies `public/` into
`dist/` untouched. `pnpm docs:portal` runs the generator on its own.

**Never on the live site.** On Netlify's production build (`CONTEXT=production`,
the `main` branch) the generator deletes `public/docs/` and writes nothing —
see `docs/v3/MERGE-CHECKLIST.md` §7.

**Not indexed.** Every page has `<meta name="robots" content="noindex,
nofollow">`, and `netlify.toml` sends `X-Robots-Tag: noindex, nofollow` for
`/docs/*`, which also covers the downloads. There is deliberately no
`robots.txt` Disallow: it would stop crawlers from ever reading the noindex.

## Update a report

Rebuild it as usual (`docs/v3/build-report.sh`, `docs/v3/build-audit.sh`) and
commit. The next deploy picks it up — nothing to change here. The progress
report's card shows its newest diary week, read from the report itself; the
other cards show the `date` in `docs.json`, which changes only if the audit is
redone.

## Add a report

1. Put the HTML (and its `.docx`) in the section's `source` directory.
2. Add a `pages[]` entry to the section in `docs.json`.
3. Make a cover (below) and set `image`.
4. `pnpm docs:portal`, look at it (`python3 -m http.server 4330 --directory public`,
   then <http://127.0.0.1:4330/docs/>), commit, push.

A report whose markup the theme has never seen renders with plain prose
styling — readable, not broken — until `styles.css` learns its components.

### Manifest fields

| Field | Where | Required | Notes |
|---|---|---|---|
| `title`, `description` | site | yes | The home page's title and lead |
| `url` | site | yes | Origin for canonical and `og:image` URLs, no trailing slash |
| `image` | site | yes | The home page's `og:image`, under `/docs/assets/og/` |
| `rewriteOrigins` | site | no | Links to `<origin>/<file>` are pointed at the portal's copy when the portal publishes that file |
| `slug`, `title`, `description`, `category` | section | yes | `slug` → `/docs/<slug>/`; `assets` is reserved |
| `source` | section | yes | Directory of the section's reports, relative to `docs.json` |
| `url` | section | no | `https://` link on the section title (new tab) |
| `image` | section, page | no | Cover and `og:image`, under `/docs/assets/og/` |
| `slug`, `title`, `description`, `file` | page | yes | `file` is the source HTML and the output name |
| `date` | page | yes, unless `badge` | `YYYY-MM-DD`, shown on the card |
| `badge` | page | no | `"latest-week"`: the card shows the newest diary week in the report; omit `date` |
| `download` | page | no | A `.docx` beside the report, offered on its page |
| `companions` | page | no | Files or directories the report links to, published beside it |
| `category` | page | no | Groups cards under a heading |

Cards appear in manifest order.

## What it will and will not publish

Only what the manifest names: the pages, their `download`, their
`companions`, and the portal's own `assets/`. Never a directory copy —
`docs/v3/` also holds `MERGE-CHECKLIST.md`, which names state employees by
email address. The build **fails** if any published HTML contains a `<script>`
or any published `.html`/`.md`/`.json`/`.csv`/`.txt` contains an email
address, and deletes the half-built output.

## Covers

`design/cover.html` renders each 1072×563 cover (card cover and `og:image`):

```bash
cd astro/docs-portal && python3 -m http.server 8765 --bind 127.0.0.1
# screenshot at 1072×563 (viewcap), e.g.
#   http://127.0.0.1:8765/design/cover.html?kind=HEALTH%20CHECK&title=Website%20Health%20Check&sub=…&mono=HC
# save to assets/og/<name>.png, then compress:
pngquant --quality=85-98 --speed 1 --strip --force --output assets/og/<name>.png assets/og/<name>.png
```

## Fonts

Public Sans (variable) and IBM Plex Mono 400/600, latin subset, from
fontsource 5.3.0, self-hosted in `assets/fonts/` under the SIL Open Font
License (`LICENSE-*.txt`). The site's CSP (`font-src 'self' data:`) rules out
Google Fonts.

## Tests

- `tests/unit/docsPortal*.test.ts` — the generator, from fixtures and against
  the real `docs.json`.
- `tests/features/docs-portal.feature` + `tests/e2e/docs-portal.test.ts` —
  local scenarios in `pnpm test:e2e`; the deployed ones with `pnpm test:portal`.

## Retiring it

`docs/v3/MERGE-CHECKLIST.md` §7 lists every file to delete.
````

- [ ] **Step 2: Add merge-checklist §7** — append to `docs/v3/MERGE-CHECKLIST.md`:

```markdown

## 7. The `/docs/` portal stays off the live site (nothing to do at merge)

`astro/docs-portal/` publishes a documentation portal at `/docs/`: the progress
report, the IDS accessibility assessment and the health check as cards at
`/docs/v3/`, each report wrapped in a dark shell. It is **public and
unindexed** — a `noindex, nofollow` meta tag on every page, plus an
`X-Robots-Tag` header for `/docs/*` in `netlify.toml` — and **temporary**.

It cannot reach i2i.illinois.gov: `astro/docs-portal/build.mjs` runs before
`astro build` and, when Netlify's `CONTEXT` is `production` (the `main`
build), deletes `public/docs/` and writes nothing. After the merge,
`https://i2i.illinois.gov/docs/` stays a 404 with nothing to remember, and
`pnpm test:portal` checks exactly that.

- **To retire it entirely:** delete `astro/docs-portal/`; the
  `node docs-portal/build.mjs && ` prefix and the `docs:portal` / `test:portal`
  scripts in `astro/package.json`; `/public/docs/` in `astro/.gitignore`; the
  two `/docs/` header blocks in `netlify.toml`; the `@source not` line in
  `astro/src/styles/global.css`; the `dist/docs` skip in
  `astro/tests/unit/build.test.ts`; and the portal's tests
  (`astro/tests/unit/docsPortal*.test.ts`, `astro/tests/features/docs-portal.feature`,
  `astro/tests/e2e/docs-portal.test.ts`).
- **To ship it to production after all:** remove the `CONTEXT === 'production'`
  early return in `generate()` — and decide first whether these reports should
  be public on the state site.
```

- [ ] **Step 3: Add the changelog entry** — in `CHANGELOG.md`, insert above `## [v3 branch] - 2026-09-22 — unreleased (Week 8)`:

```markdown
## [v3 branch] - 2026-09-23 — unreleased (Week 8)

A documentation portal for the v3 reports, public and unindexed, on the
preview only.

### Added

- **`/docs/` portal** (`astro/docs-portal/`), modelled on
  [ICJIA/icjia-docs](https://github.com/ICJIA/icjia-docs).
  `https://v3--i2i.netlify.app/docs/v3/` shows the progress report, the IDS
  accessibility assessment and the health check as cards, and opens each
  report inside a dark shell — breadcrumb, Word download, back link — with dark
  versions of everything the reports use (spreadsheets with sticky headers and
  CSV buttons, status icons, callouts, the red **draft** tag). No password;
  `noindex, nofollow` by meta tag and by `X-Robots-Tag` header, and no
  `robots.txt` Disallow, which would hide the noindex from crawlers.
- Generated by `astro/docs-portal/build.mjs` from `docs.json` into
  `public/docs/` before `astro build`. **Production builds skip it**, so it can
  never reach i2i.illinois.gov (MERGE-CHECKLIST §7). It publishes an allowlist
  only and fails the build on any `<script>` or email address in what it would
  publish.
- The progress report's card shows its newest diary week, read from the report
  on every build. Links from the progress report to the password-protected
  i2i-docs.netlify.app are pointed at the portal's own copies, except the
  annotations `.docx`, which stays behind the password.
- Self-hosted Public Sans and IBM Plex Mono (the CSP rules out Google Fonts),
  four designed covers that double as `og:image`, so shared links unfurl.
- Tests: unit tests for the generator (fixtures plus the real manifest);
  `docs-portal.feature` with six local scenarios and two live ones
  (`pnpm test:portal`), including "the portal never reaches the live site".

### Changed

- `astro/package.json` `build` runs the portal generator first; new
  `docs:portal` and `test:portal` scripts.
- `astro/src/styles/global.css` excludes `docs-portal/` from Tailwind's class
  scan (the site's CSS is byte-identical, verified by hash).
- `tests/unit/build.test.ts` leaves `dist/docs/` out of the sitemap and SEO
  checks — the portal is outside that contract on purpose.
- `netlify.toml`: `X-Robots-Tag` for `/docs/*`; cross-origin CORP for the
  portal's covers.
```

- [ ] **Step 4: Update the project README** — three edits in `README.md`:

  1. In "## The `v3` branch", after the bullet that ends `…so the flip cannot happen silently.`, add:

```markdown
- [`astro/docs-portal/`](./astro/docs-portal/) — the **documentation portal**
  at <https://v3--i2i.netlify.app/docs/v3/>: the progress report, the
  accessibility assessment and the health check as cards, each opened inside a
  dark shell. Public and unindexed; generated into `public/docs/` before
  `astro build`, and skipped on production builds so it never reaches
  i2i.illinois.gov. Its [README](./astro/docs-portal/README.md) covers updating
  and adding reports.
```

  2. In the "## Tests" code block, after the `pnpm test:docs` line, add:

```bash
pnpm test:portal  # the /docs/ portal, including its live deploy checks (8)
```

  3. In "### Gherkin scenarios", replace `Three behaviours are specified as` with `Four behaviours are specified as`, and replace `— site search, the two email
forms, and publishing the progress report.` with `— site search, the two email
forms, publishing the progress report, and the documentation portal.`

- [ ] **Step 5: Commit**

```bash
cd $REPO
git add astro/docs-portal/README.md docs/v3/MERGE-CHECKLIST.md CHANGELOG.md README.md
git commit -m "docs(v3): the /docs/ portal — its README, merge-checklist §7, changelog, project README"
```

---

### Task 11: Verify everything, deploy, verify live

**Files:** `README.md` (test counts), plus fixes found by the audits, if any.

- [ ] **Step 1: Unit suite, type check, full e2e**

```bash
cd $REPO/astro
pnpm test
pnpm check
pnpm test:e2e
```
Expected: all unit tests pass; `astro check` 0 errors; e2e all pass except the two deployed portal scenarios, which skip.

- [ ] **Step 2: Update the README's test counts** — replace the `186 tests` and `192 tests` figures in the "## Tests" code block of `README.md` with the totals Step 1 printed.

- [ ] **Step 3: Accessibility audit of the built portal** — `pnpm preview --port 4321` in the background; then, for `http://localhost:4321/docs/`, `…/docs/v3/` and the three reports: `mcp__axecap__audit_url` (expected: 0 violations) and `mcp__lightcap__run_a11y` at mobile and desktop (expected: 100). Fix anything reported, rebuild, re-audit; stop the preview.

- [ ] **Step 4: Commit** (skip if nothing changed)

```bash
cd $REPO
git add -A README.md astro/docs-portal
git commit -m "docs(v3): test counts after the portal; audit fixes"
```

- [ ] **Step 5: Push to deploy** (approved as part of the design)

```bash
cd $REPO && git push origin v3
```

- [ ] **Step 6: Wait for the branch deploy** — poll until `/docs/v3/` answers 200 (Netlify builds in a few minutes):

```bash
until [ "$(curl -s -o /dev/null -w '%{http_code}' https://v3--i2i.netlify.app/docs/v3/)" = 200 ]; do sleep 20; done; echo live
```
(Run in the background and wait for it to finish.)

- [ ] **Step 7: Live checks**

```bash
cd $REPO/astro && pnpm test:portal
curl -sI https://v3--i2i.netlify.app/docs/ | grep -iE '^(HTTP|x-robots-tag|content-security-policy)'
curl -sI https://i2i.illinois.gov/docs/ | head -1
```
Expected: 8 passed; `/docs/` 200 with `x-robots-tag: noindex, nofollow` and the CSP; production 404.

- [ ] **Step 8: Live look and console** — open `https://v3--i2i.netlify.app/docs/v3/` and the assessment in Chrome (Chrome MCP) and read console messages for `Content Security Policy` violations (expected: none); viewcap screenshots of `/docs/v3/` at 1072 and 390; `mcp__lightcap__run_audit` on `/docs/v3/` at mobile.

- [ ] **Step 9: Report** — the portal URL, what went up, the screenshots, audit scores, and anything that needed fixing.
