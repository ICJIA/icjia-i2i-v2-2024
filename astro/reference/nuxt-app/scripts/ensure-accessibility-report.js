#!/usr/bin/env node

/**
 * Ensure Accessibility Report Placeholder
 * 
 * Creates placeholder files in /public/docs/accessibility/ directory
 * to prevent 404 errors before the first audit is run.
 * 
 * Usage: node scripts/ensure-accessibility-report.js
 */

import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const docsDir = path.join(__dirname, "../public/docs/accessibility");

// Ensure directory exists
if (!fs.existsSync(docsDir)) {
  fs.mkdirSync(docsDir, { recursive: true });
  console.log("✅ Created directory: public/docs/accessibility/");
}

// Create placeholder index.html if it doesn't exist
const indexPath = path.join(docsDir, "index.html");
if (!fs.existsSync(indexPath)) {
  const placeholderHTML = `<!doctype html>
<html lang="en">
<head>
  <meta charset="UTF-8"/>
  <meta name="viewport" content="width=device-width, initial-scale=1.0"/>
  <title>Accessibility Audit - Placeholder</title>
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body {
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
      line-height: 1.8;
      color: #000;
      background: #fff;
      padding: 40px 20px;
      font-size: 18px;
    }
    .container {
      max-width: 800px;
      margin: 0 auto;
      padding: 48px;
      border: 4px solid #000;
      background: #fff;
    }
    h1 {
      font-size: 2.5rem;
      margin-bottom: 1.5rem;
      color: #000;
      font-weight: 900;
      border-bottom: 4px solid #000;
      padding-bottom: 0.5rem;
    }
    p {
      margin-bottom: 1rem;
      font-weight: 500;
    }
    code {
      background: #f0f0f0;
      border: 2px solid #000;
      padding: 2px 8px;
      font-family: 'Courier New', monospace;
      font-weight: 600;
    }
    strong { font-weight: 900; }
  </style>
</head>
<body>
  <div class="container">
    <h1>⏳ Accessibility Audit - Placeholder</h1>
    <p>
      <strong>No audit report has been generated yet.</strong>
    </p>
    <p>
      To generate the accessibility audit report, run the following command:
    </p>
    <p>
      <code>yarn audit:a11y</code>
    </p>
    <p>
      This will test all pages in the sitemap against WCAG 2.1 Level AA standards
      and generate a comprehensive HTML report in this location.
    </p>
  </div>
</body>
</html>`;

  fs.writeFileSync(indexPath, placeholderHTML);
  console.log("✅ Created placeholder: public/docs/accessibility/index.html");
}

console.log("✅ Accessibility documentation placeholders ensured");

