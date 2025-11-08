const { runAccessibilityAudit } = require("./auditAccessibility");
const { runPerformanceAudit } = require("./auditPerformance");
const fs = require("fs");
const path = require("path");

async function generateCombinedReport(accessibilityData, performanceData) {
  const timestamp = new Date().toISOString();

  const combinedData = {
    auditDate: new Date().toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    }),
    timestamp: timestamp,
    accessibility: {
      tool: accessibilityData.tool,
      totalViolations: accessibilityData.totalViolations,
      totalPasses: accessibilityData.totalPasses,
      results: accessibilityData.results,
    },
    performance: {
      tool: performanceData.tool,
      averageScores: performanceData.averageScores,
      results: performanceData.results,
    },
    summary: {
      pagesAudited: accessibilityData.pagesAudited,
      accessibilityStatus:
        accessibilityData.totalViolations === 0
          ? "✅ Excellent"
          : "⚠️ Needs Attention",
      performanceStatus:
        performanceData.averageScores.performance >= 90
          ? "✅ Excellent"
          : performanceData.averageScores.performance >= 50
            ? "⚠️ Good"
            : "❌ Needs Improvement",
    },
  };

  return combinedData;
}

function generateCombinedHTMLReport(combinedData) {
  const getScoreColor = (score) => {
    if (score >= 90) return "#0cce6b";
    if (score >= 50) return "#ffa400";
    return "#ff4e42";
  };

  const getStatusColor = (status) => {
    if (status.includes("✅")) return "#0cce6b";
    if (status.includes("⚠️")) return "#ffa400";
    return "#ff4e42";
  };

  return `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Combined Audit Report - Documentation Portal</title>
    <style>
        body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; margin: 0; padding: 20px; background: #f8f9fa; }
        .container { max-width: 1200px; margin: 0 auto; background: white; border-radius: 8px; box-shadow: 0 2px 10px rgba(0,0,0,0.1); }
        .header { background: linear-gradient(135deg, #1976d2, #42a5f5); color: white; padding: 30px; border-radius: 8px 8px 0 0; text-align: center; }
        .content { padding: 30px; }
        .back-link { display: inline-block; margin-bottom: 30px; padding: 12px 24px; background: #1976d2; color: white; text-decoration: none; border-radius: 6px; font-weight: 500; transition: background 0.3s; }
        .back-link:hover { background: #1565c0; text-decoration: none; }
        .summary-cards { display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 20px; margin: 30px 0; }
        .summary-card { padding: 25px; border-radius: 12px; text-align: center; box-shadow: 0 4px 6px rgba(0,0,0,0.1); }
        .accessibility-card { background: linear-gradient(135deg, #e8f5e8, #f1f8e9); border-left: 5px solid #4caf50; }
        .performance-card { background: linear-gradient(135deg, #e3f2fd, #f0f7ff); border-left: 5px solid #2196f3; }
        .section { margin: 40px 0; }
        .section h2 { color: #1976d2; border-bottom: 2px solid #e0e0e0; padding-bottom: 10px; }
        .results-table { width: 100%; border-collapse: collapse; margin: 20px 0; }
        .results-table th, .results-table td { padding: 12px; text-align: left; border-bottom: 1px solid #e0e0e0; }
        .results-table th { background: #f5f5f5; font-weight: 600; }
        .score-badge { padding: 4px 8px; border-radius: 4px; color: white; font-weight: bold; }
        .status-badge { padding: 4px 12px; border-radius: 20px; font-size: 0.9em; font-weight: 500; }
        .metric-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 15px; margin: 20px 0; }
        .metric-item { padding: 15px; background: #f8f9fa; border-radius: 8px; text-align: center; }
        .big-number { font-size: 2em; font-weight: bold; color: #1976d2; }
    </style>
</head>
<body>
    <div class="container">
        <div class="header">
            <h1>📊 Combined Audit Report</h1>
            <h2>Documentation Portal Quality Assessment</h2>
            <p>Generated: ${new Date(combinedData.timestamp).toLocaleString()}</p>
        </div>

        <div class="content">
            <a href="index.html" class="back-link">← Back to Documentation Portal</a>
            <div class="summary-cards">
                <div class="summary-card accessibility-card">
                    <h3>♿ Accessibility Status</h3>
                    <div class="big-number">${combinedData.accessibility.totalViolations}</div>
                    <p>Total Violations</p>
                    <div class="status-badge" style="background-color: ${getStatusColor(combinedData.summary.accessibilityStatus)}; color: white;">
                        ${combinedData.summary.accessibilityStatus}
                    </div>
                </div>
                
                <div class="summary-card performance-card">
                    <h3>🚀 Performance Status</h3>
                    <div class="big-number">${combinedData.performance.averageScores.performance}</div>
                    <p>Average Performance Score</p>
                    <div class="status-badge" style="background-color: ${getStatusColor(combinedData.summary.performanceStatus)}; color: white;">
                        ${combinedData.summary.performanceStatus}
                    </div>
                </div>
            </div>

            <div class="section">
                <h2>📋 Accessibility Results</h2>
                <div class="metric-grid">
                    <div class="metric-item">
                        <div class="big-number">${combinedData.accessibility.totalPasses}</div>
                        <p>Total Passes</p>
                    </div>
                    <div class="metric-item">
                        <div class="big-number">${combinedData.accessibility.totalViolations}</div>
                        <p>Total Violations</p>
                    </div>
                    <div class="metric-item">
                        <div class="big-number">${combinedData.summary.pagesAudited}</div>
                        <p>Pages Audited</p>
                    </div>
                </div>
                
                <table class="results-table">
                    <thead>
                        <tr>
                            <th>Page</th>
                            <th>Violations</th>
                            <th>Passes</th>
                            <th>Status</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${combinedData.accessibility.results
                          .map(
                            (result) => `
                            <tr>
                                <td><strong>${result.name}</strong></td>
                                <td><span class="score-badge" style="background-color: ${result.violations === 0 ? "#4caf50" : "#ff9800"}">${result.violations}</span></td>
                                <td>${result.passes}</td>
                                <td><span class="status-badge" style="background-color: ${getStatusColor(result.status)}; color: white;">${result.status}</span></td>
                            </tr>
                        `
                          )
                          .join("")}
                    </tbody>
                </table>
            </div>

            <div class="section">
                <h2>⚡ Performance Analysis Results</h2>
                <div class="metric-grid">
                    <div class="metric-item">
                        <div class="big-number">${combinedData.performance.averageScores.performance}</div>
                        <p>Avg Performance</p>
                    </div>
                    <div class="metric-item">
                        <div class="big-number">${combinedData.performance.averageScores.accessibility}</div>
                        <p>Avg Accessibility</p>
                    </div>
                    <div class="metric-item">
                        <div class="big-number">${combinedData.performance.averageScores.bestPractices}</div>
                        <p>Avg Best Practices</p>
                    </div>
                    <div class="metric-item">
                        <div class="big-number">${combinedData.performance.averageScores.seo}</div>
                        <p>Avg SEO</p>
                    </div>
                </div>
                
                <table class="results-table">
                    <thead>
                        <tr>
                            <th>Page</th>
                            <th>Performance</th>
                            <th>Accessibility</th>
                            <th>Best Practices</th>
                            <th>SEO</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${combinedData.performance.results
                          .map(
                            (result) => `
                            <tr>
                                <td><strong>${result.name}</strong></td>
                                <td><span class="score-badge" style="background-color: ${getScoreColor(result.scores.performance)}">${result.scores.performance}</span></td>
                                <td><span class="score-badge" style="background-color: ${getScoreColor(result.scores.accessibility)}">${result.scores.accessibility}</span></td>
                                <td><span class="score-badge" style="background-color: ${getScoreColor(result.scores.bestPractices)}">${result.scores.bestPractices}</span></td>
                                <td><span class="score-badge" style="background-color: ${getScoreColor(result.scores.seo)}">${result.scores.seo}</span></td>
                            </tr>
                        `
                          )
                          .join("")}
                    </tbody>
                </table>
            </div>

            <div class="section">
                <h2>📝 Recommendations</h2>
                <div style="background: #f8f9fa; padding: 20px; border-radius: 8px; border-left: 4px solid #2196f3;">
                    ${
                      combinedData.accessibility.totalViolations > 0
                        ? `<p><strong>Accessibility:</strong> ${combinedData.accessibility.totalViolations} violations found. Review the accessibility guide for detailed fixes.</p>`
                        : `<p><strong>Accessibility:</strong> ✅ Excellent! No violations found.</p>`
                    }
                    ${
                      combinedData.performance.averageScores.performance < 90
                        ? `<p><strong>Performance:</strong> Consider optimizing images, reducing JavaScript, and improving loading times.</p>`
                        : `<p><strong>Performance:</strong> ✅ Excellent performance scores!</p>`
                    }
                    <p><strong>Next Steps:</strong> Review individual page reports for specific optimization opportunities.</p>
                </div>
            </div>
        </div>
    </div>
</body>
</html>`;
}

async function updatePortalIndex(combinedData) {
  const portalIndexPath = path.resolve(
    __dirname,
    "../public/documentation/index.html"
  );

  try {
    let content = fs.readFileSync(portalIndexPath, "utf8");

    // Update the combined audit card's last updated date specifically
    content = content.replace(
      /(<!-- Combined Audit Card -->[\s\S]*?<div class="card-updated">Last updated: ).*?(<\/div>)/,
      `$1${combinedData.auditDate}$2`
    );

    fs.writeFileSync(portalIndexPath, content);
    console.log("✅ Updated documentation portal with new combined audit date");
  } catch (error) {
    console.error("❌ Error updating documentation portal:", error.message);
  }
}

async function runCombinedAudit() {
  console.log("🚀 Starting combined accessibility and performance audit...");

  try {
    // Run accessibility audit
    console.log("\n1️⃣ Running accessibility audit...");
    const accessibilityData = await runAccessibilityAudit();

    // Run Performance audit
    console.log("\n2️⃣ Running performance analysis...");
    const performanceData = await runPerformanceAudit();

    // Generate combined report
    console.log("\n3️⃣ Generating combined report...");
    const combinedData = await generateCombinedReport(
      accessibilityData,
      performanceData
    );

    // Create reports directory if it doesn't exist
    const reportsDir = "./reports";
    if (!fs.existsSync(reportsDir)) {
      fs.mkdirSync(reportsDir);
    }

    const timestamp = new Date().toISOString().replace(/[:.]/g, "-");

    // Save combined JSON report
    fs.writeFileSync(
      path.join(reportsDir, `combined-audit-${timestamp}.json`),
      JSON.stringify(combinedData, null, 2)
    );

    // Generate and save combined HTML report
    const htmlReport = generateCombinedHTMLReport(combinedData);
    fs.writeFileSync(
      path.join(reportsDir, `combined-audit-${timestamp}.html`),
      htmlReport
    );

    // Generate combined report for documentation portal
    fs.writeFileSync(
      path.resolve(
        __dirname,
        "../public/documentation/combined-audit-report.html"
      ),
      htmlReport
    );

    // Update documentation portal with new audit date
    await updatePortalIndex(combinedData);

    console.log("\n✅ Combined audit completed!");
    console.log(
      `📄 Combined report saved to: ${reportsDir}/combined-audit-${timestamp}.json`
    );
    console.log(
      `📊 Combined HTML report saved to: ${reportsDir}/combined-audit-${timestamp}.html`
    );

    // Print final summary
    console.log("\n🎯 FINAL AUDIT SUMMARY:");
    console.log(`Audit Date: ${combinedData.auditDate}`);
    console.log(`Pages Audited: ${combinedData.summary.pagesAudited}`);
    console.log(
      `Accessibility Status: ${combinedData.summary.accessibilityStatus}`
    );
    console.log(
      `Performance Status: ${combinedData.summary.performanceStatus}`
    );
    console.log(
      `Total Violations: ${combinedData.accessibility.totalViolations}`
    );
    console.log(
      `Average Performance: ${combinedData.performance.averageScores.performance}/100`
    );

    return combinedData;
  } catch (error) {
    console.error("❌ Error running combined audit:", error);
    throw error;
  }
}

module.exports = { runCombinedAudit };

// Run the combined audit if called directly
if (require.main === module) {
  runCombinedAudit().catch(console.error);
}
