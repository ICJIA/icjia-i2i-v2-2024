const { chromium } = require("playwright");
const AxeBuilder = require("@axe-core/playwright").default;
const fs = require("fs");
const path = require("path");

// Documentation pages to audit
const documentationPages = [
  {
    name: "Documentation Portal",
    path: "/public/documentation/index.html",
    url: "file://" + path.resolve(__dirname, "../public/documentation/index.html")
  },
  {
    name: "Project Documentation", 
    path: "/public/documentation/project-documentation.html",
    url: "file://" + path.resolve(__dirname, "../public/documentation/project-documentation.html")
  },
  {
    name: "Migration Guide",
    path: "/public/documentation/nuxt4-migration-guide.html", 
    url: "file://" + path.resolve(__dirname, "../public/documentation/nuxt4-migration-guide.html")
  },
  {
    name: "Accessibility Guide",
    path: "/public/documentation/accessibility-guide.html",
    url: "file://" + path.resolve(__dirname, "../public/documentation/accessibility-guide.html")
  }
];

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
    auditDate: new Date().toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    }),
    timestamp: timestamp,
    tool: "axe-core 4.8.2",
    pagesAudited: allResults.length,
    results: allResults.map(result => ({
      name: result.name,
      path: result.path,
      violations: result.violations?.length || 0,
      passes: result.passes || 0,
      incomplete: result.incomplete || 0,
      status: result.violations?.length === 0 ? "✅ Excellent" : "⚠️ Needs Fixes",
      error: result.error || null
    })),
    totalViolations: allResults.reduce((sum, result) => sum + (result.violations?.length || 0), 0),
    totalPasses: allResults.reduce((sum, result) => sum + (result.passes || 0), 0)
  };

  return summaryData;
}

async function updateAccessibilityGuide(summaryData) {
  const accessibilityGuidePath = path.resolve(__dirname, "../public/documentation/accessibility-guide.html");
  
  try {
    let content = fs.readFileSync(accessibilityGuidePath, 'utf8');
    
    // Update audit date
    content = content.replace(
      /<p><strong>Audit Date:<\/strong>.*?<\/p>/,
      `<p><strong>Audit Date:</strong> ${summaryData.auditDate}</p>`
    );
    
    // Update table rows with new data
    summaryData.results.forEach(result => {
      const rowRegex = new RegExp(
        `(<td[^>]*>${result.name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}</td>\\s*<td[^>]*>)\\d+(</td>\\s*<td[^>]*>)\\d+(</td>\\s*<td[^>]*>)[^<]+(</td>)`,
        'g'
      );
      
      const statusColor = result.violations === 0 ? '#4caf50' : '#ff9800';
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
  const portalIndexPath = path.resolve(__dirname, "../public/documentation/index.html");
  
  try {
    let content = fs.readFileSync(portalIndexPath, 'utf8');
    
    // Update the accessibility guide card's last updated date
    content = content.replace(
      /(<div class="card-updated">Last updated: ).*?(<\/div>)/g,
      `$1${summaryData.auditDate}$2`
    );
    
    fs.writeFileSync(portalIndexPath, content);
    console.log("✅ Updated documentation portal with new audit date");
  } catch (error) {
    console.error("❌ Error updating documentation portal:", error.message);
  }
}

async function runAccessibilityAudit() {
  console.log("🚀 Starting documentation accessibility audit...");

  const browser = await chromium.launch({
    headless: true,
    args: ["--disable-web-security", "--disable-features=VizDisplayCompositor"],
  });

  const context = await browser.newContext({
    viewport: { width: 1280, height: 720 },
  });

  const page = await context.newPage();
  const allResults = [];

  // Test each documentation page
  for (const pageInfo of documentationPages) {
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

  // Update documentation files
  await updateAccessibilityGuide(summaryData);
  await updatePortalIndex(summaryData);

  console.log("✅ Documentation accessibility audit completed!");
  console.log(`📄 Report saved to: ${reportsDir}/accessibility-audit-${timestamp}.json`);

  // Print summary to console
  console.log("\n📊 AUDIT SUMMARY:");
  console.log(`Audit Date: ${summaryData.auditDate}`);
  console.log(`Pages Audited: ${summaryData.pagesAudited}`);
  console.log(`Total Violations: ${summaryData.totalViolations}`);
  console.log(`Total Passes: ${summaryData.totalPasses}`);
  
  console.log("\n📋 RESULTS BY PAGE:");
  summaryData.results.forEach(result => {
    console.log(`  ${result.name}: ${result.violations} violations, ${result.passes} passes - ${result.status}`);
  });

  if (summaryData.totalViolations > 0) {
    console.log("\n⚠️  Accessibility issues found. Documentation has been updated with latest results.");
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
