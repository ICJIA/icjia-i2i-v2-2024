const { chromium } = require("playwright");
const AxeBuilder = require("@axe-core/playwright").default;
const fs = require("fs");
const path = require("path");
const { parseString } = require("xml2js");

const baseURL = "http://localhost:8000";

// Viewport configurations
const viewports = {
  desktop: { width: 1920, height: 1080, name: "Desktop (1920x1080)" },
  tablet: { width: 768, height: 1024, name: "Tablet (768x1024)" },
  mobile: { width: 375, height: 667, name: "Mobile (375x667)" },
};

// Severity mapping
const severityMapping = {
  critical: "Critical",
  serious: "Serious",
  moderate: "Moderate",
  minor: "Minor",
};

// WCAG Level mapping
const wcagLevelMapping = {
  wcag2a: "WCAG 2.1 Level A",
  wcag2aa: "WCAG 2.1 Level AA",
  wcag2aaa: "WCAG 2.1 Level AAA",
  wcag21a: "WCAG 2.1 Level A",
  wcag21aa: "WCAG 2.1 Level AA",
  wcag21aaa: "WCAG 2.1 Level AAA",
};

// Parse sitemap.xml to extract URLs
function parseSitemap(sitemapPath) {
  return new Promise((resolve, reject) => {
    const xml = fs.readFileSync(sitemapPath, "utf8");
    parseString(xml, (err, result) => {
      if (err) {
        reject(err);
        return;
      }

      const urls = [];
      if (result.urlset && result.urlset.url) {
        result.urlset.url.forEach((urlEntry) => {
          if (urlEntry.loc && urlEntry.loc[0]) {
            const fullUrl = urlEntry.loc[0];
            // Extract path from full URL (remove domain)
            const urlObj = new URL(fullUrl);
            const path = urlObj.pathname;
            urls.push(path);
          }
        });
      }
      resolve(urls);
    });
  });
}

async function auditPage(page, route, viewportName) {
  console.log(`🔍 Auditing: ${route} (${viewportName})`);

  try {
    // Navigate to the page
    await page.goto(`${baseURL}${route}`, {
      waitUntil: "networkidle",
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
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "best-practice"])
      // Exclude Nuxt DevTools elements (development and production)
      .exclude('[style*="z-index: 999999"]')
      .exclude(".nuxt-devtools-label")
      .exclude(".nuxt-devtools-panel-content")
      // Exclude Vuetify overlay container
      .exclude(".v-overlay-container")
      // Exclude Nuxt error overlay (development-only)
      .exclude("nuxt-error-overlay")
      .exclude("#frame")
      .exclude("#preview")
      .exclude('[id*="error"]')
      .exclude('[class*="error-overlay"]')
      .exclude('[class*="nuxt-error"]')
      .exclude('[class*="text-[#64748B]"]')
      .exclude('p[class*="text-[#64748B]"]')
      .exclude('[class*="Cannot find module"]')
      .withRules([
        "color-contrast",
        "color-contrast-enhanced",
        "link-name",
        "button-name",
        "image-alt",
        "label",
        "heading-order",
        "landmark-one-main",
        "page-has-heading-one",
        "region",
        "skip-link",
        "focus-order-semantics",
        "tabindex",
        "aria-allowed-attr",
        "aria-required-attr",
        "aria-valid-attr-value",
        "aria-valid-attr",
        "role-img-alt",
        "duplicate-id",
        "form-field-multiple-labels",
        "html-has-lang",
        "html-lang-valid",
        "html-xml-lang-mismatch",
        "meta-refresh",
        "meta-viewport",
      ]);

    const results = await axeBuilder.analyze();

    return {
      route,
      viewport: viewportName,
      violations: results.violations,
      passes: results.passes.length,
      incomplete: results.incomplete,
      timestamp: new Date().toISOString(),
    };
  } catch (error) {
    console.error(`❌ Error auditing ${route} (${viewportName}):`, error.message);
    return {
      route,
      viewport: viewportName,
      error: error.message,
      violations: [],
      passes: 0,
      incomplete: [],
      timestamp: new Date().toISOString(),
    };
  }
}

async function generateDetailedReport(allResults) {
  const timestamp = new Date().toISOString();
  let report = `# I2I Website Accessibility Audit Report - Multi-Viewport Analysis\n\n`;
  report += `**Generated:** ${timestamp}\n`;
  report += `**Base URL:** ${baseURL}\n\n`;

  // Get unique routes
  const uniqueRoutes = [...new Set(allResults.map((r) => r.route))];
  report += `**Total Pages Audited:** ${uniqueRoutes.length}\n`;
  report += `**Total Audits (across all viewports):** ${allResults.length}\n\n`;

  // Summary statistics across all viewports
  const totalViolations = allResults.reduce(
    (sum, result) => sum + (result.violations?.length || 0),
    0
  );
  const totalPasses = allResults.reduce(
    (sum, result) => sum + (result.passes || 0),
    0
  );
  const pagesWithErrors = allResults.filter((result) => result.error).length;
  const pagesWithViolations = allResults.filter(
    (result) => result.violations?.length > 0
  ).length;

  report += `## Executive Summary\n\n`;
  report += `- **Total Accessibility Violations (all viewports):** ${totalViolations}\n`;
  report += `- **Total Passed Tests (all viewports):** ${totalPasses}\n`;
  report += `- **Audits with Violations:** ${pagesWithViolations}/${allResults.length}\n`;
  report += `- **Audits with Errors:** ${pagesWithErrors}/${allResults.length}\n\n`;

  // Breakdown by viewport
  report += `## Violations by Viewport\n\n`;
  Object.keys(viewports).forEach((viewportKey) => {
    const viewportResults = allResults.filter(
      (r) => r.viewport === viewports[viewportKey].name
    );
    const viewportViolations = viewportResults.reduce(
      (sum, result) => sum + (result.violations?.length || 0),
      0
    );
    const viewportPagesWithViolations = viewportResults.filter(
      (result) => result.violations?.length > 0
    ).length;
    report += `### ${viewports[viewportKey].name}\n`;
    report += `- **Total Violations:** ${viewportViolations}\n`;
    report += `- **Pages with Violations:** ${viewportPagesWithViolations}/${viewportResults.length}\n\n`;
  });

  // Severity breakdown
  const severityBreakdown = { Critical: 0, Serious: 0, Moderate: 0, Minor: 0 };
  allResults.forEach((result) => {
    if (result.violations) {
      result.violations.forEach((violation) => {
        const severity = severityMapping[violation.impact] || "Unknown";
        severityBreakdown[severity]++;
      });
    }
  });

  report += `## Violations by Severity (All Viewports)\n\n`;
  Object.entries(severityBreakdown).forEach(([severity, count]) => {
    report += `- **${severity}:** ${count}\n`;
  });
  report += `\n`;

  // Detailed findings by page and viewport
  report += `## Detailed Findings by Page and Viewport\n\n`;

  uniqueRoutes.forEach((route) => {
    report += `### ${route}\n\n`;

    const routeResults = allResults.filter((r) => r.route === route);

    routeResults.forEach((result) => {
      report += `#### ${result.viewport}\n\n`;

      if (result.error) {
        report += `**❌ ERROR:** ${result.error}\n\n`;
        return;
      }

      if (!result.violations || result.violations.length === 0) {
        report += `**✅ No accessibility violations found**\n`;
        report += `**Passed Tests:** ${result.passes}\n\n`;
        return;
      }

      report += `**Violations Found:** ${result.violations.length}\n`;
      report += `**Passed Tests:** ${result.passes}\n\n`;

      // Group violations by severity
      const violationsBySeverity = {};
      result.violations.forEach((violation) => {
        const severity = severityMapping[violation.impact] || "Unknown";
        if (!violationsBySeverity[severity]) {
          violationsBySeverity[severity] = [];
        }
        violationsBySeverity[severity].push(violation);
      });

      // Report violations by severity (Critical first)
      ["Critical", "Serious", "Moderate", "Minor"].forEach((severity) => {
        if (violationsBySeverity[severity]) {
          report += `##### ${severity} Issues (${violationsBySeverity[severity].length})\n\n`;

          violationsBySeverity[severity].forEach((violation, index) => {
            report += `**${index + 1}. ${violation.help}**\n`;
            report += `- **Rule ID:** ${violation.id}\n`;
            report += `- **Impact:** ${violation.impact}\n`;
            report += `- **WCAG:** ${violation.tags
              .filter((tag) => tag.includes("wcag"))
              .map((tag) => wcagLevelMapping[tag] || tag)
              .join(", ")}\n`;
            report += `- **Description:** ${violation.description}\n`;
            report += `- **Help URL:** ${violation.helpUrl}\n`;
            report += `- **Elements Affected:** ${violation.nodes.length}\n`;

            // Show specific elements and their issues
            violation.nodes.forEach((node, nodeIndex) => {
              report += `  - **Element ${nodeIndex + 1}:** \`${node.html.substring(0, 100)}${node.html.length > 100 ? "..." : ""}\`\n`;
              if (node.failureSummary) {
                report += `    - **Issue:** ${node.failureSummary}\n`;
              }
              if (node.target && node.target.length > 0) {
                report += `    - **Selector:** \`${node.target.join(" ")}\`\n`;
              }
            });
            report += `\n`;
          });
        }
      });

      report += `---\n\n`;
    });
  });

  // Viewport-specific comparison
  report += `## Viewport Comparison Summary\n\n`;
  report += `This section highlights issues that appear in specific viewports.\n\n`;

  uniqueRoutes.forEach((route) => {
    const routeResults = allResults.filter((r) => r.route === route);
    const violationsByViewport = {};

    routeResults.forEach((result) => {
      if (result.violations && result.violations.length > 0) {
        violationsByViewport[result.viewport] = result.violations.length;
      }
    });

    if (Object.keys(violationsByViewport).length > 0) {
      report += `### ${route}\n`;
      Object.entries(violationsByViewport).forEach(([viewport, count]) => {
        report += `- **${viewport}:** ${count} violation(s)\n`;
      });
      report += `\n`;
    }
  });

  // Color contrast specific section
  const contrastViolations = [];
  allResults.forEach((result) => {
    if (result.violations) {
      result.violations.forEach((violation) => {
        if (
          violation.id === "color-contrast" ||
          violation.id === "color-contrast-enhanced"
        ) {
          contrastViolations.push({
            route: result.route,
            viewport: result.viewport,
            violation: violation,
          });
        }
      });
    }
  });

  if (contrastViolations.length > 0) {
    report += `## Color Contrast Issues Summary\n\n`;
    report += `**Total Color Contrast Violations:** ${contrastViolations.length}\n\n`;

    contrastViolations.forEach(({ route, viewport, violation }) => {
      report += `### ${route} - ${viewport}\n\n`;
      violation.nodes.forEach((node, index) => {
        report += `**Element ${index + 1}:**\n`;
        report += `- **HTML:** \`${node.html.substring(0, 150)}${node.html.length > 150 ? "..." : ""}\`\n`;
        if (node.any && node.any[0] && node.any[0].data) {
          const data = node.any[0].data;
          if (data.contrastRatio) {
            report += `- **Current Contrast Ratio:** ${data.contrastRatio.toFixed(2)}:1\n`;
          }
          if (data.expectedContrastRatio) {
            report += `- **Required Contrast Ratio:** ${data.expectedContrastRatio}:1\n`;
          }
          if (data.foregroundColor) {
            report += `- **Foreground Color:** ${data.foregroundColor}\n`;
          }
          if (data.backgroundColor) {
            report += `- **Background Color:** ${data.backgroundColor}\n`;
          }
        }
        report += `\n`;
      });
    });
  }

  return report;
}

async function runAccessibilityAudit() {
  console.log("🚀 Starting comprehensive multi-viewport accessibility audit...");

  // Parse sitemap to get all URLs
  const sitemapPath = path.join(__dirname, "public", "sitemap.xml");
  console.log(`📄 Parsing sitemap: ${sitemapPath}`);
  const routes = await parseSitemap(sitemapPath);
  console.log(`✅ Found ${routes.length} routes in sitemap`);

  const browser = await chromium.launch({
    headless: true,
    args: ["--disable-web-security", "--disable-features=VizDisplayCompositor"],
  });

  const allResults = [];

  // Test each route on each viewport
  for (const route of routes) {
    for (const [viewportKey, viewportConfig] of Object.entries(viewports)) {
      const context = await browser.newContext({
        viewport: { width: viewportConfig.width, height: viewportConfig.height },
      });

      const page = await context.newPage();
      const result = await auditPage(page, route, viewportConfig.name);
      allResults.push(result);

      await context.close();
    }
  }

  await browser.close();

  // Generate detailed report
  const report = await generateDetailedReport(allResults);

  // Save results
  const resultsDir = "./accessibility-audit-results";
  if (!fs.existsSync(resultsDir)) {
    fs.mkdirSync(resultsDir);
  }

  const timestamp = new Date().toISOString().replace(/[:.]/g, "-");

  // Save detailed markdown report
  fs.writeFileSync(
    path.join(resultsDir, `accessibility-audit-multi-viewport-${timestamp}.md`),
    report
  );

  // Save raw JSON data
  fs.writeFileSync(
    path.join(resultsDir, `accessibility-audit-multi-viewport-raw-${timestamp}.json`),
    JSON.stringify(allResults, null, 2)
  );

  console.log("✅ Accessibility audit completed!");
  console.log(
    `📄 Report saved to: ${resultsDir}/accessibility-audit-multi-viewport-${timestamp}.md`
  );
  console.log(
    `📊 Raw data saved to: ${resultsDir}/accessibility-audit-multi-viewport-raw-${timestamp}.json`
  );

  // Print summary to console
  const totalViolations = allResults.reduce(
    (sum, result) => sum + (result.violations?.length || 0),
    0
  );
  const pagesWithViolations = allResults.filter(
    (result) => result.violations?.length > 0
  ).length;
  const uniqueRoutes = [...new Set(allResults.map((r) => r.route))];

  console.log("\n📊 AUDIT SUMMARY:");
  console.log(`Total pages audited: ${uniqueRoutes.length}`);
  console.log(`Total audits (across viewports): ${allResults.length}`);
  console.log(`Audits with violations: ${pagesWithViolations}`);
  console.log(`Total violations: ${totalViolations}`);

  // Viewport breakdown
  console.log("\n📱 VIOLATIONS BY VIEWPORT:");
  Object.keys(viewports).forEach((viewportKey) => {
    const viewportResults = allResults.filter(
      (r) => r.viewport === viewports[viewportKey].name
    );
    const viewportViolations = viewportResults.reduce(
      (sum, result) => sum + (result.violations?.length || 0),
      0
    );
    console.log(
      `  ${viewports[viewportKey].name}: ${viewportViolations} violations`
    );
  });

  if (totalViolations > 0) {
    console.log(
      "\n⚠️  Accessibility issues found. Please review the detailed report."
    );
  } else {
    console.log("\n🎉 No accessibility violations found!");
  }
}

// Run the audit
runAccessibilityAudit().catch(console.error);

