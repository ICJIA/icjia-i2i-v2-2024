#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

const violationsFile = path.join(__dirname, 'public/docs/accessibility/violations.json');
const data = JSON.parse(fs.readFileSync(violationsFile, 'utf8'));

// Count violations by ID
const violationCounts = {};
const violationDetails = {};

data.forEach(page => {
  page.violations.forEach(v => {
    if (!violationCounts[v.id]) {
      violationCounts[v.id] = 0;
      violationDetails[v.id] = {
        impact: v.impact,
        description: v.description,
        help: v.help,
        helpUrl: v.helpUrl,
        examples: []
      };
    }
    violationCounts[v.id]++;
    
    // Store first 3 examples
    if (violationDetails[v.id].examples.length < 3 && v.nodes && v.nodes[0]) {
      violationDetails[v.id].examples.push({
        url: page.url,
        viewport: page.viewport,
        theme: page.theme,
        html: v.nodes[0].html?.substring(0, 120) || 'N/A',
        target: v.nodes[0].target?.join(' > ') || 'N/A',
        message: v.nodes[0].failureSummary || v.nodes[0].any?.[0]?.message || 'N/A'
      });
    }
  });
});

console.log('\n=== ACCESSIBILITY VIOLATION SUMMARY ===\n');
console.log(`Total unique violation types: ${Object.keys(violationCounts).length}`);
console.log(`Total violation instances: ${Object.values(violationCounts).reduce((a, b) => a + b, 0)}\n`);

// Sort by count (descending)
const sorted = Object.entries(violationCounts).sort((a, b) => b[1] - a[1]);

sorted.forEach(([id, count], index) => {
  const detail = violationDetails[id];
  console.log(`\n${index + 1}. ${id.toUpperCase()} (${count} instances)`);
  console.log(`   Impact: ${detail.impact.toUpperCase()}`);
  console.log(`   Description: ${detail.description}`);
  console.log(`   Help: ${detail.help}`);
  console.log(`   More info: ${detail.helpUrl}`);
  
  if (detail.examples.length > 0) {
    console.log(`\n   Example occurrences:`);
    detail.examples.forEach((ex, i) => {
      console.log(`\n   ${i + 1}. ${ex.url} (${ex.viewport}, ${ex.theme})`);
      console.log(`      Target: ${ex.target}`);
      console.log(`      HTML: ${ex.html}...`);
      console.log(`      Issue: ${ex.message.split('\n')[0]}`);
    });
  }
  console.log('\n' + '='.repeat(80));
});

console.log('\n\n📊 SUMMARY BY IMPACT LEVEL:\n');
const byImpact = {};
sorted.forEach(([id, count]) => {
  const impact = violationDetails[id].impact;
  if (!byImpact[impact]) byImpact[impact] = [];
  byImpact[impact].push({ id, count });
});

['critical', 'serious', 'moderate', 'minor'].forEach(impact => {
  if (byImpact[impact]) {
    console.log(`${impact.toUpperCase()}: ${byImpact[impact].length} types, ${byImpact[impact].reduce((sum, v) => sum + v.count, 0)} instances`);
    byImpact[impact].forEach(v => {
      console.log(`  - ${v.id}: ${v.count}x`);
    });
  }
});

console.log('\n');

