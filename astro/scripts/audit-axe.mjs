// scripts/audit-axe.mjs
// Run axe-core accessibility checks against the local preview server.
// Usage:
//   pnpm audit:axe                  # audit /
//   pnpm audit:axe -- /cohorts/
//   pnpm audit:axe -- --all         # walk dist/ and audit every page
//
// Requires:
// - `pnpm build` has been run
// - Chrome installed locally (@axe-core/cli launches it via puppeteer)
//
// Note: for ad-hoc interactive a11y audits, the `axecap` MCP server is
// usually faster. This script is for batch / CI use.

import { spawn } from 'node:child_process';
import { setTimeout as sleep } from 'node:timers/promises';
import fs from 'node:fs/promises';
import net from 'node:net';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

// Returns true if `port` is bindable (i.e. free). Avoids losing the race
// with a stale listener and orphaning a fresh `pnpm preview` behind it.
function isPortFree(port) {
  return new Promise((resolve) => {
    const srv = net.createServer()
      .once('error', () => resolve(false))
      .once('listening', () => srv.close(() => resolve(true)));
    srv.listen(port, '127.0.0.1');
  });
}

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const DIST = path.resolve(ROOT, 'dist');
const REPORTS = path.resolve(ROOT, 'reports', 'axe');
const PORT = 4323;
const ORIGIN = `http://localhost:${PORT}`;

const args = process.argv.slice(2);
const all = args.includes('--all');
const paths = args.filter((a) => a.startsWith('/'));

async function exists(p) {
  try { await fs.stat(p); return true; } catch { return false; }
}

if (!(await exists(DIST))) {
  console.error('audit:axe: dist/ not found — run `pnpm build` first.');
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
console.log(`audit:axe: auditing ${routes.length} route(s) at ${ORIGIN}`);

await fs.mkdir(REPORTS, { recursive: true });

if (!(await isPortFree(PORT))) {
  console.error(`audit:axe: port ${PORT} is busy. Stop the other listener or rerun once it frees up.`);
  process.exit(2);
}

// detached: true puts the child in its own process group, so we can
// kill(-pid, ...) to take down `pnpm preview` AND the `astro preview`
// grandchild that actually binds the port.
const preview = spawn('pnpm', ['preview', '--port', String(PORT)], {
  cwd: ROOT,
  stdio: ['ignore', 'pipe', 'pipe'],
  detached: true,
});

let cleanedUp = false;
function cleanup() {
  if (cleanedUp || !preview.pid) return;
  cleanedUp = true;
  try { process.kill(-preview.pid, 'SIGTERM'); } catch {}
  setTimeout(() => { try { process.kill(-preview.pid, 'SIGKILL'); } catch {} }, 200).unref();
}
process.on('SIGINT',  () => { cleanup(); process.exit(130); });
process.on('SIGTERM', () => { cleanup(); process.exit(143); });
process.on('exit', cleanup);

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

let totalViolations = 0;
try {
  await waitForServer();
  console.log('audit:axe: preview server ready, running axe-core...');

  for (const route of routes) {
    const safe = route.replace(/[^a-z0-9]+/gi, '_').replace(/^_|_$/g, '') || 'root';
    const outFile = path.join(REPORTS, safe + '.json');
    const url = ORIGIN + route;
    console.log(`\n--- ${route} ---`);
    await new Promise((resolve) => {
      const ax = spawn('npx', [
        '--yes', '@axe-core/cli@latest',
        url,
        '--tags', 'wcag2a,wcag2aa,wcag21a,wcag21aa,best-practice',
        '--save', outFile,
        '--exit',
      ], { cwd: ROOT, stdio: ['ignore', 'pipe', 'pipe'] });
      let stderr = '';
      ax.stderr.on('data', (b) => (stderr += b.toString()));
      ax.on('exit', () => {
        if (stderr.includes('No issues')) console.log('  0 violations');
        resolve();
      });
    });
    try {
      const report = JSON.parse(await fs.readFile(outFile, 'utf8'));
      const violations = (Array.isArray(report) ? report[0]?.violations : report.violations) ?? [];
      console.log(`  ${violations.length} violation(s)`);
      for (const v of violations) {
        console.log(`    [${v.impact}] ${v.id} — ${v.description}`);
        for (const n of v.nodes.slice(0, 3)) {
          console.log(`      ${n.target.join(' ')}`);
        }
        if (v.nodes.length > 3) console.log(`      ... + ${v.nodes.length - 3} more nodes`);
      }
      totalViolations += violations.length;
    } catch (err) {
      console.warn('  (could not parse axe output:', err.message + ')');
    }
  }

  console.log(`\naudit:axe: ${totalViolations} total violation(s); reports in ${path.relative(ROOT, REPORTS)}`);
} finally {
  cleanup();
}

process.exit(totalViolations ? 1 : 0);
