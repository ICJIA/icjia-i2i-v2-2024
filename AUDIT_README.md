# Website Audit System

This project includes comprehensive accessibility and performance auditing for the entire website using axe-core and custom performance analysis tools.

## Overview

The audit system now audits **all 28 pages** of the website, including:
- Main pages (Home, Privacy, Training, Grant Opportunities)
- Biography pages (16 individual biographies)
- Graduation pages
- Announcement pages  
- Manual routes (Program Overview, Search, Translate, Contact, etc.)
- Documentation portal

## Prerequisites

**IMPORTANT**: The development server must be running for audits to work properly.

```bash
# Start the development server (required for audits)
yarn dev
```

The server runs on `http://localhost:8000` and the audit scripts will connect to it to analyze live pages.

## Available Audit Commands

### Individual Audits
```bash
# Run accessibility audit only (axe-core)
yarn audit:accessibility

# Run performance audit only (custom analysis)
yarn audit:performance

# Run combined audit (both accessibility and performance)
yarn audit:all
```

### Automated Integration
```bash
# Audits are automatically run during build process
yarn build
yarn generate
yarn scripts
```

## Audit Results

### Accessibility Audit (axe-core)
- **Tool**: @axe-core/playwright
- **Standard**: WCAG 2.1 AA Compliance
- **Pages**: All 28 website pages
- **Output**: 
  - Console summary with violations/passes per page
  - JSON report: `./reports/accessibility-audit-{timestamp}.json`
  - HTML report: `./public/documentation/accessibility-audit-report.html`

### Performance Audit (Custom Analysis)
- **Tool**: Custom static analysis with live server fetching
- **Metrics**: File size, resource analysis, SEO factors
- **Pages**: All 28 website pages
- **Output**:
  - Console summary with scores per page
  - JSON report: `./reports/performance-audit-{timestamp}.json`
  - HTML report: `./public/documentation/performance-audit-report.html`

### Combined Audit
- **Combines**: Both accessibility and performance results
- **Output**:
  - JSON report: `./reports/combined-audit-{timestamp}.json`
  - HTML report: `./public/documentation/combined-audit-report.html`

## Viewing Results

### Documentation Portal
Visit `/documentation` to access the audit reports through the card-based portal:
- **Accessibility Audit Card** → Links to accessibility report
- **Performance Analysis Card** → Links to performance report  
- **Combined Audit Dashboard Card** → Links to combined report

### Direct Access
- Accessibility Report: `/documentation/accessibility-audit-report.html`
- Performance Report: `/documentation/performance-audit-report.html`
- Combined Report: `/documentation/combined-audit-report.html`

## Current Results Summary

**Latest Audit (28 pages analyzed):**
- **Accessibility**: 31 violations, 554 passes - ⚠️ Needs attention
- **Performance**: Average 80/100 - ⚠️ Good performance
- **SEO**: Average 95/100 - ✅ Excellent
- **Best Practices**: Average 80/100 - ⚠️ Good

## Troubleshooting

### "Connection Refused" Errors
- **Cause**: Development server is not running
- **Solution**: Start the dev server with `yarn dev` and wait for it to fully load

### "File Not Found" Errors  
- **Cause**: Trying to run audits without the development server
- **Solution**: Always run `yarn dev` first, then run audits in a separate terminal

### Slow Audit Performance
- **Normal**: Full website audit takes ~90 seconds for 28 pages
- **Accessibility audit**: ~90 seconds (uses Playwright browser automation)
- **Performance audit**: ~1 second (static analysis)

## Security Model

- **Users**: Read-only access to pre-generated audit reports
- **Build Process**: Automatically generates fresh reports during deployment
- **No User Execution**: Users cannot run audits themselves for security reasons

## Integration with Build Pipeline

Audits are automatically integrated into the build process:
1. `yarn scripts` → Runs `yarn generate:audits` → Runs `yarn audit:all`
2. Fresh audit reports are generated with every build
3. Documentation portal cards show current audit timestamps
4. Reports are available immediately after deployment

## Files Modified

- `creators/auditAccessibility.js` - Now audits all 28 pages via live server
- `creators/auditPerformance.js` - Now audits all 28 pages via live server  
- `creators/auditAll.js` - Combines both audits for all pages
- `package.json` - Integrated audit generation into build pipeline
- `public/documentation/index.html` - Updated cards to link to static reports

The audit system now provides comprehensive coverage of the entire website rather than just documentation pages.
