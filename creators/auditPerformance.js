const fs = require("fs");
const path = require("path");

// Documentation pages to audit
const documentationPages = [
  {
    name: "Documentation Portal",
    path: "/public/documentation/index.html",
    file: "index.html"
  },
  {
    name: "Project Documentation", 
    path: "/public/documentation/project-documentation.html",
    file: "project-documentation.html"
  },
  {
    name: "Migration Guide",
    path: "/public/documentation/nuxt4-migration-guide.html", 
    file: "nuxt4-migration-guide.html"
  },
  {
    name: "Accessibility Guide",
    path: "/public/documentation/accessibility-guide.html",
    file: "accessibility-guide.html"
  }
];

async function analyzePagePerformance(pageInfo) {
  console.log(`🔍 Analyzing performance: ${pageInfo.name}`);

  try {
    const filePath = path.resolve(__dirname, `../public/documentation/${pageInfo.file}`);
    const fileStats = fs.statSync(filePath);
    const fileContent = fs.readFileSync(filePath, 'utf8');
    
    // Basic performance metrics based on file analysis
    const fileSize = fileStats.size;
    const hasImages = fileContent.includes('<img') || fileContent.includes('background-image');
    const hasInlineCSS = fileContent.includes('<style>');
    const hasInlineJS = fileContent.includes('<script>');
    const hasExternalCSS = fileContent.includes('rel="stylesheet"');
    const hasExternalJS = fileContent.includes('<script src');
    const hasMetaViewport = fileContent.includes('name="viewport"');
    const hasTitle = fileContent.includes('<title>') && !fileContent.includes('<title></title>');
    const hasLang = fileContent.includes('lang=');
    const hasAltTags = fileContent.includes('alt=');
    const imageCount = (fileContent.match(/<img/g) || []).length;
    const cssCount = (fileContent.match(/rel="stylesheet"/g) || []).length;
    const jsCount = (fileContent.match(/<script src/g) || []).length;
    
    // Generate performance scores based on file characteristics
    let performanceScore = 95;
    let accessibilityScore = 95;
    let bestPracticesScore = 90;
    let seoScore = 95;
    
    // Performance scoring
    if (fileSize > 500000) performanceScore -= 20; // Very large file
    else if (fileSize > 200000) performanceScore -= 10; // Large file
    else if (fileSize > 100000) performanceScore -= 5; // Medium file
    
    if (hasInlineCSS) performanceScore -= 5;
    if (hasInlineJS) performanceScore -= 10;
    if (cssCount > 3) performanceScore -= 5;
    if (jsCount > 3) performanceScore -= 10;
    
    // Accessibility scoring
    if (imageCount > 0 && !hasAltTags) accessibilityScore -= 20;
    if (!hasLang) accessibilityScore -= 10;
    if (!hasMetaViewport) accessibilityScore -= 5;
    
    // Best practices scoring
    if (hasInlineCSS) bestPracticesScore -= 5;
    if (hasInlineJS) bestPracticesScore -= 10;
    if (!hasMetaViewport) bestPracticesScore -= 5;
    
    // SEO scoring
    if (!hasTitle) seoScore -= 25;
    if (!hasLang) seoScore -= 10;
    if (!hasMetaViewport) seoScore -= 5;
    
    // Ensure scores don't go below 0
    performanceScore = Math.max(0, performanceScore);
    accessibilityScore = Math.max(0, accessibilityScore);
    bestPracticesScore = Math.max(0, bestPracticesScore);
    seoScore = Math.max(0, seoScore);

    const result = {
      name: pageInfo.name,
      path: pageInfo.path,
      timestamp: new Date().toISOString(),
      fileSize: fileSize,
      scores: {
        performance: performanceScore,
        accessibility: accessibilityScore,
        bestPractices: bestPracticesScore,
        seo: seoScore
      },
      metrics: {
        fileSize: fileSize,
        imageCount: imageCount,
        cssCount: cssCount,
        jsCount: jsCount,
        hasInlineCSS: hasInlineCSS,
        hasInlineJS: hasInlineJS,
        hasMetaViewport: hasMetaViewport,
        hasTitle: hasTitle,
        hasLang: hasLang,
        hasAltTags: hasAltTags
      },
      recommendations: []
    };

    // Generate recommendations
    if (fileSize > 200000) {
      result.recommendations.push("Consider optimizing file size - current size is " + Math.round(fileSize/1024) + "KB");
    }
    if (hasInlineCSS) {
      result.recommendations.push("Move inline CSS to external stylesheets for better caching");
    }
    if (hasInlineJS) {
      result.recommendations.push("Move inline JavaScript to external files for better performance");
    }
    if (imageCount > 0 && !hasAltTags) {
      result.recommendations.push("Add alt attributes to all images for accessibility");
    }
    if (!hasLang) {
      result.recommendations.push("Add lang attribute to html element for accessibility");
    }
    if (!hasTitle) {
      result.recommendations.push("Add descriptive title element for SEO");
    }
    if (!hasMetaViewport) {
      result.recommendations.push("Add viewport meta tag for mobile responsiveness");
    }

    return result;
  } catch (error) {
    console.error(`❌ Error analyzing ${pageInfo.name}:`, error.message);
    return {
      name: pageInfo.name,
      path: pageInfo.path,
      error: error.message,
      timestamp: new Date().toISOString(),
      scores: { performance: 0, accessibility: 0, bestPractices: 0, seo: 0 },
      metrics: {},
      recommendations: []
    };
  }
}

function generateHTMLReport(result) {
  const getScoreColor = (score) => {
    if (score >= 90) return '#0cce6b';
    if (score >= 50) return '#ffa400';
    return '#ff4e42';
  };

  const formatFileSize = (bytes) => {
    if (bytes < 1024) return bytes + ' B';
    if (bytes < 1024 * 1024) return Math.round(bytes / 1024) + ' KB';
    return Math.round(bytes / (1024 * 1024)) + ' MB';
  };

  return `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Performance Analysis - ${result.name}</title>
    <style>
        body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; margin: 0; padding: 20px; background: #f8f9fa; }
        .container { max-width: 1200px; margin: 0 auto; background: white; border-radius: 8px; box-shadow: 0 2px 10px rgba(0,0,0,0.1); }
        .header { background: #1976d2; color: white; padding: 20px; border-radius: 8px 8px 0 0; }
        .content { padding: 20px; }
        .scores { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 20px; margin: 20px 0; }
        .score-card { text-align: center; padding: 20px; border-radius: 8px; background: #f5f5f5; }
        .score-circle { width: 80px; height: 80px; border-radius: 50%; margin: 0 auto 10px; display: flex; align-items: center; justify-content: center; font-size: 24px; font-weight: bold; color: white; }
        .metrics { display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 15px; margin: 20px 0; }
        .metric { padding: 15px; background: #f8f9fa; border-radius: 6px; border-left: 4px solid #1976d2; }
        .recommendations { margin: 20px 0; }
        .recommendation { padding: 15px; margin: 10px 0; background: #fff3cd; border-radius: 6px; border-left: 4px solid #ffc107; }
    </style>
</head>
<body>
    <div class="container">
        <div class="header">
            <h1>📊 Performance Analysis</h1>
            <h2>${result.name}</h2>
            <p>Generated: ${new Date(result.timestamp).toLocaleString()}</p>
            <p><strong>Note:</strong> This is a static file analysis. For full Lighthouse audit, serve files via HTTP.</p>
        </div>
        <div class="content">
            <h3>Performance Scores</h3>
            <div class="scores">
                <div class="score-card">
                    <div class="score-circle" style="background-color: ${getScoreColor(result.scores.performance)}">
                        ${result.scores.performance}
                    </div>
                    <h4>Performance</h4>
                </div>
                <div class="score-card">
                    <div class="score-circle" style="background-color: ${getScoreColor(result.scores.accessibility)}">
                        ${result.scores.accessibility}
                    </div>
                    <h4>Accessibility</h4>
                </div>
                <div class="score-card">
                    <div class="score-circle" style="background-color: ${getScoreColor(result.scores.bestPractices)}">
                        ${result.scores.bestPractices}
                    </div>
                    <h4>Best Practices</h4>
                </div>
                <div class="score-card">
                    <div class="score-circle" style="background-color: ${getScoreColor(result.scores.seo)}">
                        ${result.scores.seo}
                    </div>
                    <h4>SEO</h4>
                </div>
            </div>

            <h3>File Metrics</h3>
            <div class="metrics">
                <div class="metric">
                    <h4>File Size</h4>
                    <p>${formatFileSize(result.fileSize)}</p>
                </div>
                <div class="metric">
                    <h4>Images</h4>
                    <p>${result.metrics.imageCount} images</p>
                </div>
                <div class="metric">
                    <h4>CSS Files</h4>
                    <p>${result.metrics.cssCount} external stylesheets</p>
                </div>
                <div class="metric">
                    <h4>JavaScript Files</h4>
                    <p>${result.metrics.jsCount} external scripts</p>
                </div>
                <div class="metric">
                    <h4>Inline Styles</h4>
                    <p>${result.metrics.hasInlineCSS ? 'Yes' : 'No'}</p>
                </div>
                <div class="metric">
                    <h4>Inline Scripts</h4>
                    <p>${result.metrics.hasInlineJS ? 'Yes' : 'No'}</p>
                </div>
            </div>

            ${result.recommendations.length > 0 ? `
            <h3>Recommendations</h3>
            <div class="recommendations">
                ${result.recommendations.map(rec => `
                    <div class="recommendation">
                        <p>${rec}</p>
                    </div>
                `).join('')}
            </div>
            ` : ''}
        </div>
    </div>
</body>
</html>`;
}

async function generateSummaryData(allResults) {
  const timestamp = new Date().toISOString();
  
  const summaryData = {
    auditDate: new Date().toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    }),
    timestamp: timestamp,
    tool: "Static File Performance Analysis",
    pagesAudited: allResults.length,
    results: allResults.map(result => ({
      name: result.name,
      path: result.path,
      scores: result.scores,
      fileSize: result.fileSize,
      error: result.error || null
    })),
    averageScores: {
      performance: Math.round(allResults.reduce((sum, r) => sum + r.scores.performance, 0) / allResults.length),
      accessibility: Math.round(allResults.reduce((sum, r) => sum + r.scores.accessibility, 0) / allResults.length),
      bestPractices: Math.round(allResults.reduce((sum, r) => sum + r.scores.bestPractices, 0) / allResults.length),
      seo: Math.round(allResults.reduce((sum, r) => sum + r.scores.seo, 0) / allResults.length)
    }
  };

  return summaryData;
}

async function runPerformanceAudit() {
  console.log("🚀 Starting static file performance analysis...");

  const allResults = [];

  // Analyze each documentation page
  for (const pageInfo of documentationPages) {
    const result = await analyzePagePerformance(pageInfo);
    allResults.push(result);
  }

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
    path.join(reportsDir, `performance-audit-${timestamp}.json`),
    JSON.stringify({ summaryData, detailedResults: allResults }, null, 2)
  );

  // Generate HTML reports for each page
  allResults.forEach(result => {
    if (!result.error) {
      const htmlReport = generateHTMLReport(result);
      const filename = result.name.toLowerCase().replace(/\s+/g, '-');
      fs.writeFileSync(
        path.join(reportsDir, `performance-${filename}-${timestamp}.html`),
        htmlReport
      );
    }
  });

  console.log("✅ Performance analysis completed!");
  console.log(`📄 Summary saved to: ${reportsDir}/performance-audit-${timestamp}.json`);
  console.log(`📊 HTML reports saved to: ${reportsDir}/performance-*-${timestamp}.html`);

  // Print summary to console
  console.log("\n📊 PERFORMANCE ANALYSIS SUMMARY:");
  console.log(`Analysis Date: ${summaryData.auditDate}`);
  console.log(`Pages Analyzed: ${summaryData.pagesAudited}`);
  console.log(`Average Scores:`);
  console.log(`  Performance: ${summaryData.averageScores.performance}/100`);
  console.log(`  Accessibility: ${summaryData.averageScores.accessibility}/100`);
  console.log(`  Best Practices: ${summaryData.averageScores.bestPractices}/100`);
  console.log(`  SEO: ${summaryData.averageScores.seo}/100`);
  
  console.log("\n📋 RESULTS BY PAGE:");
  summaryData.results.forEach(result => {
    if (result.error) {
      console.log(`  ${result.name}: ERROR - ${result.error}`);
    } else {
      console.log(`  ${result.name}: P:${result.scores.performance} A:${result.scores.accessibility} BP:${result.scores.bestPractices} SEO:${result.scores.seo} (${Math.round(result.fileSize/1024)}KB)`);
    }
  });

  return summaryData;
}

module.exports = { runPerformanceAudit };

// Run the audit if called directly
if (require.main === module) {
  runPerformanceAudit().catch(console.error);
}
