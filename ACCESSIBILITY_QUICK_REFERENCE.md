# I2I Accessibility Quick Reference Guide

## 🚨 Critical Issues Found (Fix Immediately)

### Missing Image Alt Text
**Pages Affected:** 4 pages  
**WCAG Level:** A (Critical)

```html
<!-- ❌ WRONG -->
<img src="graduation-photo.jpg">

<!-- ✅ CORRECT -->
<img src="graduation-photo.jpg" alt="2023 I2I cohort members receiving certificates">

<!-- ✅ DECORATIVE IMAGES -->
<img src="decorative-border.svg" alt="">
```

**Affected Pages:**
- `/graduations/2023-i2i-graduation`
- `/graduations`
- `/resources`
- `/cohorts`

## ⚠️ Serious Issues Found (High Priority)

### Color Contrast Violation
**Page:** `/privacy`  
**Element:** Email link  
**Current:** 5.41:1 ratio  
**Required:** 7:1 ratio (WCAG AAA)

```css
/* ❌ CURRENT */
color: #0366d6;

/* ✅ FIX */
color: #0052cc; /* Darker blue for 7:1 ratio */
```

## 📋 Quick Fix Checklist

### Images (Critical Priority)
- [ ] Add descriptive alt text to graduation photos
- [ ] Add alt text to resource page graphics
- [ ] Add alt text to cohort member images
- [ ] Use empty alt="" for decorative images
- [ ] Test with screen reader

### Color Contrast (High Priority)
- [ ] Fix privacy page email link color
- [ ] Test contrast ratio with online tools
- [ ] Verify readability across all devices

### Landmarks (Medium Priority)
- [ ] Wrap main content in `<main>` element
- [ ] Use `<nav>` for navigation areas
- [ ] Add `<aside>` for sidebar content
- [ ] Ensure all content is in landmarks

## 🛠️ Testing Commands

### Run Full Accessibility Audit
```bash
# Ensure dev server is running
yarn dev

# In another terminal
node accessibility-audit.js
```

### Check Specific Page
```bash
# Modify the routes array in accessibility-audit.js
const routes = ["/specific-page"];
node accessibility-audit.js
```

## 📊 Current Status

- **Total Violations:** 49
- **Critical:** 4 (image alt text)
- **Serious:** 1 (color contrast)
- **Moderate:** 43 (landmarks)
- **Minor:** 1 (best practices)

## 🎯 Success Criteria

### WCAG 2.1 Level AA Compliance
- [ ] All images have appropriate alt text
- [ ] Color contrast meets 4.5:1 minimum
- [ ] All content is keyboard accessible
- [ ] Proper heading structure
- [ ] Semantic landmarks implemented

### Enhanced (AAA) Goals
- [ ] Color contrast meets 7:1 ratio
- [ ] Enhanced keyboard navigation
- [ ] Advanced screen reader support

## 🔧 Common Fixes

### Alt Text Guidelines
```html
<!-- Informative images -->
<img src="chart.png" alt="2023 program completion rates: 85% graduation rate">

<!-- Functional images (buttons/links) -->
<img src="download.svg" alt="Download program brochure">

<!-- Complex images -->
<img src="process-diagram.svg" alt="I2I application process" longdesc="#process-description">

<!-- Decorative images -->
<img src="decoration.svg" alt="">
```

### Color Contrast Tools
- [WebAIM Contrast Checker](https://webaim.org/resources/contrastchecker/)
- [Colour Contrast Analyser](https://www.tpgi.com/color-contrast-checker/)
- Browser DevTools Accessibility panel

### Landmark Structure
```html
<header>
  <nav aria-label="Main navigation">
    <!-- Navigation items -->
  </nav>
</header>

<main>
  <article>
    <h1>Page Title</h1>
    <!-- Main content -->
  </article>
  
  <aside aria-label="Related information">
    <!-- Sidebar content -->
  </aside>
</main>

<footer>
  <!-- Footer content -->
</footer>
```

## 📱 Testing Checklist

### Automated Testing
- [ ] axe-core audit passes
- [ ] No critical or serious violations
- [ ] Color contrast validated

### Manual Testing
- [ ] Keyboard navigation works
- [ ] Screen reader announces content correctly
- [ ] Focus indicators visible
- [ ] All interactive elements accessible

### Browser Testing
- [ ] Chrome/Edge (Chromium)
- [ ] Firefox
- [ ] Safari
- [ ] Mobile browsers

### Assistive Technology Testing
- [ ] NVDA (Windows)
- [ ] JAWS (Windows)
- [ ] VoiceOver (Mac/iOS)
- [ ] TalkBack (Android)

## 🚀 Implementation Order

### Week 1: Critical Fixes
1. Add alt text to all missing images
2. Test image descriptions with screen reader
3. Verify no new critical violations

### Week 2: High Priority
1. Fix color contrast on privacy page
2. Audit all other link colors
3. Test visual design impact

### Week 3: Medium Priority
1. Implement landmark structure
2. Add semantic HTML elements
3. Test keyboard navigation

### Week 4: Validation
1. Full accessibility audit
2. Manual testing with assistive technology
3. User testing if possible

## 📞 Resources

### WCAG Guidelines
- [WCAG 2.1 Quick Reference](https://www.w3.org/WAI/WCAG21/quickref/)
- [WebAIM WCAG Checklist](https://webaim.org/standards/wcag/checklist)

### Testing Tools
- [axe DevTools Extension](https://www.deque.com/axe/devtools/)
- [WAVE Web Accessibility Evaluator](https://wave.webaim.org/)
- [Lighthouse Accessibility Audit](https://developers.google.com/web/tools/lighthouse)

### Screen Readers
- [NVDA (Free)](https://www.nvaccess.org/download/)
- [VoiceOver (Built into Mac/iOS)](https://support.apple.com/guide/voiceover/)
- [JAWS (Commercial)](https://www.freedomscientific.com/products/software/jaws/)

## 💡 Pro Tips

1. **Test early and often** - Don't wait until the end
2. **Use real assistive technology** - Automated tools catch ~30% of issues
3. **Include users with disabilities** in testing when possible
4. **Document patterns** for consistent implementation
5. **Make accessibility part of definition of done**

---

**Remember:** Accessibility is not a one-time fix but an ongoing commitment to inclusive design. Start with critical issues and build accessibility into your development workflow.
