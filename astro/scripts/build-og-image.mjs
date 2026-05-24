// scripts/build-og-image.mjs
// Generates the OpenGraph image at public/og-template.png from an SVG
// source so brand-color / wording changes live in one place. Output is
// 1200x630 (the standard OG dimensions Twitter, Facebook, LinkedIn,
// Slack, Discord, etc. all expect).
//
// Run:
//   pnpm build:og
//
// Re-run any time the site name, tagline, or brand colors change.

import sharp from 'sharp';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const OUT = path.resolve(__dirname, '..', 'public', 'og-template.png');

// Brand colors lifted from src/styles/global.css @theme block.
const COLORS = {
  blueDeep:   '#0e4474',
  blue:       '#1976d2',
  orange:     '#b34a14',
  gold:       '#d4a047',
  yellow:     '#ffab05',
  white:      '#ffffff',
  whiteSoft:  'rgba(255, 255, 255, 0.92)',
  whiteFaint: 'rgba(255, 255, 255, 0.65)',
};

// Generic sans-serif stack — librsvg / resvg pick whatever the host has.
// Keeps the generator portable across dev machines + CI without needing
// the @fontsource WOFF2 files registered with fontconfig.
const FONT = '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, '
  + 'Oxygen-Sans, Ubuntu, Cantarell, "Helvetica Neue", Arial, sans-serif';

const svg = `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="${COLORS.blue}"/>
      <stop offset="100%" stop-color="${COLORS.blueDeep}"/>
    </linearGradient>
    <radialGradient id="glow" cx="0.2" cy="0.5" r="0.9">
      <stop offset="0%" stop-color="${COLORS.blue}" stop-opacity="0.55"/>
      <stop offset="100%" stop-color="${COLORS.blueDeep}" stop-opacity="0"/>
    </radialGradient>
  </defs>

  <!-- Base background -->
  <rect width="1200" height="630" fill="url(#bg)"/>
  <rect width="1200" height="630" fill="url(#glow)"/>

  <!-- Decorative brand circles, echoing the homepage splash -->
  <g opacity="0.95">
    <circle cx="1010" cy="160" r="78"  fill="${COLORS.yellow}"/>
    <circle cx="1110" cy="290" r="52"  fill="${COLORS.gold}"/>
    <circle cx="980"  cy="430" r="44"  fill="${COLORS.orange}"/>
    <circle cx="1095" cy="500" r="34"  fill="${COLORS.white}" opacity="0.18"/>
  </g>

  <!-- "i2i" brand badge -->
  <circle cx="170" cy="240" r="115" fill="${COLORS.blue}" stroke="${COLORS.white}" stroke-width="5"/>
  <text
    x="170" y="278"
    text-anchor="middle"
    font-family='${FONT}'
    font-weight="900"
    font-size="120"
    fill="${COLORS.white}"
    letter-spacing="-4"
  >i2i</text>

  <!-- Title -->
  <text
    x="80" y="430"
    font-family='${FONT}'
    font-weight="900"
    font-size="72"
    fill="${COLORS.white}"
    letter-spacing="-1"
  >INSTITUTE 2 INNOVATE</text>

  <!-- Tagline -->
  <text
    x="80" y="490"
    font-family='${FONT}'
    font-weight="400"
    font-size="30"
    fill="${COLORS.whiteSoft}"
  >Capacity-building hub for Illinois</text>
  <text
    x="80" y="530"
    font-family='${FONT}'
    font-weight="400"
    font-size="30"
    fill="${COLORS.whiteSoft}"
  >community-based organizations</text>

  <!-- URL footer -->
  <text
    x="80" y="590"
    font-family='${FONT}'
    font-weight="700"
    font-size="22"
    fill="${COLORS.whiteFaint}"
    letter-spacing="1"
  >i2i.illinois.gov</text>

  <!-- ICJIA attribution, bottom-right -->
  <text
    x="1120" y="590"
    text-anchor="end"
    font-family='${FONT}'
    font-weight="400"
    font-size="18"
    fill="${COLORS.whiteFaint}"
  >An Illinois Criminal Justice Information Authority program</text>
</svg>`;

await sharp(Buffer.from(svg))
  .png({ compressionLevel: 9, palette: false })
  .toFile(OUT);

const stat = await fs.stat(OUT);
console.log(`build-og-image: wrote ${path.relative(path.resolve(__dirname, '..'), OUT)} (${(stat.size / 1024).toFixed(1)} KB)`);
console.log('Verify: open the file, or run a social-preview check at e.g. https://www.opengraph.xyz/');
