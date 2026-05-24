// scripts/audit-lh.mjs
// Run a Lighthouse mobile audit against the local preview server.
// Usage:
//   pnpm audit:lh                # audit /
//   pnpm audit:lh -- /cohorts/   # audit a specific route
//   pnpm audit:lh -- --all       # walk dist/ and audit every page (slow)
//
// Requires:
// - `pnpm build` has been run (this script does not rebuild)
// - Chrome installed locally (Lighthouse CLI launches it via puppeteer)
// - Network to fetch the `lighthouse` package from npm if not cached
//
// Note: for ad-hoc interactive audits, the `lightcap` MCP server is
// usually faster. This script is for batch / CI use.

import { spawn } from 'node:child_process';
import { setTimeout as sleep } from 'node:timers/promises';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const DIST = path.resolve(ROOT, 'dist');
const REPORTS = path.resolve(ROOT, 'reports', 'lighthouse');
const PORT = 4322;
const ORIGIN = `http://localhost:${PORT}`;

const args = process.argv.slice(2);
const all = args.includes('--all');
const paths = args.filter((a) => a.startsWith('/'));

async function exists(p) {
  try { await fs.stat(p); return true; } catch { return false; }
}

if (!(await exists(DIST))) {
  console.error('audit:lh: dist/ not found — run `pnpm build` first.');
  process.exit(2);
}

async function listAllRoutes() {
  const out = [];
  async function walk(dir, rel = '') {
    for (const e of await fs.readdir(dir, { withFileTypes: true })) {
      const p = path.join(dir, e.name);
      const r = path.posix.join(rel, e.name);
      if (e.isDirectory()) {
        if (e.name.startsWith('_') || e.name === 'pagefind') continue;
        await walk(p, r);
      } else if (e.name === 'index.html') {
        out.push('/' + rel.replace(/\/$/, '') + (rel === '' ? '' : '/'));
      }
    }
  }
  await walk(DIST);
  return out;
}

const routes = all ? await listAllRoutes() : (paths.length ? paths : ['/']);
console.log(`audit:lh: auditing ${routes.length} route(s) at ${ORIGIN}`);

await fs.mkdir(REPORTS, { recursive: true });

// --- Start preview server -------------------------------------------------
const preview = spawn('pnpm', ['preview', '--port', String(PORT)], {
  cwd: ROOT,
  stdio: ['ignore', 'pipe', 'pipe'],
  detached: false,
});

async function waitForServer() {
  for (let i = 0; i < 30; i++) {
    try {
      const r = await fetch(ORIGIN + '/');
      if (r.ok) return;
    } catch {}
    await sleep(500);
  }
  throw new Error('preview server failed to start within 15s');
}

let exitCode = 0;
try {
  await waitForServer();
  console.log('audit:lh: preview server ready, running Lighthouse...');

  for (const route of routes) {
    const safe = route.replace(/[^a-z0-9]+/gi, '_').replace(/^_|_$/g, '') || 'root';
    const outBase = path.join(REPORTS, safe);
    const url = ORIGIN + route;
    console.log(`\n--- ${route} ---`);
    await new Promise((resolve) => {
      const lh = spawn('npx', [
        '--yes', 'lighthouse@latest',
        url,
        '--preset=mobile',
        '--output=json,html',
        `--output-path=${outBase}`,
        '--chrome-flags=--headless=new --no-sandbox',
        '--quiet',
      ], { cwd: ROOT, stdio: 'inherit' });
      lh.on('exit', resolve);
    });
    try {
      const report = JSON.parse(await fs.readFile(outBase + '.report.json', 'utf8'));
      const cats = report.categories;
      const scores = Object.fromEntries(
        Object.entries(cats).map(([k, v]) => [k, Math.round(v.score * 100)]),
      );
      console.log(`  scores: ${JSON.stringify(scores)}`);
      if (scores.performance < 90 || scores.accessibility < 100) {
        exitCode = 1;
      }
    } catch (err) {
      console.warn('  (could not parse Lighthouse output:', err.message + ')');
    }
  }

  console.log(`\naudit:lh: reports in ${path.relative(ROOT, REPORTS)}`);
} finally {
  preview.kill('SIGTERM');
  await sleep(200);
  if (!preview.killed) preview.kill('SIGKILL');
}

process.exit(exitCode);
