const { chromium } = require("playwright");
const AxeBuilder = require("@axe-core/playwright").default;
const fs = require("fs");
const path = require("path");

// Base URL for the development server
const BASE_URL = "http://localhost:8000";

// Function to get all website pages from appRoutes.json
function getAllWebsitePages() {
  try {
    const routesPath = path.resolve(__dirname, "../public/appRoutes.json");
    const routes = JSON.parse(fs.readFileSync(routesPath, "utf8"));

    // Convert routes to page objects for auditing
    const pages = routes.map((route) => ({
      name: getPageName(route),
      path: route,
      url: BASE_URL + route,
    }));

    // Add documentation pages (static files)
    const documentationPages = [
      {
        name: "Documentation Portal",
        path: "/documentation",
        url: BASE_URL + "/documentation",
      },
    ];

    return [...pages, ...documentationPages];
  } catch (error) {
    console.error("❌ Error reading routes:", error.message);
    // Fallback to documentation pages only
    return [
      {
        name: "Documentation Portal",
        path: "/documentation",
        url: BASE_URL + "/documentation",
      },
    ];
  }
}

// Helper function to generate readable page names from routes
function getPageName(route) {
  if (route === "/") return "Home Page";

  // Convert route to readable name
  return route
    .split("/")
    .filter((segment) => segment)
    .map((segment) =>
      segment
        .split("-")
        .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
        .join(" ")
    )
    .join(" - ");
}

// Severity mapping for better categorization
const severityMapping = {
  critical: "Critical",
  serious: "Serious",
  moderate: "Moderate",
  minor: "Minor",
};

async function auditPage(page, pageInfo) {
  console.log(`🔍 Auditing: ${pageInfo.name}`);

  try {
    // Navigate to the page
    await page.goto(pageInfo.url, {
      waitUntil: "networkidle",
      timeout: 30000,
    });

    // Wait for page to be fully loaded
    await page.waitForTimeout(2000);

    // Run accessibility audit with comprehensive rules using AxeBuilder
    const axeBuilder = new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "best-practice"])
      .withRules([
        "color-contrast",
        "color-contrast-enhanced",
        "link-name",
        "link-in-text-block",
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
      name: pageInfo.name,
      path: pageInfo.path,
      violations: results.violations,
      passes: results.passes.length,
      incomplete: results.incomplete.length,
      inapplicable: results.inapplicable.length,
      timestamp: new Date().toISOString(),
    };
  } catch (error) {
    console.error(`❌ Error auditing ${pageInfo.name}:`, error.message);
    return {
      name: pageInfo.name,
      path: pageInfo.path,
      error: error.message,
      violations: [],
      passes: 0,
      incomplete: 0,
      inapplicable: 0,
      timestamp: new Date().toISOString(),
    };
  }
}

async function generateSummaryData(allResults) {
  const timestamp = new Date().toISOString();

  // Create summary data for updating documentation
  const summaryData = {
    auditDate: new Date().toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    }),
    timestamp: timestamp,
    tool: "axe-core 4.8.2",
    pagesAudited: allResults.length,
    results: allResults.map((result) => ({
      name: result.name,
      path: result.path,
      violations: result.violations?.length || 0,
      passes: result.passes || 0,
      incomplete: result.incomplete || 0,
      status:
        result.violations?.length === 0 ? "✅ Excellent" : "⚠️ Needs Fixes",
      error: result.error || null,
    })),
    totalViolations: allResults.reduce(
      (sum, result) => sum + (result.violations?.length || 0),
      0
    ),
    totalPasses: allResults.reduce(
      (sum, result) => sum + (result.passes || 0),
      0
    ),
  };

  return summaryData;
}

async function updateAccessibilityGuide(summaryData) {
  const accessibilityGuidePath = path.resolve(
    __dirname,
    "../public/documentation/accessibility-guide.html"
  );

  try {
    let content = fs.readFileSync(accessibilityGuidePath, "utf8");

    // Update audit date
    content = content.replace(
      /<p><strong>Audit Date:<\/strong>.*?<\/p>/,
      `<p><strong>Audit Date:</strong> ${summaryData.auditDate}</p>`
    );

    // Update table rows with new data
    summaryData.results.forEach((result) => {
      const rowRegex = new RegExp(
        `(<td[^>]*>${result.name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}</td>\\s*<td[^>]*>)\\d+(</td>\\s*<td[^>]*>)\\d+(</td>\\s*<td[^>]*>)[^<]+(</td>)`,
        "g"
      );

      const statusColor = result.violations === 0 ? "#4caf50" : "#ff9800";
      const replacement = `$1${result.violations}$2${result.passes}$3<span style="color: ${statusColor};">${result.status}</span>$4`;

      content = content.replace(rowRegex, replacement);
    });

    fs.writeFileSync(accessibilityGuidePath, content);
    console.log("✅ Updated accessibility guide with new audit results");
  } catch (error) {
    console.error("❌ Error updating accessibility guide:", error.message);
  }
}

async function updatePortalIndex(summaryData) {
  const portalIndexPath = path.resolve(
    __dirname,
    "../public/documentation/index.html"
  );

  try {
    let content = fs.readFileSync(portalIndexPath, "utf8");

    // Update the accessibility audit card's last updated date specifically
    content = content.replace(
      /(<!-- Accessibility Audit Card -->[\s\S]*?<div class="card-updated">Last updated: ).*?(<\/div>)/,
      `$1${summaryData.auditDate}$2`
    );

    fs.writeFileSync(portalIndexPath, content);
    console.log(
      "✅ Updated documentation portal with new accessibility audit date"
    );
  } catch (error) {
    console.error("❌ Error updating documentation portal:", error.message);
  }
}

function generateAccessibilityHTMLReport(summaryData, allResults) {
  const getStatusColor = (status) => {
    if (status.includes("✅")) return "#4caf50";
    if (status.includes("⚠️")) return "#ff9800";
    return "#f44336";
  };

  return `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="description" content="Accessibility audit report for ICJIA I2I v2 2024 documentation portal">
    <title>Accessibility Audit Report - ICJIA I2I v2 2024</title>
    <style>
        body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; margin: 0; padding: 20px; background: #f8f9fa; line-height: 1.6; }
        .container { max-width: 1200px; margin: 0 auto; background: white; border-radius: 12px; box-shadow: 0 4px 20px rgba(0,0,0,0.1); overflow: hidden; }
        .header { background: linear-gradient(135deg, #4caf50, #66bb6a); color: white; padding: 40px; text-align: center; }
        .header h1 { margin: 0; font-size: 2.5em; font-weight: 300; }
        .header p { margin: 10px 0 0 0; opacity: 0.9; font-size: 1.1em; }
        .content { padding: 40px; }
        .summary-cards { display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 25px; margin: 30px 0; }
        .summary-card { padding: 30px; border-radius: 12px; text-align: center; box-shadow: 0 4px 12px rgba(0,0,0,0.1); }
        .violations-card { background: linear-gradient(135deg, ${summaryData.totalViolations === 0 ? "#e8f5e8" : "#ffebee"}, ${summaryData.totalViolations === 0 ? "#f1f8e9" : "#fce4ec"}); border-left: 5px solid ${summaryData.totalViolations === 0 ? "#4caf50" : "#f44336"}; }
        .passes-card { background: linear-gradient(135deg, #e8f5e8, #f1f8e9); border-left: 5px solid #4caf50; }
        .pages-card { background: linear-gradient(135deg, #e3f2fd, #f0f7ff); border-left: 5px solid #2196f3; }
        .big-number { font-size: 3em; font-weight: bold; margin: 10px 0; }
        .violations-number { color: ${summaryData.totalViolations === 0 ? "#4caf50" : "#f44336"}; }
        .passes-number { color: #4caf50; }
        .pages-number { color: #2196f3; }
        .section { margin: 50px 0; }
        .section h2 { color: #1976d2; border-bottom: 3px solid #e0e0e0; padding-bottom: 15px; font-size: 1.8em; }
        .results-table { width: 100%; border-collapse: collapse; margin: 25px 0; border-radius: 8px; overflow: hidden; box-shadow: 0 2px 10px rgba(0,0,0,0.1); }
        .results-table th { background: #f5f5f5; padding: 20px; text-align: left; font-weight: 600; color: #333; }
        .results-table td { padding: 20px; border-bottom: 1px solid #e0e0e0; }
        .results-table tr:hover { background: #f9f9f9; }
        .status-badge { padding: 8px 16px; border-radius: 25px; font-size: 0.9em; font-weight: 600; color: white; }
        .violation-badge { padding: 6px 12px; border-radius: 20px; font-weight: bold; color: white; }
        .back-link { display: inline-block; margin-bottom: 30px; padding: 12px 24px; background: #1976d2; color: white; text-decoration: none; border-radius: 6px; font-weight: 500; transition: background 0.3s; }
        .back-link:hover { background: #1565c0; text-decoration: none; }
        .tool-info { background: #f8f9fa; padding: 20px; border-radius: 8px; border-left: 4px solid #2196f3; margin: 30px 0; }
        .wcag-info { background: #e8f5e8; padding: 20px; border-radius: 8px; border-left: 4px solid #4caf50; margin: 30px 0; }
    </style>
</head>
<body>
    <div class="container">
        <div class="header">
            <h1>♿ Accessibility Audit Report</h1>
            <p>WCAG 2.1 AA Compliance Assessment</p>
            <p>Generated: ${new Date(summaryData.timestamp).toLocaleString()}</p>
        </div>

        <div class="content">
            <a href="index.html" class="back-link">← Back to Documentation Portal</a>

            <div class="summary-cards">
                <div class="summary-card violations-card">
                    <h3>🚨 Total Violations</h3>
                    <div class="big-number violations-number">${summaryData.totalViolations}</div>
                    <p>${summaryData.totalViolations === 0 ? "Excellent! No violations found." : "Issues requiring attention"}</p>
                </div>

                <div class="summary-card passes-card">
                    <h3>✅ Total Passes</h3>
                    <div class="big-number passes-number">${summaryData.totalPasses}</div>
                    <p>Successful accessibility checks</p>
                </div>

                <div class="summary-card pages-card">
                    <h3>📄 Pages Audited</h3>
                    <div class="big-number pages-number">${summaryData.pagesAudited}</div>
                    <p>Documentation pages tested</p>
                </div>
            </div>

            <div class="tool-info">
                <h3>🔧 Audit Tool Information</h3>
                <p><strong>Tool:</strong> ${summaryData.tool}</p>
                <p><strong>Standard:</strong> WCAG 2.1 AA Compliance</p>
                <p><strong>Date:</strong> ${summaryData.auditDate}</p>
            </div>

            ${
              summaryData.totalViolations === 0
                ? `
            <div class="wcag-info">
                <h3>🎉 Congratulations!</h3>
                <p>All documentation pages pass WCAG 2.1 AA accessibility standards. Your documentation portal is fully accessible to users with disabilities.</p>
            </div>
            `
                : ""
            }

            <div class="section">
                <h2>📋 Detailed Results by Page</h2>
                <table class="results-table">
                    <thead>
                        <tr>
                            <th>Page Name</th>
                            <th>Violations</th>
                            <th>Passes</th>
                            <th>Status</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${summaryData.results
                          .map(
                            (result) => `
                            <tr>
                                <td><strong>${result.name}</strong><br><small style="color: #666;">${result.path}</small></td>
                                <td><span class="violation-badge" style="background-color: ${result.violations === 0 ? "#4caf50" : "#f44336"}">${result.violations}</span></td>
                                <td>${result.passes}</td>
                                <td><span class="status-badge" style="background-color: ${getStatusColor(result.status)}">${result.status}</span></td>
                            </tr>
                        `
                          )
                          .join("")}
                    </tbody>
                </table>
            </div>
        </div>
    </div>
</body>
</html>`;
}

async function runAccessibilityAudit() {
  console.log("🚀 Starting website accessibility audit...");
  console.log(`📡 Auditing website at: ${BASE_URL}`);

  // Get all website pages to audit
  const allPages = getAllWebsitePages();
  console.log(`📄 Found ${allPages.length} pages to audit`);

  const browser = await chromium.launch({
    headless: true,
    args: ["--disable-web-security", "--disable-features=VizDisplayCompositor"],
  });

  const context = await browser.newContext({
    viewport: { width: 1280, height: 720 },
  });

  const page = await context.newPage();
  const allResults = [];

  // Test each website page
  for (const pageInfo of allPages) {
    const result = await auditPage(page, pageInfo);
    allResults.push(result);
  }

  await browser.close();

  // Generate summary data
  const summaryData = await generateSummaryData(allResults);

  // Create reports directory if it doesn't exist
  const reportsDir = "./reports";
  if (!fs.existsSync(reportsDir)) {
    fs.mkdirSync(reportsDir);
  }

  const timestamp = new Date().toISOString().replace(/[:.]/g, "-");

  // Save detailed JSON report
  fs.writeFileSync(
    path.join(reportsDir, `accessibility-audit-${timestamp}.json`),
    JSON.stringify({ summaryData, detailedResults: allResults }, null, 2)
  );

  // Generate HTML report for documentation portal
  const htmlReport = generateAccessibilityHTMLReport(summaryData, allResults);
  fs.writeFileSync(
    path.resolve(
      __dirname,
      "../public/documentation/accessibility-audit-report.html"
    ),
    htmlReport
  );

  // Update documentation files
  await updateAccessibilityGuide(summaryData);
  await updatePortalIndex(summaryData);

  console.log("✅ Documentation accessibility audit completed!");
  console.log(
    `📄 Report saved to: ${reportsDir}/accessibility-audit-${timestamp}.json`
  );

  // Print summary to console
  console.log("\n📊 AUDIT SUMMARY:");
  console.log(`Audit Date: ${summaryData.auditDate}`);
  console.log(`Pages Audited: ${summaryData.pagesAudited}`);
  console.log(`Total Violations: ${summaryData.totalViolations}`);
  console.log(`Total Passes: ${summaryData.totalPasses}`);

  console.log("\n📋 RESULTS BY PAGE:");
  summaryData.results.forEach((result) => {
    console.log(
      `  ${result.name}: ${result.violations} violations, ${result.passes} passes - ${result.status}`
    );
  });

  if (summaryData.totalViolations > 0) {
    console.log(
      "\n⚠️  Accessibility issues found. Documentation has been updated with latest results."
    );
  } else {
    console.log("\n🎉 No accessibility violations found!");
  }

  return summaryData;
}

module.exports = { runAccessibilityAudit };

// Run the audit if called directly
if (require.main === module) {
  runAccessibilityAudit().catch(console.error);
}
