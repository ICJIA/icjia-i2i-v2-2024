#!/usr/bin/env node

/**
 * Quick Accessibility Audit - Home and Biographies Pages Only
 * Outputs violations to JSON file
 */

const puppeteer = require("puppeteer");
const fs = require("fs");
const path = require("path");

const BASE_URL = "http://localhost:8000";
const PAGES_TO_TEST = [
  { url: "/graduations/2023-i2i-graduation", name: "2023 Graduation" },
  { url: "/translate", name: "Translate" },
];

async function runQuickAudit() {
  console.log("\n🔍 Starting Quick Accessibility Audit...\n");

  const browser = await puppeteer.launch({
    headless: true,
    args: ["--no-sandbox", "--disable-setuid-sandbox"],
  });

  const allViolations = [];

  try {
    for (const page of PAGES_TO_TEST) {
      console.log(`📄 Testing: ${page.name} (${page.url})`);

      const browserPage = await browser.newPage();
      await browserPage.goto(`${BASE_URL}${page.url}`, {
        waitUntil: "networkidle0",
        timeout: 30000,
      });

      // Inject axe-core and run audit
      await browserPage.addScriptTag({
        path: require.resolve("axe-core"),
      });

      const results = await browserPage.evaluate(() => {
        return axe.run({
          runOnly: {
            type: "tag",
            values: ["wcag2a", "wcag2aa", "wcag2aaa"],
          },
        });
      });

      console.log(`   Violations: ${results.violations.length}`);

      if (results.violations.length > 0) {
        allViolations.push({
          page: page.name,
          url: page.url,
          violations: results.violations,
        });
      }

      await browserPage.close();
    }

    await browser.close();

    // Write to JSON file
    const outputPath = path.join(__dirname, "audit-violations.json");
    fs.writeFileSync(outputPath, JSON.stringify(allViolations, null, 2));

    console.log(`\n✅ Audit complete! Results saved to: audit-violations.json`);
    console.log(`   Total pages with violations: ${allViolations.length}`);

    if (allViolations.length > 0) {
      allViolations.forEach((pageResult) => {
        console.log(
          `   - ${pageResult.page}: ${pageResult.violations.length} violation(s)`
        );
      });
    }
  } catch (error) {
    console.error("\n❌ Error during audit:", error.message);
    await browser.close();
    process.exit(1);
  }
}

runQuickAudit();
