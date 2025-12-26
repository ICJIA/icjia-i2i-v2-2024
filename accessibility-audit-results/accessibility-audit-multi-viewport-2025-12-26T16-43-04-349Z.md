# I2I Website Accessibility Audit Report - Multi-Viewport Analysis

**Generated:** 2025-12-26T16:43:04.348Z
**Base URL:** http://localhost:8000

**Total Pages Audited:** 27
**Total Audits (across all viewports):** 81

## Executive Summary

- **Total Accessibility Violations (all viewports):** 243
- **Total Passed Tests (all viewports):** 648
- **Audits with Violations:** 81/81
- **Audits with Errors:** 0/81

## Violations by Viewport

### Desktop (1920x1080)
- **Total Violations:** 81
- **Pages with Violations:** 27/27

### Tablet (768x1024)
- **Total Violations:** 81
- **Pages with Violations:** 27/27

### Mobile (375x667)
- **Total Violations:** 81
- **Pages with Violations:** 27/27

## Violations by Severity (All Viewports)

- **Critical:** 0
- **Serious:** 81
- **Moderate:** 162
- **Minor:** 0

## Detailed Findings by Page and Viewport

### /

#### Desktop (1920x1080)

**Violations Found:** 3
**Passed Tests:** 8

##### Serious Issues (1)

**1. Elements must meet enhanced color contrast ratio thresholds**
- **Rule ID:** color-contrast-enhanced
- **Impact:** serious
- **WCAG:** WCAG 2.1 Level AAA, wcag146
- **Description:** Ensure the contrast between foreground and background colors meets WCAG 2 AAA enhanced contrast ratio thresholds
- **Help URL:** https://dequeuniversity.com/rules/axe/4.11/color-contrast-enhanced?application=playwright
- **Elements Affected:** 1
  - **Element 1:** `<p class="mb-4 px-2 text-[#64748B] text-md">Cannot find module '/Volumes/satechi/webdev/icjia-i2i-v2...`
    - **Issue:** Fix any of the following:
  Element has insufficient color contrast of 4.75 (foreground color: #64748b, background color: #ffffff, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 7:1
    - **Selector:** `p`

##### Moderate Issues (2)

**1. Document should have one main landmark**
- **Rule ID:** landmark-one-main
- **Impact:** moderate
- **WCAG:** 
- **Description:** Ensure the document has a main landmark
- **Help URL:** https://dequeuniversity.com/rules/axe/4.11/landmark-one-main?application=playwright
- **Elements Affected:** 1
  - **Element 1:** `<html lang="en">`
    - **Issue:** Fix all of the following:
  Document does not have a main landmark
    - **Selector:** `html`

**2. All page content should be contained by landmarks**
- **Rule ID:** region
- **Impact:** moderate
- **WCAG:** 
- **Description:** Ensure all page content is contained by landmarks
- **Help URL:** https://dequeuniversity.com/rules/axe/4.11/region?application=playwright
- **Elements Affected:** 1
  - **Element 1:** `<div class="max-w-520px text-center">`
    - **Issue:** Fix any of the following:
  Some page content is not contained by landmarks
    - **Selector:** `.max-w-520px`

---

#### Tablet (768x1024)

**Violations Found:** 3
**Passed Tests:** 8

##### Serious Issues (1)

**1. Elements must meet enhanced color contrast ratio thresholds**
- **Rule ID:** color-contrast-enhanced
- **Impact:** serious
- **WCAG:** WCAG 2.1 Level AAA, wcag146
- **Description:** Ensure the contrast between foreground and background colors meets WCAG 2 AAA enhanced contrast ratio thresholds
- **Help URL:** https://dequeuniversity.com/rules/axe/4.11/color-contrast-enhanced?application=playwright
- **Elements Affected:** 1
  - **Element 1:** `<p class="mb-4 px-2 text-[#64748B] text-md">Cannot find module '/Volumes/satechi/webdev/icjia-i2i-v2...`
    - **Issue:** Fix any of the following:
  Element has insufficient color contrast of 4.75 (foreground color: #64748b, background color: #ffffff, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 7:1
    - **Selector:** `p`

##### Moderate Issues (2)

**1. Document should have one main landmark**
- **Rule ID:** landmark-one-main
- **Impact:** moderate
- **WCAG:** 
- **Description:** Ensure the document has a main landmark
- **Help URL:** https://dequeuniversity.com/rules/axe/4.11/landmark-one-main?application=playwright
- **Elements Affected:** 1
  - **Element 1:** `<html lang="en">`
    - **Issue:** Fix all of the following:
  Document does not have a main landmark
    - **Selector:** `html`

**2. All page content should be contained by landmarks**
- **Rule ID:** region
- **Impact:** moderate
- **WCAG:** 
- **Description:** Ensure all page content is contained by landmarks
- **Help URL:** https://dequeuniversity.com/rules/axe/4.11/region?application=playwright
- **Elements Affected:** 1
  - **Element 1:** `<div class="max-w-520px text-center">`
    - **Issue:** Fix any of the following:
  Some page content is not contained by landmarks
    - **Selector:** `.max-w-520px`

---

#### Mobile (375x667)

**Violations Found:** 3
**Passed Tests:** 8

##### Serious Issues (1)

**1. Elements must meet enhanced color contrast ratio thresholds**
- **Rule ID:** color-contrast-enhanced
- **Impact:** serious
- **WCAG:** WCAG 2.1 Level AAA, wcag146
- **Description:** Ensure the contrast between foreground and background colors meets WCAG 2 AAA enhanced contrast ratio thresholds
- **Help URL:** https://dequeuniversity.com/rules/axe/4.11/color-contrast-enhanced?application=playwright
- **Elements Affected:** 1
  - **Element 1:** `<p class="mb-4 px-2 text-[#64748B] text-md">Cannot find module '/Volumes/satechi/webdev/icjia-i2i-v2...`
    - **Issue:** Fix any of the following:
  Element has insufficient color contrast of 4.75 (foreground color: #64748b, background color: #ffffff, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 7:1
    - **Selector:** `p`

##### Moderate Issues (2)

**1. Document should have one main landmark**
- **Rule ID:** landmark-one-main
- **Impact:** moderate
- **WCAG:** 
- **Description:** Ensure the document has a main landmark
- **Help URL:** https://dequeuniversity.com/rules/axe/4.11/landmark-one-main?application=playwright
- **Elements Affected:** 1
  - **Element 1:** `<html lang="en">`
    - **Issue:** Fix all of the following:
  Document does not have a main landmark
    - **Selector:** `html`

**2. All page content should be contained by landmarks**
- **Rule ID:** region
- **Impact:** moderate
- **WCAG:** 
- **Description:** Ensure all page content is contained by landmarks
- **Help URL:** https://dequeuniversity.com/rules/axe/4.11/region?application=playwright
- **Elements Affected:** 1
  - **Element 1:** `<div class="max-w-520px text-center">`
    - **Issue:** Fix any of the following:
  Some page content is not contained by landmarks
    - **Selector:** `.max-w-520px`

---

### /privacy

#### Desktop (1920x1080)

**Violations Found:** 3
**Passed Tests:** 8

##### Serious Issues (1)

**1. Elements must meet enhanced color contrast ratio thresholds**
- **Rule ID:** color-contrast-enhanced
- **Impact:** serious
- **WCAG:** WCAG 2.1 Level AAA, wcag146
- **Description:** Ensure the contrast between foreground and background colors meets WCAG 2 AAA enhanced contrast ratio thresholds
- **Help URL:** https://dequeuniversity.com/rules/axe/4.11/color-contrast-enhanced?application=playwright
- **Elements Affected:** 1
  - **Element 1:** `<p class="mb-4 px-2 text-[#64748B] text-md">Cannot find module '/Volumes/satechi/webdev/icjia-i2i-v2...`
    - **Issue:** Fix any of the following:
  Element has insufficient color contrast of 4.75 (foreground color: #64748b, background color: #ffffff, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 7:1
    - **Selector:** `p`

##### Moderate Issues (2)

**1. Document should have one main landmark**
- **Rule ID:** landmark-one-main
- **Impact:** moderate
- **WCAG:** 
- **Description:** Ensure the document has a main landmark
- **Help URL:** https://dequeuniversity.com/rules/axe/4.11/landmark-one-main?application=playwright
- **Elements Affected:** 1
  - **Element 1:** `<html lang="en">`
    - **Issue:** Fix all of the following:
  Document does not have a main landmark
    - **Selector:** `html`

**2. All page content should be contained by landmarks**
- **Rule ID:** region
- **Impact:** moderate
- **WCAG:** 
- **Description:** Ensure all page content is contained by landmarks
- **Help URL:** https://dequeuniversity.com/rules/axe/4.11/region?application=playwright
- **Elements Affected:** 1
  - **Element 1:** `<div class="max-w-520px text-center">`
    - **Issue:** Fix any of the following:
  Some page content is not contained by landmarks
    - **Selector:** `.max-w-520px`

---

#### Tablet (768x1024)

**Violations Found:** 3
**Passed Tests:** 8

##### Serious Issues (1)

**1. Elements must meet enhanced color contrast ratio thresholds**
- **Rule ID:** color-contrast-enhanced
- **Impact:** serious
- **WCAG:** WCAG 2.1 Level AAA, wcag146
- **Description:** Ensure the contrast between foreground and background colors meets WCAG 2 AAA enhanced contrast ratio thresholds
- **Help URL:** https://dequeuniversity.com/rules/axe/4.11/color-contrast-enhanced?application=playwright
- **Elements Affected:** 1
  - **Element 1:** `<p class="mb-4 px-2 text-[#64748B] text-md">Cannot find module '/Volumes/satechi/webdev/icjia-i2i-v2...`
    - **Issue:** Fix any of the following:
  Element has insufficient color contrast of 4.75 (foreground color: #64748b, background color: #ffffff, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 7:1
    - **Selector:** `p`

##### Moderate Issues (2)

**1. Document should have one main landmark**
- **Rule ID:** landmark-one-main
- **Impact:** moderate
- **WCAG:** 
- **Description:** Ensure the document has a main landmark
- **Help URL:** https://dequeuniversity.com/rules/axe/4.11/landmark-one-main?application=playwright
- **Elements Affected:** 1
  - **Element 1:** `<html lang="en">`
    - **Issue:** Fix all of the following:
  Document does not have a main landmark
    - **Selector:** `html`

**2. All page content should be contained by landmarks**
- **Rule ID:** region
- **Impact:** moderate
- **WCAG:** 
- **Description:** Ensure all page content is contained by landmarks
- **Help URL:** https://dequeuniversity.com/rules/axe/4.11/region?application=playwright
- **Elements Affected:** 1
  - **Element 1:** `<div class="max-w-520px text-center">`
    - **Issue:** Fix any of the following:
  Some page content is not contained by landmarks
    - **Selector:** `.max-w-520px`

---

#### Mobile (375x667)

**Violations Found:** 3
**Passed Tests:** 8

##### Serious Issues (1)

**1. Elements must meet enhanced color contrast ratio thresholds**
- **Rule ID:** color-contrast-enhanced
- **Impact:** serious
- **WCAG:** WCAG 2.1 Level AAA, wcag146
- **Description:** Ensure the contrast between foreground and background colors meets WCAG 2 AAA enhanced contrast ratio thresholds
- **Help URL:** https://dequeuniversity.com/rules/axe/4.11/color-contrast-enhanced?application=playwright
- **Elements Affected:** 1
  - **Element 1:** `<p class="mb-4 px-2 text-[#64748B] text-md">Cannot find module '/Volumes/satechi/webdev/icjia-i2i-v2...`
    - **Issue:** Fix any of the following:
  Element has insufficient color contrast of 4.75 (foreground color: #64748b, background color: #ffffff, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 7:1
    - **Selector:** `p`

##### Moderate Issues (2)

**1. Document should have one main landmark**
- **Rule ID:** landmark-one-main
- **Impact:** moderate
- **WCAG:** 
- **Description:** Ensure the document has a main landmark
- **Help URL:** https://dequeuniversity.com/rules/axe/4.11/landmark-one-main?application=playwright
- **Elements Affected:** 1
  - **Element 1:** `<html lang="en">`
    - **Issue:** Fix all of the following:
  Document does not have a main landmark
    - **Selector:** `html`

**2. All page content should be contained by landmarks**
- **Rule ID:** region
- **Impact:** moderate
- **WCAG:** 
- **Description:** Ensure all page content is contained by landmarks
- **Help URL:** https://dequeuniversity.com/rules/axe/4.11/region?application=playwright
- **Elements Affected:** 1
  - **Element 1:** `<div class="max-w-520px text-center">`
    - **Issue:** Fix any of the following:
  Some page content is not contained by landmarks
    - **Selector:** `.max-w-520px`

---

### /training-and-technical-assistance

#### Desktop (1920x1080)

**Violations Found:** 3
**Passed Tests:** 8

##### Serious Issues (1)

**1. Elements must meet enhanced color contrast ratio thresholds**
- **Rule ID:** color-contrast-enhanced
- **Impact:** serious
- **WCAG:** WCAG 2.1 Level AAA, wcag146
- **Description:** Ensure the contrast between foreground and background colors meets WCAG 2 AAA enhanced contrast ratio thresholds
- **Help URL:** https://dequeuniversity.com/rules/axe/4.11/color-contrast-enhanced?application=playwright
- **Elements Affected:** 1
  - **Element 1:** `<p class="mb-4 px-2 text-[#64748B] text-md">Cannot find module '/Volumes/satechi/webdev/icjia-i2i-v2...`
    - **Issue:** Fix any of the following:
  Element has insufficient color contrast of 4.75 (foreground color: #64748b, background color: #ffffff, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 7:1
    - **Selector:** `p`

##### Moderate Issues (2)

**1. Document should have one main landmark**
- **Rule ID:** landmark-one-main
- **Impact:** moderate
- **WCAG:** 
- **Description:** Ensure the document has a main landmark
- **Help URL:** https://dequeuniversity.com/rules/axe/4.11/landmark-one-main?application=playwright
- **Elements Affected:** 1
  - **Element 1:** `<html lang="en">`
    - **Issue:** Fix all of the following:
  Document does not have a main landmark
    - **Selector:** `html`

**2. All page content should be contained by landmarks**
- **Rule ID:** region
- **Impact:** moderate
- **WCAG:** 
- **Description:** Ensure all page content is contained by landmarks
- **Help URL:** https://dequeuniversity.com/rules/axe/4.11/region?application=playwright
- **Elements Affected:** 1
  - **Element 1:** `<div class="max-w-520px text-center">`
    - **Issue:** Fix any of the following:
  Some page content is not contained by landmarks
    - **Selector:** `.max-w-520px`

---

#### Tablet (768x1024)

**Violations Found:** 3
**Passed Tests:** 8

##### Serious Issues (1)

**1. Elements must meet enhanced color contrast ratio thresholds**
- **Rule ID:** color-contrast-enhanced
- **Impact:** serious
- **WCAG:** WCAG 2.1 Level AAA, wcag146
- **Description:** Ensure the contrast between foreground and background colors meets WCAG 2 AAA enhanced contrast ratio thresholds
- **Help URL:** https://dequeuniversity.com/rules/axe/4.11/color-contrast-enhanced?application=playwright
- **Elements Affected:** 1
  - **Element 1:** `<p class="mb-4 px-2 text-[#64748B] text-md">Cannot find module '/Volumes/satechi/webdev/icjia-i2i-v2...`
    - **Issue:** Fix any of the following:
  Element has insufficient color contrast of 4.75 (foreground color: #64748b, background color: #ffffff, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 7:1
    - **Selector:** `p`

##### Moderate Issues (2)

**1. Document should have one main landmark**
- **Rule ID:** landmark-one-main
- **Impact:** moderate
- **WCAG:** 
- **Description:** Ensure the document has a main landmark
- **Help URL:** https://dequeuniversity.com/rules/axe/4.11/landmark-one-main?application=playwright
- **Elements Affected:** 1
  - **Element 1:** `<html lang="en">`
    - **Issue:** Fix all of the following:
  Document does not have a main landmark
    - **Selector:** `html`

**2. All page content should be contained by landmarks**
- **Rule ID:** region
- **Impact:** moderate
- **WCAG:** 
- **Description:** Ensure all page content is contained by landmarks
- **Help URL:** https://dequeuniversity.com/rules/axe/4.11/region?application=playwright
- **Elements Affected:** 1
  - **Element 1:** `<div class="max-w-520px text-center">`
    - **Issue:** Fix any of the following:
  Some page content is not contained by landmarks
    - **Selector:** `.max-w-520px`

---

#### Mobile (375x667)

**Violations Found:** 3
**Passed Tests:** 8

##### Serious Issues (1)

**1. Elements must meet enhanced color contrast ratio thresholds**
- **Rule ID:** color-contrast-enhanced
- **Impact:** serious
- **WCAG:** WCAG 2.1 Level AAA, wcag146
- **Description:** Ensure the contrast between foreground and background colors meets WCAG 2 AAA enhanced contrast ratio thresholds
- **Help URL:** https://dequeuniversity.com/rules/axe/4.11/color-contrast-enhanced?application=playwright
- **Elements Affected:** 1
  - **Element 1:** `<p class="mb-4 px-2 text-[#64748B] text-md">Cannot find module '/Volumes/satechi/webdev/icjia-i2i-v2...`
    - **Issue:** Fix any of the following:
  Element has insufficient color contrast of 4.75 (foreground color: #64748b, background color: #ffffff, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 7:1
    - **Selector:** `p`

##### Moderate Issues (2)

**1. Document should have one main landmark**
- **Rule ID:** landmark-one-main
- **Impact:** moderate
- **WCAG:** 
- **Description:** Ensure the document has a main landmark
- **Help URL:** https://dequeuniversity.com/rules/axe/4.11/landmark-one-main?application=playwright
- **Elements Affected:** 1
  - **Element 1:** `<html lang="en">`
    - **Issue:** Fix all of the following:
  Document does not have a main landmark
    - **Selector:** `html`

**2. All page content should be contained by landmarks**
- **Rule ID:** region
- **Impact:** moderate
- **WCAG:** 
- **Description:** Ensure all page content is contained by landmarks
- **Help URL:** https://dequeuniversity.com/rules/axe/4.11/region?application=playwright
- **Elements Affected:** 1
  - **Element 1:** `<div class="max-w-520px text-center">`
    - **Issue:** Fix any of the following:
  Some page content is not contained by landmarks
    - **Selector:** `.max-w-520px`

---

### /grant-opportunities

#### Desktop (1920x1080)

**Violations Found:** 3
**Passed Tests:** 8

##### Serious Issues (1)

**1. Elements must meet enhanced color contrast ratio thresholds**
- **Rule ID:** color-contrast-enhanced
- **Impact:** serious
- **WCAG:** WCAG 2.1 Level AAA, wcag146
- **Description:** Ensure the contrast between foreground and background colors meets WCAG 2 AAA enhanced contrast ratio thresholds
- **Help URL:** https://dequeuniversity.com/rules/axe/4.11/color-contrast-enhanced?application=playwright
- **Elements Affected:** 1
  - **Element 1:** `<p class="mb-4 px-2 text-[#64748B] text-md">Cannot find module '/Volumes/satechi/webdev/icjia-i2i-v2...`
    - **Issue:** Fix any of the following:
  Element has insufficient color contrast of 4.75 (foreground color: #64748b, background color: #ffffff, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 7:1
    - **Selector:** `p`

##### Moderate Issues (2)

**1. Document should have one main landmark**
- **Rule ID:** landmark-one-main
- **Impact:** moderate
- **WCAG:** 
- **Description:** Ensure the document has a main landmark
- **Help URL:** https://dequeuniversity.com/rules/axe/4.11/landmark-one-main?application=playwright
- **Elements Affected:** 1
  - **Element 1:** `<html lang="en">`
    - **Issue:** Fix all of the following:
  Document does not have a main landmark
    - **Selector:** `html`

**2. All page content should be contained by landmarks**
- **Rule ID:** region
- **Impact:** moderate
- **WCAG:** 
- **Description:** Ensure all page content is contained by landmarks
- **Help URL:** https://dequeuniversity.com/rules/axe/4.11/region?application=playwright
- **Elements Affected:** 1
  - **Element 1:** `<div class="max-w-520px text-center">`
    - **Issue:** Fix any of the following:
  Some page content is not contained by landmarks
    - **Selector:** `.max-w-520px`

---

#### Tablet (768x1024)

**Violations Found:** 3
**Passed Tests:** 8

##### Serious Issues (1)

**1. Elements must meet enhanced color contrast ratio thresholds**
- **Rule ID:** color-contrast-enhanced
- **Impact:** serious
- **WCAG:** WCAG 2.1 Level AAA, wcag146
- **Description:** Ensure the contrast between foreground and background colors meets WCAG 2 AAA enhanced contrast ratio thresholds
- **Help URL:** https://dequeuniversity.com/rules/axe/4.11/color-contrast-enhanced?application=playwright
- **Elements Affected:** 1
  - **Element 1:** `<p class="mb-4 px-2 text-[#64748B] text-md">Cannot find module '/Volumes/satechi/webdev/icjia-i2i-v2...`
    - **Issue:** Fix any of the following:
  Element has insufficient color contrast of 4.75 (foreground color: #64748b, background color: #ffffff, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 7:1
    - **Selector:** `p`

##### Moderate Issues (2)

**1. Document should have one main landmark**
- **Rule ID:** landmark-one-main
- **Impact:** moderate
- **WCAG:** 
- **Description:** Ensure the document has a main landmark
- **Help URL:** https://dequeuniversity.com/rules/axe/4.11/landmark-one-main?application=playwright
- **Elements Affected:** 1
  - **Element 1:** `<html lang="en">`
    - **Issue:** Fix all of the following:
  Document does not have a main landmark
    - **Selector:** `html`

**2. All page content should be contained by landmarks**
- **Rule ID:** region
- **Impact:** moderate
- **WCAG:** 
- **Description:** Ensure all page content is contained by landmarks
- **Help URL:** https://dequeuniversity.com/rules/axe/4.11/region?application=playwright
- **Elements Affected:** 1
  - **Element 1:** `<div class="max-w-520px text-center">`
    - **Issue:** Fix any of the following:
  Some page content is not contained by landmarks
    - **Selector:** `.max-w-520px`

---

#### Mobile (375x667)

**Violations Found:** 3
**Passed Tests:** 8

##### Serious Issues (1)

**1. Elements must meet enhanced color contrast ratio thresholds**
- **Rule ID:** color-contrast-enhanced
- **Impact:** serious
- **WCAG:** WCAG 2.1 Level AAA, wcag146
- **Description:** Ensure the contrast between foreground and background colors meets WCAG 2 AAA enhanced contrast ratio thresholds
- **Help URL:** https://dequeuniversity.com/rules/axe/4.11/color-contrast-enhanced?application=playwright
- **Elements Affected:** 1
  - **Element 1:** `<p class="mb-4 px-2 text-[#64748B] text-md">Cannot find module '/Volumes/satechi/webdev/icjia-i2i-v2...`
    - **Issue:** Fix any of the following:
  Element has insufficient color contrast of 4.75 (foreground color: #64748b, background color: #ffffff, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 7:1
    - **Selector:** `p`

##### Moderate Issues (2)

**1. Document should have one main landmark**
- **Rule ID:** landmark-one-main
- **Impact:** moderate
- **WCAG:** 
- **Description:** Ensure the document has a main landmark
- **Help URL:** https://dequeuniversity.com/rules/axe/4.11/landmark-one-main?application=playwright
- **Elements Affected:** 1
  - **Element 1:** `<html lang="en">`
    - **Issue:** Fix all of the following:
  Document does not have a main landmark
    - **Selector:** `html`

**2. All page content should be contained by landmarks**
- **Rule ID:** region
- **Impact:** moderate
- **WCAG:** 
- **Description:** Ensure all page content is contained by landmarks
- **Help URL:** https://dequeuniversity.com/rules/axe/4.11/region?application=playwright
- **Elements Affected:** 1
  - **Element 1:** `<div class="max-w-520px text-center">`
    - **Issue:** Fix any of the following:
  Some page content is not contained by landmarks
    - **Selector:** `.max-w-520px`

---

### /biographies/clair-daney

#### Desktop (1920x1080)

**Violations Found:** 3
**Passed Tests:** 8

##### Serious Issues (1)

**1. Elements must meet enhanced color contrast ratio thresholds**
- **Rule ID:** color-contrast-enhanced
- **Impact:** serious
- **WCAG:** WCAG 2.1 Level AAA, wcag146
- **Description:** Ensure the contrast between foreground and background colors meets WCAG 2 AAA enhanced contrast ratio thresholds
- **Help URL:** https://dequeuniversity.com/rules/axe/4.11/color-contrast-enhanced?application=playwright
- **Elements Affected:** 1
  - **Element 1:** `<p class="mb-4 px-2 text-[#64748B] text-md">Cannot find module '/Volumes/satechi/webdev/icjia-i2i-v2...`
    - **Issue:** Fix any of the following:
  Element has insufficient color contrast of 4.75 (foreground color: #64748b, background color: #ffffff, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 7:1
    - **Selector:** `p`

##### Moderate Issues (2)

**1. Document should have one main landmark**
- **Rule ID:** landmark-one-main
- **Impact:** moderate
- **WCAG:** 
- **Description:** Ensure the document has a main landmark
- **Help URL:** https://dequeuniversity.com/rules/axe/4.11/landmark-one-main?application=playwright
- **Elements Affected:** 1
  - **Element 1:** `<html lang="en">`
    - **Issue:** Fix all of the following:
  Document does not have a main landmark
    - **Selector:** `html`

**2. All page content should be contained by landmarks**
- **Rule ID:** region
- **Impact:** moderate
- **WCAG:** 
- **Description:** Ensure all page content is contained by landmarks
- **Help URL:** https://dequeuniversity.com/rules/axe/4.11/region?application=playwright
- **Elements Affected:** 1
  - **Element 1:** `<div class="max-w-520px text-center">`
    - **Issue:** Fix any of the following:
  Some page content is not contained by landmarks
    - **Selector:** `.max-w-520px`

---

#### Tablet (768x1024)

**Violations Found:** 3
**Passed Tests:** 8

##### Serious Issues (1)

**1. Elements must meet enhanced color contrast ratio thresholds**
- **Rule ID:** color-contrast-enhanced
- **Impact:** serious
- **WCAG:** WCAG 2.1 Level AAA, wcag146
- **Description:** Ensure the contrast between foreground and background colors meets WCAG 2 AAA enhanced contrast ratio thresholds
- **Help URL:** https://dequeuniversity.com/rules/axe/4.11/color-contrast-enhanced?application=playwright
- **Elements Affected:** 1
  - **Element 1:** `<p class="mb-4 px-2 text-[#64748B] text-md">Cannot find module '/Volumes/satechi/webdev/icjia-i2i-v2...`
    - **Issue:** Fix any of the following:
  Element has insufficient color contrast of 4.75 (foreground color: #64748b, background color: #ffffff, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 7:1
    - **Selector:** `p`

##### Moderate Issues (2)

**1. Document should have one main landmark**
- **Rule ID:** landmark-one-main
- **Impact:** moderate
- **WCAG:** 
- **Description:** Ensure the document has a main landmark
- **Help URL:** https://dequeuniversity.com/rules/axe/4.11/landmark-one-main?application=playwright
- **Elements Affected:** 1
  - **Element 1:** `<html lang="en">`
    - **Issue:** Fix all of the following:
  Document does not have a main landmark
    - **Selector:** `html`

**2. All page content should be contained by landmarks**
- **Rule ID:** region
- **Impact:** moderate
- **WCAG:** 
- **Description:** Ensure all page content is contained by landmarks
- **Help URL:** https://dequeuniversity.com/rules/axe/4.11/region?application=playwright
- **Elements Affected:** 1
  - **Element 1:** `<div class="max-w-520px text-center">`
    - **Issue:** Fix any of the following:
  Some page content is not contained by landmarks
    - **Selector:** `.max-w-520px`

---

#### Mobile (375x667)

**Violations Found:** 3
**Passed Tests:** 8

##### Serious Issues (1)

**1. Elements must meet enhanced color contrast ratio thresholds**
- **Rule ID:** color-contrast-enhanced
- **Impact:** serious
- **WCAG:** WCAG 2.1 Level AAA, wcag146
- **Description:** Ensure the contrast between foreground and background colors meets WCAG 2 AAA enhanced contrast ratio thresholds
- **Help URL:** https://dequeuniversity.com/rules/axe/4.11/color-contrast-enhanced?application=playwright
- **Elements Affected:** 1
  - **Element 1:** `<p class="mb-4 px-2 text-[#64748B] text-md">Cannot find module '/Volumes/satechi/webdev/icjia-i2i-v2...`
    - **Issue:** Fix any of the following:
  Element has insufficient color contrast of 4.75 (foreground color: #64748b, background color: #ffffff, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 7:1
    - **Selector:** `p`

##### Moderate Issues (2)

**1. Document should have one main landmark**
- **Rule ID:** landmark-one-main
- **Impact:** moderate
- **WCAG:** 
- **Description:** Ensure the document has a main landmark
- **Help URL:** https://dequeuniversity.com/rules/axe/4.11/landmark-one-main?application=playwright
- **Elements Affected:** 1
  - **Element 1:** `<html lang="en">`
    - **Issue:** Fix all of the following:
  Document does not have a main landmark
    - **Selector:** `html`

**2. All page content should be contained by landmarks**
- **Rule ID:** region
- **Impact:** moderate
- **WCAG:** 
- **Description:** Ensure all page content is contained by landmarks
- **Help URL:** https://dequeuniversity.com/rules/axe/4.11/region?application=playwright
- **Elements Affected:** 1
  - **Element 1:** `<div class="max-w-520px text-center">`
    - **Issue:** Fix any of the following:
  Some page content is not contained by landmarks
    - **Selector:** `.max-w-520px`

---

### /biographies/cornelius-davis

#### Desktop (1920x1080)

**Violations Found:** 3
**Passed Tests:** 8

##### Serious Issues (1)

**1. Elements must meet enhanced color contrast ratio thresholds**
- **Rule ID:** color-contrast-enhanced
- **Impact:** serious
- **WCAG:** WCAG 2.1 Level AAA, wcag146
- **Description:** Ensure the contrast between foreground and background colors meets WCAG 2 AAA enhanced contrast ratio thresholds
- **Help URL:** https://dequeuniversity.com/rules/axe/4.11/color-contrast-enhanced?application=playwright
- **Elements Affected:** 1
  - **Element 1:** `<p class="mb-4 px-2 text-[#64748B] text-md">Cannot find module '/Volumes/satechi/webdev/icjia-i2i-v2...`
    - **Issue:** Fix any of the following:
  Element has insufficient color contrast of 4.75 (foreground color: #64748b, background color: #ffffff, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 7:1
    - **Selector:** `p`

##### Moderate Issues (2)

**1. Document should have one main landmark**
- **Rule ID:** landmark-one-main
- **Impact:** moderate
- **WCAG:** 
- **Description:** Ensure the document has a main landmark
- **Help URL:** https://dequeuniversity.com/rules/axe/4.11/landmark-one-main?application=playwright
- **Elements Affected:** 1
  - **Element 1:** `<html lang="en">`
    - **Issue:** Fix all of the following:
  Document does not have a main landmark
    - **Selector:** `html`

**2. All page content should be contained by landmarks**
- **Rule ID:** region
- **Impact:** moderate
- **WCAG:** 
- **Description:** Ensure all page content is contained by landmarks
- **Help URL:** https://dequeuniversity.com/rules/axe/4.11/region?application=playwright
- **Elements Affected:** 1
  - **Element 1:** `<div class="max-w-520px text-center">`
    - **Issue:** Fix any of the following:
  Some page content is not contained by landmarks
    - **Selector:** `.max-w-520px`

---

#### Tablet (768x1024)

**Violations Found:** 3
**Passed Tests:** 8

##### Serious Issues (1)

**1. Elements must meet enhanced color contrast ratio thresholds**
- **Rule ID:** color-contrast-enhanced
- **Impact:** serious
- **WCAG:** WCAG 2.1 Level AAA, wcag146
- **Description:** Ensure the contrast between foreground and background colors meets WCAG 2 AAA enhanced contrast ratio thresholds
- **Help URL:** https://dequeuniversity.com/rules/axe/4.11/color-contrast-enhanced?application=playwright
- **Elements Affected:** 1
  - **Element 1:** `<p class="mb-4 px-2 text-[#64748B] text-md">Cannot find module '/Volumes/satechi/webdev/icjia-i2i-v2...`
    - **Issue:** Fix any of the following:
  Element has insufficient color contrast of 4.75 (foreground color: #64748b, background color: #ffffff, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 7:1
    - **Selector:** `p`

##### Moderate Issues (2)

**1. Document should have one main landmark**
- **Rule ID:** landmark-one-main
- **Impact:** moderate
- **WCAG:** 
- **Description:** Ensure the document has a main landmark
- **Help URL:** https://dequeuniversity.com/rules/axe/4.11/landmark-one-main?application=playwright
- **Elements Affected:** 1
  - **Element 1:** `<html lang="en">`
    - **Issue:** Fix all of the following:
  Document does not have a main landmark
    - **Selector:** `html`

**2. All page content should be contained by landmarks**
- **Rule ID:** region
- **Impact:** moderate
- **WCAG:** 
- **Description:** Ensure all page content is contained by landmarks
- **Help URL:** https://dequeuniversity.com/rules/axe/4.11/region?application=playwright
- **Elements Affected:** 1
  - **Element 1:** `<div class="max-w-520px text-center">`
    - **Issue:** Fix any of the following:
  Some page content is not contained by landmarks
    - **Selector:** `.max-w-520px`

---

#### Mobile (375x667)

**Violations Found:** 3
**Passed Tests:** 8

##### Serious Issues (1)

**1. Elements must meet enhanced color contrast ratio thresholds**
- **Rule ID:** color-contrast-enhanced
- **Impact:** serious
- **WCAG:** WCAG 2.1 Level AAA, wcag146
- **Description:** Ensure the contrast between foreground and background colors meets WCAG 2 AAA enhanced contrast ratio thresholds
- **Help URL:** https://dequeuniversity.com/rules/axe/4.11/color-contrast-enhanced?application=playwright
- **Elements Affected:** 1
  - **Element 1:** `<p class="mb-4 px-2 text-[#64748B] text-md">Cannot find module '/Volumes/satechi/webdev/icjia-i2i-v2...`
    - **Issue:** Fix any of the following:
  Element has insufficient color contrast of 4.75 (foreground color: #64748b, background color: #ffffff, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 7:1
    - **Selector:** `p`

##### Moderate Issues (2)

**1. Document should have one main landmark**
- **Rule ID:** landmark-one-main
- **Impact:** moderate
- **WCAG:** 
- **Description:** Ensure the document has a main landmark
- **Help URL:** https://dequeuniversity.com/rules/axe/4.11/landmark-one-main?application=playwright
- **Elements Affected:** 1
  - **Element 1:** `<html lang="en">`
    - **Issue:** Fix all of the following:
  Document does not have a main landmark
    - **Selector:** `html`

**2. All page content should be contained by landmarks**
- **Rule ID:** region
- **Impact:** moderate
- **WCAG:** 
- **Description:** Ensure all page content is contained by landmarks
- **Help URL:** https://dequeuniversity.com/rules/axe/4.11/region?application=playwright
- **Elements Affected:** 1
  - **Element 1:** `<div class="max-w-520px text-center">`
    - **Issue:** Fix any of the following:
  Some page content is not contained by landmarks
    - **Selector:** `.max-w-520px`

---

### /biographies/katherine-l-staten

#### Desktop (1920x1080)

**Violations Found:** 3
**Passed Tests:** 8

##### Serious Issues (1)

**1. Elements must meet enhanced color contrast ratio thresholds**
- **Rule ID:** color-contrast-enhanced
- **Impact:** serious
- **WCAG:** WCAG 2.1 Level AAA, wcag146
- **Description:** Ensure the contrast between foreground and background colors meets WCAG 2 AAA enhanced contrast ratio thresholds
- **Help URL:** https://dequeuniversity.com/rules/axe/4.11/color-contrast-enhanced?application=playwright
- **Elements Affected:** 1
  - **Element 1:** `<p class="mb-4 px-2 text-[#64748B] text-md">Cannot find module '/Volumes/satechi/webdev/icjia-i2i-v2...`
    - **Issue:** Fix any of the following:
  Element has insufficient color contrast of 4.75 (foreground color: #64748b, background color: #ffffff, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 7:1
    - **Selector:** `p`

##### Moderate Issues (2)

**1. Document should have one main landmark**
- **Rule ID:** landmark-one-main
- **Impact:** moderate
- **WCAG:** 
- **Description:** Ensure the document has a main landmark
- **Help URL:** https://dequeuniversity.com/rules/axe/4.11/landmark-one-main?application=playwright
- **Elements Affected:** 1
  - **Element 1:** `<html lang="en">`
    - **Issue:** Fix all of the following:
  Document does not have a main landmark
    - **Selector:** `html`

**2. All page content should be contained by landmarks**
- **Rule ID:** region
- **Impact:** moderate
- **WCAG:** 
- **Description:** Ensure all page content is contained by landmarks
- **Help URL:** https://dequeuniversity.com/rules/axe/4.11/region?application=playwright
- **Elements Affected:** 1
  - **Element 1:** `<div class="max-w-520px text-center">`
    - **Issue:** Fix any of the following:
  Some page content is not contained by landmarks
    - **Selector:** `.max-w-520px`

---

#### Tablet (768x1024)

**Violations Found:** 3
**Passed Tests:** 8

##### Serious Issues (1)

**1. Elements must meet enhanced color contrast ratio thresholds**
- **Rule ID:** color-contrast-enhanced
- **Impact:** serious
- **WCAG:** WCAG 2.1 Level AAA, wcag146
- **Description:** Ensure the contrast between foreground and background colors meets WCAG 2 AAA enhanced contrast ratio thresholds
- **Help URL:** https://dequeuniversity.com/rules/axe/4.11/color-contrast-enhanced?application=playwright
- **Elements Affected:** 1
  - **Element 1:** `<p class="mb-4 px-2 text-[#64748B] text-md">Cannot find module '/Volumes/satechi/webdev/icjia-i2i-v2...`
    - **Issue:** Fix any of the following:
  Element has insufficient color contrast of 4.75 (foreground color: #64748b, background color: #ffffff, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 7:1
    - **Selector:** `p`

##### Moderate Issues (2)

**1. Document should have one main landmark**
- **Rule ID:** landmark-one-main
- **Impact:** moderate
- **WCAG:** 
- **Description:** Ensure the document has a main landmark
- **Help URL:** https://dequeuniversity.com/rules/axe/4.11/landmark-one-main?application=playwright
- **Elements Affected:** 1
  - **Element 1:** `<html lang="en">`
    - **Issue:** Fix all of the following:
  Document does not have a main landmark
    - **Selector:** `html`

**2. All page content should be contained by landmarks**
- **Rule ID:** region
- **Impact:** moderate
- **WCAG:** 
- **Description:** Ensure all page content is contained by landmarks
- **Help URL:** https://dequeuniversity.com/rules/axe/4.11/region?application=playwright
- **Elements Affected:** 1
  - **Element 1:** `<div class="max-w-520px text-center">`
    - **Issue:** Fix any of the following:
  Some page content is not contained by landmarks
    - **Selector:** `.max-w-520px`

---

#### Mobile (375x667)

**Violations Found:** 3
**Passed Tests:** 8

##### Serious Issues (1)

**1. Elements must meet enhanced color contrast ratio thresholds**
- **Rule ID:** color-contrast-enhanced
- **Impact:** serious
- **WCAG:** WCAG 2.1 Level AAA, wcag146
- **Description:** Ensure the contrast between foreground and background colors meets WCAG 2 AAA enhanced contrast ratio thresholds
- **Help URL:** https://dequeuniversity.com/rules/axe/4.11/color-contrast-enhanced?application=playwright
- **Elements Affected:** 1
  - **Element 1:** `<p class="mb-4 px-2 text-[#64748B] text-md">Cannot find module '/Volumes/satechi/webdev/icjia-i2i-v2...`
    - **Issue:** Fix any of the following:
  Element has insufficient color contrast of 4.75 (foreground color: #64748b, background color: #ffffff, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 7:1
    - **Selector:** `p`

##### Moderate Issues (2)

**1. Document should have one main landmark**
- **Rule ID:** landmark-one-main
- **Impact:** moderate
- **WCAG:** 
- **Description:** Ensure the document has a main landmark
- **Help URL:** https://dequeuniversity.com/rules/axe/4.11/landmark-one-main?application=playwright
- **Elements Affected:** 1
  - **Element 1:** `<html lang="en">`
    - **Issue:** Fix all of the following:
  Document does not have a main landmark
    - **Selector:** `html`

**2. All page content should be contained by landmarks**
- **Rule ID:** region
- **Impact:** moderate
- **WCAG:** 
- **Description:** Ensure all page content is contained by landmarks
- **Help URL:** https://dequeuniversity.com/rules/axe/4.11/region?application=playwright
- **Elements Affected:** 1
  - **Element 1:** `<div class="max-w-520px text-center">`
    - **Issue:** Fix any of the following:
  Some page content is not contained by landmarks
    - **Selector:** `.max-w-520px`

---

### /biographies/courtney-wade

#### Desktop (1920x1080)

**Violations Found:** 3
**Passed Tests:** 8

##### Serious Issues (1)

**1. Elements must meet enhanced color contrast ratio thresholds**
- **Rule ID:** color-contrast-enhanced
- **Impact:** serious
- **WCAG:** WCAG 2.1 Level AAA, wcag146
- **Description:** Ensure the contrast between foreground and background colors meets WCAG 2 AAA enhanced contrast ratio thresholds
- **Help URL:** https://dequeuniversity.com/rules/axe/4.11/color-contrast-enhanced?application=playwright
- **Elements Affected:** 1
  - **Element 1:** `<p class="mb-4 px-2 text-[#64748B] text-md">Cannot find module '/Volumes/satechi/webdev/icjia-i2i-v2...`
    - **Issue:** Fix any of the following:
  Element has insufficient color contrast of 4.75 (foreground color: #64748b, background color: #ffffff, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 7:1
    - **Selector:** `p`

##### Moderate Issues (2)

**1. Document should have one main landmark**
- **Rule ID:** landmark-one-main
- **Impact:** moderate
- **WCAG:** 
- **Description:** Ensure the document has a main landmark
- **Help URL:** https://dequeuniversity.com/rules/axe/4.11/landmark-one-main?application=playwright
- **Elements Affected:** 1
  - **Element 1:** `<html lang="en">`
    - **Issue:** Fix all of the following:
  Document does not have a main landmark
    - **Selector:** `html`

**2. All page content should be contained by landmarks**
- **Rule ID:** region
- **Impact:** moderate
- **WCAG:** 
- **Description:** Ensure all page content is contained by landmarks
- **Help URL:** https://dequeuniversity.com/rules/axe/4.11/region?application=playwright
- **Elements Affected:** 1
  - **Element 1:** `<div class="max-w-520px text-center">`
    - **Issue:** Fix any of the following:
  Some page content is not contained by landmarks
    - **Selector:** `.max-w-520px`

---

#### Tablet (768x1024)

**Violations Found:** 3
**Passed Tests:** 8

##### Serious Issues (1)

**1. Elements must meet enhanced color contrast ratio thresholds**
- **Rule ID:** color-contrast-enhanced
- **Impact:** serious
- **WCAG:** WCAG 2.1 Level AAA, wcag146
- **Description:** Ensure the contrast between foreground and background colors meets WCAG 2 AAA enhanced contrast ratio thresholds
- **Help URL:** https://dequeuniversity.com/rules/axe/4.11/color-contrast-enhanced?application=playwright
- **Elements Affected:** 1
  - **Element 1:** `<p class="mb-4 px-2 text-[#64748B] text-md">Cannot find module '/Volumes/satechi/webdev/icjia-i2i-v2...`
    - **Issue:** Fix any of the following:
  Element has insufficient color contrast of 4.75 (foreground color: #64748b, background color: #ffffff, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 7:1
    - **Selector:** `p`

##### Moderate Issues (2)

**1. Document should have one main landmark**
- **Rule ID:** landmark-one-main
- **Impact:** moderate
- **WCAG:** 
- **Description:** Ensure the document has a main landmark
- **Help URL:** https://dequeuniversity.com/rules/axe/4.11/landmark-one-main?application=playwright
- **Elements Affected:** 1
  - **Element 1:** `<html lang="en">`
    - **Issue:** Fix all of the following:
  Document does not have a main landmark
    - **Selector:** `html`

**2. All page content should be contained by landmarks**
- **Rule ID:** region
- **Impact:** moderate
- **WCAG:** 
- **Description:** Ensure all page content is contained by landmarks
- **Help URL:** https://dequeuniversity.com/rules/axe/4.11/region?application=playwright
- **Elements Affected:** 1
  - **Element 1:** `<div class="max-w-520px text-center">`
    - **Issue:** Fix any of the following:
  Some page content is not contained by landmarks
    - **Selector:** `.max-w-520px`

---

#### Mobile (375x667)

**Violations Found:** 3
**Passed Tests:** 8

##### Serious Issues (1)

**1. Elements must meet enhanced color contrast ratio thresholds**
- **Rule ID:** color-contrast-enhanced
- **Impact:** serious
- **WCAG:** WCAG 2.1 Level AAA, wcag146
- **Description:** Ensure the contrast between foreground and background colors meets WCAG 2 AAA enhanced contrast ratio thresholds
- **Help URL:** https://dequeuniversity.com/rules/axe/4.11/color-contrast-enhanced?application=playwright
- **Elements Affected:** 1
  - **Element 1:** `<p class="mb-4 px-2 text-[#64748B] text-md">Cannot find module '/Volumes/satechi/webdev/icjia-i2i-v2...`
    - **Issue:** Fix any of the following:
  Element has insufficient color contrast of 4.75 (foreground color: #64748b, background color: #ffffff, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 7:1
    - **Selector:** `p`

##### Moderate Issues (2)

**1. Document should have one main landmark**
- **Rule ID:** landmark-one-main
- **Impact:** moderate
- **WCAG:** 
- **Description:** Ensure the document has a main landmark
- **Help URL:** https://dequeuniversity.com/rules/axe/4.11/landmark-one-main?application=playwright
- **Elements Affected:** 1
  - **Element 1:** `<html lang="en">`
    - **Issue:** Fix all of the following:
  Document does not have a main landmark
    - **Selector:** `html`

**2. All page content should be contained by landmarks**
- **Rule ID:** region
- **Impact:** moderate
- **WCAG:** 
- **Description:** Ensure all page content is contained by landmarks
- **Help URL:** https://dequeuniversity.com/rules/axe/4.11/region?application=playwright
- **Elements Affected:** 1
  - **Element 1:** `<div class="max-w-520px text-center">`
    - **Issue:** Fix any of the following:
  Some page content is not contained by landmarks
    - **Selector:** `.max-w-520px`

---

### /biographies/andrea-gatewood

#### Desktop (1920x1080)

**Violations Found:** 3
**Passed Tests:** 8

##### Serious Issues (1)

**1. Elements must meet enhanced color contrast ratio thresholds**
- **Rule ID:** color-contrast-enhanced
- **Impact:** serious
- **WCAG:** WCAG 2.1 Level AAA, wcag146
- **Description:** Ensure the contrast between foreground and background colors meets WCAG 2 AAA enhanced contrast ratio thresholds
- **Help URL:** https://dequeuniversity.com/rules/axe/4.11/color-contrast-enhanced?application=playwright
- **Elements Affected:** 1
  - **Element 1:** `<p class="mb-4 px-2 text-[#64748B] text-md">Cannot find module '/Volumes/satechi/webdev/icjia-i2i-v2...`
    - **Issue:** Fix any of the following:
  Element has insufficient color contrast of 4.75 (foreground color: #64748b, background color: #ffffff, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 7:1
    - **Selector:** `p`

##### Moderate Issues (2)

**1. Document should have one main landmark**
- **Rule ID:** landmark-one-main
- **Impact:** moderate
- **WCAG:** 
- **Description:** Ensure the document has a main landmark
- **Help URL:** https://dequeuniversity.com/rules/axe/4.11/landmark-one-main?application=playwright
- **Elements Affected:** 1
  - **Element 1:** `<html lang="en">`
    - **Issue:** Fix all of the following:
  Document does not have a main landmark
    - **Selector:** `html`

**2. All page content should be contained by landmarks**
- **Rule ID:** region
- **Impact:** moderate
- **WCAG:** 
- **Description:** Ensure all page content is contained by landmarks
- **Help URL:** https://dequeuniversity.com/rules/axe/4.11/region?application=playwright
- **Elements Affected:** 1
  - **Element 1:** `<div class="max-w-520px text-center">`
    - **Issue:** Fix any of the following:
  Some page content is not contained by landmarks
    - **Selector:** `.max-w-520px`

---

#### Tablet (768x1024)

**Violations Found:** 3
**Passed Tests:** 8

##### Serious Issues (1)

**1. Elements must meet enhanced color contrast ratio thresholds**
- **Rule ID:** color-contrast-enhanced
- **Impact:** serious
- **WCAG:** WCAG 2.1 Level AAA, wcag146
- **Description:** Ensure the contrast between foreground and background colors meets WCAG 2 AAA enhanced contrast ratio thresholds
- **Help URL:** https://dequeuniversity.com/rules/axe/4.11/color-contrast-enhanced?application=playwright
- **Elements Affected:** 1
  - **Element 1:** `<p class="mb-4 px-2 text-[#64748B] text-md">Cannot find module '/Volumes/satechi/webdev/icjia-i2i-v2...`
    - **Issue:** Fix any of the following:
  Element has insufficient color contrast of 4.75 (foreground color: #64748b, background color: #ffffff, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 7:1
    - **Selector:** `p`

##### Moderate Issues (2)

**1. Document should have one main landmark**
- **Rule ID:** landmark-one-main
- **Impact:** moderate
- **WCAG:** 
- **Description:** Ensure the document has a main landmark
- **Help URL:** https://dequeuniversity.com/rules/axe/4.11/landmark-one-main?application=playwright
- **Elements Affected:** 1
  - **Element 1:** `<html lang="en">`
    - **Issue:** Fix all of the following:
  Document does not have a main landmark
    - **Selector:** `html`

**2. All page content should be contained by landmarks**
- **Rule ID:** region
- **Impact:** moderate
- **WCAG:** 
- **Description:** Ensure all page content is contained by landmarks
- **Help URL:** https://dequeuniversity.com/rules/axe/4.11/region?application=playwright
- **Elements Affected:** 1
  - **Element 1:** `<div class="max-w-520px text-center">`
    - **Issue:** Fix any of the following:
  Some page content is not contained by landmarks
    - **Selector:** `.max-w-520px`

---

#### Mobile (375x667)

**Violations Found:** 3
**Passed Tests:** 8

##### Serious Issues (1)

**1. Elements must meet enhanced color contrast ratio thresholds**
- **Rule ID:** color-contrast-enhanced
- **Impact:** serious
- **WCAG:** WCAG 2.1 Level AAA, wcag146
- **Description:** Ensure the contrast between foreground and background colors meets WCAG 2 AAA enhanced contrast ratio thresholds
- **Help URL:** https://dequeuniversity.com/rules/axe/4.11/color-contrast-enhanced?application=playwright
- **Elements Affected:** 1
  - **Element 1:** `<p class="mb-4 px-2 text-[#64748B] text-md">Cannot find module '/Volumes/satechi/webdev/icjia-i2i-v2...`
    - **Issue:** Fix any of the following:
  Element has insufficient color contrast of 4.75 (foreground color: #64748b, background color: #ffffff, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 7:1
    - **Selector:** `p`

##### Moderate Issues (2)

**1. Document should have one main landmark**
- **Rule ID:** landmark-one-main
- **Impact:** moderate
- **WCAG:** 
- **Description:** Ensure the document has a main landmark
- **Help URL:** https://dequeuniversity.com/rules/axe/4.11/landmark-one-main?application=playwright
- **Elements Affected:** 1
  - **Element 1:** `<html lang="en">`
    - **Issue:** Fix all of the following:
  Document does not have a main landmark
    - **Selector:** `html`

**2. All page content should be contained by landmarks**
- **Rule ID:** region
- **Impact:** moderate
- **WCAG:** 
- **Description:** Ensure all page content is contained by landmarks
- **Help URL:** https://dequeuniversity.com/rules/axe/4.11/region?application=playwright
- **Elements Affected:** 1
  - **Element 1:** `<div class="max-w-520px text-center">`
    - **Issue:** Fix any of the following:
  Some page content is not contained by landmarks
    - **Selector:** `.max-w-520px`

---

### /biographies/brandon-hilton

#### Desktop (1920x1080)

**Violations Found:** 3
**Passed Tests:** 8

##### Serious Issues (1)

**1. Elements must meet enhanced color contrast ratio thresholds**
- **Rule ID:** color-contrast-enhanced
- **Impact:** serious
- **WCAG:** WCAG 2.1 Level AAA, wcag146
- **Description:** Ensure the contrast between foreground and background colors meets WCAG 2 AAA enhanced contrast ratio thresholds
- **Help URL:** https://dequeuniversity.com/rules/axe/4.11/color-contrast-enhanced?application=playwright
- **Elements Affected:** 1
  - **Element 1:** `<p class="mb-4 px-2 text-[#64748B] text-md">Cannot find module '/Volumes/satechi/webdev/icjia-i2i-v2...`
    - **Issue:** Fix any of the following:
  Element has insufficient color contrast of 4.75 (foreground color: #64748b, background color: #ffffff, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 7:1
    - **Selector:** `p`

##### Moderate Issues (2)

**1. Document should have one main landmark**
- **Rule ID:** landmark-one-main
- **Impact:** moderate
- **WCAG:** 
- **Description:** Ensure the document has a main landmark
- **Help URL:** https://dequeuniversity.com/rules/axe/4.11/landmark-one-main?application=playwright
- **Elements Affected:** 1
  - **Element 1:** `<html lang="en">`
    - **Issue:** Fix all of the following:
  Document does not have a main landmark
    - **Selector:** `html`

**2. All page content should be contained by landmarks**
- **Rule ID:** region
- **Impact:** moderate
- **WCAG:** 
- **Description:** Ensure all page content is contained by landmarks
- **Help URL:** https://dequeuniversity.com/rules/axe/4.11/region?application=playwright
- **Elements Affected:** 1
  - **Element 1:** `<div class="max-w-520px text-center">`
    - **Issue:** Fix any of the following:
  Some page content is not contained by landmarks
    - **Selector:** `.max-w-520px`

---

#### Tablet (768x1024)

**Violations Found:** 3
**Passed Tests:** 8

##### Serious Issues (1)

**1. Elements must meet enhanced color contrast ratio thresholds**
- **Rule ID:** color-contrast-enhanced
- **Impact:** serious
- **WCAG:** WCAG 2.1 Level AAA, wcag146
- **Description:** Ensure the contrast between foreground and background colors meets WCAG 2 AAA enhanced contrast ratio thresholds
- **Help URL:** https://dequeuniversity.com/rules/axe/4.11/color-contrast-enhanced?application=playwright
- **Elements Affected:** 1
  - **Element 1:** `<p class="mb-4 px-2 text-[#64748B] text-md">Cannot find module '/Volumes/satechi/webdev/icjia-i2i-v2...`
    - **Issue:** Fix any of the following:
  Element has insufficient color contrast of 4.75 (foreground color: #64748b, background color: #ffffff, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 7:1
    - **Selector:** `p`

##### Moderate Issues (2)

**1. Document should have one main landmark**
- **Rule ID:** landmark-one-main
- **Impact:** moderate
- **WCAG:** 
- **Description:** Ensure the document has a main landmark
- **Help URL:** https://dequeuniversity.com/rules/axe/4.11/landmark-one-main?application=playwright
- **Elements Affected:** 1
  - **Element 1:** `<html lang="en">`
    - **Issue:** Fix all of the following:
  Document does not have a main landmark
    - **Selector:** `html`

**2. All page content should be contained by landmarks**
- **Rule ID:** region
- **Impact:** moderate
- **WCAG:** 
- **Description:** Ensure all page content is contained by landmarks
- **Help URL:** https://dequeuniversity.com/rules/axe/4.11/region?application=playwright
- **Elements Affected:** 1
  - **Element 1:** `<div class="max-w-520px text-center">`
    - **Issue:** Fix any of the following:
  Some page content is not contained by landmarks
    - **Selector:** `.max-w-520px`

---

#### Mobile (375x667)

**Violations Found:** 3
**Passed Tests:** 8

##### Serious Issues (1)

**1. Elements must meet enhanced color contrast ratio thresholds**
- **Rule ID:** color-contrast-enhanced
- **Impact:** serious
- **WCAG:** WCAG 2.1 Level AAA, wcag146
- **Description:** Ensure the contrast between foreground and background colors meets WCAG 2 AAA enhanced contrast ratio thresholds
- **Help URL:** https://dequeuniversity.com/rules/axe/4.11/color-contrast-enhanced?application=playwright
- **Elements Affected:** 1
  - **Element 1:** `<p class="mb-4 px-2 text-[#64748B] text-md">Cannot find module '/Volumes/satechi/webdev/icjia-i2i-v2...`
    - **Issue:** Fix any of the following:
  Element has insufficient color contrast of 4.75 (foreground color: #64748b, background color: #ffffff, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 7:1
    - **Selector:** `p`

##### Moderate Issues (2)

**1. Document should have one main landmark**
- **Rule ID:** landmark-one-main
- **Impact:** moderate
- **WCAG:** 
- **Description:** Ensure the document has a main landmark
- **Help URL:** https://dequeuniversity.com/rules/axe/4.11/landmark-one-main?application=playwright
- **Elements Affected:** 1
  - **Element 1:** `<html lang="en">`
    - **Issue:** Fix all of the following:
  Document does not have a main landmark
    - **Selector:** `html`

**2. All page content should be contained by landmarks**
- **Rule ID:** region
- **Impact:** moderate
- **WCAG:** 
- **Description:** Ensure all page content is contained by landmarks
- **Help URL:** https://dequeuniversity.com/rules/axe/4.11/region?application=playwright
- **Elements Affected:** 1
  - **Element 1:** `<div class="max-w-520px text-center">`
    - **Issue:** Fix any of the following:
  Some page content is not contained by landmarks
    - **Selector:** `.max-w-520px`

---

### /biographies/chandrea-chaiyarat

#### Desktop (1920x1080)

**Violations Found:** 3
**Passed Tests:** 8

##### Serious Issues (1)

**1. Elements must meet enhanced color contrast ratio thresholds**
- **Rule ID:** color-contrast-enhanced
- **Impact:** serious
- **WCAG:** WCAG 2.1 Level AAA, wcag146
- **Description:** Ensure the contrast between foreground and background colors meets WCAG 2 AAA enhanced contrast ratio thresholds
- **Help URL:** https://dequeuniversity.com/rules/axe/4.11/color-contrast-enhanced?application=playwright
- **Elements Affected:** 1
  - **Element 1:** `<p class="mb-4 px-2 text-[#64748B] text-md">Cannot find module '/Volumes/satechi/webdev/icjia-i2i-v2...`
    - **Issue:** Fix any of the following:
  Element has insufficient color contrast of 4.75 (foreground color: #64748b, background color: #ffffff, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 7:1
    - **Selector:** `p`

##### Moderate Issues (2)

**1. Document should have one main landmark**
- **Rule ID:** landmark-one-main
- **Impact:** moderate
- **WCAG:** 
- **Description:** Ensure the document has a main landmark
- **Help URL:** https://dequeuniversity.com/rules/axe/4.11/landmark-one-main?application=playwright
- **Elements Affected:** 1
  - **Element 1:** `<html lang="en">`
    - **Issue:** Fix all of the following:
  Document does not have a main landmark
    - **Selector:** `html`

**2. All page content should be contained by landmarks**
- **Rule ID:** region
- **Impact:** moderate
- **WCAG:** 
- **Description:** Ensure all page content is contained by landmarks
- **Help URL:** https://dequeuniversity.com/rules/axe/4.11/region?application=playwright
- **Elements Affected:** 1
  - **Element 1:** `<div class="max-w-520px text-center">`
    - **Issue:** Fix any of the following:
  Some page content is not contained by landmarks
    - **Selector:** `.max-w-520px`

---

#### Tablet (768x1024)

**Violations Found:** 3
**Passed Tests:** 8

##### Serious Issues (1)

**1. Elements must meet enhanced color contrast ratio thresholds**
- **Rule ID:** color-contrast-enhanced
- **Impact:** serious
- **WCAG:** WCAG 2.1 Level AAA, wcag146
- **Description:** Ensure the contrast between foreground and background colors meets WCAG 2 AAA enhanced contrast ratio thresholds
- **Help URL:** https://dequeuniversity.com/rules/axe/4.11/color-contrast-enhanced?application=playwright
- **Elements Affected:** 1
  - **Element 1:** `<p class="mb-4 px-2 text-[#64748B] text-md">Cannot find module '/Volumes/satechi/webdev/icjia-i2i-v2...`
    - **Issue:** Fix any of the following:
  Element has insufficient color contrast of 4.75 (foreground color: #64748b, background color: #ffffff, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 7:1
    - **Selector:** `p`

##### Moderate Issues (2)

**1. Document should have one main landmark**
- **Rule ID:** landmark-one-main
- **Impact:** moderate
- **WCAG:** 
- **Description:** Ensure the document has a main landmark
- **Help URL:** https://dequeuniversity.com/rules/axe/4.11/landmark-one-main?application=playwright
- **Elements Affected:** 1
  - **Element 1:** `<html lang="en">`
    - **Issue:** Fix all of the following:
  Document does not have a main landmark
    - **Selector:** `html`

**2. All page content should be contained by landmarks**
- **Rule ID:** region
- **Impact:** moderate
- **WCAG:** 
- **Description:** Ensure all page content is contained by landmarks
- **Help URL:** https://dequeuniversity.com/rules/axe/4.11/region?application=playwright
- **Elements Affected:** 1
  - **Element 1:** `<div class="max-w-520px text-center">`
    - **Issue:** Fix any of the following:
  Some page content is not contained by landmarks
    - **Selector:** `.max-w-520px`

---

#### Mobile (375x667)

**Violations Found:** 3
**Passed Tests:** 8

##### Serious Issues (1)

**1. Elements must meet enhanced color contrast ratio thresholds**
- **Rule ID:** color-contrast-enhanced
- **Impact:** serious
- **WCAG:** WCAG 2.1 Level AAA, wcag146
- **Description:** Ensure the contrast between foreground and background colors meets WCAG 2 AAA enhanced contrast ratio thresholds
- **Help URL:** https://dequeuniversity.com/rules/axe/4.11/color-contrast-enhanced?application=playwright
- **Elements Affected:** 1
  - **Element 1:** `<p class="mb-4 px-2 text-[#64748B] text-md">Cannot find module '/Volumes/satechi/webdev/icjia-i2i-v2...`
    - **Issue:** Fix any of the following:
  Element has insufficient color contrast of 4.75 (foreground color: #64748b, background color: #ffffff, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 7:1
    - **Selector:** `p`

##### Moderate Issues (2)

**1. Document should have one main landmark**
- **Rule ID:** landmark-one-main
- **Impact:** moderate
- **WCAG:** 
- **Description:** Ensure the document has a main landmark
- **Help URL:** https://dequeuniversity.com/rules/axe/4.11/landmark-one-main?application=playwright
- **Elements Affected:** 1
  - **Element 1:** `<html lang="en">`
    - **Issue:** Fix all of the following:
  Document does not have a main landmark
    - **Selector:** `html`

**2. All page content should be contained by landmarks**
- **Rule ID:** region
- **Impact:** moderate
- **WCAG:** 
- **Description:** Ensure all page content is contained by landmarks
- **Help URL:** https://dequeuniversity.com/rules/axe/4.11/region?application=playwright
- **Elements Affected:** 1
  - **Element 1:** `<div class="max-w-520px text-center">`
    - **Issue:** Fix any of the following:
  Some page content is not contained by landmarks
    - **Selector:** `.max-w-520px`

---

### /biographies/shyam-limachia

#### Desktop (1920x1080)

**Violations Found:** 3
**Passed Tests:** 8

##### Serious Issues (1)

**1. Elements must meet enhanced color contrast ratio thresholds**
- **Rule ID:** color-contrast-enhanced
- **Impact:** serious
- **WCAG:** WCAG 2.1 Level AAA, wcag146
- **Description:** Ensure the contrast between foreground and background colors meets WCAG 2 AAA enhanced contrast ratio thresholds
- **Help URL:** https://dequeuniversity.com/rules/axe/4.11/color-contrast-enhanced?application=playwright
- **Elements Affected:** 1
  - **Element 1:** `<p class="mb-4 px-2 text-[#64748B] text-md">Cannot find module '/Volumes/satechi/webdev/icjia-i2i-v2...`
    - **Issue:** Fix any of the following:
  Element has insufficient color contrast of 4.75 (foreground color: #64748b, background color: #ffffff, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 7:1
    - **Selector:** `p`

##### Moderate Issues (2)

**1. Document should have one main landmark**
- **Rule ID:** landmark-one-main
- **Impact:** moderate
- **WCAG:** 
- **Description:** Ensure the document has a main landmark
- **Help URL:** https://dequeuniversity.com/rules/axe/4.11/landmark-one-main?application=playwright
- **Elements Affected:** 1
  - **Element 1:** `<html lang="en">`
    - **Issue:** Fix all of the following:
  Document does not have a main landmark
    - **Selector:** `html`

**2. All page content should be contained by landmarks**
- **Rule ID:** region
- **Impact:** moderate
- **WCAG:** 
- **Description:** Ensure all page content is contained by landmarks
- **Help URL:** https://dequeuniversity.com/rules/axe/4.11/region?application=playwright
- **Elements Affected:** 1
  - **Element 1:** `<div class="max-w-520px text-center">`
    - **Issue:** Fix any of the following:
  Some page content is not contained by landmarks
    - **Selector:** `.max-w-520px`

---

#### Tablet (768x1024)

**Violations Found:** 3
**Passed Tests:** 8

##### Serious Issues (1)

**1. Elements must meet enhanced color contrast ratio thresholds**
- **Rule ID:** color-contrast-enhanced
- **Impact:** serious
- **WCAG:** WCAG 2.1 Level AAA, wcag146
- **Description:** Ensure the contrast between foreground and background colors meets WCAG 2 AAA enhanced contrast ratio thresholds
- **Help URL:** https://dequeuniversity.com/rules/axe/4.11/color-contrast-enhanced?application=playwright
- **Elements Affected:** 1
  - **Element 1:** `<p class="mb-4 px-2 text-[#64748B] text-md">Cannot find module '/Volumes/satechi/webdev/icjia-i2i-v2...`
    - **Issue:** Fix any of the following:
  Element has insufficient color contrast of 4.75 (foreground color: #64748b, background color: #ffffff, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 7:1
    - **Selector:** `p`

##### Moderate Issues (2)

**1. Document should have one main landmark**
- **Rule ID:** landmark-one-main
- **Impact:** moderate
- **WCAG:** 
- **Description:** Ensure the document has a main landmark
- **Help URL:** https://dequeuniversity.com/rules/axe/4.11/landmark-one-main?application=playwright
- **Elements Affected:** 1
  - **Element 1:** `<html lang="en">`
    - **Issue:** Fix all of the following:
  Document does not have a main landmark
    - **Selector:** `html`

**2. All page content should be contained by landmarks**
- **Rule ID:** region
- **Impact:** moderate
- **WCAG:** 
- **Description:** Ensure all page content is contained by landmarks
- **Help URL:** https://dequeuniversity.com/rules/axe/4.11/region?application=playwright
- **Elements Affected:** 1
  - **Element 1:** `<div class="max-w-520px text-center">`
    - **Issue:** Fix any of the following:
  Some page content is not contained by landmarks
    - **Selector:** `.max-w-520px`

---

#### Mobile (375x667)

**Violations Found:** 3
**Passed Tests:** 8

##### Serious Issues (1)

**1. Elements must meet enhanced color contrast ratio thresholds**
- **Rule ID:** color-contrast-enhanced
- **Impact:** serious
- **WCAG:** WCAG 2.1 Level AAA, wcag146
- **Description:** Ensure the contrast between foreground and background colors meets WCAG 2 AAA enhanced contrast ratio thresholds
- **Help URL:** https://dequeuniversity.com/rules/axe/4.11/color-contrast-enhanced?application=playwright
- **Elements Affected:** 1
  - **Element 1:** `<p class="mb-4 px-2 text-[#64748B] text-md">Cannot find module '/Volumes/satechi/webdev/icjia-i2i-v2...`
    - **Issue:** Fix any of the following:
  Element has insufficient color contrast of 4.75 (foreground color: #64748b, background color: #ffffff, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 7:1
    - **Selector:** `p`

##### Moderate Issues (2)

**1. Document should have one main landmark**
- **Rule ID:** landmark-one-main
- **Impact:** moderate
- **WCAG:** 
- **Description:** Ensure the document has a main landmark
- **Help URL:** https://dequeuniversity.com/rules/axe/4.11/landmark-one-main?application=playwright
- **Elements Affected:** 1
  - **Element 1:** `<html lang="en">`
    - **Issue:** Fix all of the following:
  Document does not have a main landmark
    - **Selector:** `html`

**2. All page content should be contained by landmarks**
- **Rule ID:** region
- **Impact:** moderate
- **WCAG:** 
- **Description:** Ensure all page content is contained by landmarks
- **Help URL:** https://dequeuniversity.com/rules/axe/4.11/region?application=playwright
- **Elements Affected:** 1
  - **Element 1:** `<div class="max-w-520px text-center">`
    - **Issue:** Fix any of the following:
  Some page content is not contained by landmarks
    - **Selector:** `.max-w-520px`

---

### /biographies/aaliyah-gaston

#### Desktop (1920x1080)

**Violations Found:** 3
**Passed Tests:** 8

##### Serious Issues (1)

**1. Elements must meet enhanced color contrast ratio thresholds**
- **Rule ID:** color-contrast-enhanced
- **Impact:** serious
- **WCAG:** WCAG 2.1 Level AAA, wcag146
- **Description:** Ensure the contrast between foreground and background colors meets WCAG 2 AAA enhanced contrast ratio thresholds
- **Help URL:** https://dequeuniversity.com/rules/axe/4.11/color-contrast-enhanced?application=playwright
- **Elements Affected:** 1
  - **Element 1:** `<p class="mb-4 px-2 text-[#64748B] text-md">Cannot find module '/Volumes/satechi/webdev/icjia-i2i-v2...`
    - **Issue:** Fix any of the following:
  Element has insufficient color contrast of 4.75 (foreground color: #64748b, background color: #ffffff, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 7:1
    - **Selector:** `p`

##### Moderate Issues (2)

**1. Document should have one main landmark**
- **Rule ID:** landmark-one-main
- **Impact:** moderate
- **WCAG:** 
- **Description:** Ensure the document has a main landmark
- **Help URL:** https://dequeuniversity.com/rules/axe/4.11/landmark-one-main?application=playwright
- **Elements Affected:** 1
  - **Element 1:** `<html lang="en">`
    - **Issue:** Fix all of the following:
  Document does not have a main landmark
    - **Selector:** `html`

**2. All page content should be contained by landmarks**
- **Rule ID:** region
- **Impact:** moderate
- **WCAG:** 
- **Description:** Ensure all page content is contained by landmarks
- **Help URL:** https://dequeuniversity.com/rules/axe/4.11/region?application=playwright
- **Elements Affected:** 1
  - **Element 1:** `<div class="max-w-520px text-center">`
    - **Issue:** Fix any of the following:
  Some page content is not contained by landmarks
    - **Selector:** `.max-w-520px`

---

#### Tablet (768x1024)

**Violations Found:** 3
**Passed Tests:** 8

##### Serious Issues (1)

**1. Elements must meet enhanced color contrast ratio thresholds**
- **Rule ID:** color-contrast-enhanced
- **Impact:** serious
- **WCAG:** WCAG 2.1 Level AAA, wcag146
- **Description:** Ensure the contrast between foreground and background colors meets WCAG 2 AAA enhanced contrast ratio thresholds
- **Help URL:** https://dequeuniversity.com/rules/axe/4.11/color-contrast-enhanced?application=playwright
- **Elements Affected:** 1
  - **Element 1:** `<p class="mb-4 px-2 text-[#64748B] text-md">Cannot find module '/Volumes/satechi/webdev/icjia-i2i-v2...`
    - **Issue:** Fix any of the following:
  Element has insufficient color contrast of 4.75 (foreground color: #64748b, background color: #ffffff, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 7:1
    - **Selector:** `p`

##### Moderate Issues (2)

**1. Document should have one main landmark**
- **Rule ID:** landmark-one-main
- **Impact:** moderate
- **WCAG:** 
- **Description:** Ensure the document has a main landmark
- **Help URL:** https://dequeuniversity.com/rules/axe/4.11/landmark-one-main?application=playwright
- **Elements Affected:** 1
  - **Element 1:** `<html lang="en">`
    - **Issue:** Fix all of the following:
  Document does not have a main landmark
    - **Selector:** `html`

**2. All page content should be contained by landmarks**
- **Rule ID:** region
- **Impact:** moderate
- **WCAG:** 
- **Description:** Ensure all page content is contained by landmarks
- **Help URL:** https://dequeuniversity.com/rules/axe/4.11/region?application=playwright
- **Elements Affected:** 1
  - **Element 1:** `<div class="max-w-520px text-center">`
    - **Issue:** Fix any of the following:
  Some page content is not contained by landmarks
    - **Selector:** `.max-w-520px`

---

#### Mobile (375x667)

**Violations Found:** 3
**Passed Tests:** 8

##### Serious Issues (1)

**1. Elements must meet enhanced color contrast ratio thresholds**
- **Rule ID:** color-contrast-enhanced
- **Impact:** serious
- **WCAG:** WCAG 2.1 Level AAA, wcag146
- **Description:** Ensure the contrast between foreground and background colors meets WCAG 2 AAA enhanced contrast ratio thresholds
- **Help URL:** https://dequeuniversity.com/rules/axe/4.11/color-contrast-enhanced?application=playwright
- **Elements Affected:** 1
  - **Element 1:** `<p class="mb-4 px-2 text-[#64748B] text-md">Cannot find module '/Volumes/satechi/webdev/icjia-i2i-v2...`
    - **Issue:** Fix any of the following:
  Element has insufficient color contrast of 4.75 (foreground color: #64748b, background color: #ffffff, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 7:1
    - **Selector:** `p`

##### Moderate Issues (2)

**1. Document should have one main landmark**
- **Rule ID:** landmark-one-main
- **Impact:** moderate
- **WCAG:** 
- **Description:** Ensure the document has a main landmark
- **Help URL:** https://dequeuniversity.com/rules/axe/4.11/landmark-one-main?application=playwright
- **Elements Affected:** 1
  - **Element 1:** `<html lang="en">`
    - **Issue:** Fix all of the following:
  Document does not have a main landmark
    - **Selector:** `html`

**2. All page content should be contained by landmarks**
- **Rule ID:** region
- **Impact:** moderate
- **WCAG:** 
- **Description:** Ensure all page content is contained by landmarks
- **Help URL:** https://dequeuniversity.com/rules/axe/4.11/region?application=playwright
- **Elements Affected:** 1
  - **Element 1:** `<div class="max-w-520px text-center">`
    - **Issue:** Fix any of the following:
  Some page content is not contained by landmarks
    - **Selector:** `.max-w-520px`

---

### /biographies/jim-blissitt-iii

#### Desktop (1920x1080)

**Violations Found:** 3
**Passed Tests:** 8

##### Serious Issues (1)

**1. Elements must meet enhanced color contrast ratio thresholds**
- **Rule ID:** color-contrast-enhanced
- **Impact:** serious
- **WCAG:** WCAG 2.1 Level AAA, wcag146
- **Description:** Ensure the contrast between foreground and background colors meets WCAG 2 AAA enhanced contrast ratio thresholds
- **Help URL:** https://dequeuniversity.com/rules/axe/4.11/color-contrast-enhanced?application=playwright
- **Elements Affected:** 1
  - **Element 1:** `<p class="mb-4 px-2 text-[#64748B] text-md">Cannot find module '/Volumes/satechi/webdev/icjia-i2i-v2...`
    - **Issue:** Fix any of the following:
  Element has insufficient color contrast of 4.75 (foreground color: #64748b, background color: #ffffff, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 7:1
    - **Selector:** `p`

##### Moderate Issues (2)

**1. Document should have one main landmark**
- **Rule ID:** landmark-one-main
- **Impact:** moderate
- **WCAG:** 
- **Description:** Ensure the document has a main landmark
- **Help URL:** https://dequeuniversity.com/rules/axe/4.11/landmark-one-main?application=playwright
- **Elements Affected:** 1
  - **Element 1:** `<html lang="en">`
    - **Issue:** Fix all of the following:
  Document does not have a main landmark
    - **Selector:** `html`

**2. All page content should be contained by landmarks**
- **Rule ID:** region
- **Impact:** moderate
- **WCAG:** 
- **Description:** Ensure all page content is contained by landmarks
- **Help URL:** https://dequeuniversity.com/rules/axe/4.11/region?application=playwright
- **Elements Affected:** 1
  - **Element 1:** `<div class="max-w-520px text-center">`
    - **Issue:** Fix any of the following:
  Some page content is not contained by landmarks
    - **Selector:** `.max-w-520px`

---

#### Tablet (768x1024)

**Violations Found:** 3
**Passed Tests:** 8

##### Serious Issues (1)

**1. Elements must meet enhanced color contrast ratio thresholds**
- **Rule ID:** color-contrast-enhanced
- **Impact:** serious
- **WCAG:** WCAG 2.1 Level AAA, wcag146
- **Description:** Ensure the contrast between foreground and background colors meets WCAG 2 AAA enhanced contrast ratio thresholds
- **Help URL:** https://dequeuniversity.com/rules/axe/4.11/color-contrast-enhanced?application=playwright
- **Elements Affected:** 1
  - **Element 1:** `<p class="mb-4 px-2 text-[#64748B] text-md">Cannot find module '/Volumes/satechi/webdev/icjia-i2i-v2...`
    - **Issue:** Fix any of the following:
  Element has insufficient color contrast of 4.75 (foreground color: #64748b, background color: #ffffff, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 7:1
    - **Selector:** `p`

##### Moderate Issues (2)

**1. Document should have one main landmark**
- **Rule ID:** landmark-one-main
- **Impact:** moderate
- **WCAG:** 
- **Description:** Ensure the document has a main landmark
- **Help URL:** https://dequeuniversity.com/rules/axe/4.11/landmark-one-main?application=playwright
- **Elements Affected:** 1
  - **Element 1:** `<html lang="en">`
    - **Issue:** Fix all of the following:
  Document does not have a main landmark
    - **Selector:** `html`

**2. All page content should be contained by landmarks**
- **Rule ID:** region
- **Impact:** moderate
- **WCAG:** 
- **Description:** Ensure all page content is contained by landmarks
- **Help URL:** https://dequeuniversity.com/rules/axe/4.11/region?application=playwright
- **Elements Affected:** 1
  - **Element 1:** `<div class="max-w-520px text-center">`
    - **Issue:** Fix any of the following:
  Some page content is not contained by landmarks
    - **Selector:** `.max-w-520px`

---

#### Mobile (375x667)

**Violations Found:** 3
**Passed Tests:** 8

##### Serious Issues (1)

**1. Elements must meet enhanced color contrast ratio thresholds**
- **Rule ID:** color-contrast-enhanced
- **Impact:** serious
- **WCAG:** WCAG 2.1 Level AAA, wcag146
- **Description:** Ensure the contrast between foreground and background colors meets WCAG 2 AAA enhanced contrast ratio thresholds
- **Help URL:** https://dequeuniversity.com/rules/axe/4.11/color-contrast-enhanced?application=playwright
- **Elements Affected:** 1
  - **Element 1:** `<p class="mb-4 px-2 text-[#64748B] text-md">Cannot find module '/Volumes/satechi/webdev/icjia-i2i-v2...`
    - **Issue:** Fix any of the following:
  Element has insufficient color contrast of 4.75 (foreground color: #64748b, background color: #ffffff, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 7:1
    - **Selector:** `p`

##### Moderate Issues (2)

**1. Document should have one main landmark**
- **Rule ID:** landmark-one-main
- **Impact:** moderate
- **WCAG:** 
- **Description:** Ensure the document has a main landmark
- **Help URL:** https://dequeuniversity.com/rules/axe/4.11/landmark-one-main?application=playwright
- **Elements Affected:** 1
  - **Element 1:** `<html lang="en">`
    - **Issue:** Fix all of the following:
  Document does not have a main landmark
    - **Selector:** `html`

**2. All page content should be contained by landmarks**
- **Rule ID:** region
- **Impact:** moderate
- **WCAG:** 
- **Description:** Ensure all page content is contained by landmarks
- **Help URL:** https://dequeuniversity.com/rules/axe/4.11/region?application=playwright
- **Elements Affected:** 1
  - **Element 1:** `<div class="max-w-520px text-center">`
    - **Issue:** Fix any of the following:
  Some page content is not contained by landmarks
    - **Selector:** `.max-w-520px`

---

### /biographies/demetri-alexakos

#### Desktop (1920x1080)

**Violations Found:** 3
**Passed Tests:** 8

##### Serious Issues (1)

**1. Elements must meet enhanced color contrast ratio thresholds**
- **Rule ID:** color-contrast-enhanced
- **Impact:** serious
- **WCAG:** WCAG 2.1 Level AAA, wcag146
- **Description:** Ensure the contrast between foreground and background colors meets WCAG 2 AAA enhanced contrast ratio thresholds
- **Help URL:** https://dequeuniversity.com/rules/axe/4.11/color-contrast-enhanced?application=playwright
- **Elements Affected:** 1
  - **Element 1:** `<p class="mb-4 px-2 text-[#64748B] text-md">Cannot find module '/Volumes/satechi/webdev/icjia-i2i-v2...`
    - **Issue:** Fix any of the following:
  Element has insufficient color contrast of 4.75 (foreground color: #64748b, background color: #ffffff, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 7:1
    - **Selector:** `p`

##### Moderate Issues (2)

**1. Document should have one main landmark**
- **Rule ID:** landmark-one-main
- **Impact:** moderate
- **WCAG:** 
- **Description:** Ensure the document has a main landmark
- **Help URL:** https://dequeuniversity.com/rules/axe/4.11/landmark-one-main?application=playwright
- **Elements Affected:** 1
  - **Element 1:** `<html lang="en">`
    - **Issue:** Fix all of the following:
  Document does not have a main landmark
    - **Selector:** `html`

**2. All page content should be contained by landmarks**
- **Rule ID:** region
- **Impact:** moderate
- **WCAG:** 
- **Description:** Ensure all page content is contained by landmarks
- **Help URL:** https://dequeuniversity.com/rules/axe/4.11/region?application=playwright
- **Elements Affected:** 1
  - **Element 1:** `<div class="max-w-520px text-center">`
    - **Issue:** Fix any of the following:
  Some page content is not contained by landmarks
    - **Selector:** `.max-w-520px`

---

#### Tablet (768x1024)

**Violations Found:** 3
**Passed Tests:** 8

##### Serious Issues (1)

**1. Elements must meet enhanced color contrast ratio thresholds**
- **Rule ID:** color-contrast-enhanced
- **Impact:** serious
- **WCAG:** WCAG 2.1 Level AAA, wcag146
- **Description:** Ensure the contrast between foreground and background colors meets WCAG 2 AAA enhanced contrast ratio thresholds
- **Help URL:** https://dequeuniversity.com/rules/axe/4.11/color-contrast-enhanced?application=playwright
- **Elements Affected:** 1
  - **Element 1:** `<p class="mb-4 px-2 text-[#64748B] text-md">Cannot find module '/Volumes/satechi/webdev/icjia-i2i-v2...`
    - **Issue:** Fix any of the following:
  Element has insufficient color contrast of 4.75 (foreground color: #64748b, background color: #ffffff, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 7:1
    - **Selector:** `p`

##### Moderate Issues (2)

**1. Document should have one main landmark**
- **Rule ID:** landmark-one-main
- **Impact:** moderate
- **WCAG:** 
- **Description:** Ensure the document has a main landmark
- **Help URL:** https://dequeuniversity.com/rules/axe/4.11/landmark-one-main?application=playwright
- **Elements Affected:** 1
  - **Element 1:** `<html lang="en">`
    - **Issue:** Fix all of the following:
  Document does not have a main landmark
    - **Selector:** `html`

**2. All page content should be contained by landmarks**
- **Rule ID:** region
- **Impact:** moderate
- **WCAG:** 
- **Description:** Ensure all page content is contained by landmarks
- **Help URL:** https://dequeuniversity.com/rules/axe/4.11/region?application=playwright
- **Elements Affected:** 1
  - **Element 1:** `<div class="max-w-520px text-center">`
    - **Issue:** Fix any of the following:
  Some page content is not contained by landmarks
    - **Selector:** `.max-w-520px`

---

#### Mobile (375x667)

**Violations Found:** 3
**Passed Tests:** 8

##### Serious Issues (1)

**1. Elements must meet enhanced color contrast ratio thresholds**
- **Rule ID:** color-contrast-enhanced
- **Impact:** serious
- **WCAG:** WCAG 2.1 Level AAA, wcag146
- **Description:** Ensure the contrast between foreground and background colors meets WCAG 2 AAA enhanced contrast ratio thresholds
- **Help URL:** https://dequeuniversity.com/rules/axe/4.11/color-contrast-enhanced?application=playwright
- **Elements Affected:** 1
  - **Element 1:** `<p class="mb-4 px-2 text-[#64748B] text-md">Cannot find module '/Volumes/satechi/webdev/icjia-i2i-v2...`
    - **Issue:** Fix any of the following:
  Element has insufficient color contrast of 4.75 (foreground color: #64748b, background color: #ffffff, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 7:1
    - **Selector:** `p`

##### Moderate Issues (2)

**1. Document should have one main landmark**
- **Rule ID:** landmark-one-main
- **Impact:** moderate
- **WCAG:** 
- **Description:** Ensure the document has a main landmark
- **Help URL:** https://dequeuniversity.com/rules/axe/4.11/landmark-one-main?application=playwright
- **Elements Affected:** 1
  - **Element 1:** `<html lang="en">`
    - **Issue:** Fix all of the following:
  Document does not have a main landmark
    - **Selector:** `html`

**2. All page content should be contained by landmarks**
- **Rule ID:** region
- **Impact:** moderate
- **WCAG:** 
- **Description:** Ensure all page content is contained by landmarks
- **Help URL:** https://dequeuniversity.com/rules/axe/4.11/region?application=playwright
- **Elements Affected:** 1
  - **Element 1:** `<div class="max-w-520px text-center">`
    - **Issue:** Fix any of the following:
  Some page content is not contained by landmarks
    - **Selector:** `.max-w-520px`

---

### /biographies/dr-tasha-williams

#### Desktop (1920x1080)

**Violations Found:** 3
**Passed Tests:** 8

##### Serious Issues (1)

**1. Elements must meet enhanced color contrast ratio thresholds**
- **Rule ID:** color-contrast-enhanced
- **Impact:** serious
- **WCAG:** WCAG 2.1 Level AAA, wcag146
- **Description:** Ensure the contrast between foreground and background colors meets WCAG 2 AAA enhanced contrast ratio thresholds
- **Help URL:** https://dequeuniversity.com/rules/axe/4.11/color-contrast-enhanced?application=playwright
- **Elements Affected:** 1
  - **Element 1:** `<p class="mb-4 px-2 text-[#64748B] text-md">Cannot find module '/Volumes/satechi/webdev/icjia-i2i-v2...`
    - **Issue:** Fix any of the following:
  Element has insufficient color contrast of 4.75 (foreground color: #64748b, background color: #ffffff, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 7:1
    - **Selector:** `p`

##### Moderate Issues (2)

**1. Document should have one main landmark**
- **Rule ID:** landmark-one-main
- **Impact:** moderate
- **WCAG:** 
- **Description:** Ensure the document has a main landmark
- **Help URL:** https://dequeuniversity.com/rules/axe/4.11/landmark-one-main?application=playwright
- **Elements Affected:** 1
  - **Element 1:** `<html lang="en">`
    - **Issue:** Fix all of the following:
  Document does not have a main landmark
    - **Selector:** `html`

**2. All page content should be contained by landmarks**
- **Rule ID:** region
- **Impact:** moderate
- **WCAG:** 
- **Description:** Ensure all page content is contained by landmarks
- **Help URL:** https://dequeuniversity.com/rules/axe/4.11/region?application=playwright
- **Elements Affected:** 1
  - **Element 1:** `<div class="max-w-520px text-center">`
    - **Issue:** Fix any of the following:
  Some page content is not contained by landmarks
    - **Selector:** `.max-w-520px`

---

#### Tablet (768x1024)

**Violations Found:** 3
**Passed Tests:** 8

##### Serious Issues (1)

**1. Elements must meet enhanced color contrast ratio thresholds**
- **Rule ID:** color-contrast-enhanced
- **Impact:** serious
- **WCAG:** WCAG 2.1 Level AAA, wcag146
- **Description:** Ensure the contrast between foreground and background colors meets WCAG 2 AAA enhanced contrast ratio thresholds
- **Help URL:** https://dequeuniversity.com/rules/axe/4.11/color-contrast-enhanced?application=playwright
- **Elements Affected:** 1
  - **Element 1:** `<p class="mb-4 px-2 text-[#64748B] text-md">Cannot find module '/Volumes/satechi/webdev/icjia-i2i-v2...`
    - **Issue:** Fix any of the following:
  Element has insufficient color contrast of 4.75 (foreground color: #64748b, background color: #ffffff, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 7:1
    - **Selector:** `p`

##### Moderate Issues (2)

**1. Document should have one main landmark**
- **Rule ID:** landmark-one-main
- **Impact:** moderate
- **WCAG:** 
- **Description:** Ensure the document has a main landmark
- **Help URL:** https://dequeuniversity.com/rules/axe/4.11/landmark-one-main?application=playwright
- **Elements Affected:** 1
  - **Element 1:** `<html lang="en">`
    - **Issue:** Fix all of the following:
  Document does not have a main landmark
    - **Selector:** `html`

**2. All page content should be contained by landmarks**
- **Rule ID:** region
- **Impact:** moderate
- **WCAG:** 
- **Description:** Ensure all page content is contained by landmarks
- **Help URL:** https://dequeuniversity.com/rules/axe/4.11/region?application=playwright
- **Elements Affected:** 1
  - **Element 1:** `<div class="max-w-520px text-center">`
    - **Issue:** Fix any of the following:
  Some page content is not contained by landmarks
    - **Selector:** `.max-w-520px`

---

#### Mobile (375x667)

**Violations Found:** 3
**Passed Tests:** 8

##### Serious Issues (1)

**1. Elements must meet enhanced color contrast ratio thresholds**
- **Rule ID:** color-contrast-enhanced
- **Impact:** serious
- **WCAG:** WCAG 2.1 Level AAA, wcag146
- **Description:** Ensure the contrast between foreground and background colors meets WCAG 2 AAA enhanced contrast ratio thresholds
- **Help URL:** https://dequeuniversity.com/rules/axe/4.11/color-contrast-enhanced?application=playwright
- **Elements Affected:** 1
  - **Element 1:** `<p class="mb-4 px-2 text-[#64748B] text-md">Cannot find module '/Volumes/satechi/webdev/icjia-i2i-v2...`
    - **Issue:** Fix any of the following:
  Element has insufficient color contrast of 4.75 (foreground color: #64748b, background color: #ffffff, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 7:1
    - **Selector:** `p`

##### Moderate Issues (2)

**1. Document should have one main landmark**
- **Rule ID:** landmark-one-main
- **Impact:** moderate
- **WCAG:** 
- **Description:** Ensure the document has a main landmark
- **Help URL:** https://dequeuniversity.com/rules/axe/4.11/landmark-one-main?application=playwright
- **Elements Affected:** 1
  - **Element 1:** `<html lang="en">`
    - **Issue:** Fix all of the following:
  Document does not have a main landmark
    - **Selector:** `html`

**2. All page content should be contained by landmarks**
- **Rule ID:** region
- **Impact:** moderate
- **WCAG:** 
- **Description:** Ensure all page content is contained by landmarks
- **Help URL:** https://dequeuniversity.com/rules/axe/4.11/region?application=playwright
- **Elements Affected:** 1
  - **Element 1:** `<div class="max-w-520px text-center">`
    - **Issue:** Fix any of the following:
  Some page content is not contained by landmarks
    - **Selector:** `.max-w-520px`

---

### /graduations/2023-i2i-graduation

#### Desktop (1920x1080)

**Violations Found:** 3
**Passed Tests:** 8

##### Serious Issues (1)

**1. Elements must meet enhanced color contrast ratio thresholds**
- **Rule ID:** color-contrast-enhanced
- **Impact:** serious
- **WCAG:** WCAG 2.1 Level AAA, wcag146
- **Description:** Ensure the contrast between foreground and background colors meets WCAG 2 AAA enhanced contrast ratio thresholds
- **Help URL:** https://dequeuniversity.com/rules/axe/4.11/color-contrast-enhanced?application=playwright
- **Elements Affected:** 1
  - **Element 1:** `<p class="mb-4 px-2 text-[#64748B] text-md">Cannot find module '/Volumes/satechi/webdev/icjia-i2i-v2...`
    - **Issue:** Fix any of the following:
  Element has insufficient color contrast of 4.75 (foreground color: #64748b, background color: #ffffff, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 7:1
    - **Selector:** `p`

##### Moderate Issues (2)

**1. Document should have one main landmark**
- **Rule ID:** landmark-one-main
- **Impact:** moderate
- **WCAG:** 
- **Description:** Ensure the document has a main landmark
- **Help URL:** https://dequeuniversity.com/rules/axe/4.11/landmark-one-main?application=playwright
- **Elements Affected:** 1
  - **Element 1:** `<html lang="en">`
    - **Issue:** Fix all of the following:
  Document does not have a main landmark
    - **Selector:** `html`

**2. All page content should be contained by landmarks**
- **Rule ID:** region
- **Impact:** moderate
- **WCAG:** 
- **Description:** Ensure all page content is contained by landmarks
- **Help URL:** https://dequeuniversity.com/rules/axe/4.11/region?application=playwright
- **Elements Affected:** 1
  - **Element 1:** `<div class="max-w-520px text-center">`
    - **Issue:** Fix any of the following:
  Some page content is not contained by landmarks
    - **Selector:** `.max-w-520px`

---

#### Tablet (768x1024)

**Violations Found:** 3
**Passed Tests:** 8

##### Serious Issues (1)

**1. Elements must meet enhanced color contrast ratio thresholds**
- **Rule ID:** color-contrast-enhanced
- **Impact:** serious
- **WCAG:** WCAG 2.1 Level AAA, wcag146
- **Description:** Ensure the contrast between foreground and background colors meets WCAG 2 AAA enhanced contrast ratio thresholds
- **Help URL:** https://dequeuniversity.com/rules/axe/4.11/color-contrast-enhanced?application=playwright
- **Elements Affected:** 1
  - **Element 1:** `<p class="mb-4 px-2 text-[#64748B] text-md">Cannot find module '/Volumes/satechi/webdev/icjia-i2i-v2...`
    - **Issue:** Fix any of the following:
  Element has insufficient color contrast of 4.75 (foreground color: #64748b, background color: #ffffff, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 7:1
    - **Selector:** `p`

##### Moderate Issues (2)

**1. Document should have one main landmark**
- **Rule ID:** landmark-one-main
- **Impact:** moderate
- **WCAG:** 
- **Description:** Ensure the document has a main landmark
- **Help URL:** https://dequeuniversity.com/rules/axe/4.11/landmark-one-main?application=playwright
- **Elements Affected:** 1
  - **Element 1:** `<html lang="en">`
    - **Issue:** Fix all of the following:
  Document does not have a main landmark
    - **Selector:** `html`

**2. All page content should be contained by landmarks**
- **Rule ID:** region
- **Impact:** moderate
- **WCAG:** 
- **Description:** Ensure all page content is contained by landmarks
- **Help URL:** https://dequeuniversity.com/rules/axe/4.11/region?application=playwright
- **Elements Affected:** 1
  - **Element 1:** `<div class="max-w-520px text-center">`
    - **Issue:** Fix any of the following:
  Some page content is not contained by landmarks
    - **Selector:** `.max-w-520px`

---

#### Mobile (375x667)

**Violations Found:** 3
**Passed Tests:** 8

##### Serious Issues (1)

**1. Elements must meet enhanced color contrast ratio thresholds**
- **Rule ID:** color-contrast-enhanced
- **Impact:** serious
- **WCAG:** WCAG 2.1 Level AAA, wcag146
- **Description:** Ensure the contrast between foreground and background colors meets WCAG 2 AAA enhanced contrast ratio thresholds
- **Help URL:** https://dequeuniversity.com/rules/axe/4.11/color-contrast-enhanced?application=playwright
- **Elements Affected:** 1
  - **Element 1:** `<p class="mb-4 px-2 text-[#64748B] text-md">Cannot find module '/Volumes/satechi/webdev/icjia-i2i-v2...`
    - **Issue:** Fix any of the following:
  Element has insufficient color contrast of 4.75 (foreground color: #64748b, background color: #ffffff, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 7:1
    - **Selector:** `p`

##### Moderate Issues (2)

**1. Document should have one main landmark**
- **Rule ID:** landmark-one-main
- **Impact:** moderate
- **WCAG:** 
- **Description:** Ensure the document has a main landmark
- **Help URL:** https://dequeuniversity.com/rules/axe/4.11/landmark-one-main?application=playwright
- **Elements Affected:** 1
  - **Element 1:** `<html lang="en">`
    - **Issue:** Fix all of the following:
  Document does not have a main landmark
    - **Selector:** `html`

**2. All page content should be contained by landmarks**
- **Rule ID:** region
- **Impact:** moderate
- **WCAG:** 
- **Description:** Ensure all page content is contained by landmarks
- **Help URL:** https://dequeuniversity.com/rules/axe/4.11/region?application=playwright
- **Elements Affected:** 1
  - **Element 1:** `<div class="max-w-520px text-center">`
    - **Issue:** Fix any of the following:
  Some page content is not contained by landmarks
    - **Selector:** `.max-w-520px`

---

### /announcements/i2i-team-growth

#### Desktop (1920x1080)

**Violations Found:** 3
**Passed Tests:** 8

##### Serious Issues (1)

**1. Elements must meet enhanced color contrast ratio thresholds**
- **Rule ID:** color-contrast-enhanced
- **Impact:** serious
- **WCAG:** WCAG 2.1 Level AAA, wcag146
- **Description:** Ensure the contrast between foreground and background colors meets WCAG 2 AAA enhanced contrast ratio thresholds
- **Help URL:** https://dequeuniversity.com/rules/axe/4.11/color-contrast-enhanced?application=playwright
- **Elements Affected:** 1
  - **Element 1:** `<p class="mb-4 px-2 text-[#64748B] text-md">Cannot find module '/Volumes/satechi/webdev/icjia-i2i-v2...`
    - **Issue:** Fix any of the following:
  Element has insufficient color contrast of 4.75 (foreground color: #64748b, background color: #ffffff, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 7:1
    - **Selector:** `p`

##### Moderate Issues (2)

**1. Document should have one main landmark**
- **Rule ID:** landmark-one-main
- **Impact:** moderate
- **WCAG:** 
- **Description:** Ensure the document has a main landmark
- **Help URL:** https://dequeuniversity.com/rules/axe/4.11/landmark-one-main?application=playwright
- **Elements Affected:** 1
  - **Element 1:** `<html lang="en">`
    - **Issue:** Fix all of the following:
  Document does not have a main landmark
    - **Selector:** `html`

**2. All page content should be contained by landmarks**
- **Rule ID:** region
- **Impact:** moderate
- **WCAG:** 
- **Description:** Ensure all page content is contained by landmarks
- **Help URL:** https://dequeuniversity.com/rules/axe/4.11/region?application=playwright
- **Elements Affected:** 1
  - **Element 1:** `<div class="max-w-520px text-center">`
    - **Issue:** Fix any of the following:
  Some page content is not contained by landmarks
    - **Selector:** `.max-w-520px`

---

#### Tablet (768x1024)

**Violations Found:** 3
**Passed Tests:** 8

##### Serious Issues (1)

**1. Elements must meet enhanced color contrast ratio thresholds**
- **Rule ID:** color-contrast-enhanced
- **Impact:** serious
- **WCAG:** WCAG 2.1 Level AAA, wcag146
- **Description:** Ensure the contrast between foreground and background colors meets WCAG 2 AAA enhanced contrast ratio thresholds
- **Help URL:** https://dequeuniversity.com/rules/axe/4.11/color-contrast-enhanced?application=playwright
- **Elements Affected:** 1
  - **Element 1:** `<p class="mb-4 px-2 text-[#64748B] text-md">Cannot find module '/Volumes/satechi/webdev/icjia-i2i-v2...`
    - **Issue:** Fix any of the following:
  Element has insufficient color contrast of 4.75 (foreground color: #64748b, background color: #ffffff, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 7:1
    - **Selector:** `p`

##### Moderate Issues (2)

**1. Document should have one main landmark**
- **Rule ID:** landmark-one-main
- **Impact:** moderate
- **WCAG:** 
- **Description:** Ensure the document has a main landmark
- **Help URL:** https://dequeuniversity.com/rules/axe/4.11/landmark-one-main?application=playwright
- **Elements Affected:** 1
  - **Element 1:** `<html lang="en">`
    - **Issue:** Fix all of the following:
  Document does not have a main landmark
    - **Selector:** `html`

**2. All page content should be contained by landmarks**
- **Rule ID:** region
- **Impact:** moderate
- **WCAG:** 
- **Description:** Ensure all page content is contained by landmarks
- **Help URL:** https://dequeuniversity.com/rules/axe/4.11/region?application=playwright
- **Elements Affected:** 1
  - **Element 1:** `<div class="max-w-520px text-center">`
    - **Issue:** Fix any of the following:
  Some page content is not contained by landmarks
    - **Selector:** `.max-w-520px`

---

#### Mobile (375x667)

**Violations Found:** 3
**Passed Tests:** 8

##### Serious Issues (1)

**1. Elements must meet enhanced color contrast ratio thresholds**
- **Rule ID:** color-contrast-enhanced
- **Impact:** serious
- **WCAG:** WCAG 2.1 Level AAA, wcag146
- **Description:** Ensure the contrast between foreground and background colors meets WCAG 2 AAA enhanced contrast ratio thresholds
- **Help URL:** https://dequeuniversity.com/rules/axe/4.11/color-contrast-enhanced?application=playwright
- **Elements Affected:** 1
  - **Element 1:** `<p class="mb-4 px-2 text-[#64748B] text-md">Cannot find module '/Volumes/satechi/webdev/icjia-i2i-v2...`
    - **Issue:** Fix any of the following:
  Element has insufficient color contrast of 4.75 (foreground color: #64748b, background color: #ffffff, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 7:1
    - **Selector:** `p`

##### Moderate Issues (2)

**1. Document should have one main landmark**
- **Rule ID:** landmark-one-main
- **Impact:** moderate
- **WCAG:** 
- **Description:** Ensure the document has a main landmark
- **Help URL:** https://dequeuniversity.com/rules/axe/4.11/landmark-one-main?application=playwright
- **Elements Affected:** 1
  - **Element 1:** `<html lang="en">`
    - **Issue:** Fix all of the following:
  Document does not have a main landmark
    - **Selector:** `html`

**2. All page content should be contained by landmarks**
- **Rule ID:** region
- **Impact:** moderate
- **WCAG:** 
- **Description:** Ensure all page content is contained by landmarks
- **Help URL:** https://dequeuniversity.com/rules/axe/4.11/region?application=playwright
- **Elements Affected:** 1
  - **Element 1:** `<div class="max-w-520px text-center">`
    - **Issue:** Fix any of the following:
  Some page content is not contained by landmarks
    - **Selector:** `.max-w-520px`

---

### /graduations

#### Desktop (1920x1080)

**Violations Found:** 3
**Passed Tests:** 8

##### Serious Issues (1)

**1. Elements must meet enhanced color contrast ratio thresholds**
- **Rule ID:** color-contrast-enhanced
- **Impact:** serious
- **WCAG:** WCAG 2.1 Level AAA, wcag146
- **Description:** Ensure the contrast between foreground and background colors meets WCAG 2 AAA enhanced contrast ratio thresholds
- **Help URL:** https://dequeuniversity.com/rules/axe/4.11/color-contrast-enhanced?application=playwright
- **Elements Affected:** 1
  - **Element 1:** `<p class="mb-4 px-2 text-[#64748B] text-md">Cannot find module '/Volumes/satechi/webdev/icjia-i2i-v2...`
    - **Issue:** Fix any of the following:
  Element has insufficient color contrast of 4.75 (foreground color: #64748b, background color: #ffffff, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 7:1
    - **Selector:** `p`

##### Moderate Issues (2)

**1. Document should have one main landmark**
- **Rule ID:** landmark-one-main
- **Impact:** moderate
- **WCAG:** 
- **Description:** Ensure the document has a main landmark
- **Help URL:** https://dequeuniversity.com/rules/axe/4.11/landmark-one-main?application=playwright
- **Elements Affected:** 1
  - **Element 1:** `<html lang="en">`
    - **Issue:** Fix all of the following:
  Document does not have a main landmark
    - **Selector:** `html`

**2. All page content should be contained by landmarks**
- **Rule ID:** region
- **Impact:** moderate
- **WCAG:** 
- **Description:** Ensure all page content is contained by landmarks
- **Help URL:** https://dequeuniversity.com/rules/axe/4.11/region?application=playwright
- **Elements Affected:** 1
  - **Element 1:** `<div class="max-w-520px text-center">`
    - **Issue:** Fix any of the following:
  Some page content is not contained by landmarks
    - **Selector:** `.max-w-520px`

---

#### Tablet (768x1024)

**Violations Found:** 3
**Passed Tests:** 8

##### Serious Issues (1)

**1. Elements must meet enhanced color contrast ratio thresholds**
- **Rule ID:** color-contrast-enhanced
- **Impact:** serious
- **WCAG:** WCAG 2.1 Level AAA, wcag146
- **Description:** Ensure the contrast between foreground and background colors meets WCAG 2 AAA enhanced contrast ratio thresholds
- **Help URL:** https://dequeuniversity.com/rules/axe/4.11/color-contrast-enhanced?application=playwright
- **Elements Affected:** 1
  - **Element 1:** `<p class="mb-4 px-2 text-[#64748B] text-md">Cannot find module '/Volumes/satechi/webdev/icjia-i2i-v2...`
    - **Issue:** Fix any of the following:
  Element has insufficient color contrast of 4.75 (foreground color: #64748b, background color: #ffffff, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 7:1
    - **Selector:** `p`

##### Moderate Issues (2)

**1. Document should have one main landmark**
- **Rule ID:** landmark-one-main
- **Impact:** moderate
- **WCAG:** 
- **Description:** Ensure the document has a main landmark
- **Help URL:** https://dequeuniversity.com/rules/axe/4.11/landmark-one-main?application=playwright
- **Elements Affected:** 1
  - **Element 1:** `<html lang="en">`
    - **Issue:** Fix all of the following:
  Document does not have a main landmark
    - **Selector:** `html`

**2. All page content should be contained by landmarks**
- **Rule ID:** region
- **Impact:** moderate
- **WCAG:** 
- **Description:** Ensure all page content is contained by landmarks
- **Help URL:** https://dequeuniversity.com/rules/axe/4.11/region?application=playwright
- **Elements Affected:** 1
  - **Element 1:** `<div class="max-w-520px text-center">`
    - **Issue:** Fix any of the following:
  Some page content is not contained by landmarks
    - **Selector:** `.max-w-520px`

---

#### Mobile (375x667)

**Violations Found:** 3
**Passed Tests:** 8

##### Serious Issues (1)

**1. Elements must meet enhanced color contrast ratio thresholds**
- **Rule ID:** color-contrast-enhanced
- **Impact:** serious
- **WCAG:** WCAG 2.1 Level AAA, wcag146
- **Description:** Ensure the contrast between foreground and background colors meets WCAG 2 AAA enhanced contrast ratio thresholds
- **Help URL:** https://dequeuniversity.com/rules/axe/4.11/color-contrast-enhanced?application=playwright
- **Elements Affected:** 1
  - **Element 1:** `<p class="mb-4 px-2 text-[#64748B] text-md">Cannot find module '/Volumes/satechi/webdev/icjia-i2i-v2...`
    - **Issue:** Fix any of the following:
  Element has insufficient color contrast of 4.75 (foreground color: #64748b, background color: #ffffff, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 7:1
    - **Selector:** `p`

##### Moderate Issues (2)

**1. Document should have one main landmark**
- **Rule ID:** landmark-one-main
- **Impact:** moderate
- **WCAG:** 
- **Description:** Ensure the document has a main landmark
- **Help URL:** https://dequeuniversity.com/rules/axe/4.11/landmark-one-main?application=playwright
- **Elements Affected:** 1
  - **Element 1:** `<html lang="en">`
    - **Issue:** Fix all of the following:
  Document does not have a main landmark
    - **Selector:** `html`

**2. All page content should be contained by landmarks**
- **Rule ID:** region
- **Impact:** moderate
- **WCAG:** 
- **Description:** Ensure all page content is contained by landmarks
- **Help URL:** https://dequeuniversity.com/rules/axe/4.11/region?application=playwright
- **Elements Affected:** 1
  - **Element 1:** `<div class="max-w-520px text-center">`
    - **Issue:** Fix any of the following:
  Some page content is not contained by landmarks
    - **Selector:** `.max-w-520px`

---

### /program-overview

#### Desktop (1920x1080)

**Violations Found:** 3
**Passed Tests:** 8

##### Serious Issues (1)

**1. Elements must meet enhanced color contrast ratio thresholds**
- **Rule ID:** color-contrast-enhanced
- **Impact:** serious
- **WCAG:** WCAG 2.1 Level AAA, wcag146
- **Description:** Ensure the contrast between foreground and background colors meets WCAG 2 AAA enhanced contrast ratio thresholds
- **Help URL:** https://dequeuniversity.com/rules/axe/4.11/color-contrast-enhanced?application=playwright
- **Elements Affected:** 1
  - **Element 1:** `<p class="mb-4 px-2 text-[#64748B] text-md">Cannot find module '/Volumes/satechi/webdev/icjia-i2i-v2...`
    - **Issue:** Fix any of the following:
  Element has insufficient color contrast of 4.75 (foreground color: #64748b, background color: #ffffff, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 7:1
    - **Selector:** `p`

##### Moderate Issues (2)

**1. Document should have one main landmark**
- **Rule ID:** landmark-one-main
- **Impact:** moderate
- **WCAG:** 
- **Description:** Ensure the document has a main landmark
- **Help URL:** https://dequeuniversity.com/rules/axe/4.11/landmark-one-main?application=playwright
- **Elements Affected:** 1
  - **Element 1:** `<html lang="en">`
    - **Issue:** Fix all of the following:
  Document does not have a main landmark
    - **Selector:** `html`

**2. All page content should be contained by landmarks**
- **Rule ID:** region
- **Impact:** moderate
- **WCAG:** 
- **Description:** Ensure all page content is contained by landmarks
- **Help URL:** https://dequeuniversity.com/rules/axe/4.11/region?application=playwright
- **Elements Affected:** 1
  - **Element 1:** `<div class="max-w-520px text-center">`
    - **Issue:** Fix any of the following:
  Some page content is not contained by landmarks
    - **Selector:** `.max-w-520px`

---

#### Tablet (768x1024)

**Violations Found:** 3
**Passed Tests:** 8

##### Serious Issues (1)

**1. Elements must meet enhanced color contrast ratio thresholds**
- **Rule ID:** color-contrast-enhanced
- **Impact:** serious
- **WCAG:** WCAG 2.1 Level AAA, wcag146
- **Description:** Ensure the contrast between foreground and background colors meets WCAG 2 AAA enhanced contrast ratio thresholds
- **Help URL:** https://dequeuniversity.com/rules/axe/4.11/color-contrast-enhanced?application=playwright
- **Elements Affected:** 1
  - **Element 1:** `<p class="mb-4 px-2 text-[#64748B] text-md">Cannot find module '/Volumes/satechi/webdev/icjia-i2i-v2...`
    - **Issue:** Fix any of the following:
  Element has insufficient color contrast of 4.75 (foreground color: #64748b, background color: #ffffff, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 7:1
    - **Selector:** `p`

##### Moderate Issues (2)

**1. Document should have one main landmark**
- **Rule ID:** landmark-one-main
- **Impact:** moderate
- **WCAG:** 
- **Description:** Ensure the document has a main landmark
- **Help URL:** https://dequeuniversity.com/rules/axe/4.11/landmark-one-main?application=playwright
- **Elements Affected:** 1
  - **Element 1:** `<html lang="en">`
    - **Issue:** Fix all of the following:
  Document does not have a main landmark
    - **Selector:** `html`

**2. All page content should be contained by landmarks**
- **Rule ID:** region
- **Impact:** moderate
- **WCAG:** 
- **Description:** Ensure all page content is contained by landmarks
- **Help URL:** https://dequeuniversity.com/rules/axe/4.11/region?application=playwright
- **Elements Affected:** 1
  - **Element 1:** `<div class="max-w-520px text-center">`
    - **Issue:** Fix any of the following:
  Some page content is not contained by landmarks
    - **Selector:** `.max-w-520px`

---

#### Mobile (375x667)

**Violations Found:** 3
**Passed Tests:** 8

##### Serious Issues (1)

**1. Elements must meet enhanced color contrast ratio thresholds**
- **Rule ID:** color-contrast-enhanced
- **Impact:** serious
- **WCAG:** WCAG 2.1 Level AAA, wcag146
- **Description:** Ensure the contrast between foreground and background colors meets WCAG 2 AAA enhanced contrast ratio thresholds
- **Help URL:** https://dequeuniversity.com/rules/axe/4.11/color-contrast-enhanced?application=playwright
- **Elements Affected:** 1
  - **Element 1:** `<p class="mb-4 px-2 text-[#64748B] text-md">Cannot find module '/Volumes/satechi/webdev/icjia-i2i-v2...`
    - **Issue:** Fix any of the following:
  Element has insufficient color contrast of 4.75 (foreground color: #64748b, background color: #ffffff, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 7:1
    - **Selector:** `p`

##### Moderate Issues (2)

**1. Document should have one main landmark**
- **Rule ID:** landmark-one-main
- **Impact:** moderate
- **WCAG:** 
- **Description:** Ensure the document has a main landmark
- **Help URL:** https://dequeuniversity.com/rules/axe/4.11/landmark-one-main?application=playwright
- **Elements Affected:** 1
  - **Element 1:** `<html lang="en">`
    - **Issue:** Fix all of the following:
  Document does not have a main landmark
    - **Selector:** `html`

**2. All page content should be contained by landmarks**
- **Rule ID:** region
- **Impact:** moderate
- **WCAG:** 
- **Description:** Ensure all page content is contained by landmarks
- **Help URL:** https://dequeuniversity.com/rules/axe/4.11/region?application=playwright
- **Elements Affected:** 1
  - **Element 1:** `<div class="max-w-520px text-center">`
    - **Issue:** Fix any of the following:
  Some page content is not contained by landmarks
    - **Selector:** `.max-w-520px`

---

### /search

#### Desktop (1920x1080)

**Violations Found:** 3
**Passed Tests:** 8

##### Serious Issues (1)

**1. Elements must meet enhanced color contrast ratio thresholds**
- **Rule ID:** color-contrast-enhanced
- **Impact:** serious
- **WCAG:** WCAG 2.1 Level AAA, wcag146
- **Description:** Ensure the contrast between foreground and background colors meets WCAG 2 AAA enhanced contrast ratio thresholds
- **Help URL:** https://dequeuniversity.com/rules/axe/4.11/color-contrast-enhanced?application=playwright
- **Elements Affected:** 1
  - **Element 1:** `<p class="mb-4 px-2 text-[#64748B] text-md">Cannot find module '/Volumes/satechi/webdev/icjia-i2i-v2...`
    - **Issue:** Fix any of the following:
  Element has insufficient color contrast of 4.75 (foreground color: #64748b, background color: #ffffff, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 7:1
    - **Selector:** `p`

##### Moderate Issues (2)

**1. Document should have one main landmark**
- **Rule ID:** landmark-one-main
- **Impact:** moderate
- **WCAG:** 
- **Description:** Ensure the document has a main landmark
- **Help URL:** https://dequeuniversity.com/rules/axe/4.11/landmark-one-main?application=playwright
- **Elements Affected:** 1
  - **Element 1:** `<html lang="en">`
    - **Issue:** Fix all of the following:
  Document does not have a main landmark
    - **Selector:** `html`

**2. All page content should be contained by landmarks**
- **Rule ID:** region
- **Impact:** moderate
- **WCAG:** 
- **Description:** Ensure all page content is contained by landmarks
- **Help URL:** https://dequeuniversity.com/rules/axe/4.11/region?application=playwright
- **Elements Affected:** 1
  - **Element 1:** `<div class="max-w-520px text-center">`
    - **Issue:** Fix any of the following:
  Some page content is not contained by landmarks
    - **Selector:** `.max-w-520px`

---

#### Tablet (768x1024)

**Violations Found:** 3
**Passed Tests:** 8

##### Serious Issues (1)

**1. Elements must meet enhanced color contrast ratio thresholds**
- **Rule ID:** color-contrast-enhanced
- **Impact:** serious
- **WCAG:** WCAG 2.1 Level AAA, wcag146
- **Description:** Ensure the contrast between foreground and background colors meets WCAG 2 AAA enhanced contrast ratio thresholds
- **Help URL:** https://dequeuniversity.com/rules/axe/4.11/color-contrast-enhanced?application=playwright
- **Elements Affected:** 1
  - **Element 1:** `<p class="mb-4 px-2 text-[#64748B] text-md">Cannot find module '/Volumes/satechi/webdev/icjia-i2i-v2...`
    - **Issue:** Fix any of the following:
  Element has insufficient color contrast of 4.75 (foreground color: #64748b, background color: #ffffff, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 7:1
    - **Selector:** `p`

##### Moderate Issues (2)

**1. Document should have one main landmark**
- **Rule ID:** landmark-one-main
- **Impact:** moderate
- **WCAG:** 
- **Description:** Ensure the document has a main landmark
- **Help URL:** https://dequeuniversity.com/rules/axe/4.11/landmark-one-main?application=playwright
- **Elements Affected:** 1
  - **Element 1:** `<html lang="en">`
    - **Issue:** Fix all of the following:
  Document does not have a main landmark
    - **Selector:** `html`

**2. All page content should be contained by landmarks**
- **Rule ID:** region
- **Impact:** moderate
- **WCAG:** 
- **Description:** Ensure all page content is contained by landmarks
- **Help URL:** https://dequeuniversity.com/rules/axe/4.11/region?application=playwright
- **Elements Affected:** 1
  - **Element 1:** `<div class="max-w-520px text-center">`
    - **Issue:** Fix any of the following:
  Some page content is not contained by landmarks
    - **Selector:** `.max-w-520px`

---

#### Mobile (375x667)

**Violations Found:** 3
**Passed Tests:** 8

##### Serious Issues (1)

**1. Elements must meet enhanced color contrast ratio thresholds**
- **Rule ID:** color-contrast-enhanced
- **Impact:** serious
- **WCAG:** WCAG 2.1 Level AAA, wcag146
- **Description:** Ensure the contrast between foreground and background colors meets WCAG 2 AAA enhanced contrast ratio thresholds
- **Help URL:** https://dequeuniversity.com/rules/axe/4.11/color-contrast-enhanced?application=playwright
- **Elements Affected:** 1
  - **Element 1:** `<p class="mb-4 px-2 text-[#64748B] text-md">Cannot find module '/Volumes/satechi/webdev/icjia-i2i-v2...`
    - **Issue:** Fix any of the following:
  Element has insufficient color contrast of 4.75 (foreground color: #64748b, background color: #ffffff, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 7:1
    - **Selector:** `p`

##### Moderate Issues (2)

**1. Document should have one main landmark**
- **Rule ID:** landmark-one-main
- **Impact:** moderate
- **WCAG:** 
- **Description:** Ensure the document has a main landmark
- **Help URL:** https://dequeuniversity.com/rules/axe/4.11/landmark-one-main?application=playwright
- **Elements Affected:** 1
  - **Element 1:** `<html lang="en">`
    - **Issue:** Fix all of the following:
  Document does not have a main landmark
    - **Selector:** `html`

**2. All page content should be contained by landmarks**
- **Rule ID:** region
- **Impact:** moderate
- **WCAG:** 
- **Description:** Ensure all page content is contained by landmarks
- **Help URL:** https://dequeuniversity.com/rules/axe/4.11/region?application=playwright
- **Elements Affected:** 1
  - **Element 1:** `<div class="max-w-520px text-center">`
    - **Issue:** Fix any of the following:
  Some page content is not contained by landmarks
    - **Selector:** `.max-w-520px`

---

### /translate

#### Desktop (1920x1080)

**Violations Found:** 3
**Passed Tests:** 8

##### Serious Issues (1)

**1. Elements must meet enhanced color contrast ratio thresholds**
- **Rule ID:** color-contrast-enhanced
- **Impact:** serious
- **WCAG:** WCAG 2.1 Level AAA, wcag146
- **Description:** Ensure the contrast between foreground and background colors meets WCAG 2 AAA enhanced contrast ratio thresholds
- **Help URL:** https://dequeuniversity.com/rules/axe/4.11/color-contrast-enhanced?application=playwright
- **Elements Affected:** 1
  - **Element 1:** `<p class="mb-4 px-2 text-[#64748B] text-md">Cannot find module '/Volumes/satechi/webdev/icjia-i2i-v2...`
    - **Issue:** Fix any of the following:
  Element has insufficient color contrast of 4.75 (foreground color: #64748b, background color: #ffffff, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 7:1
    - **Selector:** `p`

##### Moderate Issues (2)

**1. Document should have one main landmark**
- **Rule ID:** landmark-one-main
- **Impact:** moderate
- **WCAG:** 
- **Description:** Ensure the document has a main landmark
- **Help URL:** https://dequeuniversity.com/rules/axe/4.11/landmark-one-main?application=playwright
- **Elements Affected:** 1
  - **Element 1:** `<html lang="en">`
    - **Issue:** Fix all of the following:
  Document does not have a main landmark
    - **Selector:** `html`

**2. All page content should be contained by landmarks**
- **Rule ID:** region
- **Impact:** moderate
- **WCAG:** 
- **Description:** Ensure all page content is contained by landmarks
- **Help URL:** https://dequeuniversity.com/rules/axe/4.11/region?application=playwright
- **Elements Affected:** 1
  - **Element 1:** `<div class="max-w-520px text-center">`
    - **Issue:** Fix any of the following:
  Some page content is not contained by landmarks
    - **Selector:** `.max-w-520px`

---

#### Tablet (768x1024)

**Violations Found:** 3
**Passed Tests:** 8

##### Serious Issues (1)

**1. Elements must meet enhanced color contrast ratio thresholds**
- **Rule ID:** color-contrast-enhanced
- **Impact:** serious
- **WCAG:** WCAG 2.1 Level AAA, wcag146
- **Description:** Ensure the contrast between foreground and background colors meets WCAG 2 AAA enhanced contrast ratio thresholds
- **Help URL:** https://dequeuniversity.com/rules/axe/4.11/color-contrast-enhanced?application=playwright
- **Elements Affected:** 1
  - **Element 1:** `<p class="mb-4 px-2 text-[#64748B] text-md">Cannot find module '/Volumes/satechi/webdev/icjia-i2i-v2...`
    - **Issue:** Fix any of the following:
  Element has insufficient color contrast of 4.75 (foreground color: #64748b, background color: #ffffff, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 7:1
    - **Selector:** `p`

##### Moderate Issues (2)

**1. Document should have one main landmark**
- **Rule ID:** landmark-one-main
- **Impact:** moderate
- **WCAG:** 
- **Description:** Ensure the document has a main landmark
- **Help URL:** https://dequeuniversity.com/rules/axe/4.11/landmark-one-main?application=playwright
- **Elements Affected:** 1
  - **Element 1:** `<html lang="en">`
    - **Issue:** Fix all of the following:
  Document does not have a main landmark
    - **Selector:** `html`

**2. All page content should be contained by landmarks**
- **Rule ID:** region
- **Impact:** moderate
- **WCAG:** 
- **Description:** Ensure all page content is contained by landmarks
- **Help URL:** https://dequeuniversity.com/rules/axe/4.11/region?application=playwright
- **Elements Affected:** 1
  - **Element 1:** `<div class="max-w-520px text-center">`
    - **Issue:** Fix any of the following:
  Some page content is not contained by landmarks
    - **Selector:** `.max-w-520px`

---

#### Mobile (375x667)

**Violations Found:** 3
**Passed Tests:** 8

##### Serious Issues (1)

**1. Elements must meet enhanced color contrast ratio thresholds**
- **Rule ID:** color-contrast-enhanced
- **Impact:** serious
- **WCAG:** WCAG 2.1 Level AAA, wcag146
- **Description:** Ensure the contrast between foreground and background colors meets WCAG 2 AAA enhanced contrast ratio thresholds
- **Help URL:** https://dequeuniversity.com/rules/axe/4.11/color-contrast-enhanced?application=playwright
- **Elements Affected:** 1
  - **Element 1:** `<p class="mb-4 px-2 text-[#64748B] text-md">Cannot find module '/Volumes/satechi/webdev/icjia-i2i-v2...`
    - **Issue:** Fix any of the following:
  Element has insufficient color contrast of 4.75 (foreground color: #64748b, background color: #ffffff, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 7:1
    - **Selector:** `p`

##### Moderate Issues (2)

**1. Document should have one main landmark**
- **Rule ID:** landmark-one-main
- **Impact:** moderate
- **WCAG:** 
- **Description:** Ensure the document has a main landmark
- **Help URL:** https://dequeuniversity.com/rules/axe/4.11/landmark-one-main?application=playwright
- **Elements Affected:** 1
  - **Element 1:** `<html lang="en">`
    - **Issue:** Fix all of the following:
  Document does not have a main landmark
    - **Selector:** `html`

**2. All page content should be contained by landmarks**
- **Rule ID:** region
- **Impact:** moderate
- **WCAG:** 
- **Description:** Ensure all page content is contained by landmarks
- **Help URL:** https://dequeuniversity.com/rules/axe/4.11/region?application=playwright
- **Elements Affected:** 1
  - **Element 1:** `<div class="max-w-520px text-center">`
    - **Issue:** Fix any of the following:
  Some page content is not contained by landmarks
    - **Selector:** `.max-w-520px`

---

### /contact

#### Desktop (1920x1080)

**Violations Found:** 3
**Passed Tests:** 8

##### Serious Issues (1)

**1. Elements must meet enhanced color contrast ratio thresholds**
- **Rule ID:** color-contrast-enhanced
- **Impact:** serious
- **WCAG:** WCAG 2.1 Level AAA, wcag146
- **Description:** Ensure the contrast between foreground and background colors meets WCAG 2 AAA enhanced contrast ratio thresholds
- **Help URL:** https://dequeuniversity.com/rules/axe/4.11/color-contrast-enhanced?application=playwright
- **Elements Affected:** 1
  - **Element 1:** `<p class="mb-4 px-2 text-[#64748B] text-md">Cannot find module '/Volumes/satechi/webdev/icjia-i2i-v2...`
    - **Issue:** Fix any of the following:
  Element has insufficient color contrast of 4.75 (foreground color: #64748b, background color: #ffffff, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 7:1
    - **Selector:** `p`

##### Moderate Issues (2)

**1. Document should have one main landmark**
- **Rule ID:** landmark-one-main
- **Impact:** moderate
- **WCAG:** 
- **Description:** Ensure the document has a main landmark
- **Help URL:** https://dequeuniversity.com/rules/axe/4.11/landmark-one-main?application=playwright
- **Elements Affected:** 1
  - **Element 1:** `<html lang="en">`
    - **Issue:** Fix all of the following:
  Document does not have a main landmark
    - **Selector:** `html`

**2. All page content should be contained by landmarks**
- **Rule ID:** region
- **Impact:** moderate
- **WCAG:** 
- **Description:** Ensure all page content is contained by landmarks
- **Help URL:** https://dequeuniversity.com/rules/axe/4.11/region?application=playwright
- **Elements Affected:** 1
  - **Element 1:** `<div class="max-w-520px text-center">`
    - **Issue:** Fix any of the following:
  Some page content is not contained by landmarks
    - **Selector:** `.max-w-520px`

---

#### Tablet (768x1024)

**Violations Found:** 3
**Passed Tests:** 8

##### Serious Issues (1)

**1. Elements must meet enhanced color contrast ratio thresholds**
- **Rule ID:** color-contrast-enhanced
- **Impact:** serious
- **WCAG:** WCAG 2.1 Level AAA, wcag146
- **Description:** Ensure the contrast between foreground and background colors meets WCAG 2 AAA enhanced contrast ratio thresholds
- **Help URL:** https://dequeuniversity.com/rules/axe/4.11/color-contrast-enhanced?application=playwright
- **Elements Affected:** 1
  - **Element 1:** `<p class="mb-4 px-2 text-[#64748B] text-md">Cannot find module '/Volumes/satechi/webdev/icjia-i2i-v2...`
    - **Issue:** Fix any of the following:
  Element has insufficient color contrast of 4.75 (foreground color: #64748b, background color: #ffffff, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 7:1
    - **Selector:** `p`

##### Moderate Issues (2)

**1. Document should have one main landmark**
- **Rule ID:** landmark-one-main
- **Impact:** moderate
- **WCAG:** 
- **Description:** Ensure the document has a main landmark
- **Help URL:** https://dequeuniversity.com/rules/axe/4.11/landmark-one-main?application=playwright
- **Elements Affected:** 1
  - **Element 1:** `<html lang="en">`
    - **Issue:** Fix all of the following:
  Document does not have a main landmark
    - **Selector:** `html`

**2. All page content should be contained by landmarks**
- **Rule ID:** region
- **Impact:** moderate
- **WCAG:** 
- **Description:** Ensure all page content is contained by landmarks
- **Help URL:** https://dequeuniversity.com/rules/axe/4.11/region?application=playwright
- **Elements Affected:** 1
  - **Element 1:** `<div class="max-w-520px text-center">`
    - **Issue:** Fix any of the following:
  Some page content is not contained by landmarks
    - **Selector:** `.max-w-520px`

---

#### Mobile (375x667)

**Violations Found:** 3
**Passed Tests:** 8

##### Serious Issues (1)

**1. Elements must meet enhanced color contrast ratio thresholds**
- **Rule ID:** color-contrast-enhanced
- **Impact:** serious
- **WCAG:** WCAG 2.1 Level AAA, wcag146
- **Description:** Ensure the contrast between foreground and background colors meets WCAG 2 AAA enhanced contrast ratio thresholds
- **Help URL:** https://dequeuniversity.com/rules/axe/4.11/color-contrast-enhanced?application=playwright
- **Elements Affected:** 1
  - **Element 1:** `<p class="mb-4 px-2 text-[#64748B] text-md">Cannot find module '/Volumes/satechi/webdev/icjia-i2i-v2...`
    - **Issue:** Fix any of the following:
  Element has insufficient color contrast of 4.75 (foreground color: #64748b, background color: #ffffff, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 7:1
    - **Selector:** `p`

##### Moderate Issues (2)

**1. Document should have one main landmark**
- **Rule ID:** landmark-one-main
- **Impact:** moderate
- **WCAG:** 
- **Description:** Ensure the document has a main landmark
- **Help URL:** https://dequeuniversity.com/rules/axe/4.11/landmark-one-main?application=playwright
- **Elements Affected:** 1
  - **Element 1:** `<html lang="en">`
    - **Issue:** Fix all of the following:
  Document does not have a main landmark
    - **Selector:** `html`

**2. All page content should be contained by landmarks**
- **Rule ID:** region
- **Impact:** moderate
- **WCAG:** 
- **Description:** Ensure all page content is contained by landmarks
- **Help URL:** https://dequeuniversity.com/rules/axe/4.11/region?application=playwright
- **Elements Affected:** 1
  - **Element 1:** `<div class="max-w-520px text-center">`
    - **Issue:** Fix any of the following:
  Some page content is not contained by landmarks
    - **Selector:** `.max-w-520px`

---

### /biographies

#### Desktop (1920x1080)

**Violations Found:** 3
**Passed Tests:** 8

##### Serious Issues (1)

**1. Elements must meet enhanced color contrast ratio thresholds**
- **Rule ID:** color-contrast-enhanced
- **Impact:** serious
- **WCAG:** WCAG 2.1 Level AAA, wcag146
- **Description:** Ensure the contrast between foreground and background colors meets WCAG 2 AAA enhanced contrast ratio thresholds
- **Help URL:** https://dequeuniversity.com/rules/axe/4.11/color-contrast-enhanced?application=playwright
- **Elements Affected:** 1
  - **Element 1:** `<p class="mb-4 px-2 text-[#64748B] text-md">Cannot find module '/Volumes/satechi/webdev/icjia-i2i-v2...`
    - **Issue:** Fix any of the following:
  Element has insufficient color contrast of 4.75 (foreground color: #64748b, background color: #ffffff, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 7:1
    - **Selector:** `p`

##### Moderate Issues (2)

**1. Document should have one main landmark**
- **Rule ID:** landmark-one-main
- **Impact:** moderate
- **WCAG:** 
- **Description:** Ensure the document has a main landmark
- **Help URL:** https://dequeuniversity.com/rules/axe/4.11/landmark-one-main?application=playwright
- **Elements Affected:** 1
  - **Element 1:** `<html lang="en">`
    - **Issue:** Fix all of the following:
  Document does not have a main landmark
    - **Selector:** `html`

**2. All page content should be contained by landmarks**
- **Rule ID:** region
- **Impact:** moderate
- **WCAG:** 
- **Description:** Ensure all page content is contained by landmarks
- **Help URL:** https://dequeuniversity.com/rules/axe/4.11/region?application=playwright
- **Elements Affected:** 1
  - **Element 1:** `<div class="max-w-520px text-center">`
    - **Issue:** Fix any of the following:
  Some page content is not contained by landmarks
    - **Selector:** `.max-w-520px`

---

#### Tablet (768x1024)

**Violations Found:** 3
**Passed Tests:** 8

##### Serious Issues (1)

**1. Elements must meet enhanced color contrast ratio thresholds**
- **Rule ID:** color-contrast-enhanced
- **Impact:** serious
- **WCAG:** WCAG 2.1 Level AAA, wcag146
- **Description:** Ensure the contrast between foreground and background colors meets WCAG 2 AAA enhanced contrast ratio thresholds
- **Help URL:** https://dequeuniversity.com/rules/axe/4.11/color-contrast-enhanced?application=playwright
- **Elements Affected:** 1
  - **Element 1:** `<p class="mb-4 px-2 text-[#64748B] text-md">Cannot find module '/Volumes/satechi/webdev/icjia-i2i-v2...`
    - **Issue:** Fix any of the following:
  Element has insufficient color contrast of 4.75 (foreground color: #64748b, background color: #ffffff, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 7:1
    - **Selector:** `p`

##### Moderate Issues (2)

**1. Document should have one main landmark**
- **Rule ID:** landmark-one-main
- **Impact:** moderate
- **WCAG:** 
- **Description:** Ensure the document has a main landmark
- **Help URL:** https://dequeuniversity.com/rules/axe/4.11/landmark-one-main?application=playwright
- **Elements Affected:** 1
  - **Element 1:** `<html lang="en">`
    - **Issue:** Fix all of the following:
  Document does not have a main landmark
    - **Selector:** `html`

**2. All page content should be contained by landmarks**
- **Rule ID:** region
- **Impact:** moderate
- **WCAG:** 
- **Description:** Ensure all page content is contained by landmarks
- **Help URL:** https://dequeuniversity.com/rules/axe/4.11/region?application=playwright
- **Elements Affected:** 1
  - **Element 1:** `<div class="max-w-520px text-center">`
    - **Issue:** Fix any of the following:
  Some page content is not contained by landmarks
    - **Selector:** `.max-w-520px`

---

#### Mobile (375x667)

**Violations Found:** 3
**Passed Tests:** 8

##### Serious Issues (1)

**1. Elements must meet enhanced color contrast ratio thresholds**
- **Rule ID:** color-contrast-enhanced
- **Impact:** serious
- **WCAG:** WCAG 2.1 Level AAA, wcag146
- **Description:** Ensure the contrast between foreground and background colors meets WCAG 2 AAA enhanced contrast ratio thresholds
- **Help URL:** https://dequeuniversity.com/rules/axe/4.11/color-contrast-enhanced?application=playwright
- **Elements Affected:** 1
  - **Element 1:** `<p class="mb-4 px-2 text-[#64748B] text-md">Cannot find module '/Volumes/satechi/webdev/icjia-i2i-v2...`
    - **Issue:** Fix any of the following:
  Element has insufficient color contrast of 4.75 (foreground color: #64748b, background color: #ffffff, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 7:1
    - **Selector:** `p`

##### Moderate Issues (2)

**1. Document should have one main landmark**
- **Rule ID:** landmark-one-main
- **Impact:** moderate
- **WCAG:** 
- **Description:** Ensure the document has a main landmark
- **Help URL:** https://dequeuniversity.com/rules/axe/4.11/landmark-one-main?application=playwright
- **Elements Affected:** 1
  - **Element 1:** `<html lang="en">`
    - **Issue:** Fix all of the following:
  Document does not have a main landmark
    - **Selector:** `html`

**2. All page content should be contained by landmarks**
- **Rule ID:** region
- **Impact:** moderate
- **WCAG:** 
- **Description:** Ensure all page content is contained by landmarks
- **Help URL:** https://dequeuniversity.com/rules/axe/4.11/region?application=playwright
- **Elements Affected:** 1
  - **Element 1:** `<div class="max-w-520px text-center">`
    - **Issue:** Fix any of the following:
  Some page content is not contained by landmarks
    - **Selector:** `.max-w-520px`

---

### /announcements

#### Desktop (1920x1080)

**Violations Found:** 3
**Passed Tests:** 8

##### Serious Issues (1)

**1. Elements must meet enhanced color contrast ratio thresholds**
- **Rule ID:** color-contrast-enhanced
- **Impact:** serious
- **WCAG:** WCAG 2.1 Level AAA, wcag146
- **Description:** Ensure the contrast between foreground and background colors meets WCAG 2 AAA enhanced contrast ratio thresholds
- **Help URL:** https://dequeuniversity.com/rules/axe/4.11/color-contrast-enhanced?application=playwright
- **Elements Affected:** 1
  - **Element 1:** `<p class="mb-4 px-2 text-[#64748B] text-md">Cannot find module '/Volumes/satechi/webdev/icjia-i2i-v2...`
    - **Issue:** Fix any of the following:
  Element has insufficient color contrast of 4.75 (foreground color: #64748b, background color: #ffffff, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 7:1
    - **Selector:** `p`

##### Moderate Issues (2)

**1. Document should have one main landmark**
- **Rule ID:** landmark-one-main
- **Impact:** moderate
- **WCAG:** 
- **Description:** Ensure the document has a main landmark
- **Help URL:** https://dequeuniversity.com/rules/axe/4.11/landmark-one-main?application=playwright
- **Elements Affected:** 1
  - **Element 1:** `<html lang="en">`
    - **Issue:** Fix all of the following:
  Document does not have a main landmark
    - **Selector:** `html`

**2. All page content should be contained by landmarks**
- **Rule ID:** region
- **Impact:** moderate
- **WCAG:** 
- **Description:** Ensure all page content is contained by landmarks
- **Help URL:** https://dequeuniversity.com/rules/axe/4.11/region?application=playwright
- **Elements Affected:** 1
  - **Element 1:** `<div class="max-w-520px text-center">`
    - **Issue:** Fix any of the following:
  Some page content is not contained by landmarks
    - **Selector:** `.max-w-520px`

---

#### Tablet (768x1024)

**Violations Found:** 3
**Passed Tests:** 8

##### Serious Issues (1)

**1. Elements must meet enhanced color contrast ratio thresholds**
- **Rule ID:** color-contrast-enhanced
- **Impact:** serious
- **WCAG:** WCAG 2.1 Level AAA, wcag146
- **Description:** Ensure the contrast between foreground and background colors meets WCAG 2 AAA enhanced contrast ratio thresholds
- **Help URL:** https://dequeuniversity.com/rules/axe/4.11/color-contrast-enhanced?application=playwright
- **Elements Affected:** 1
  - **Element 1:** `<p class="mb-4 px-2 text-[#64748B] text-md">Cannot find module '/Volumes/satechi/webdev/icjia-i2i-v2...`
    - **Issue:** Fix any of the following:
  Element has insufficient color contrast of 4.75 (foreground color: #64748b, background color: #ffffff, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 7:1
    - **Selector:** `p`

##### Moderate Issues (2)

**1. Document should have one main landmark**
- **Rule ID:** landmark-one-main
- **Impact:** moderate
- **WCAG:** 
- **Description:** Ensure the document has a main landmark
- **Help URL:** https://dequeuniversity.com/rules/axe/4.11/landmark-one-main?application=playwright
- **Elements Affected:** 1
  - **Element 1:** `<html lang="en">`
    - **Issue:** Fix all of the following:
  Document does not have a main landmark
    - **Selector:** `html`

**2. All page content should be contained by landmarks**
- **Rule ID:** region
- **Impact:** moderate
- **WCAG:** 
- **Description:** Ensure all page content is contained by landmarks
- **Help URL:** https://dequeuniversity.com/rules/axe/4.11/region?application=playwright
- **Elements Affected:** 1
  - **Element 1:** `<div class="max-w-520px text-center">`
    - **Issue:** Fix any of the following:
  Some page content is not contained by landmarks
    - **Selector:** `.max-w-520px`

---

#### Mobile (375x667)

**Violations Found:** 3
**Passed Tests:** 8

##### Serious Issues (1)

**1. Elements must meet enhanced color contrast ratio thresholds**
- **Rule ID:** color-contrast-enhanced
- **Impact:** serious
- **WCAG:** WCAG 2.1 Level AAA, wcag146
- **Description:** Ensure the contrast between foreground and background colors meets WCAG 2 AAA enhanced contrast ratio thresholds
- **Help URL:** https://dequeuniversity.com/rules/axe/4.11/color-contrast-enhanced?application=playwright
- **Elements Affected:** 1
  - **Element 1:** `<p class="mb-4 px-2 text-[#64748B] text-md">Cannot find module '/Volumes/satechi/webdev/icjia-i2i-v2...`
    - **Issue:** Fix any of the following:
  Element has insufficient color contrast of 4.75 (foreground color: #64748b, background color: #ffffff, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 7:1
    - **Selector:** `p`

##### Moderate Issues (2)

**1. Document should have one main landmark**
- **Rule ID:** landmark-one-main
- **Impact:** moderate
- **WCAG:** 
- **Description:** Ensure the document has a main landmark
- **Help URL:** https://dequeuniversity.com/rules/axe/4.11/landmark-one-main?application=playwright
- **Elements Affected:** 1
  - **Element 1:** `<html lang="en">`
    - **Issue:** Fix all of the following:
  Document does not have a main landmark
    - **Selector:** `html`

**2. All page content should be contained by landmarks**
- **Rule ID:** region
- **Impact:** moderate
- **WCAG:** 
- **Description:** Ensure all page content is contained by landmarks
- **Help URL:** https://dequeuniversity.com/rules/axe/4.11/region?application=playwright
- **Elements Affected:** 1
  - **Element 1:** `<div class="max-w-520px text-center">`
    - **Issue:** Fix any of the following:
  Some page content is not contained by landmarks
    - **Selector:** `.max-w-520px`

---

### /resources

#### Desktop (1920x1080)

**Violations Found:** 3
**Passed Tests:** 8

##### Serious Issues (1)

**1. Elements must meet enhanced color contrast ratio thresholds**
- **Rule ID:** color-contrast-enhanced
- **Impact:** serious
- **WCAG:** WCAG 2.1 Level AAA, wcag146
- **Description:** Ensure the contrast between foreground and background colors meets WCAG 2 AAA enhanced contrast ratio thresholds
- **Help URL:** https://dequeuniversity.com/rules/axe/4.11/color-contrast-enhanced?application=playwright
- **Elements Affected:** 1
  - **Element 1:** `<p class="mb-4 px-2 text-[#64748B] text-md">Cannot find module '/Volumes/satechi/webdev/icjia-i2i-v2...`
    - **Issue:** Fix any of the following:
  Element has insufficient color contrast of 4.75 (foreground color: #64748b, background color: #ffffff, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 7:1
    - **Selector:** `p`

##### Moderate Issues (2)

**1. Document should have one main landmark**
- **Rule ID:** landmark-one-main
- **Impact:** moderate
- **WCAG:** 
- **Description:** Ensure the document has a main landmark
- **Help URL:** https://dequeuniversity.com/rules/axe/4.11/landmark-one-main?application=playwright
- **Elements Affected:** 1
  - **Element 1:** `<html lang="en">`
    - **Issue:** Fix all of the following:
  Document does not have a main landmark
    - **Selector:** `html`

**2. All page content should be contained by landmarks**
- **Rule ID:** region
- **Impact:** moderate
- **WCAG:** 
- **Description:** Ensure all page content is contained by landmarks
- **Help URL:** https://dequeuniversity.com/rules/axe/4.11/region?application=playwright
- **Elements Affected:** 1
  - **Element 1:** `<div class="max-w-520px text-center">`
    - **Issue:** Fix any of the following:
  Some page content is not contained by landmarks
    - **Selector:** `.max-w-520px`

---

#### Tablet (768x1024)

**Violations Found:** 3
**Passed Tests:** 8

##### Serious Issues (1)

**1. Elements must meet enhanced color contrast ratio thresholds**
- **Rule ID:** color-contrast-enhanced
- **Impact:** serious
- **WCAG:** WCAG 2.1 Level AAA, wcag146
- **Description:** Ensure the contrast between foreground and background colors meets WCAG 2 AAA enhanced contrast ratio thresholds
- **Help URL:** https://dequeuniversity.com/rules/axe/4.11/color-contrast-enhanced?application=playwright
- **Elements Affected:** 1
  - **Element 1:** `<p class="mb-4 px-2 text-[#64748B] text-md">Cannot find module '/Volumes/satechi/webdev/icjia-i2i-v2...`
    - **Issue:** Fix any of the following:
  Element has insufficient color contrast of 4.75 (foreground color: #64748b, background color: #ffffff, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 7:1
    - **Selector:** `p`

##### Moderate Issues (2)

**1. Document should have one main landmark**
- **Rule ID:** landmark-one-main
- **Impact:** moderate
- **WCAG:** 
- **Description:** Ensure the document has a main landmark
- **Help URL:** https://dequeuniversity.com/rules/axe/4.11/landmark-one-main?application=playwright
- **Elements Affected:** 1
  - **Element 1:** `<html lang="en">`
    - **Issue:** Fix all of the following:
  Document does not have a main landmark
    - **Selector:** `html`

**2. All page content should be contained by landmarks**
- **Rule ID:** region
- **Impact:** moderate
- **WCAG:** 
- **Description:** Ensure all page content is contained by landmarks
- **Help URL:** https://dequeuniversity.com/rules/axe/4.11/region?application=playwright
- **Elements Affected:** 1
  - **Element 1:** `<div class="max-w-520px text-center">`
    - **Issue:** Fix any of the following:
  Some page content is not contained by landmarks
    - **Selector:** `.max-w-520px`

---

#### Mobile (375x667)

**Violations Found:** 3
**Passed Tests:** 8

##### Serious Issues (1)

**1. Elements must meet enhanced color contrast ratio thresholds**
- **Rule ID:** color-contrast-enhanced
- **Impact:** serious
- **WCAG:** WCAG 2.1 Level AAA, wcag146
- **Description:** Ensure the contrast between foreground and background colors meets WCAG 2 AAA enhanced contrast ratio thresholds
- **Help URL:** https://dequeuniversity.com/rules/axe/4.11/color-contrast-enhanced?application=playwright
- **Elements Affected:** 1
  - **Element 1:** `<p class="mb-4 px-2 text-[#64748B] text-md">Cannot find module '/Volumes/satechi/webdev/icjia-i2i-v2...`
    - **Issue:** Fix any of the following:
  Element has insufficient color contrast of 4.75 (foreground color: #64748b, background color: #ffffff, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 7:1
    - **Selector:** `p`

##### Moderate Issues (2)

**1. Document should have one main landmark**
- **Rule ID:** landmark-one-main
- **Impact:** moderate
- **WCAG:** 
- **Description:** Ensure the document has a main landmark
- **Help URL:** https://dequeuniversity.com/rules/axe/4.11/landmark-one-main?application=playwright
- **Elements Affected:** 1
  - **Element 1:** `<html lang="en">`
    - **Issue:** Fix all of the following:
  Document does not have a main landmark
    - **Selector:** `html`

**2. All page content should be contained by landmarks**
- **Rule ID:** region
- **Impact:** moderate
- **WCAG:** 
- **Description:** Ensure all page content is contained by landmarks
- **Help URL:** https://dequeuniversity.com/rules/axe/4.11/region?application=playwright
- **Elements Affected:** 1
  - **Element 1:** `<div class="max-w-520px text-center">`
    - **Issue:** Fix any of the following:
  Some page content is not contained by landmarks
    - **Selector:** `.max-w-520px`

---

### /cohorts

#### Desktop (1920x1080)

**Violations Found:** 3
**Passed Tests:** 8

##### Serious Issues (1)

**1. Elements must meet enhanced color contrast ratio thresholds**
- **Rule ID:** color-contrast-enhanced
- **Impact:** serious
- **WCAG:** WCAG 2.1 Level AAA, wcag146
- **Description:** Ensure the contrast between foreground and background colors meets WCAG 2 AAA enhanced contrast ratio thresholds
- **Help URL:** https://dequeuniversity.com/rules/axe/4.11/color-contrast-enhanced?application=playwright
- **Elements Affected:** 1
  - **Element 1:** `<p class="mb-4 px-2 text-[#64748B] text-md">Cannot find module '/Volumes/satechi/webdev/icjia-i2i-v2...`
    - **Issue:** Fix any of the following:
  Element has insufficient color contrast of 4.75 (foreground color: #64748b, background color: #ffffff, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 7:1
    - **Selector:** `p`

##### Moderate Issues (2)

**1. Document should have one main landmark**
- **Rule ID:** landmark-one-main
- **Impact:** moderate
- **WCAG:** 
- **Description:** Ensure the document has a main landmark
- **Help URL:** https://dequeuniversity.com/rules/axe/4.11/landmark-one-main?application=playwright
- **Elements Affected:** 1
  - **Element 1:** `<html lang="en">`
    - **Issue:** Fix all of the following:
  Document does not have a main landmark
    - **Selector:** `html`

**2. All page content should be contained by landmarks**
- **Rule ID:** region
- **Impact:** moderate
- **WCAG:** 
- **Description:** Ensure all page content is contained by landmarks
- **Help URL:** https://dequeuniversity.com/rules/axe/4.11/region?application=playwright
- **Elements Affected:** 1
  - **Element 1:** `<div class="max-w-520px text-center">`
    - **Issue:** Fix any of the following:
  Some page content is not contained by landmarks
    - **Selector:** `.max-w-520px`

---

#### Tablet (768x1024)

**Violations Found:** 3
**Passed Tests:** 8

##### Serious Issues (1)

**1. Elements must meet enhanced color contrast ratio thresholds**
- **Rule ID:** color-contrast-enhanced
- **Impact:** serious
- **WCAG:** WCAG 2.1 Level AAA, wcag146
- **Description:** Ensure the contrast between foreground and background colors meets WCAG 2 AAA enhanced contrast ratio thresholds
- **Help URL:** https://dequeuniversity.com/rules/axe/4.11/color-contrast-enhanced?application=playwright
- **Elements Affected:** 1
  - **Element 1:** `<p class="mb-4 px-2 text-[#64748B] text-md">Cannot find module '/Volumes/satechi/webdev/icjia-i2i-v2...`
    - **Issue:** Fix any of the following:
  Element has insufficient color contrast of 4.75 (foreground color: #64748b, background color: #ffffff, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 7:1
    - **Selector:** `p`

##### Moderate Issues (2)

**1. Document should have one main landmark**
- **Rule ID:** landmark-one-main
- **Impact:** moderate
- **WCAG:** 
- **Description:** Ensure the document has a main landmark
- **Help URL:** https://dequeuniversity.com/rules/axe/4.11/landmark-one-main?application=playwright
- **Elements Affected:** 1
  - **Element 1:** `<html lang="en">`
    - **Issue:** Fix all of the following:
  Document does not have a main landmark
    - **Selector:** `html`

**2. All page content should be contained by landmarks**
- **Rule ID:** region
- **Impact:** moderate
- **WCAG:** 
- **Description:** Ensure all page content is contained by landmarks
- **Help URL:** https://dequeuniversity.com/rules/axe/4.11/region?application=playwright
- **Elements Affected:** 1
  - **Element 1:** `<div class="max-w-520px text-center">`
    - **Issue:** Fix any of the following:
  Some page content is not contained by landmarks
    - **Selector:** `.max-w-520px`

---

#### Mobile (375x667)

**Violations Found:** 3
**Passed Tests:** 8

##### Serious Issues (1)

**1. Elements must meet enhanced color contrast ratio thresholds**
- **Rule ID:** color-contrast-enhanced
- **Impact:** serious
- **WCAG:** WCAG 2.1 Level AAA, wcag146
- **Description:** Ensure the contrast between foreground and background colors meets WCAG 2 AAA enhanced contrast ratio thresholds
- **Help URL:** https://dequeuniversity.com/rules/axe/4.11/color-contrast-enhanced?application=playwright
- **Elements Affected:** 1
  - **Element 1:** `<p class="mb-4 px-2 text-[#64748B] text-md">Cannot find module '/Volumes/satechi/webdev/icjia-i2i-v2...`
    - **Issue:** Fix any of the following:
  Element has insufficient color contrast of 4.75 (foreground color: #64748b, background color: #ffffff, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 7:1
    - **Selector:** `p`

##### Moderate Issues (2)

**1. Document should have one main landmark**
- **Rule ID:** landmark-one-main
- **Impact:** moderate
- **WCAG:** 
- **Description:** Ensure the document has a main landmark
- **Help URL:** https://dequeuniversity.com/rules/axe/4.11/landmark-one-main?application=playwright
- **Elements Affected:** 1
  - **Element 1:** `<html lang="en">`
    - **Issue:** Fix all of the following:
  Document does not have a main landmark
    - **Selector:** `html`

**2. All page content should be contained by landmarks**
- **Rule ID:** region
- **Impact:** moderate
- **WCAG:** 
- **Description:** Ensure all page content is contained by landmarks
- **Help URL:** https://dequeuniversity.com/rules/axe/4.11/region?application=playwright
- **Elements Affected:** 1
  - **Element 1:** `<div class="max-w-520px text-center">`
    - **Issue:** Fix any of the following:
  Some page content is not contained by landmarks
    - **Selector:** `.max-w-520px`

---

## Viewport Comparison Summary

This section highlights issues that appear in specific viewports.

### /
- **Desktop (1920x1080):** 3 violation(s)
- **Tablet (768x1024):** 3 violation(s)
- **Mobile (375x667):** 3 violation(s)

### /privacy
- **Desktop (1920x1080):** 3 violation(s)
- **Tablet (768x1024):** 3 violation(s)
- **Mobile (375x667):** 3 violation(s)

### /training-and-technical-assistance
- **Desktop (1920x1080):** 3 violation(s)
- **Tablet (768x1024):** 3 violation(s)
- **Mobile (375x667):** 3 violation(s)

### /grant-opportunities
- **Desktop (1920x1080):** 3 violation(s)
- **Tablet (768x1024):** 3 violation(s)
- **Mobile (375x667):** 3 violation(s)

### /biographies/clair-daney
- **Desktop (1920x1080):** 3 violation(s)
- **Tablet (768x1024):** 3 violation(s)
- **Mobile (375x667):** 3 violation(s)

### /biographies/cornelius-davis
- **Desktop (1920x1080):** 3 violation(s)
- **Tablet (768x1024):** 3 violation(s)
- **Mobile (375x667):** 3 violation(s)

### /biographies/katherine-l-staten
- **Desktop (1920x1080):** 3 violation(s)
- **Tablet (768x1024):** 3 violation(s)
- **Mobile (375x667):** 3 violation(s)

### /biographies/courtney-wade
- **Desktop (1920x1080):** 3 violation(s)
- **Tablet (768x1024):** 3 violation(s)
- **Mobile (375x667):** 3 violation(s)

### /biographies/andrea-gatewood
- **Desktop (1920x1080):** 3 violation(s)
- **Tablet (768x1024):** 3 violation(s)
- **Mobile (375x667):** 3 violation(s)

### /biographies/brandon-hilton
- **Desktop (1920x1080):** 3 violation(s)
- **Tablet (768x1024):** 3 violation(s)
- **Mobile (375x667):** 3 violation(s)

### /biographies/chandrea-chaiyarat
- **Desktop (1920x1080):** 3 violation(s)
- **Tablet (768x1024):** 3 violation(s)
- **Mobile (375x667):** 3 violation(s)

### /biographies/shyam-limachia
- **Desktop (1920x1080):** 3 violation(s)
- **Tablet (768x1024):** 3 violation(s)
- **Mobile (375x667):** 3 violation(s)

### /biographies/aaliyah-gaston
- **Desktop (1920x1080):** 3 violation(s)
- **Tablet (768x1024):** 3 violation(s)
- **Mobile (375x667):** 3 violation(s)

### /biographies/jim-blissitt-iii
- **Desktop (1920x1080):** 3 violation(s)
- **Tablet (768x1024):** 3 violation(s)
- **Mobile (375x667):** 3 violation(s)

### /biographies/demetri-alexakos
- **Desktop (1920x1080):** 3 violation(s)
- **Tablet (768x1024):** 3 violation(s)
- **Mobile (375x667):** 3 violation(s)

### /biographies/dr-tasha-williams
- **Desktop (1920x1080):** 3 violation(s)
- **Tablet (768x1024):** 3 violation(s)
- **Mobile (375x667):** 3 violation(s)

### /graduations/2023-i2i-graduation
- **Desktop (1920x1080):** 3 violation(s)
- **Tablet (768x1024):** 3 violation(s)
- **Mobile (375x667):** 3 violation(s)

### /announcements/i2i-team-growth
- **Desktop (1920x1080):** 3 violation(s)
- **Tablet (768x1024):** 3 violation(s)
- **Mobile (375x667):** 3 violation(s)

### /graduations
- **Desktop (1920x1080):** 3 violation(s)
- **Tablet (768x1024):** 3 violation(s)
- **Mobile (375x667):** 3 violation(s)

### /program-overview
- **Desktop (1920x1080):** 3 violation(s)
- **Tablet (768x1024):** 3 violation(s)
- **Mobile (375x667):** 3 violation(s)

### /search
- **Desktop (1920x1080):** 3 violation(s)
- **Tablet (768x1024):** 3 violation(s)
- **Mobile (375x667):** 3 violation(s)

### /translate
- **Desktop (1920x1080):** 3 violation(s)
- **Tablet (768x1024):** 3 violation(s)
- **Mobile (375x667):** 3 violation(s)

### /contact
- **Desktop (1920x1080):** 3 violation(s)
- **Tablet (768x1024):** 3 violation(s)
- **Mobile (375x667):** 3 violation(s)

### /biographies
- **Desktop (1920x1080):** 3 violation(s)
- **Tablet (768x1024):** 3 violation(s)
- **Mobile (375x667):** 3 violation(s)

### /announcements
- **Desktop (1920x1080):** 3 violation(s)
- **Tablet (768x1024):** 3 violation(s)
- **Mobile (375x667):** 3 violation(s)

### /resources
- **Desktop (1920x1080):** 3 violation(s)
- **Tablet (768x1024):** 3 violation(s)
- **Mobile (375x667):** 3 violation(s)

### /cohorts
- **Desktop (1920x1080):** 3 violation(s)
- **Tablet (768x1024):** 3 violation(s)
- **Mobile (375x667):** 3 violation(s)

## Color Contrast Issues Summary

**Total Color Contrast Violations:** 81

### / - Desktop (1920x1080)

**Element 1:**
- **HTML:** `<p class="mb-4 px-2 text-[#64748B] text-md">Cannot find module '/Volumes/satechi/webdev/icjia-i2i-v2-2024/.nuxt//dist/server/server.mjs' imported from...`
- **Current Contrast Ratio:** 4.75:1
- **Required Contrast Ratio:** 7:1:1

### / - Tablet (768x1024)

**Element 1:**
- **HTML:** `<p class="mb-4 px-2 text-[#64748B] text-md">Cannot find module '/Volumes/satechi/webdev/icjia-i2i-v2-2024/.nuxt//dist/server/server.mjs' imported from...`
- **Current Contrast Ratio:** 4.75:1
- **Required Contrast Ratio:** 7:1:1

### / - Mobile (375x667)

**Element 1:**
- **HTML:** `<p class="mb-4 px-2 text-[#64748B] text-md">Cannot find module '/Volumes/satechi/webdev/icjia-i2i-v2-2024/.nuxt//dist/server/server.mjs' imported from...`
- **Current Contrast Ratio:** 4.75:1
- **Required Contrast Ratio:** 7:1:1

### /privacy - Desktop (1920x1080)

**Element 1:**
- **HTML:** `<p class="mb-4 px-2 text-[#64748B] text-md">Cannot find module '/Volumes/satechi/webdev/icjia-i2i-v2-2024/.nuxt//dist/server/server.mjs' imported from...`
- **Current Contrast Ratio:** 4.75:1
- **Required Contrast Ratio:** 7:1:1

### /privacy - Tablet (768x1024)

**Element 1:**
- **HTML:** `<p class="mb-4 px-2 text-[#64748B] text-md">Cannot find module '/Volumes/satechi/webdev/icjia-i2i-v2-2024/.nuxt//dist/server/server.mjs' imported from...`
- **Current Contrast Ratio:** 4.75:1
- **Required Contrast Ratio:** 7:1:1

### /privacy - Mobile (375x667)

**Element 1:**
- **HTML:** `<p class="mb-4 px-2 text-[#64748B] text-md">Cannot find module '/Volumes/satechi/webdev/icjia-i2i-v2-2024/.nuxt//dist/server/server.mjs' imported from...`
- **Current Contrast Ratio:** 4.75:1
- **Required Contrast Ratio:** 7:1:1

### /training-and-technical-assistance - Desktop (1920x1080)

**Element 1:**
- **HTML:** `<p class="mb-4 px-2 text-[#64748B] text-md">Cannot find module '/Volumes/satechi/webdev/icjia-i2i-v2-2024/.nuxt//dist/server/server.mjs' imported from...`
- **Current Contrast Ratio:** 4.75:1
- **Required Contrast Ratio:** 7:1:1

### /training-and-technical-assistance - Tablet (768x1024)

**Element 1:**
- **HTML:** `<p class="mb-4 px-2 text-[#64748B] text-md">Cannot find module '/Volumes/satechi/webdev/icjia-i2i-v2-2024/.nuxt//dist/server/server.mjs' imported from...`
- **Current Contrast Ratio:** 4.75:1
- **Required Contrast Ratio:** 7:1:1

### /training-and-technical-assistance - Mobile (375x667)

**Element 1:**
- **HTML:** `<p class="mb-4 px-2 text-[#64748B] text-md">Cannot find module '/Volumes/satechi/webdev/icjia-i2i-v2-2024/.nuxt//dist/server/server.mjs' imported from...`
- **Current Contrast Ratio:** 4.75:1
- **Required Contrast Ratio:** 7:1:1

### /grant-opportunities - Desktop (1920x1080)

**Element 1:**
- **HTML:** `<p class="mb-4 px-2 text-[#64748B] text-md">Cannot find module '/Volumes/satechi/webdev/icjia-i2i-v2-2024/.nuxt//dist/server/server.mjs' imported from...`
- **Current Contrast Ratio:** 4.75:1
- **Required Contrast Ratio:** 7:1:1

### /grant-opportunities - Tablet (768x1024)

**Element 1:**
- **HTML:** `<p class="mb-4 px-2 text-[#64748B] text-md">Cannot find module '/Volumes/satechi/webdev/icjia-i2i-v2-2024/.nuxt//dist/server/server.mjs' imported from...`
- **Current Contrast Ratio:** 4.75:1
- **Required Contrast Ratio:** 7:1:1

### /grant-opportunities - Mobile (375x667)

**Element 1:**
- **HTML:** `<p class="mb-4 px-2 text-[#64748B] text-md">Cannot find module '/Volumes/satechi/webdev/icjia-i2i-v2-2024/.nuxt//dist/server/server.mjs' imported from...`
- **Current Contrast Ratio:** 4.75:1
- **Required Contrast Ratio:** 7:1:1

### /biographies/clair-daney - Desktop (1920x1080)

**Element 1:**
- **HTML:** `<p class="mb-4 px-2 text-[#64748B] text-md">Cannot find module '/Volumes/satechi/webdev/icjia-i2i-v2-2024/.nuxt//dist/server/server.mjs' imported from...`
- **Current Contrast Ratio:** 4.75:1
- **Required Contrast Ratio:** 7:1:1

### /biographies/clair-daney - Tablet (768x1024)

**Element 1:**
- **HTML:** `<p class="mb-4 px-2 text-[#64748B] text-md">Cannot find module '/Volumes/satechi/webdev/icjia-i2i-v2-2024/.nuxt//dist/server/server.mjs' imported from...`
- **Current Contrast Ratio:** 4.75:1
- **Required Contrast Ratio:** 7:1:1

### /biographies/clair-daney - Mobile (375x667)

**Element 1:**
- **HTML:** `<p class="mb-4 px-2 text-[#64748B] text-md">Cannot find module '/Volumes/satechi/webdev/icjia-i2i-v2-2024/.nuxt//dist/server/server.mjs' imported from...`
- **Current Contrast Ratio:** 4.75:1
- **Required Contrast Ratio:** 7:1:1

### /biographies/cornelius-davis - Desktop (1920x1080)

**Element 1:**
- **HTML:** `<p class="mb-4 px-2 text-[#64748B] text-md">Cannot find module '/Volumes/satechi/webdev/icjia-i2i-v2-2024/.nuxt//dist/server/server.mjs' imported from...`
- **Current Contrast Ratio:** 4.75:1
- **Required Contrast Ratio:** 7:1:1

### /biographies/cornelius-davis - Tablet (768x1024)

**Element 1:**
- **HTML:** `<p class="mb-4 px-2 text-[#64748B] text-md">Cannot find module '/Volumes/satechi/webdev/icjia-i2i-v2-2024/.nuxt//dist/server/server.mjs' imported from...`
- **Current Contrast Ratio:** 4.75:1
- **Required Contrast Ratio:** 7:1:1

### /biographies/cornelius-davis - Mobile (375x667)

**Element 1:**
- **HTML:** `<p class="mb-4 px-2 text-[#64748B] text-md">Cannot find module '/Volumes/satechi/webdev/icjia-i2i-v2-2024/.nuxt//dist/server/server.mjs' imported from...`
- **Current Contrast Ratio:** 4.75:1
- **Required Contrast Ratio:** 7:1:1

### /biographies/katherine-l-staten - Desktop (1920x1080)

**Element 1:**
- **HTML:** `<p class="mb-4 px-2 text-[#64748B] text-md">Cannot find module '/Volumes/satechi/webdev/icjia-i2i-v2-2024/.nuxt//dist/server/server.mjs' imported from...`
- **Current Contrast Ratio:** 4.75:1
- **Required Contrast Ratio:** 7:1:1

### /biographies/katherine-l-staten - Tablet (768x1024)

**Element 1:**
- **HTML:** `<p class="mb-4 px-2 text-[#64748B] text-md">Cannot find module '/Volumes/satechi/webdev/icjia-i2i-v2-2024/.nuxt//dist/server/server.mjs' imported from...`
- **Current Contrast Ratio:** 4.75:1
- **Required Contrast Ratio:** 7:1:1

### /biographies/katherine-l-staten - Mobile (375x667)

**Element 1:**
- **HTML:** `<p class="mb-4 px-2 text-[#64748B] text-md">Cannot find module '/Volumes/satechi/webdev/icjia-i2i-v2-2024/.nuxt//dist/server/server.mjs' imported from...`
- **Current Contrast Ratio:** 4.75:1
- **Required Contrast Ratio:** 7:1:1

### /biographies/courtney-wade - Desktop (1920x1080)

**Element 1:**
- **HTML:** `<p class="mb-4 px-2 text-[#64748B] text-md">Cannot find module '/Volumes/satechi/webdev/icjia-i2i-v2-2024/.nuxt//dist/server/server.mjs' imported from...`
- **Current Contrast Ratio:** 4.75:1
- **Required Contrast Ratio:** 7:1:1

### /biographies/courtney-wade - Tablet (768x1024)

**Element 1:**
- **HTML:** `<p class="mb-4 px-2 text-[#64748B] text-md">Cannot find module '/Volumes/satechi/webdev/icjia-i2i-v2-2024/.nuxt//dist/server/server.mjs' imported from...`
- **Current Contrast Ratio:** 4.75:1
- **Required Contrast Ratio:** 7:1:1

### /biographies/courtney-wade - Mobile (375x667)

**Element 1:**
- **HTML:** `<p class="mb-4 px-2 text-[#64748B] text-md">Cannot find module '/Volumes/satechi/webdev/icjia-i2i-v2-2024/.nuxt//dist/server/server.mjs' imported from...`
- **Current Contrast Ratio:** 4.75:1
- **Required Contrast Ratio:** 7:1:1

### /biographies/andrea-gatewood - Desktop (1920x1080)

**Element 1:**
- **HTML:** `<p class="mb-4 px-2 text-[#64748B] text-md">Cannot find module '/Volumes/satechi/webdev/icjia-i2i-v2-2024/.nuxt//dist/server/server.mjs' imported from...`
- **Current Contrast Ratio:** 4.75:1
- **Required Contrast Ratio:** 7:1:1

### /biographies/andrea-gatewood - Tablet (768x1024)

**Element 1:**
- **HTML:** `<p class="mb-4 px-2 text-[#64748B] text-md">Cannot find module '/Volumes/satechi/webdev/icjia-i2i-v2-2024/.nuxt//dist/server/server.mjs' imported from...`
- **Current Contrast Ratio:** 4.75:1
- **Required Contrast Ratio:** 7:1:1

### /biographies/andrea-gatewood - Mobile (375x667)

**Element 1:**
- **HTML:** `<p class="mb-4 px-2 text-[#64748B] text-md">Cannot find module '/Volumes/satechi/webdev/icjia-i2i-v2-2024/.nuxt//dist/server/server.mjs' imported from...`
- **Current Contrast Ratio:** 4.75:1
- **Required Contrast Ratio:** 7:1:1

### /biographies/brandon-hilton - Desktop (1920x1080)

**Element 1:**
- **HTML:** `<p class="mb-4 px-2 text-[#64748B] text-md">Cannot find module '/Volumes/satechi/webdev/icjia-i2i-v2-2024/.nuxt//dist/server/server.mjs' imported from...`
- **Current Contrast Ratio:** 4.75:1
- **Required Contrast Ratio:** 7:1:1

### /biographies/brandon-hilton - Tablet (768x1024)

**Element 1:**
- **HTML:** `<p class="mb-4 px-2 text-[#64748B] text-md">Cannot find module '/Volumes/satechi/webdev/icjia-i2i-v2-2024/.nuxt//dist/server/server.mjs' imported from...`
- **Current Contrast Ratio:** 4.75:1
- **Required Contrast Ratio:** 7:1:1

### /biographies/brandon-hilton - Mobile (375x667)

**Element 1:**
- **HTML:** `<p class="mb-4 px-2 text-[#64748B] text-md">Cannot find module '/Volumes/satechi/webdev/icjia-i2i-v2-2024/.nuxt//dist/server/server.mjs' imported from...`
- **Current Contrast Ratio:** 4.75:1
- **Required Contrast Ratio:** 7:1:1

### /biographies/chandrea-chaiyarat - Desktop (1920x1080)

**Element 1:**
- **HTML:** `<p class="mb-4 px-2 text-[#64748B] text-md">Cannot find module '/Volumes/satechi/webdev/icjia-i2i-v2-2024/.nuxt//dist/server/server.mjs' imported from...`
- **Current Contrast Ratio:** 4.75:1
- **Required Contrast Ratio:** 7:1:1

### /biographies/chandrea-chaiyarat - Tablet (768x1024)

**Element 1:**
- **HTML:** `<p class="mb-4 px-2 text-[#64748B] text-md">Cannot find module '/Volumes/satechi/webdev/icjia-i2i-v2-2024/.nuxt//dist/server/server.mjs' imported from...`
- **Current Contrast Ratio:** 4.75:1
- **Required Contrast Ratio:** 7:1:1

### /biographies/chandrea-chaiyarat - Mobile (375x667)

**Element 1:**
- **HTML:** `<p class="mb-4 px-2 text-[#64748B] text-md">Cannot find module '/Volumes/satechi/webdev/icjia-i2i-v2-2024/.nuxt//dist/server/server.mjs' imported from...`
- **Current Contrast Ratio:** 4.75:1
- **Required Contrast Ratio:** 7:1:1

### /biographies/shyam-limachia - Desktop (1920x1080)

**Element 1:**
- **HTML:** `<p class="mb-4 px-2 text-[#64748B] text-md">Cannot find module '/Volumes/satechi/webdev/icjia-i2i-v2-2024/.nuxt//dist/server/server.mjs' imported from...`
- **Current Contrast Ratio:** 4.75:1
- **Required Contrast Ratio:** 7:1:1

### /biographies/shyam-limachia - Tablet (768x1024)

**Element 1:**
- **HTML:** `<p class="mb-4 px-2 text-[#64748B] text-md">Cannot find module '/Volumes/satechi/webdev/icjia-i2i-v2-2024/.nuxt//dist/server/server.mjs' imported from...`
- **Current Contrast Ratio:** 4.75:1
- **Required Contrast Ratio:** 7:1:1

### /biographies/shyam-limachia - Mobile (375x667)

**Element 1:**
- **HTML:** `<p class="mb-4 px-2 text-[#64748B] text-md">Cannot find module '/Volumes/satechi/webdev/icjia-i2i-v2-2024/.nuxt//dist/server/server.mjs' imported from...`
- **Current Contrast Ratio:** 4.75:1
- **Required Contrast Ratio:** 7:1:1

### /biographies/aaliyah-gaston - Desktop (1920x1080)

**Element 1:**
- **HTML:** `<p class="mb-4 px-2 text-[#64748B] text-md">Cannot find module '/Volumes/satechi/webdev/icjia-i2i-v2-2024/.nuxt//dist/server/server.mjs' imported from...`
- **Current Contrast Ratio:** 4.75:1
- **Required Contrast Ratio:** 7:1:1

### /biographies/aaliyah-gaston - Tablet (768x1024)

**Element 1:**
- **HTML:** `<p class="mb-4 px-2 text-[#64748B] text-md">Cannot find module '/Volumes/satechi/webdev/icjia-i2i-v2-2024/.nuxt//dist/server/server.mjs' imported from...`
- **Current Contrast Ratio:** 4.75:1
- **Required Contrast Ratio:** 7:1:1

### /biographies/aaliyah-gaston - Mobile (375x667)

**Element 1:**
- **HTML:** `<p class="mb-4 px-2 text-[#64748B] text-md">Cannot find module '/Volumes/satechi/webdev/icjia-i2i-v2-2024/.nuxt//dist/server/server.mjs' imported from...`
- **Current Contrast Ratio:** 4.75:1
- **Required Contrast Ratio:** 7:1:1

### /biographies/jim-blissitt-iii - Desktop (1920x1080)

**Element 1:**
- **HTML:** `<p class="mb-4 px-2 text-[#64748B] text-md">Cannot find module '/Volumes/satechi/webdev/icjia-i2i-v2-2024/.nuxt//dist/server/server.mjs' imported from...`
- **Current Contrast Ratio:** 4.75:1
- **Required Contrast Ratio:** 7:1:1

### /biographies/jim-blissitt-iii - Tablet (768x1024)

**Element 1:**
- **HTML:** `<p class="mb-4 px-2 text-[#64748B] text-md">Cannot find module '/Volumes/satechi/webdev/icjia-i2i-v2-2024/.nuxt//dist/server/server.mjs' imported from...`
- **Current Contrast Ratio:** 4.75:1
- **Required Contrast Ratio:** 7:1:1

### /biographies/jim-blissitt-iii - Mobile (375x667)

**Element 1:**
- **HTML:** `<p class="mb-4 px-2 text-[#64748B] text-md">Cannot find module '/Volumes/satechi/webdev/icjia-i2i-v2-2024/.nuxt//dist/server/server.mjs' imported from...`
- **Current Contrast Ratio:** 4.75:1
- **Required Contrast Ratio:** 7:1:1

### /biographies/demetri-alexakos - Desktop (1920x1080)

**Element 1:**
- **HTML:** `<p class="mb-4 px-2 text-[#64748B] text-md">Cannot find module '/Volumes/satechi/webdev/icjia-i2i-v2-2024/.nuxt//dist/server/server.mjs' imported from...`
- **Current Contrast Ratio:** 4.75:1
- **Required Contrast Ratio:** 7:1:1

### /biographies/demetri-alexakos - Tablet (768x1024)

**Element 1:**
- **HTML:** `<p class="mb-4 px-2 text-[#64748B] text-md">Cannot find module '/Volumes/satechi/webdev/icjia-i2i-v2-2024/.nuxt//dist/server/server.mjs' imported from...`
- **Current Contrast Ratio:** 4.75:1
- **Required Contrast Ratio:** 7:1:1

### /biographies/demetri-alexakos - Mobile (375x667)

**Element 1:**
- **HTML:** `<p class="mb-4 px-2 text-[#64748B] text-md">Cannot find module '/Volumes/satechi/webdev/icjia-i2i-v2-2024/.nuxt//dist/server/server.mjs' imported from...`
- **Current Contrast Ratio:** 4.75:1
- **Required Contrast Ratio:** 7:1:1

### /biographies/dr-tasha-williams - Desktop (1920x1080)

**Element 1:**
- **HTML:** `<p class="mb-4 px-2 text-[#64748B] text-md">Cannot find module '/Volumes/satechi/webdev/icjia-i2i-v2-2024/.nuxt//dist/server/server.mjs' imported from...`
- **Current Contrast Ratio:** 4.75:1
- **Required Contrast Ratio:** 7:1:1

### /biographies/dr-tasha-williams - Tablet (768x1024)

**Element 1:**
- **HTML:** `<p class="mb-4 px-2 text-[#64748B] text-md">Cannot find module '/Volumes/satechi/webdev/icjia-i2i-v2-2024/.nuxt//dist/server/server.mjs' imported from...`
- **Current Contrast Ratio:** 4.75:1
- **Required Contrast Ratio:** 7:1:1

### /biographies/dr-tasha-williams - Mobile (375x667)

**Element 1:**
- **HTML:** `<p class="mb-4 px-2 text-[#64748B] text-md">Cannot find module '/Volumes/satechi/webdev/icjia-i2i-v2-2024/.nuxt//dist/server/server.mjs' imported from...`
- **Current Contrast Ratio:** 4.75:1
- **Required Contrast Ratio:** 7:1:1

### /graduations/2023-i2i-graduation - Desktop (1920x1080)

**Element 1:**
- **HTML:** `<p class="mb-4 px-2 text-[#64748B] text-md">Cannot find module '/Volumes/satechi/webdev/icjia-i2i-v2-2024/.nuxt//dist/server/server.mjs' imported from...`
- **Current Contrast Ratio:** 4.75:1
- **Required Contrast Ratio:** 7:1:1

### /graduations/2023-i2i-graduation - Tablet (768x1024)

**Element 1:**
- **HTML:** `<p class="mb-4 px-2 text-[#64748B] text-md">Cannot find module '/Volumes/satechi/webdev/icjia-i2i-v2-2024/.nuxt//dist/server/server.mjs' imported from...`
- **Current Contrast Ratio:** 4.75:1
- **Required Contrast Ratio:** 7:1:1

### /graduations/2023-i2i-graduation - Mobile (375x667)

**Element 1:**
- **HTML:** `<p class="mb-4 px-2 text-[#64748B] text-md">Cannot find module '/Volumes/satechi/webdev/icjia-i2i-v2-2024/.nuxt//dist/server/server.mjs' imported from...`
- **Current Contrast Ratio:** 4.75:1
- **Required Contrast Ratio:** 7:1:1

### /announcements/i2i-team-growth - Desktop (1920x1080)

**Element 1:**
- **HTML:** `<p class="mb-4 px-2 text-[#64748B] text-md">Cannot find module '/Volumes/satechi/webdev/icjia-i2i-v2-2024/.nuxt//dist/server/server.mjs' imported from...`
- **Current Contrast Ratio:** 4.75:1
- **Required Contrast Ratio:** 7:1:1

### /announcements/i2i-team-growth - Tablet (768x1024)

**Element 1:**
- **HTML:** `<p class="mb-4 px-2 text-[#64748B] text-md">Cannot find module '/Volumes/satechi/webdev/icjia-i2i-v2-2024/.nuxt//dist/server/server.mjs' imported from...`
- **Current Contrast Ratio:** 4.75:1
- **Required Contrast Ratio:** 7:1:1

### /announcements/i2i-team-growth - Mobile (375x667)

**Element 1:**
- **HTML:** `<p class="mb-4 px-2 text-[#64748B] text-md">Cannot find module '/Volumes/satechi/webdev/icjia-i2i-v2-2024/.nuxt//dist/server/server.mjs' imported from...`
- **Current Contrast Ratio:** 4.75:1
- **Required Contrast Ratio:** 7:1:1

### /graduations - Desktop (1920x1080)

**Element 1:**
- **HTML:** `<p class="mb-4 px-2 text-[#64748B] text-md">Cannot find module '/Volumes/satechi/webdev/icjia-i2i-v2-2024/.nuxt//dist/server/server.mjs' imported from...`
- **Current Contrast Ratio:** 4.75:1
- **Required Contrast Ratio:** 7:1:1

### /graduations - Tablet (768x1024)

**Element 1:**
- **HTML:** `<p class="mb-4 px-2 text-[#64748B] text-md">Cannot find module '/Volumes/satechi/webdev/icjia-i2i-v2-2024/.nuxt//dist/server/server.mjs' imported from...`
- **Current Contrast Ratio:** 4.75:1
- **Required Contrast Ratio:** 7:1:1

### /graduations - Mobile (375x667)

**Element 1:**
- **HTML:** `<p class="mb-4 px-2 text-[#64748B] text-md">Cannot find module '/Volumes/satechi/webdev/icjia-i2i-v2-2024/.nuxt//dist/server/server.mjs' imported from...`
- **Current Contrast Ratio:** 4.75:1
- **Required Contrast Ratio:** 7:1:1

### /program-overview - Desktop (1920x1080)

**Element 1:**
- **HTML:** `<p class="mb-4 px-2 text-[#64748B] text-md">Cannot find module '/Volumes/satechi/webdev/icjia-i2i-v2-2024/.nuxt//dist/server/server.mjs' imported from...`
- **Current Contrast Ratio:** 4.75:1
- **Required Contrast Ratio:** 7:1:1

### /program-overview - Tablet (768x1024)

**Element 1:**
- **HTML:** `<p class="mb-4 px-2 text-[#64748B] text-md">Cannot find module '/Volumes/satechi/webdev/icjia-i2i-v2-2024/.nuxt//dist/server/server.mjs' imported from...`
- **Current Contrast Ratio:** 4.75:1
- **Required Contrast Ratio:** 7:1:1

### /program-overview - Mobile (375x667)

**Element 1:**
- **HTML:** `<p class="mb-4 px-2 text-[#64748B] text-md">Cannot find module '/Volumes/satechi/webdev/icjia-i2i-v2-2024/.nuxt//dist/server/server.mjs' imported from...`
- **Current Contrast Ratio:** 4.75:1
- **Required Contrast Ratio:** 7:1:1

### /search - Desktop (1920x1080)

**Element 1:**
- **HTML:** `<p class="mb-4 px-2 text-[#64748B] text-md">Cannot find module '/Volumes/satechi/webdev/icjia-i2i-v2-2024/.nuxt//dist/server/server.mjs' imported from...`
- **Current Contrast Ratio:** 4.75:1
- **Required Contrast Ratio:** 7:1:1

### /search - Tablet (768x1024)

**Element 1:**
- **HTML:** `<p class="mb-4 px-2 text-[#64748B] text-md">Cannot find module '/Volumes/satechi/webdev/icjia-i2i-v2-2024/.nuxt//dist/server/server.mjs' imported from...`
- **Current Contrast Ratio:** 4.75:1
- **Required Contrast Ratio:** 7:1:1

### /search - Mobile (375x667)

**Element 1:**
- **HTML:** `<p class="mb-4 px-2 text-[#64748B] text-md">Cannot find module '/Volumes/satechi/webdev/icjia-i2i-v2-2024/.nuxt//dist/server/server.mjs' imported from...`
- **Current Contrast Ratio:** 4.75:1
- **Required Contrast Ratio:** 7:1:1

### /translate - Desktop (1920x1080)

**Element 1:**
- **HTML:** `<p class="mb-4 px-2 text-[#64748B] text-md">Cannot find module '/Volumes/satechi/webdev/icjia-i2i-v2-2024/.nuxt//dist/server/server.mjs' imported from...`
- **Current Contrast Ratio:** 4.75:1
- **Required Contrast Ratio:** 7:1:1

### /translate - Tablet (768x1024)

**Element 1:**
- **HTML:** `<p class="mb-4 px-2 text-[#64748B] text-md">Cannot find module '/Volumes/satechi/webdev/icjia-i2i-v2-2024/.nuxt//dist/server/server.mjs' imported from...`
- **Current Contrast Ratio:** 4.75:1
- **Required Contrast Ratio:** 7:1:1

### /translate - Mobile (375x667)

**Element 1:**
- **HTML:** `<p class="mb-4 px-2 text-[#64748B] text-md">Cannot find module '/Volumes/satechi/webdev/icjia-i2i-v2-2024/.nuxt//dist/server/server.mjs' imported from...`
- **Current Contrast Ratio:** 4.75:1
- **Required Contrast Ratio:** 7:1:1

### /contact - Desktop (1920x1080)

**Element 1:**
- **HTML:** `<p class="mb-4 px-2 text-[#64748B] text-md">Cannot find module '/Volumes/satechi/webdev/icjia-i2i-v2-2024/.nuxt//dist/server/server.mjs' imported from...`
- **Current Contrast Ratio:** 4.75:1
- **Required Contrast Ratio:** 7:1:1

### /contact - Tablet (768x1024)

**Element 1:**
- **HTML:** `<p class="mb-4 px-2 text-[#64748B] text-md">Cannot find module '/Volumes/satechi/webdev/icjia-i2i-v2-2024/.nuxt//dist/server/server.mjs' imported from...`
- **Current Contrast Ratio:** 4.75:1
- **Required Contrast Ratio:** 7:1:1

### /contact - Mobile (375x667)

**Element 1:**
- **HTML:** `<p class="mb-4 px-2 text-[#64748B] text-md">Cannot find module '/Volumes/satechi/webdev/icjia-i2i-v2-2024/.nuxt//dist/server/server.mjs' imported from...`
- **Current Contrast Ratio:** 4.75:1
- **Required Contrast Ratio:** 7:1:1

### /biographies - Desktop (1920x1080)

**Element 1:**
- **HTML:** `<p class="mb-4 px-2 text-[#64748B] text-md">Cannot find module '/Volumes/satechi/webdev/icjia-i2i-v2-2024/.nuxt//dist/server/server.mjs' imported from...`
- **Current Contrast Ratio:** 4.75:1
- **Required Contrast Ratio:** 7:1:1

### /biographies - Tablet (768x1024)

**Element 1:**
- **HTML:** `<p class="mb-4 px-2 text-[#64748B] text-md">Cannot find module '/Volumes/satechi/webdev/icjia-i2i-v2-2024/.nuxt//dist/server/server.mjs' imported from...`
- **Current Contrast Ratio:** 4.75:1
- **Required Contrast Ratio:** 7:1:1

### /biographies - Mobile (375x667)

**Element 1:**
- **HTML:** `<p class="mb-4 px-2 text-[#64748B] text-md">Cannot find module '/Volumes/satechi/webdev/icjia-i2i-v2-2024/.nuxt//dist/server/server.mjs' imported from...`
- **Current Contrast Ratio:** 4.75:1
- **Required Contrast Ratio:** 7:1:1

### /announcements - Desktop (1920x1080)

**Element 1:**
- **HTML:** `<p class="mb-4 px-2 text-[#64748B] text-md">Cannot find module '/Volumes/satechi/webdev/icjia-i2i-v2-2024/.nuxt//dist/server/server.mjs' imported from...`
- **Current Contrast Ratio:** 4.75:1
- **Required Contrast Ratio:** 7:1:1

### /announcements - Tablet (768x1024)

**Element 1:**
- **HTML:** `<p class="mb-4 px-2 text-[#64748B] text-md">Cannot find module '/Volumes/satechi/webdev/icjia-i2i-v2-2024/.nuxt//dist/server/server.mjs' imported from...`
- **Current Contrast Ratio:** 4.75:1
- **Required Contrast Ratio:** 7:1:1

### /announcements - Mobile (375x667)

**Element 1:**
- **HTML:** `<p class="mb-4 px-2 text-[#64748B] text-md">Cannot find module '/Volumes/satechi/webdev/icjia-i2i-v2-2024/.nuxt//dist/server/server.mjs' imported from...`
- **Current Contrast Ratio:** 4.75:1
- **Required Contrast Ratio:** 7:1:1

### /resources - Desktop (1920x1080)

**Element 1:**
- **HTML:** `<p class="mb-4 px-2 text-[#64748B] text-md">Cannot find module '/Volumes/satechi/webdev/icjia-i2i-v2-2024/.nuxt//dist/server/server.mjs' imported from...`
- **Current Contrast Ratio:** 4.75:1
- **Required Contrast Ratio:** 7:1:1

### /resources - Tablet (768x1024)

**Element 1:**
- **HTML:** `<p class="mb-4 px-2 text-[#64748B] text-md">Cannot find module '/Volumes/satechi/webdev/icjia-i2i-v2-2024/.nuxt//dist/server/server.mjs' imported from...`
- **Current Contrast Ratio:** 4.75:1
- **Required Contrast Ratio:** 7:1:1

### /resources - Mobile (375x667)

**Element 1:**
- **HTML:** `<p class="mb-4 px-2 text-[#64748B] text-md">Cannot find module '/Volumes/satechi/webdev/icjia-i2i-v2-2024/.nuxt//dist/server/server.mjs' imported from...`
- **Current Contrast Ratio:** 4.75:1
- **Required Contrast Ratio:** 7:1:1

### /cohorts - Desktop (1920x1080)

**Element 1:**
- **HTML:** `<p class="mb-4 px-2 text-[#64748B] text-md">Cannot find module '/Volumes/satechi/webdev/icjia-i2i-v2-2024/.nuxt//dist/server/server.mjs' imported from...`
- **Current Contrast Ratio:** 4.75:1
- **Required Contrast Ratio:** 7:1:1

### /cohorts - Tablet (768x1024)

**Element 1:**
- **HTML:** `<p class="mb-4 px-2 text-[#64748B] text-md">Cannot find module '/Volumes/satechi/webdev/icjia-i2i-v2-2024/.nuxt//dist/server/server.mjs' imported from...`
- **Current Contrast Ratio:** 4.75:1
- **Required Contrast Ratio:** 7:1:1

### /cohorts - Mobile (375x667)

**Element 1:**
- **HTML:** `<p class="mb-4 px-2 text-[#64748B] text-md">Cannot find module '/Volumes/satechi/webdev/icjia-i2i-v2-2024/.nuxt//dist/server/server.mjs' imported from...`
- **Current Contrast Ratio:** 4.75:1
- **Required Contrast Ratio:** 7:1:1

