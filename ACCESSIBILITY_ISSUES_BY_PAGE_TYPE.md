# I2I Website Accessibility Issues by Page Type

## Overview
This document categorizes the 49 accessibility violations found across 27 pages by page type and provides specific remediation guidance.

## Page Type Categories

### 1. Home Page (`/`)
**Violations:** 1 (Moderate)
- **Issue:** Landmark structure - content not contained by landmarks
- **Elements:** DevTools panels, overlay containers
- **Fix:** Ensure main content is wrapped in `<main>` element

### 2. Static Content Pages
**Pages:** `/privacy`, `/training-and-technical-assistance`, `/grant-opportunities`, `/program-overview`, `/search`, `/translate`, `/contact`
**Common Violations:** 
- Landmark structure issues (all pages)
- Color contrast violation (`/privacy` only)

#### Privacy Page Specific Issues
- **Critical Color Contrast:** Email link (#0366d6 on #ffffff)
  - Current: 5.41:1 ratio
  - Required: 7:1 for WCAG AAA
  - **Fix:** Change link color to #0052cc or darker

### 3. Biography Pages (Individual)
**Pages:** 12 individual biography pages (`/biographies/[name]`)
**Violations per page:** 1-2 (all Moderate)
- **Primary Issue:** Landmark structure
- **Pattern:** Consistent across all biography pages
- **Fix:** Wrap biography content in proper semantic structure

### 4. Biography Index Page (`/biographies`)
**Violations:** 2 (Moderate)
- Landmark structure issues
- Overlay container accessibility

### 5. Graduation Pages
**Pages:** `/graduations/2023-i2i-graduation`, `/graduations`
**Violations:** 2 per page (1 Critical, 1 Moderate)

#### Critical Issues
- **Missing Alt Text:** Images in graduation content
- **Specific Elements:** 
  - Graduation ceremony photos
  - Achievement graphics
  - Carousel/slider images

#### Fixes Required
```html
<!-- Before -->
<img src="graduation-photo.jpg">

<!-- After -->
<img src="graduation-photo.jpg" alt="2023 I2I cohort members receiving certificates at graduation ceremony">
```

### 6. Announcements
**Pages:** `/announcements/i2i-team-growth`, `/announcements`
**Violations:** 1-2 per page (all Moderate)
- Landmark structure consistency issues

### 7. Resource Pages
**Pages:** `/resources`, `/cohorts`
**Violations:** 3 per page (1 Critical, 2 Moderate)

#### Critical Issues
- **Missing Alt Text:** Resource graphics and cohort member images
- **Impact:** Screen readers cannot describe visual content

#### Specific Elements Needing Alt Text
- Resource category icons
- Cohort member photos
- Infographic elements
- Process diagrams

## Detailed Remediation Guide

### Critical Priority: Image Alt Text

#### Graduation Pages
```html
<!-- Graduation ceremony images -->
<img src="ceremony.jpg" alt="I2I cohort members receiving certificates from program director">

<!-- Achievement graphics -->
<img src="achievement-badge.jpg" alt="I2I program completion badge with Illinois state seal">

<!-- Group photos -->
<img src="cohort-group.jpg" alt="2023 I2I cohort of 15 community organization leaders">
```

#### Resource Pages
```html
<!-- Resource category icons -->
<img src="training-icon.svg" alt="Training and technical assistance resources">
<img src="grant-icon.svg" alt="Grant opportunities and funding resources">

<!-- Process diagrams -->
<img src="process-flow.svg" alt="I2I program application process: Apply, Review, Accept, Train, Graduate">
```

#### Cohort Pages
```html
<!-- Member photos -->
<img src="member-photo.jpg" alt="Jane Smith, Executive Director of Community Safety Alliance">

<!-- Organization logos -->
<img src="org-logo.png" alt="Community Safety Alliance logo">

<!-- Decorative elements (use empty alt) -->
<img src="decorative-border.svg" alt="">
```

### High Priority: Color Contrast

#### Privacy Page Link Fix
```css
/* Current problematic style */
a[href="mailto:webmaster@illinois.gov"] {
  color: #0366d6; /* 5.41:1 ratio */
}

/* Recommended fix */
a[href="mailto:webmaster@illinois.gov"] {
  color: #0052cc; /* Achieves 7:1 ratio */
}

/* Alternative fix with background */
a[href="mailto:webmaster@illinois.gov"] {
  color: #0366d6;
  background-color: #f8f9fa; /* Light background increases contrast */
  padding: 2px 4px;
  border-radius: 3px;
}
```

### Medium Priority: Landmark Structure

#### Template-Level Fixes
```vue
<!-- App.vue or layout template -->
<template>
  <div>
    <header>
      <TheNav />
    </header>
    
    <main role="main" aria-label="Main content">
      <NuxtPage />
    </main>
    
    <footer>
      <TheFooter />
    </footer>
  </div>
</template>
```

#### Page-Level Fixes
```vue
<!-- Individual page components -->
<template>
  <article>
    <header>
      <h1>{{ pageTitle }}</h1>
    </header>
    
    <section aria-labelledby="content-heading">
      <h2 id="content-heading">Page Content</h2>
      <!-- Page content here -->
    </section>
    
    <aside v-if="hasSidebar" aria-label="Related information">
      <!-- Sidebar content -->
    </aside>
  </article>
</template>
```

## Implementation Priority Matrix

### Phase 1: Critical Fixes (Week 1)
1. **Add alt text to all images** on:
   - `/graduations/2023-i2i-graduation`
   - `/graduations`
   - `/resources`
   - `/cohorts`

### Phase 2: High Priority (Week 2)
1. **Fix color contrast** on `/privacy` page
2. **Review and test** all link colors site-wide

### Phase 3: Medium Priority (Week 3-4)
1. **Implement landmark structure** across all page templates
2. **Add semantic HTML** elements (main, nav, aside, article)
3. **Test with screen readers**

### Phase 4: Validation (Week 4)
1. **Re-run accessibility audit**
2. **Manual testing** with keyboard navigation
3. **Screen reader testing** (NVDA, JAWS, VoiceOver)
4. **User testing** with assistive technology users

## Testing Checklist

### Before Each Fix
- [ ] Identify specific elements needing attention
- [ ] Plan semantic HTML structure
- [ ] Consider keyboard navigation impact
- [ ] Review WCAG guidelines for specific issue

### After Each Fix
- [ ] Re-run axe-core audit on affected pages
- [ ] Test with keyboard navigation
- [ ] Verify screen reader compatibility
- [ ] Check visual design impact
- [ ] Validate HTML semantics

### Final Validation
- [ ] Full site audit shows 0 critical/serious violations
- [ ] Manual testing with multiple assistive technologies
- [ ] Cross-browser compatibility check
- [ ] Performance impact assessment
- [ ] User acceptance testing

## Development Workflow Integration

### Pre-commit Hooks
```bash
# Add to package.json scripts
"test:a11y": "node accessibility-audit.js",
"pre-commit": "npm run test:a11y && npm run lint"
```

### CI/CD Integration
```yaml
# GitHub Actions example
- name: Accessibility Testing
  run: |
    npm run dev &
    sleep 10
    npm run test:a11y
    kill %1
```

### Component Development Guidelines
1. **Always include alt text** in image components
2. **Use semantic HTML** elements by default
3. **Test color contrast** for all new color combinations
4. **Include ARIA labels** for interactive elements
5. **Ensure keyboard accessibility** for all interactions

---

**Next Steps:** Begin with Phase 1 critical fixes, focusing on image alt text across the four affected pages. Each fix should be tested individually before proceeding to the next phase.
