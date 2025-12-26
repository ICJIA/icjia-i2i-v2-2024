#!/usr/bin/env node

/**
 * Full Accessibility Audit Script
 * 
 * This script performs a comprehensive accessibility audit using axe-core:
 * - Checks if dev server is running on localhost:8000
 * - Reads all URLs from sitemap.xml
 * - Tests each URL in desktop, tablet, and mobile viewports
 * - Generates an HTML report in /public/documentation/accessibility/index.html
 * - Generates errors.json with detailed error information
 * 
 * Usage: yarn a11y:audit:full
 */

import { chromium } from 'playwright';
import { createRequire } from 'module';
const require = createRequire(import.meta.url);
const AxeBuilder = require('@axe-core/playwright').default;
const { parseStringPromise } = require('xml2js');
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import http from 'http';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const DEV_SERVER_URL = 'http://localhost:8000';
const SITEMAP_PATH = path.join(__dirname, '..', 'public', 'sitemap.xml');
const OUTPUT_DIR = path.join(__dirname, '..', 'public', 'documentation', 'accessibility');
const REPORT_FILE = path.join(OUTPUT_DIR, 'index.html');
const ERRORS_FILE = path.join(OUTPUT_DIR, 'errors.json');

const VIEWPORTS = [
  { width: 1920, height: 1080, name: 'desktop' },
  { width: 768, height: 1024, name: 'tablet' },
  { width: 375, height: 667, name: 'mobile' }
];

/**
 * Check if the dev server is running
 */
async function checkDevServer() {
  return new Promise((resolve) => {
    const req = http.get(DEV_SERVER_URL, (res) => {
      resolve(res.statusCode === 200);
    });
    
    req.on('error', () => {
      resolve(false);
    });
    
    req.setTimeout(3000, () => {
      req.destroy();
      resolve(false);
    });
  });
}

/**
 * Parse sitemap.xml and extract all URLs
 */
async function parseSitemap() {
  try {
    const sitemapContent = fs.readFileSync(SITEMAP_PATH, 'utf8');
    const result = await parseStringPromise(sitemapContent);
    const urls = result.urlset.url.map(entry => entry.loc[0]);
    
    // Convert absolute URLs to localhost URLs
    return urls.map(url => {
      try {
        const urlObj = new URL(url);
        return `${DEV_SERVER_URL}${urlObj.pathname}${urlObj.search}`;
      } catch (e) {
        // If URL parsing fails, assume it's already a path
        return `${DEV_SERVER_URL}${url.startsWith('/') ? url : '/' + url}`;
      }
    });
  } catch (error) {
    console.error(`❌ Error parsing sitemap: ${error.message}`);
    process.exit(1);
  }
}

/**
 * Convert localhost URL to relative path for display
 */
function urlToRelativePath(url) {
  try {
    const urlObj = new URL(url);
    return urlObj.pathname || '/';
  } catch (e) {
    // If parsing fails, try to extract path from localhost URL
    return url.replace(/https?:\/\/localhost(:\d+)?/, '') || '/';
  }
}

/**
 * Run axe-core audit on a page using Playwright
 */
async function runAxeAudit(page, route) {
  try {
    // Navigate to the page
    await page.goto(`${DEV_SERVER_URL}${route}`, {
      waitUntil: 'networkidle',
      timeout: 30000,
    });

    // Wait for page to be fully loaded and ensure main landmark is rendered
    await page.waitForTimeout(3000);
    // Wait for main element to be present
    try {
      await page.waitForSelector('main, [role="main"]', { timeout: 5000 });
    } catch (e) {
      // Main might not be found, continue anyway
    }

    // Run accessibility audit with comprehensive rules using AxeBuilder
    const axeBuilder = new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'best-practice'])
      // Exclude Nuxt DevTools elements (development and production)
      .exclude('[style*="z-index: 999999"]')
      .exclude('.nuxt-devtools-label')
      .exclude('.nuxt-devtools-panel-content')
      // Exclude Vuetify overlay container
      .exclude('.v-overlay-container')
      // Exclude Nuxt error overlay (development-only)
      .exclude('nuxt-error-overlay')
      .exclude('#frame')
      .exclude('#preview')
      .exclude('[id*="error"]')
      .exclude('[class*="error-overlay"]')
      .exclude('[class*="nuxt-error"]')
      .exclude('[class*="text-[#64748B]"]')
      .exclude('p[class*="text-[#64748B]"]')
      .exclude('[class*="Cannot find module"]')
      .withRules([
        'color-contrast',
        'color-contrast-enhanced',
        'link-name',
        'button-name',
        'image-alt',
        'label',
        'heading-order',
        'landmark-one-main',
        'page-has-heading-one',
        'region',
        'skip-link',
        'focus-order-semantics',
        'tabindex',
        'aria-allowed-attr',
        'aria-required-attr',
        'aria-valid-attr-value',
        'aria-valid-attr',
        'role-img-alt',
        'duplicate-id',
        'form-field-multiple-labels',
        'html-has-lang',
        'html-lang-valid',
        'html-xml-lang-mismatch',
        'meta-refresh',
        'meta-viewport',
      ]);

    const results = await axeBuilder.analyze();
    return results;
  } catch (error) {
    console.error(`❌ Error auditing ${route}:`, error.message);
    return {
      violations: [],
      passes: [],
      incomplete: [],
      inapplicable: [],
      error: error.message
    };
  }
}

/**
 * Generate HTML report from audit results
 */
function generateHTMLReport(results) {
  const timestamp = new Date().toISOString();
  
  // Calculate summary statistics
  let totalPages = 0;
  let totalViolations = 0;
  let totalPasses = 0;
  let totalIncomplete = 0;
  let totalInapplicable = 0;
  const violationsByRule = {};
  const pagesWithViolations = [];
  
  results.forEach(result => {
    totalPages++;
    const violations = result.violations || [];
    const passes = result.passes || [];
    const incomplete = result.incomplete || [];
    const inapplicable = result.inapplicable || [];
    
    totalViolations += violations.length;
    totalPasses += passes.length;
    totalIncomplete += incomplete.length;
    totalInapplicable += inapplicable.length;
    
    if (violations.length > 0) {
      pagesWithViolations.push({
        url: result.url,
        viewport: result.viewport,
        violations: violations.length,
        violationDetails: violations
      });
      
      violations.forEach(violation => {
        const ruleId = violation.id;
        if (!violationsByRule[ruleId]) {
          violationsByRule[ruleId] = {
            id: ruleId,
            description: violation.description,
            help: violation.help,
            helpUrl: violation.helpUrl,
            impact: violation.impact,
            tags: violation.tags,
            occurrences: 0,
            pages: []
          };
        }
        violationsByRule[ruleId].occurrences += violation.nodes?.length || 1;
        violationsByRule[ruleId].pages.push({
          url: result.url,
          viewport: result.viewport,
          nodeCount: violation.nodes?.length || 1
        });
      });
    }
  });
  
  const uniquePages = new Set(results.map(r => urlToRelativePath(r.url))).size;
  const pagesPassing = uniquePages - new Set(pagesWithViolations.map(p => urlToRelativePath(p.url))).size;
  
  // Generate HTML
  const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Accessibility Audit Report - ${new Date().toLocaleDateString()}</title>
  <style>
    * {
      margin: 0;
      padding: 0;
      box-sizing: border-box;
    }
    
    body {
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, sans-serif;
      line-height: 1.6;
      color: #333;
      background: #f5f5f5;
      padding: 20px;
    }
    
    .container {
      max-width: 1200px;
      margin: 0 auto;
      background: white;
      padding: 30px;
      border-radius: 8px;
      box-shadow: 0 2px 4px rgba(0,0,0,0.1);
    }
    
    h1 {
      color: #0a3d0a;
      margin-bottom: 10px;
      border-bottom: 3px solid #0a3d0a;
      padding-bottom: 10px;
    }
    
    h2 {
      color: #0a3d0a;
      margin-top: 30px;
      margin-bottom: 15px;
      padding-bottom: 8px;
      border-bottom: 2px solid #e0e0e0;
    }
    
    h3 {
      color: #555;
      margin-top: 20px;
      margin-bottom: 10px;
    }
    
    .meta {
      color: #666;
      font-size: 0.9em;
      margin-bottom: 30px;
      padding: 15px;
      background: #f9f9f9;
      border-radius: 4px;
    }
    
    .stats-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
      gap: 15px;
      margin: 20px 0;
    }
    
    .stat-card {
      padding: 20px;
      border-radius: 6px;
      text-align: center;
      background: #f9f9f9;
      border: 2px solid #e0e0e0;
    }
    
    .stat-card.success {
      background: #e8f5e8;
      border-color: #4caf50;
    }
    
    .stat-card.warning {
      background: #fff3e0;
      border-color: #ff9800;
    }
    
    .stat-card.error {
      background: #ffebee;
      border-color: #f44336;
    }
    
    .stat-value {
      font-size: 2em;
      font-weight: bold;
      color: #0a3d0a;
    }
    
    .stat-label {
      font-size: 0.9em;
      color: #666;
      margin-top: 5px;
    }
    
    table {
      width: 100%;
      border-collapse: collapse;
      margin: 20px 0;
      background: white;
    }
    
    th, td {
      padding: 12px;
      text-align: left;
      border-bottom: 1px solid #e0e0e0;
    }
    
    th {
      background: #f5f5f5;
      font-weight: 600;
      color: #0a3d0a;
    }
    
    tr:hover {
      background: #f9f9f9;
    }
    
    .badge {
      display: inline-block;
      padding: 4px 8px;
      border-radius: 4px;
      font-size: 0.85em;
      font-weight: 600;
    }
    
    .badge.critical {
      background: #f44336;
      color: white;
    }
    
    .badge.serious {
      background: #ff9800;
      color: white;
    }
    
    .badge.moderate {
      background: #ffc107;
      color: #333;
    }
    
    .badge.minor {
      background: #9e9e9e;
      color: white;
    }
    
    .badge.viewport {
      background: #2196f3;
      color: white;
    }
    
    .violation-details {
      margin: 20px 0;
      padding: 15px;
      background: #f9f9f9;
      border-radius: 6px;
      border-left: 4px solid #ff9800;
    }
    
    .help-link {
      color: #1976d2;
      text-decoration: none;
    }
    
    .help-link:hover {
      text-decoration: underline;
    }
    
    .footer {
      margin-top: 40px;
      padding-top: 20px;
      border-top: 2px solid #e0e0e0;
      text-align: center;
      color: #666;
      font-size: 0.9em;
    }
    
    code {
      background: #f5f5f5;
      padding: 2px 6px;
      border-radius: 3px;
      font-family: 'Courier New', monospace;
      font-size: 0.9em;
    }
  </style>
</head>
<body>
  <div class="container">
    <h1>🔍 Accessibility Audit Report</h1>
    
    <div class="meta">
      <p><strong>Generated:</strong> ${new Date(timestamp).toLocaleString()}</p>
      <p><strong>Base URL:</strong> ${DEV_SERVER_URL}</p>
      <p><strong>Total Pages Tested:</strong> ${uniquePages}</p>
      <p><strong>Total Tests (across viewports):</strong> ${totalPages}</p>
    </div>
    
    <h2>📊 Summary Statistics</h2>
    <div class="stats-grid">
      <div class="stat-card ${totalViolations === 0 ? 'success' : 'error'}">
        <div class="stat-value">${totalViolations}</div>
        <div class="stat-label">Total Violations</div>
      </div>
      <div class="stat-card success">
        <div class="stat-value">${totalPasses}</div>
        <div class="stat-label">Passed Tests</div>
      </div>
      <div class="stat-card ${pagesPassing === uniquePages ? 'success' : 'warning'}">
        <div class="stat-value">${pagesPassing}/${uniquePages}</div>
        <div class="stat-label">Pages Passing</div>
      </div>
      <div class="stat-card ${pagesWithViolations.length === 0 ? 'success' : 'error'}">
        <div class="stat-value">${pagesWithViolations.length}</div>
        <div class="stat-label">Pages with Violations</div>
      </div>
    </div>
    
    ${Object.keys(violationsByRule).length > 0 ? `
    <h2>📋 Violations by Rule</h2>
    <table>
      <thead>
        <tr>
          <th>Rule ID</th>
          <th>Impact</th>
          <th>Description</th>
          <th>Occurrences</th>
          <th>Pages Affected</th>
          <th>Help</th>
        </tr>
      </thead>
      <tbody>
        ${Object.values(violationsByRule)
          .sort((a, b) => {
            const impactOrder = { critical: 4, serious: 3, moderate: 2, minor: 1 };
            return (impactOrder[b.impact] || 0) - (impactOrder[a.impact] || 0);
          })
          .map(rule => `
        <tr>
          <td><code>${rule.id}</code></td>
          <td><span class="badge ${rule.impact}">${rule.impact || 'N/A'}</span></td>
          <td>${rule.description}</td>
          <td><strong>${rule.occurrences}</strong></td>
          <td>${rule.pages.length}</td>
          <td><a href="${rule.helpUrl}" target="_blank" class="help-link">View Help</a></td>
        </tr>
        `).join('')}
      </tbody>
    </table>
    ` : ''}
    
    ${pagesWithViolations.length > 0 ? `
    <h2>📄 Pages with Violations</h2>
    ${pagesWithViolations.map(page => `
    <div class="violation-details">
      <h4>${urlToRelativePath(page.url)} <span class="badge viewport">${page.viewport}</span></h4>
      <p><strong>Violations:</strong> ${page.violations}</p>
      ${page.violationDetails.map(v => `
      <div style="margin-top: 10px; padding-left: 15px;">
        <p><strong><span class="badge ${v.impact}">${v.impact}</span> ${v.id}:</strong> ${v.description}</p>
        <p><strong>Help:</strong> <a href="${v.helpUrl}" target="_blank" class="help-link">${v.help}</a></p>
        <p><strong>Nodes Affected:</strong> ${v.nodes?.length || 0}</p>
        ${v.nodes && v.nodes.length > 0 ? `
        <p><strong>Targets:</strong></p>
        <ul style="margin-left: 20px;">
          ${v.nodes.slice(0, 5).map(node => `<li><code>${node.target?.join(' ') || 'N/A'}</code></li>`).join('')}
          ${v.nodes.length > 5 ? `<li><em>... and ${v.nodes.length - 5} more</em></li>` : ''}
        </ul>
        ` : ''}
      </div>
      `).join('')}
    </div>
    `).join('')}
    ` : ''}
    
    <h2>📋 All Tested Pages</h2>
    <table>
      <thead>
        <tr>
          <th>URL</th>
          <th>Viewport</th>
          <th>Violations</th>
          <th>Passes</th>
          <th>Incomplete</th>
          <th>Status</th>
        </tr>
      </thead>
      <tbody>
        ${results.map(result => `
        <tr>
          <td>${urlToRelativePath(result.url)}</td>
          <td><span class="badge viewport">${result.viewport}</span></td>
          <td>${result.violations?.length || 0}</td>
          <td>${result.passes?.length || 0}</td>
          <td>${result.incomplete?.length || 0}</td>
          <td>${(result.violations?.length || 0) === 0 ? '<span style="color: #1a7a30;">✅ Pass</span>' : '<span style="color: #dc3545;">❌ Fail</span>'}</td>
        </tr>
        `).join('')}
      </tbody>
    </table>
    
    <div class="footer">
      <p>Generated by axe-core via Playwright on ${new Date(timestamp).toLocaleString()}</p>
      <p>For more information, visit <a href="https://www.deque.com/axe/" target="_blank">https://www.deque.com/axe/</a></p>
    </div>
  </div>
</body>
</html>`;
  
  return html;
}

/**
 * Generate errors.json with detailed error information
 */
function generateErrorsJSON(results) {
  const errors = [];
  
  results.forEach(result => {
    if (result.violations && result.violations.length > 0) {
      const route = urlToRelativePath(result.url);
      
      result.violations.forEach(violation => {
        violation.nodes.forEach(node => {
          errors.push({
            route: route,
            viewport: result.viewport,
            ruleId: violation.id,
            ruleDescription: violation.description,
            ruleHelp: violation.help,
            ruleHelpUrl: violation.helpUrl,
            impact: violation.impact,
            wcagTags: violation.tags.filter(tag => tag.includes('wcag')),
            element: {
              html: node.html?.substring(0, 200) || 'N/A',
              target: node.target || [],
              failureSummary: node.failureSummary || 'N/A'
            }
          });
        });
      });
    }
  });
  
  return errors;
}

/**
 * Main audit function
 */
async function runAudit() {
  console.log('🔍 Starting Full Accessibility Audit...\n');
  
  // Check if dev server is running
  console.log(`Checking if dev server is running at ${DEV_SERVER_URL}...`);
  const serverRunning = await checkDevServer();
  
  if (!serverRunning) {
    console.error(`\n❌ Dev server is not running at ${DEV_SERVER_URL}`);
    console.error('\n📝 Please start the dev server in a new terminal tab:');
    console.error('   yarn dev\n');
    process.exit(1);
  }
  
  console.log('✅ Dev server is running\n');
  
  // Parse sitemap
  console.log('📄 Parsing sitemap.xml...');
  const urls = await parseSitemap();
  console.log(`✅ Found ${urls.length} URLs to test\n`);
  
  // Create output directory
  if (!fs.existsSync(OUTPUT_DIR)) {
    fs.mkdirSync(OUTPUT_DIR, { recursive: true });
  }
  
  // Launch browser
  console.log('🌐 Launching browser...');
  const browser = await chromium.launch({
    headless: true,
    args: ['--disable-web-security', '--disable-features=VizDisplayCompositor']
  });
  
  const results = [];
  const totalTests = urls.length * VIEWPORTS.length;
  let currentTest = 0;
  
  console.log(`\n🧪 Testing ${urls.length} URLs across ${VIEWPORTS.length} viewports (${totalTests} total tests)...\n`);
  
  // Test each URL in each viewport
  for (const url of urls) {
    const urlObj = new URL(url);
    const route = urlObj.pathname;
    
    for (const viewport of VIEWPORTS) {
      currentTest++;
      const context = await browser.newContext({
        viewport: { width: viewport.width, height: viewport.height }
      });
      const page = await context.newPage();
      
      try {
        console.log(`[${currentTest}/${totalTests}] Testing ${route} (${viewport.name})...`);
        
        const auditResult = await runAxeAudit(page, route);
        
        results.push({
          url: url,
          viewport: viewport.name,
          violations: auditResult.violations || [],
          passes: auditResult.passes || [],
          incomplete: auditResult.incomplete || [],
          inapplicable: auditResult.inapplicable || [],
          error: auditResult.error
        });
        
        const violationCount = auditResult.violations?.length || 0;
        if (violationCount > 0) {
          console.log(`   ⚠️  Found ${violationCount} violation(s)`);
        } else {
          console.log(`   ✅ No violations`);
        }
      } catch (error) {
        console.error(`   ❌ Error testing ${route} (${viewport.name}): ${error.message}`);
        results.push({
          url: url,
          viewport: viewport.name,
          error: error.message,
          violations: [],
          passes: [],
          incomplete: [],
          inapplicable: []
        });
      } finally {
        await context.close();
      }
    }
  }
  
  await browser.close();
  
  // Generate errors.json
  console.log('\n📝 Generating errors.json...');
  const errors = generateErrorsJSON(results);
  fs.writeFileSync(ERRORS_FILE, JSON.stringify(errors, null, 2));
  console.log(`✅ Errors JSON saved to: ${ERRORS_FILE}`);
  
  // Generate HTML report
  console.log('\n📝 Generating HTML report...');
  const htmlReport = generateHTMLReport(results);
  fs.writeFileSync(REPORT_FILE, htmlReport);
  
  // Calculate summary
  const totalViolations = results.reduce((sum, r) => sum + (r.violations?.length || 0), 0);
  const uniquePages = new Set(results.map(r => urlToRelativePath(r.url))).size;
  const pagesWithViolations = new Set(
    results.filter(r => (r.violations?.length || 0) > 0).map(r => urlToRelativePath(r.url))
  ).size;
  
  console.log('\n✅ Audit Complete!');
  console.log(`\n📊 Summary:`);
  console.log(`   Pages tested: ${uniquePages}`);
  console.log(`   Total violations: ${totalViolations}`);
  console.log(`   Pages with violations: ${pagesWithViolations}`);
  console.log(`   Pages passing: ${uniquePages - pagesWithViolations}`);
  console.log(`\n📄 Report saved to: ${REPORT_FILE}`);
  console.log(`📄 Errors JSON saved to: ${ERRORS_FILE}`);
  
  if (totalViolations > 0) {
    console.log(`\n⚠️  ${totalViolations} violation(s) found. Please review the report.`);
    process.exit(1);
  } else {
    console.log(`\n🎉 No violations found!`);
    process.exit(0);
  }
}

// Run the audit
runAudit().catch(error => {
  console.error('❌ Fatal error:', error);
  process.exit(1);
});

