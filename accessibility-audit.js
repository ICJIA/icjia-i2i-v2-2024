const { chromium } = require("playwright");
const AxeBuilder = require("@axe-core/playwright").default;
const fs = require("fs");
const path = require("path");

// All routes from the application
const routes = [
  "/",
  "/privacy",
  "/training-and-technical-assistance",
  "/grant-opportunities",
  "/biographies/clair-daney",
  "/biographies/cornelius-davis",
  "/biographies/katherine-l-staten",
  "/biographies/courtney-wade",
  "/biographies/andrea-gatewood",
  "/biographies/brandon-hilton",
  "/biographies/chandrea-chaiyarat",
  "/biographies/shyam-limachia",
  "/biographies/aaliyah-gaston",
  "/biographies/jim-blissitt-iii",
  "/biographies/demetri-alexakos",
  "/biographies/dr-tasha-williams",
  "/graduations/2023-i2i-graduation",
  "/announcements/i2i-team-growth",
  "/graduations",
  "/program-overview",
  "/search",
  "/translate",
  "/contact",
  "/biographies",
  "/announcements",
  "/resources",
  "/cohorts",
];

const baseURL = "http://localhost:8000";

// Severity mapping for better categorization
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

async function auditPage(page, route) {
  console.log(`🔍 Auditing: ${route}`);

  try {
    // Navigate to the page
    await page.goto(`${baseURL}${route}`, {
      waitUntil: "networkidle",
      timeout: 30000,
    });

    // Wait for page to be fully loaded
    await page.waitForTimeout(2000);

    // Run accessibility audit with comprehensive rules using AxeBuilder
    const axeBuilder = new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "best-practice"])
      // Exclude Nuxt DevTools elements (development and production)
      .exclude('[style*="z-index: 999999"]') // DevTools overlay with high z-index
      .exclude(".nuxt-devtools-label")
      .exclude(".nuxt-devtools-panel-content")
      // Exclude Vuetify overlay container (acceptable for temporary UI elements)
      .exclude(".v-overlay-container")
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
      violations: results.violations,
      passes: results.passes.length,
      incomplete: results.incomplete,
      timestamp: new Date().toISOString(),
    };
  } catch (error) {
    console.error(`❌ Error auditing ${route}:`, error.message);
    return {
      route,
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
  let report = `# I2I Website Accessibility Audit Report\n\n`;
  report += `**Generated:** ${timestamp}\n`;
  report += `**Total Pages Audited:** ${allResults.length}\n`;
  report += `**Base URL:** ${baseURL}\n\n`;

  // Summary statistics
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
  report += `- **Total Accessibility Violations:** ${totalViolations}\n`;
  report += `- **Total Passed Tests:** ${totalPasses}\n`;
  report += `- **Pages with Violations:** ${pagesWithViolations}/${allResults.length}\n`;
  report += `- **Pages with Errors:** ${pagesWithErrors}/${allResults.length}\n\n`;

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

  report += `## Violations by Severity\n\n`;
  Object.entries(severityBreakdown).forEach(([severity, count]) => {
    report += `- **${severity}:** ${count}\n`;
  });
  report += `\n`;

  // Detailed findings by page
  report += `## Detailed Findings by Page\n\n`;

  allResults.forEach((result) => {
    report += `### ${result.route}\n\n`;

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
        report += `#### ${severity} Issues (${violationsBySeverity[severity].length})\n\n`;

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
            violation: violation,
          });
        }
      });
    }
  });

  if (contrastViolations.length > 0) {
    report += `## Color Contrast Issues Summary\n\n`;
    report += `**Total Color Contrast Violations:** ${contrastViolations.length}\n\n`;

    contrastViolations.forEach(({ route, violation }) => {
      report += `### ${route}\n\n`;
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
  console.log("🚀 Starting comprehensive accessibility audit...");

  const browser = await chromium.launch({
    headless: true,
    args: ["--disable-web-security", "--disable-features=VizDisplayCompositor"],
  });

  const context = await browser.newContext({
    viewport: { width: 1280, height: 720 },
  });

  const page = await context.newPage();

  const allResults = [];

  // Test each route
  for (const route of routes) {
    const result = await auditPage(page, route);
    allResults.push(result);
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
    path.join(resultsDir, `accessibility-audit-${timestamp}.md`),
    report
  );

  // Save raw JSON data
  fs.writeFileSync(
    path.join(resultsDir, `accessibility-audit-raw-${timestamp}.json`),
    JSON.stringify(allResults, null, 2)
  );

  console.log("✅ Accessibility audit completed!");
  console.log(
    `📄 Report saved to: ${resultsDir}/accessibility-audit-${timestamp}.md`
  );
  console.log(
    `📊 Raw data saved to: ${resultsDir}/accessibility-audit-raw-${timestamp}.json`
  );

  // Print summary to console
  const totalViolations = allResults.reduce(
    (sum, result) => sum + (result.violations?.length || 0),
    0
  );
  const pagesWithViolations = allResults.filter(
    (result) => result.violations?.length > 0
  ).length;

  console.log("\n📊 AUDIT SUMMARY:");
  console.log(`Total pages audited: ${allResults.length}`);
  console.log(`Pages with violations: ${pagesWithViolations}`);
  console.log(`Total violations: ${totalViolations}`);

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
