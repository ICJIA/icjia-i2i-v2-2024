// scripts/audit-line-height.mjs
// Check WCAG 1.4.8 / SiteImprove SIA-R73 ("Line height is below minimum value"):
// every visible element with a semantic role of paragraph must have a computed
// line-height of at least 1.5x its font-size. Headings, links, list items, and
// table cells are out of scope for this rule.
// Usage:
//   pnpm audit:lineheight                                  # walk dist/ via local preview
//   pnpm audit:lineheight -- /cohorts/                     # specific route(s)
//   pnpm audit:lineheight -- --base https://i2i.illinois.gov   # audit a live site via its sitemap
//
// Requires:
// - `pnpm build` has been run (unless --base is given)
// - Playwright chromium (`npx playwright install chromium` if missing)

import { spawn } from 'node:child_process';
import { setTimeout as sleep } from 'node:timers/promises';
import fs from 'node:fs/promises';
import net from 'node:net';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from '@playwright/test';

const MIN_RATIO = 1.5;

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
const PORT = 4324;

const args = process.argv.slice(2);
const baseIdx = args.indexOf('--base');
const base = baseIdx !== -1 ? args[baseIdx + 1]?.replace(/\/$/, '') : null;
const paths = args.filter((a) => a.startsWith('/'));

async function exists(p) {
  try { await fs.stat(p); return true; } catch { return false; }
}

async function listDistRoutes() {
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

async function listSitemapRoutes(origin) {
  const locs = async (xml) => [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
  const idx = await (await fetch(origin + '/sitemap-index.xml')).text();
  const maps = await locs(idx);
  const urls = [];
  for (const m of maps) urls.push(...(await locs(await (await fetch(m)).text())));
  return urls.map((u) => new URL(u).pathname);
}

// Runs in the page: collect visible paragraph-role elements below the ratio.
function collectOffenders(minRatio) {
  const out = [];
  for (const el of document.querySelectorAll('p, [role="paragraph"]')) {
    if (!el.checkVisibility({ opacityProperty: true, visibilityProperty: true })) continue;
    if (!el.textContent.trim()) continue;
    const cs = getComputedStyle(el);
    const fontSize = parseFloat(cs.fontSize);
    // 'normal' resolves to font metrics (~1.2 for Roboto) — always below 1.5.
    const lineHeight = cs.lineHeight === 'normal' ? fontSize * 1.2 : parseFloat(cs.lineHeight);
    const ratio = lineHeight / fontSize;
    if (ratio >= minRatio) continue;
    let sel = el.tagName.toLowerCase();
    if (el.className && typeof el.className === 'string') {
      sel += '.' + el.className.trim().split(/\s+/).slice(0, 4).join('.');
    }
    let anc = el.parentElement;
    while (anc && anc !== document.body && !anc.id && !anc.className) anc = anc.parentElement;
    const ancSel = anc && anc !== document.body
      ? anc.tagName.toLowerCase() + (anc.id ? '#' + anc.id : anc.className && typeof anc.className === 'string' ? '.' + anc.className.trim().split(/\s+/)[0] : '')
      : '';
    out.push({
      selector: (ancSel ? ancSel + ' ' : '') + sel,
      fontSize: cs.fontSize,
      lineHeight: cs.lineHeight,
      ratio: Math.round(ratio * 100) / 100,
      text: el.textContent.trim().replace(/\s+/g, ' ').slice(0, 70),
    });
  }
  return out;
}

let preview = null;
let cleanedUp = false;
function cleanup() {
  if (cleanedUp || !preview?.pid) return;
  cleanedUp = true;
  try { process.kill(-preview.pid, 'SIGTERM'); } catch {}
  setTimeout(() => { try { process.kill(-preview.pid, 'SIGKILL'); } catch {} }, 200).unref();
}
process.on('SIGINT',  () => { cleanup(); process.exit(130); });
process.on('SIGTERM', () => { cleanup(); process.exit(143); });
process.on('exit', cleanup);

async function waitForServer(origin) {
  for (let i = 0; i < 30; i++) {
    try {
      const r = await fetch(origin + '/');
      if (r.ok) return;
    } catch {}
    await sleep(500);
  }
  throw new Error('preview server failed to start within 15s');
}

let origin;
let routes;
if (base) {
  origin = base;
  routes = paths.length ? paths : await listSitemapRoutes(origin);
} else {
  if (!(await exists(DIST))) {
    console.error('audit:lineheight: dist/ not found — run `pnpm build` first.');
    process.exit(2);
  }
  if (!(await isPortFree(PORT))) {
    console.error(`audit:lineheight: port ${PORT} is busy. Stop the other listener and rerun.`);
    process.exit(2);
  }
  origin = `http://localhost:${PORT}`;
  routes = paths.length ? paths : await listDistRoutes();
  preview = spawn('pnpm', ['preview', '--port', String(PORT)], {
    cwd: ROOT,
    stdio: ['ignore', 'pipe', 'pipe'],
    detached: true,
  });
  await waitForServer(origin);
}

console.log(`audit:lineheight: checking ${routes.length} route(s) at ${origin} (min ratio ${MIN_RATIO})`);

let total = 0;
const bySignature = new Map();
try {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  for (const route of routes.sort()) {
    await page.goto(origin + route, { waitUntil: 'networkidle' });
    const offenders = await page.evaluate(collectOffenders, MIN_RATIO);
    if (offenders.length) {
      console.log(`\n--- ${route} — ${offenders.length} paragraph(s) below ${MIN_RATIO} ---`);
      for (const o of offenders) {
        console.log(`  ${o.selector}  [${o.fontSize} / ${o.lineHeight} = ${o.ratio}]`);
        console.log(`    "${o.text}"`);
        const sig = `${o.selector} [${o.fontSize} / ${o.lineHeight}]`;
        bySignature.set(sig, (bySignature.get(sig) ?? 0) + 1);
      }
    }
    total += offenders.length;
  }
  await browser.close();
} finally {
  cleanup();
}

if (bySignature.size) {
  console.log('\naudit:lineheight: offenders by signature:');
  for (const [sig, n] of [...bySignature.entries()].sort((a, b) => b[1] - a[1])) {
    console.log(`  ${String(n).padStart(4)}x  ${sig}`);
  }
}
console.log(`\naudit:lineheight: ${total} paragraph(s) below ${MIN_RATIO} across ${routes.length} route(s)`);
process.exit(total ? 1 : 0);
