// Keeps tests/features/*.feature honest.
//
// The project has no Cucumber runner — adding one to execute nine scenarios was
// not worth a new dependency and a second test framework. Instead each scenario
// is implemented as a Playwright test whose title IS the scenario name, and this
// file asserts the two sides match in both directions.
//
// Without it, a .feature file is prose: it can describe behaviour nobody
// checks, keep describing it after the behaviour changes, and read as coverage
// while providing none. That is the same failure as the axe script printing
// "0 violations" while auditing zero pages, and it is worth one small test to
// make structurally impossible.

import { describe, it, expect } from 'vitest';
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

// No path.dirname(): the URL already ends in a slash, so fileURLToPath gives
// the directory itself and dirname would walk up one level too far.
const testsDir = fileURLToPath(new URL('../', import.meta.url));
const featuresDir = path.join(testsDir, 'features');
const e2eDir = path.join(testsDir, 'e2e');

interface Scenario {
  feature: string;
  /** Test titles this scenario should produce — several for a Scenario Outline. */
  titles: string[];
}

/**
 * Minimal Gherkin reader: Scenario and Scenario Outline names, plus the first
 * column of each Examples row, which is the convention the implementations use
 * to title an outline's expansions.
 */
function parseScenarios(text: string, feature: string): Scenario[] {
  const out: Scenario[] = [];
  const lines = text.split('\n');
  let current: { name: string; outline: boolean } | null = null;
  let inExamples = false;
  let headerSeen = false;

  const flush = (names: string[]) => {
    if (current) out.push({ feature, titles: names.length ? names : [current.name] });
  };
  let pending: string[] = [];

  for (const raw of lines) {
    const line = raw.trim();
    if (line.startsWith('#') || line === '') continue;

    const scenario = line.match(/^Scenario(?: Outline)?:\s*(.+)$/);
    if (scenario) {
      flush(pending);
      pending = [];
      current = { name: scenario[1]!.trim(), outline: line.startsWith('Scenario Outline') };
      inExamples = false;
      headerSeen = false;
      continue;
    }

    if (!current) continue;

    if (/^Examples:/.test(line)) {
      inExamples = true;
      headerSeen = false;
      continue;
    }

    if (inExamples && line.startsWith('|')) {
      // First table row is the header; the rest are cases.
      if (!headerSeen) {
        headerSeen = true;
        continue;
      }
      const first = line.split('|').map((c) => c.trim()).filter(Boolean)[0];
      if (first) pending.push(`${current.name} [${first}]`);
    }
  }
  flush(pending);
  return out;
}

/** Test titles declared in a spec file, from `test('...')` / `test("...")` and
 *  template literals with a single ${...} interpolation used for outlines. */
function testTitles(source: string): string[] {
  const titles: string[] = [];
  const quoted = /\btest\(\s*(['"])((?:\\.|(?!\1).)*)\1/g;
  for (const m of source.matchAll(quoted)) {
    titles.push(m[2]!.replace(/\\'/g, "'").replace(/\\"/g, '"'));
  }
  // `test(\`Name [${variable}]\`)` -> "Name [*]", matched loosely below.
  const templated = /\btest\(\s*`([^`]*)`/g;
  for (const m of source.matchAll(templated)) {
    titles.push(m[1]!.replace(/\$\{[^}]*\}/g, '*'));
  }
  return titles;
}

const featureFiles = existsSync(featuresDir)
  ? readdirSync(featuresDir).filter((f) => f.endsWith('.feature'))
  : [];

const allTestTitles = readdirSync(e2eDir)
  .filter((f) => f.endsWith('.test.ts'))
  .flatMap((f) => testTitles(readFileSync(path.join(e2eDir, f), 'utf8')));

/** A templated title like "Name [*]" stands in for "Name [Bella Ease]". */
const isImplemented = (title: string) =>
  allTestTitles.some((t) => {
    if (t === title) return true;
    if (!t.includes('*')) return false;
    const rx = new RegExp(`^${t.split('*').map((p) => p.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('.*')}$`);
    return rx.test(title);
  });

describe('feature files', () => {
  it('there are some, and they were found', () => {
    // Guards against this whole file passing vacuously if the directory moves.
    expect(featureFiles.length).toBeGreaterThan(0);
    expect(allTestTitles.length).toBeGreaterThan(0);
  });

  const scenarios = featureFiles.flatMap((f) =>
    parseScenarios(readFileSync(path.join(featuresDir, f), 'utf8'), f),
  );

  it('parses every scenario, including outline expansions', () => {
    expect(scenarios.length).toBeGreaterThanOrEqual(9);
    // Outlines must expand — a bug here would silently shrink coverage.
    expect(scenarios.some((s) => s.titles.length > 1)).toBe(true);
  });

  it('every scenario has a test implementing it', () => {
    const missing = scenarios
      .flatMap((s) => s.titles.map((t) => ({ feature: s.feature, title: t })))
      .filter(({ title }) => !isImplemented(title))
      .map(({ feature, title }) => `${feature}: ${title}`);
    expect(missing).toEqual([]);
  });

  it('every scenario name is unique, so a test cannot cover two of them', () => {
    const all = scenarios.flatMap((s) => s.titles);
    const dupes = all.filter((t, i) => all.indexOf(t) !== i);
    expect(dupes).toEqual([]);
  });
});
