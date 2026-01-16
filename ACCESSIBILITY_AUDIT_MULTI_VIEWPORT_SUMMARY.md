# Accessibility Audit Summary - Multi-Viewport Analysis

**Generated:** December 26, 2025  
**Base URL:** http://localhost:8000  
**Audit Tool:** axe-core via Playwright

## Executive Summary

A comprehensive accessibility audit was performed on all 27 pages from the sitemap.xml across three viewports:
- **Desktop:** 1920x1080
- **Tablet:** 768x1024  
- **Mobile:** 375x667

### Key Metrics

- **Total Pages Audited:** 27
- **Total Audits Performed:** 81 (27 pages × 3 viewports)
- **Total Violations Found:** 486
- **Total Passed Tests:** 1,296
- **Pages with Violations:** 27/27 (100%)
- **Audits with Errors:** 0/81

### Violations by Viewport

All three viewports show identical violation counts, indicating consistent issues across device sizes:

| Viewport | Violations | Pages Affected |
|----------|------------|----------------|
| Desktop (1920x1080) | 162 | 27/27 |
| Tablet (768x1024) | 162 | 27/27 |
| Mobile (375x667) | 162 | 27/27 |

### Violations by Severity

| Severity | Count | Percentage |
|----------|-------|------------|
| **Critical** | 0 | 0% |
| **Serious** | 162 | 33.3% |
| **Moderate** | 243 | 50.0% |
| **Minor** | 81 | 16.7% |

## Violation Types Breakdown

### 1. Color Contrast Issues (Serious - 162 violations)

**WCAG 2.1 Level AA & AAA**

Two types of color contrast violations were found:

#### Enhanced Color Contrast (WCAG AAA)
- **Violations:** 81 (appears on all pages across all viewports)
- **Total Elements Affected:** 3,159
- **Issue:** Elements do not meet WCAG 2.1 Level AAA enhanced contrast ratio of 7:1
- **Common Examples:**
  - Text with color `#64748B` on white background (contrast: 4.75:1, needs 7:1)
  - Text with color `#60646C` on white background (contrast: 5.93:1, needs 7:1)
  - Error text with color `#ce2c31` on `#f9f9fb` background (contrast: 4.95:1, needs 7:1)

#### Standard Color Contrast (WCAG AA)
- **Violations:** 81 (appears on all pages across all viewports)
- **Total Elements Affected:** 243
- **Issue:** Elements do not meet WCAG 2.1 Level AA minimum contrast ratio of 4.5:1
- **Common Examples:**
  - Subtitle text with color `#2b9a66` on white background (contrast: 3.54:1, needs 4.5:1)

**Note:** Many of these violations appear to be in Nuxt error overlay elements (development-only), but some may also exist in production content.

### 2. Missing Main Landmark (Moderate - 81 violations)

- **Violations:** 81 (appears on all pages across all viewports)
- **Total Elements Affected:** 243
- **Issue:** Documents do not have a `<main>` landmark element
- **WCAG Impact:** Affects screen reader navigation and page structure
- **Recommendation:** Add a `<main>` element to wrap primary page content

### 3. Content Not in Landmarks (Moderate - 81 violations)

- **Violations:** 81 (appears on all pages across all viewports)
- **Total Elements Affected:** 891
- **Issue:** Page content exists outside of semantic landmark regions
- **WCAG Impact:** Makes navigation difficult for screen reader users
- **Recommendation:** Ensure all content is within appropriate landmarks (main, nav, aside, etc.)

### 4. Heading Order Issues (Moderate - 81 violations)

- **Violations:** 81 (appears on all pages across all viewports)
- **Total Elements Affected:** 81
- **Issue:** Heading levels skip (e.g., h1 → h4 without h2, h3)
- **WCAG Impact:** Confuses screen reader users about document structure
- **Common Example:** `<h4>` appears without preceding `<h2>` or `<h3>`

### 5. Duplicate ID Attributes (Minor - 81 violations)

- **Violations:** 81 (appears on all pages across all viewports)
- **Total Elements Affected:** 81
- **Issue:** Multiple elements share the same `id` attribute value
- **WCAG Impact:** Can break functionality for assistive technologies
- **Recommendation:** Ensure all `id` attributes are unique within each page

## Viewport-Specific Findings

**Important Finding:** The violation counts are identical across all three viewports (162 violations each). This indicates:

1. **Consistent Issues:** The accessibility problems are not viewport-specific but are structural/content-based
2. **No Responsive Design Issues:** The responsive layout itself is not introducing new accessibility problems
3. **Systematic Problems:** The issues appear to be site-wide rather than device-specific

## Recommendations by Priority

### High Priority (Serious Issues)

1. **Fix Color Contrast (WCAG AA)**
   - Audit all text colors against WCAG 2.1 Level AA standards (4.5:1 for normal text, 3:1 for large text)
   - Focus on production content first, then address development overlays
   - Test with color contrast checkers and ensure all text meets minimum ratios

2. **Address Enhanced Color Contrast (WCAG AAA)**
   - While AAA is not required for compliance, improving contrast enhances accessibility
   - Consider implementing AAA standards for critical content areas

### Medium Priority (Moderate Issues)

3. **Add Main Landmark**
   - Wrap primary page content in `<main>` elements
   - Ensure each page has exactly one main landmark

4. **Fix Heading Hierarchy**
   - Review heading structure on all pages
   - Ensure headings follow logical order (h1 → h2 → h3, etc.)
   - Do not skip heading levels

5. **Organize Content in Landmarks**
   - Review page structure and ensure all content is within appropriate semantic landmarks
   - Use `<nav>`, `<main>`, `<aside>`, `<header>`, `<footer>` appropriately

### Low Priority (Minor Issues)

6. **Fix Duplicate IDs**
   - Audit all pages for duplicate `id` attributes
   - Ensure each `id` is unique within its document
   - Consider using classes for styling instead of relying on IDs

## Development vs. Production Considerations

**Note:** Many violations appear to be in Nuxt development error overlays (e.g., `nuxt-error-overlay` elements). These are development-only and won't appear in production. However, the audit also found issues in actual page content that need to be addressed.

**Recommendation:** 
- Run the audit again on a production build to get accurate production-only results
- Focus fixes on production content first
- Consider excluding development overlays from future audits if they're not relevant

## Next Steps

1. **Review Detailed Report:** See `accessibility-audit-results/accessibility-audit-multi-viewport-2025-12-26T16-32-34-754Z.md` for page-by-page details
2. **Prioritize Fixes:** Start with serious color contrast issues affecting production content
3. **Implement Structural Fixes:** Add main landmarks and fix heading hierarchy
4. **Re-audit:** Run the audit again after fixes to verify improvements
5. **Production Audit:** Consider running the audit on a production build to exclude development-only issues

## Files Generated

- **Detailed Markdown Report:** `accessibility-audit-results/accessibility-audit-multi-viewport-2025-12-26T16-32-34-754Z.md`
- **Raw JSON Data:** `accessibility-audit-results/accessibility-audit-multi-viewport-raw-2025-12-26T16-32-34-754Z.json`
- **Audit Script:** `accessibility-audit-multi-viewport.js`

---

*This audit was performed using axe-core 4.11 via Playwright, testing WCAG 2.1 Level A, AA, and best practices across desktop, tablet, and mobile viewports.*


