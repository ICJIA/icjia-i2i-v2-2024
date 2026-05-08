# I2I Website Accessibility Audit Report

**Generated:** 2025-10-15T13:35:04.184Z
**Total Pages Audited:** 27
**Base URL:** http://localhost:8000

## Executive Summary

- **Total Accessibility Violations:** 49
- **Total Passed Tests:** 491
- **Pages with Violations:** 27/27
- **Pages with Errors:** 0/27

## Violations by Severity

- **Critical:** 4
- **Serious:** 1
- **Moderate:** 43
- **Minor:** 1

## Detailed Findings by Page

### /

**Violations Found:** 1
**Passed Tests:** 20

#### Moderate Issues (1)

**1. All page content should be contained by landmarks**
- **Rule ID:** region
- **Impact:** moderate
- **WCAG:** 
- **Description:** Ensure all page content is contained by landmarks
- **Help URL:** https://dequeuniversity.com/rules/axe/4.10/region?application=playwright
- **Elements Affected:** 3
  - **Element 1:** `<div data-v-30119c05="" data-v-8ab7e4d4="" style="z-index: 999999 !important;">`
    - **Issue:** Fix any of the following:
  Some page content is not contained by landmarks
    - **Selector:** `div[data-v-30119c05=""][data-v-8ab7e4d4=""]`
  - **Element 2:** `<div class="v-overlay-container">`
    - **Issue:** Fix any of the following:
  Some page content is not contained by landmarks
    - **Selector:** `.v-overlay-container`
  - **Element 3:** `<div data-v-ed978889="" class="nuxt-devtools-panel-content nuxt-devtools-label" title="Page load tim...`
    - **Issue:** Fix any of the following:
  Some page content is not contained by landmarks
    - **Selector:** `.nuxt-devtools-label`

---

### /privacy

**Violations Found:** 2
**Passed Tests:** 19

#### Serious Issues (1)

**1. Elements must meet enhanced color contrast ratio thresholds**
- **Rule ID:** color-contrast-enhanced
- **Impact:** serious
- **WCAG:** WCAG 2.1 Level AAA, wcag146
- **Description:** Ensure the contrast between foreground and background colors meets WCAG 2 AAA enhanced contrast ratio thresholds
- **Help URL:** https://dequeuniversity.com/rules/axe/4.10/color-contrast-enhanced?application=playwright
- **Elements Affected:** 1
  - **Element 1:** `<a href="mailto:webmaster@illinois.gov" rel="noopener noreferrer" data-v-inspector="node_modules/@nu...`
    - **Issue:** Fix any of the following:
  Element has insufficient color contrast of 5.41 (foreground color: #0366d6, background color: #ffffff, font size: 12.0pt (16px), font weight: bold). Expected contrast ratio of 7:1
    - **Selector:** `a[href="mailto:webmaster@illinois.gov"]`

#### Moderate Issues (1)

**1. All page content should be contained by landmarks**
- **Rule ID:** region
- **Impact:** moderate
- **WCAG:** 
- **Description:** Ensure all page content is contained by landmarks
- **Help URL:** https://dequeuniversity.com/rules/axe/4.10/region?application=playwright
- **Elements Affected:** 3
  - **Element 1:** `<div data-v-30119c05="" data-v-8ab7e4d4="" style="z-index: 999999 !important;">`
    - **Issue:** Fix any of the following:
  Some page content is not contained by landmarks
    - **Selector:** `div[data-v-30119c05=""][data-v-8ab7e4d4=""]`
  - **Element 2:** `<div data-v-ed978889="" class="nuxt-devtools-panel-content nuxt-devtools-label" title="Page load tim...`
    - **Issue:** Fix any of the following:
  Some page content is not contained by landmarks
    - **Selector:** `.nuxt-devtools-label`
  - **Element 3:** `<div class="v-overlay-container">`
    - **Issue:** Fix any of the following:
  Some page content is not contained by landmarks
    - **Selector:** `.v-overlay-container`

---

### /training-and-technical-assistance

**Violations Found:** 1
**Passed Tests:** 19

#### Moderate Issues (1)

**1. All page content should be contained by landmarks**
- **Rule ID:** region
- **Impact:** moderate
- **WCAG:** 
- **Description:** Ensure all page content is contained by landmarks
- **Help URL:** https://dequeuniversity.com/rules/axe/4.10/region?application=playwright
- **Elements Affected:** 3
  - **Element 1:** `<div data-v-30119c05="" data-v-8ab7e4d4="" style="z-index: 999999 !important;">`
    - **Issue:** Fix any of the following:
  Some page content is not contained by landmarks
    - **Selector:** `div[data-v-30119c05=""][data-v-8ab7e4d4=""]`
  - **Element 2:** `<div data-v-ed978889="" class="nuxt-devtools-panel-content nuxt-devtools-label" title="Page load tim...`
    - **Issue:** Fix any of the following:
  Some page content is not contained by landmarks
    - **Selector:** `.nuxt-devtools-label`
  - **Element 3:** `<div class="v-overlay-container">`
    - **Issue:** Fix any of the following:
  Some page content is not contained by landmarks
    - **Selector:** `.v-overlay-container`

---

### /grant-opportunities

**Violations Found:** 1
**Passed Tests:** 19

#### Moderate Issues (1)

**1. All page content should be contained by landmarks**
- **Rule ID:** region
- **Impact:** moderate
- **WCAG:** 
- **Description:** Ensure all page content is contained by landmarks
- **Help URL:** https://dequeuniversity.com/rules/axe/4.10/region?application=playwright
- **Elements Affected:** 3
  - **Element 1:** `<div data-v-30119c05="" data-v-8ab7e4d4="" style="z-index: 999999 !important;">`
    - **Issue:** Fix any of the following:
  Some page content is not contained by landmarks
    - **Selector:** `div[data-v-30119c05=""][data-v-8ab7e4d4=""]`
  - **Element 2:** `<div data-v-ed978889="" class="nuxt-devtools-panel-content nuxt-devtools-label" title="Page load tim...`
    - **Issue:** Fix any of the following:
  Some page content is not contained by landmarks
    - **Selector:** `.nuxt-devtools-label`
  - **Element 3:** `<div class="v-overlay-container">`
    - **Issue:** Fix any of the following:
  Some page content is not contained by landmarks
    - **Selector:** `.v-overlay-container`

---

### /biographies/clair-daney

**Violations Found:** 2
**Passed Tests:** 17

#### Moderate Issues (2)

**1. Page should contain a level-one heading**
- **Rule ID:** page-has-heading-one
- **Impact:** moderate
- **WCAG:** 
- **Description:** Ensure that the page, or at least one of its frames contains a level-one heading
- **Help URL:** https://dequeuniversity.com/rules/axe/4.10/page-has-heading-one?application=playwright
- **Elements Affected:** 1
  - **Element 1:** `<html lang="en" data-capo="" style="--nuxt-devtools-safe-area-top: env(safe-area-inset-top, 0px); --...`
    - **Issue:** Fix all of the following:
  Page must have a level-one heading
    - **Selector:** `html`

**2. All page content should be contained by landmarks**
- **Rule ID:** region
- **Impact:** moderate
- **WCAG:** 
- **Description:** Ensure all page content is contained by landmarks
- **Help URL:** https://dequeuniversity.com/rules/axe/4.10/region?application=playwright
- **Elements Affected:** 3
  - **Element 1:** `<div data-v-30119c05="" data-v-8ab7e4d4="" style="z-index: 999999 !important;">`
    - **Issue:** Fix any of the following:
  Some page content is not contained by landmarks
    - **Selector:** `div[data-v-30119c05=""][data-v-8ab7e4d4=""]`
  - **Element 2:** `<div data-v-ed978889="" class="nuxt-devtools-panel-content nuxt-devtools-label" title="Page load tim...`
    - **Issue:** Fix any of the following:
  Some page content is not contained by landmarks
    - **Selector:** `.nuxt-devtools-label`
  - **Element 3:** `<div class="v-overlay-container">`
    - **Issue:** Fix any of the following:
  Some page content is not contained by landmarks
    - **Selector:** `.v-overlay-container`

---

### /biographies/cornelius-davis

**Violations Found:** 2
**Passed Tests:** 17

#### Moderate Issues (2)

**1. Page should contain a level-one heading**
- **Rule ID:** page-has-heading-one
- **Impact:** moderate
- **WCAG:** 
- **Description:** Ensure that the page, or at least one of its frames contains a level-one heading
- **Help URL:** https://dequeuniversity.com/rules/axe/4.10/page-has-heading-one?application=playwright
- **Elements Affected:** 1
  - **Element 1:** `<html lang="en" data-capo="" style="--nuxt-devtools-safe-area-top: env(safe-area-inset-top, 0px); --...`
    - **Issue:** Fix all of the following:
  Page must have a level-one heading
    - **Selector:** `html`

**2. All page content should be contained by landmarks**
- **Rule ID:** region
- **Impact:** moderate
- **WCAG:** 
- **Description:** Ensure all page content is contained by landmarks
- **Help URL:** https://dequeuniversity.com/rules/axe/4.10/region?application=playwright
- **Elements Affected:** 3
  - **Element 1:** `<div data-v-30119c05="" data-v-8ab7e4d4="" style="z-index: 999999 !important;">`
    - **Issue:** Fix any of the following:
  Some page content is not contained by landmarks
    - **Selector:** `div[data-v-30119c05=""][data-v-8ab7e4d4=""]`
  - **Element 2:** `<div data-v-ed978889="" class="nuxt-devtools-panel-content nuxt-devtools-label" title="Page load tim...`
    - **Issue:** Fix any of the following:
  Some page content is not contained by landmarks
    - **Selector:** `.nuxt-devtools-label`
  - **Element 3:** `<div class="v-overlay-container">`
    - **Issue:** Fix any of the following:
  Some page content is not contained by landmarks
    - **Selector:** `.v-overlay-container`

---

### /biographies/katherine-l-staten

**Violations Found:** 2
**Passed Tests:** 17

#### Moderate Issues (2)

**1. Page should contain a level-one heading**
- **Rule ID:** page-has-heading-one
- **Impact:** moderate
- **WCAG:** 
- **Description:** Ensure that the page, or at least one of its frames contains a level-one heading
- **Help URL:** https://dequeuniversity.com/rules/axe/4.10/page-has-heading-one?application=playwright
- **Elements Affected:** 1
  - **Element 1:** `<html lang="en" data-capo="" style="--nuxt-devtools-safe-area-top: env(safe-area-inset-top, 0px); --...`
    - **Issue:** Fix all of the following:
  Page must have a level-one heading
    - **Selector:** `html`

**2. All page content should be contained by landmarks**
- **Rule ID:** region
- **Impact:** moderate
- **WCAG:** 
- **Description:** Ensure all page content is contained by landmarks
- **Help URL:** https://dequeuniversity.com/rules/axe/4.10/region?application=playwright
- **Elements Affected:** 3
  - **Element 1:** `<div data-v-30119c05="" data-v-8ab7e4d4="" style="z-index: 999999 !important;">`
    - **Issue:** Fix any of the following:
  Some page content is not contained by landmarks
    - **Selector:** `div[data-v-30119c05=""][data-v-8ab7e4d4=""]`
  - **Element 2:** `<div data-v-ed978889="" class="nuxt-devtools-panel-content nuxt-devtools-label" title="Page load tim...`
    - **Issue:** Fix any of the following:
  Some page content is not contained by landmarks
    - **Selector:** `.nuxt-devtools-label`
  - **Element 3:** `<div class="v-overlay-container">`
    - **Issue:** Fix any of the following:
  Some page content is not contained by landmarks
    - **Selector:** `.v-overlay-container`

---

### /biographies/courtney-wade

**Violations Found:** 2
**Passed Tests:** 17

#### Moderate Issues (2)

**1. Page should contain a level-one heading**
- **Rule ID:** page-has-heading-one
- **Impact:** moderate
- **WCAG:** 
- **Description:** Ensure that the page, or at least one of its frames contains a level-one heading
- **Help URL:** https://dequeuniversity.com/rules/axe/4.10/page-has-heading-one?application=playwright
- **Elements Affected:** 1
  - **Element 1:** `<html lang="en" data-capo="" style="--nuxt-devtools-safe-area-top: env(safe-area-inset-top, 0px); --...`
    - **Issue:** Fix all of the following:
  Page must have a level-one heading
    - **Selector:** `html`

**2. All page content should be contained by landmarks**
- **Rule ID:** region
- **Impact:** moderate
- **WCAG:** 
- **Description:** Ensure all page content is contained by landmarks
- **Help URL:** https://dequeuniversity.com/rules/axe/4.10/region?application=playwright
- **Elements Affected:** 3
  - **Element 1:** `<div data-v-30119c05="" data-v-8ab7e4d4="" style="z-index: 999999 !important;">`
    - **Issue:** Fix any of the following:
  Some page content is not contained by landmarks
    - **Selector:** `div[data-v-30119c05=""][data-v-8ab7e4d4=""]`
  - **Element 2:** `<div data-v-ed978889="" class="nuxt-devtools-panel-content nuxt-devtools-label" title="Page load tim...`
    - **Issue:** Fix any of the following:
  Some page content is not contained by landmarks
    - **Selector:** `.nuxt-devtools-label`
  - **Element 3:** `<div class="v-overlay-container">`
    - **Issue:** Fix any of the following:
  Some page content is not contained by landmarks
    - **Selector:** `.v-overlay-container`

---

### /biographies/andrea-gatewood

**Violations Found:** 2
**Passed Tests:** 17

#### Moderate Issues (2)

**1. Page should contain a level-one heading**
- **Rule ID:** page-has-heading-one
- **Impact:** moderate
- **WCAG:** 
- **Description:** Ensure that the page, or at least one of its frames contains a level-one heading
- **Help URL:** https://dequeuniversity.com/rules/axe/4.10/page-has-heading-one?application=playwright
- **Elements Affected:** 1
  - **Element 1:** `<html lang="en" data-capo="" style="--nuxt-devtools-safe-area-top: env(safe-area-inset-top, 0px); --...`
    - **Issue:** Fix all of the following:
  Page must have a level-one heading
    - **Selector:** `html`

**2. All page content should be contained by landmarks**
- **Rule ID:** region
- **Impact:** moderate
- **WCAG:** 
- **Description:** Ensure all page content is contained by landmarks
- **Help URL:** https://dequeuniversity.com/rules/axe/4.10/region?application=playwright
- **Elements Affected:** 3
  - **Element 1:** `<div data-v-30119c05="" data-v-8ab7e4d4="" style="z-index: 999999 !important;">`
    - **Issue:** Fix any of the following:
  Some page content is not contained by landmarks
    - **Selector:** `div[data-v-30119c05=""][data-v-8ab7e4d4=""]`
  - **Element 2:** `<div data-v-ed978889="" class="nuxt-devtools-panel-content nuxt-devtools-label" title="Page load tim...`
    - **Issue:** Fix any of the following:
  Some page content is not contained by landmarks
    - **Selector:** `.nuxt-devtools-label`
  - **Element 3:** `<div class="v-overlay-container">`
    - **Issue:** Fix any of the following:
  Some page content is not contained by landmarks
    - **Selector:** `.v-overlay-container`

---

### /biographies/brandon-hilton

**Violations Found:** 2
**Passed Tests:** 17

#### Moderate Issues (2)

**1. Page should contain a level-one heading**
- **Rule ID:** page-has-heading-one
- **Impact:** moderate
- **WCAG:** 
- **Description:** Ensure that the page, or at least one of its frames contains a level-one heading
- **Help URL:** https://dequeuniversity.com/rules/axe/4.10/page-has-heading-one?application=playwright
- **Elements Affected:** 1
  - **Element 1:** `<html lang="en" data-capo="" style="--nuxt-devtools-safe-area-top: env(safe-area-inset-top, 0px); --...`
    - **Issue:** Fix all of the following:
  Page must have a level-one heading
    - **Selector:** `html`

**2. All page content should be contained by landmarks**
- **Rule ID:** region
- **Impact:** moderate
- **WCAG:** 
- **Description:** Ensure all page content is contained by landmarks
- **Help URL:** https://dequeuniversity.com/rules/axe/4.10/region?application=playwright
- **Elements Affected:** 3
  - **Element 1:** `<div data-v-30119c05="" data-v-8ab7e4d4="" style="z-index: 999999 !important;">`
    - **Issue:** Fix any of the following:
  Some page content is not contained by landmarks
    - **Selector:** `div[data-v-30119c05=""][data-v-8ab7e4d4=""]`
  - **Element 2:** `<div data-v-ed978889="" class="nuxt-devtools-panel-content nuxt-devtools-label" title="Page load tim...`
    - **Issue:** Fix any of the following:
  Some page content is not contained by landmarks
    - **Selector:** `.nuxt-devtools-label`
  - **Element 3:** `<div class="v-overlay-container">`
    - **Issue:** Fix any of the following:
  Some page content is not contained by landmarks
    - **Selector:** `.v-overlay-container`

---

### /biographies/chandrea-chaiyarat

**Violations Found:** 2
**Passed Tests:** 17

#### Moderate Issues (2)

**1. Page should contain a level-one heading**
- **Rule ID:** page-has-heading-one
- **Impact:** moderate
- **WCAG:** 
- **Description:** Ensure that the page, or at least one of its frames contains a level-one heading
- **Help URL:** https://dequeuniversity.com/rules/axe/4.10/page-has-heading-one?application=playwright
- **Elements Affected:** 1
  - **Element 1:** `<html lang="en" data-capo="" style="--nuxt-devtools-safe-area-top: env(safe-area-inset-top, 0px); --...`
    - **Issue:** Fix all of the following:
  Page must have a level-one heading
    - **Selector:** `html`

**2. All page content should be contained by landmarks**
- **Rule ID:** region
- **Impact:** moderate
- **WCAG:** 
- **Description:** Ensure all page content is contained by landmarks
- **Help URL:** https://dequeuniversity.com/rules/axe/4.10/region?application=playwright
- **Elements Affected:** 3
  - **Element 1:** `<div data-v-30119c05="" data-v-8ab7e4d4="" style="z-index: 999999 !important;">`
    - **Issue:** Fix any of the following:
  Some page content is not contained by landmarks
    - **Selector:** `div[data-v-30119c05=""][data-v-8ab7e4d4=""]`
  - **Element 2:** `<div data-v-ed978889="" class="nuxt-devtools-panel-content nuxt-devtools-label" title="Page load tim...`
    - **Issue:** Fix any of the following:
  Some page content is not contained by landmarks
    - **Selector:** `.nuxt-devtools-label`
  - **Element 3:** `<div class="v-overlay-container">`
    - **Issue:** Fix any of the following:
  Some page content is not contained by landmarks
    - **Selector:** `.v-overlay-container`

---

### /biographies/shyam-limachia

**Violations Found:** 2
**Passed Tests:** 17

#### Moderate Issues (2)

**1. Page should contain a level-one heading**
- **Rule ID:** page-has-heading-one
- **Impact:** moderate
- **WCAG:** 
- **Description:** Ensure that the page, or at least one of its frames contains a level-one heading
- **Help URL:** https://dequeuniversity.com/rules/axe/4.10/page-has-heading-one?application=playwright
- **Elements Affected:** 1
  - **Element 1:** `<html lang="en" data-capo="" style="--nuxt-devtools-safe-area-top: env(safe-area-inset-top, 0px); --...`
    - **Issue:** Fix all of the following:
  Page must have a level-one heading
    - **Selector:** `html`

**2. All page content should be contained by landmarks**
- **Rule ID:** region
- **Impact:** moderate
- **WCAG:** 
- **Description:** Ensure all page content is contained by landmarks
- **Help URL:** https://dequeuniversity.com/rules/axe/4.10/region?application=playwright
- **Elements Affected:** 3
  - **Element 1:** `<div data-v-30119c05="" data-v-8ab7e4d4="" style="z-index: 999999 !important;">`
    - **Issue:** Fix any of the following:
  Some page content is not contained by landmarks
    - **Selector:** `div[data-v-30119c05=""][data-v-8ab7e4d4=""]`
  - **Element 2:** `<div data-v-ed978889="" class="nuxt-devtools-panel-content nuxt-devtools-label" title="Page load tim...`
    - **Issue:** Fix any of the following:
  Some page content is not contained by landmarks
    - **Selector:** `.nuxt-devtools-label`
  - **Element 3:** `<div class="v-overlay-container">`
    - **Issue:** Fix any of the following:
  Some page content is not contained by landmarks
    - **Selector:** `.v-overlay-container`

---

### /biographies/aaliyah-gaston

**Violations Found:** 2
**Passed Tests:** 17

#### Moderate Issues (2)

**1. Page should contain a level-one heading**
- **Rule ID:** page-has-heading-one
- **Impact:** moderate
- **WCAG:** 
- **Description:** Ensure that the page, or at least one of its frames contains a level-one heading
- **Help URL:** https://dequeuniversity.com/rules/axe/4.10/page-has-heading-one?application=playwright
- **Elements Affected:** 1
  - **Element 1:** `<html lang="en" data-capo="" style="--nuxt-devtools-safe-area-top: env(safe-area-inset-top, 0px); --...`
    - **Issue:** Fix all of the following:
  Page must have a level-one heading
    - **Selector:** `html`

**2. All page content should be contained by landmarks**
- **Rule ID:** region
- **Impact:** moderate
- **WCAG:** 
- **Description:** Ensure all page content is contained by landmarks
- **Help URL:** https://dequeuniversity.com/rules/axe/4.10/region?application=playwright
- **Elements Affected:** 3
  - **Element 1:** `<div data-v-30119c05="" data-v-8ab7e4d4="" style="z-index: 999999 !important;">`
    - **Issue:** Fix any of the following:
  Some page content is not contained by landmarks
    - **Selector:** `div[data-v-30119c05=""][data-v-8ab7e4d4=""]`
  - **Element 2:** `<div data-v-ed978889="" class="nuxt-devtools-panel-content nuxt-devtools-label" title="Page load tim...`
    - **Issue:** Fix any of the following:
  Some page content is not contained by landmarks
    - **Selector:** `.nuxt-devtools-label`
  - **Element 3:** `<div class="v-overlay-container">`
    - **Issue:** Fix any of the following:
  Some page content is not contained by landmarks
    - **Selector:** `.v-overlay-container`

---

### /biographies/jim-blissitt-iii

**Violations Found:** 2
**Passed Tests:** 17

#### Moderate Issues (2)

**1. Page should contain a level-one heading**
- **Rule ID:** page-has-heading-one
- **Impact:** moderate
- **WCAG:** 
- **Description:** Ensure that the page, or at least one of its frames contains a level-one heading
- **Help URL:** https://dequeuniversity.com/rules/axe/4.10/page-has-heading-one?application=playwright
- **Elements Affected:** 1
  - **Element 1:** `<html lang="en" data-capo="" style="--nuxt-devtools-safe-area-top: env(safe-area-inset-top, 0px); --...`
    - **Issue:** Fix all of the following:
  Page must have a level-one heading
    - **Selector:** `html`

**2. All page content should be contained by landmarks**
- **Rule ID:** region
- **Impact:** moderate
- **WCAG:** 
- **Description:** Ensure all page content is contained by landmarks
- **Help URL:** https://dequeuniversity.com/rules/axe/4.10/region?application=playwright
- **Elements Affected:** 3
  - **Element 1:** `<div data-v-30119c05="" data-v-8ab7e4d4="" style="z-index: 999999 !important;">`
    - **Issue:** Fix any of the following:
  Some page content is not contained by landmarks
    - **Selector:** `div[data-v-30119c05=""][data-v-8ab7e4d4=""]`
  - **Element 2:** `<div data-v-ed978889="" class="nuxt-devtools-panel-content nuxt-devtools-label" title="Page load tim...`
    - **Issue:** Fix any of the following:
  Some page content is not contained by landmarks
    - **Selector:** `.nuxt-devtools-label`
  - **Element 3:** `<div class="v-overlay-container">`
    - **Issue:** Fix any of the following:
  Some page content is not contained by landmarks
    - **Selector:** `.v-overlay-container`

---

### /biographies/demetri-alexakos

**Violations Found:** 2
**Passed Tests:** 17

#### Moderate Issues (2)

**1. Page should contain a level-one heading**
- **Rule ID:** page-has-heading-one
- **Impact:** moderate
- **WCAG:** 
- **Description:** Ensure that the page, or at least one of its frames contains a level-one heading
- **Help URL:** https://dequeuniversity.com/rules/axe/4.10/page-has-heading-one?application=playwright
- **Elements Affected:** 1
  - **Element 1:** `<html lang="en" data-capo="" style="--nuxt-devtools-safe-area-top: env(safe-area-inset-top, 0px); --...`
    - **Issue:** Fix all of the following:
  Page must have a level-one heading
    - **Selector:** `html`

**2. All page content should be contained by landmarks**
- **Rule ID:** region
- **Impact:** moderate
- **WCAG:** 
- **Description:** Ensure all page content is contained by landmarks
- **Help URL:** https://dequeuniversity.com/rules/axe/4.10/region?application=playwright
- **Elements Affected:** 3
  - **Element 1:** `<div data-v-30119c05="" data-v-8ab7e4d4="" style="z-index: 999999 !important;">`
    - **Issue:** Fix any of the following:
  Some page content is not contained by landmarks
    - **Selector:** `div[data-v-30119c05=""][data-v-8ab7e4d4=""]`
  - **Element 2:** `<div data-v-ed978889="" class="nuxt-devtools-panel-content nuxt-devtools-label" title="Page load tim...`
    - **Issue:** Fix any of the following:
  Some page content is not contained by landmarks
    - **Selector:** `.nuxt-devtools-label`
  - **Element 3:** `<div class="v-overlay-container">`
    - **Issue:** Fix any of the following:
  Some page content is not contained by landmarks
    - **Selector:** `.v-overlay-container`

---

### /biographies/dr-tasha-williams

**Violations Found:** 2
**Passed Tests:** 17

#### Moderate Issues (2)

**1. Page should contain a level-one heading**
- **Rule ID:** page-has-heading-one
- **Impact:** moderate
- **WCAG:** 
- **Description:** Ensure that the page, or at least one of its frames contains a level-one heading
- **Help URL:** https://dequeuniversity.com/rules/axe/4.10/page-has-heading-one?application=playwright
- **Elements Affected:** 1
  - **Element 1:** `<html lang="en" data-capo="" style="--nuxt-devtools-safe-area-top: env(safe-area-inset-top, 0px); --...`
    - **Issue:** Fix all of the following:
  Page must have a level-one heading
    - **Selector:** `html`

**2. All page content should be contained by landmarks**
- **Rule ID:** region
- **Impact:** moderate
- **WCAG:** 
- **Description:** Ensure all page content is contained by landmarks
- **Help URL:** https://dequeuniversity.com/rules/axe/4.10/region?application=playwright
- **Elements Affected:** 3
  - **Element 1:** `<div data-v-30119c05="" data-v-8ab7e4d4="" style="z-index: 999999 !important;">`
    - **Issue:** Fix any of the following:
  Some page content is not contained by landmarks
    - **Selector:** `div[data-v-30119c05=""][data-v-8ab7e4d4=""]`
  - **Element 2:** `<div data-v-ed978889="" class="nuxt-devtools-panel-content nuxt-devtools-label" title="Page load tim...`
    - **Issue:** Fix any of the following:
  Some page content is not contained by landmarks
    - **Selector:** `.nuxt-devtools-label`
  - **Element 3:** `<div class="v-overlay-container">`
    - **Issue:** Fix any of the following:
  Some page content is not contained by landmarks
    - **Selector:** `.v-overlay-container`

---

### /graduations/2023-i2i-graduation

**Violations Found:** 2
**Passed Tests:** 19

#### Critical Issues (1)

**1. Images must have alternative text**
- **Rule ID:** image-alt
- **Impact:** critical
- **WCAG:** WCAG 2.1 Level A, wcag111
- **Description:** Ensure <img> elements have alternative text or a role of none or presentation
- **Help URL:** https://dequeuniversity.com/rules/axe/4.10/image-alt?application=playwright
- **Elements Affected:** 1
  - **Element 1:** `<img class="v-img__img v-img__img--preload v-img__img--contain" src="https://i2i.icjia-api.cloud/upl...`
    - **Issue:** Fix any of the following:
  Element does not have an alt attribute
  aria-label attribute does not exist or is empty
  aria-labelledby attribute does not exist, references elements that do not exist or references elements that are empty
  Element has no title attribute
  Element's default semantics were not overridden with role="none" or role="presentation"
    - **Selector:** `.v-img__img`

#### Moderate Issues (1)

**1. All page content should be contained by landmarks**
- **Rule ID:** region
- **Impact:** moderate
- **WCAG:** 
- **Description:** Ensure all page content is contained by landmarks
- **Help URL:** https://dequeuniversity.com/rules/axe/4.10/region?application=playwright
- **Elements Affected:** 3
  - **Element 1:** `<div data-v-30119c05="" data-v-8ab7e4d4="" style="z-index: 999999 !important;">`
    - **Issue:** Fix any of the following:
  Some page content is not contained by landmarks
    - **Selector:** `div[data-v-30119c05=""][data-v-8ab7e4d4=""]`
  - **Element 2:** `<div data-v-ed978889="" class="nuxt-devtools-panel-content nuxt-devtools-label" title="Page load tim...`
    - **Issue:** Fix any of the following:
  Some page content is not contained by landmarks
    - **Selector:** `.nuxt-devtools-label`
  - **Element 3:** `<div class="v-overlay-container">`
    - **Issue:** Fix any of the following:
  Some page content is not contained by landmarks
    - **Selector:** `.v-overlay-container`

---

### /announcements/i2i-team-growth

**Violations Found:** 1
**Passed Tests:** 19

#### Moderate Issues (1)

**1. All page content should be contained by landmarks**
- **Rule ID:** region
- **Impact:** moderate
- **WCAG:** 
- **Description:** Ensure all page content is contained by landmarks
- **Help URL:** https://dequeuniversity.com/rules/axe/4.10/region?application=playwright
- **Elements Affected:** 3
  - **Element 1:** `<div data-v-30119c05="" data-v-8ab7e4d4="" style="z-index: 999999 !important;">`
    - **Issue:** Fix any of the following:
  Some page content is not contained by landmarks
    - **Selector:** `div[data-v-30119c05=""][data-v-8ab7e4d4=""]`
  - **Element 2:** `<div data-v-ed978889="" class="nuxt-devtools-panel-content nuxt-devtools-label" title="Page load tim...`
    - **Issue:** Fix any of the following:
  Some page content is not contained by landmarks
    - **Selector:** `.nuxt-devtools-label`
  - **Element 3:** `<div class="v-overlay-container">`
    - **Issue:** Fix any of the following:
  Some page content is not contained by landmarks
    - **Selector:** `.v-overlay-container`

---

### /graduations

**Violations Found:** 2
**Passed Tests:** 19

#### Critical Issues (1)

**1. Images must have alternative text**
- **Rule ID:** image-alt
- **Impact:** critical
- **WCAG:** WCAG 2.1 Level A, wcag111
- **Description:** Ensure <img> elements have alternative text or a role of none or presentation
- **Help URL:** https://dequeuniversity.com/rules/axe/4.10/image-alt?application=playwright
- **Elements Affected:** 1
  - **Element 1:** `<img class="v-img__img v-img__img--cover" src="https://i2i.icjia-api.cloud/uploads/small_graduation_...`
    - **Issue:** Fix any of the following:
  Element does not have an alt attribute
  aria-label attribute does not exist or is empty
  aria-labelledby attribute does not exist, references elements that do not exist or references elements that are empty
  Element has no title attribute
  Element's default semantics were not overridden with role="none" or role="presentation"
    - **Selector:** `.v-img__img`

#### Moderate Issues (1)

**1. All page content should be contained by landmarks**
- **Rule ID:** region
- **Impact:** moderate
- **WCAG:** 
- **Description:** Ensure all page content is contained by landmarks
- **Help URL:** https://dequeuniversity.com/rules/axe/4.10/region?application=playwright
- **Elements Affected:** 3
  - **Element 1:** `<div data-v-30119c05="" data-v-8ab7e4d4="" style="z-index: 999999 !important;">`
    - **Issue:** Fix any of the following:
  Some page content is not contained by landmarks
    - **Selector:** `div[data-v-30119c05=""][data-v-8ab7e4d4=""]`
  - **Element 2:** `<div class="v-overlay-container">`
    - **Issue:** Fix any of the following:
  Some page content is not contained by landmarks
    - **Selector:** `.v-overlay-container`
  - **Element 3:** `<div data-v-ed978889="" class="nuxt-devtools-panel-content nuxt-devtools-label" title="Page load tim...`
    - **Issue:** Fix any of the following:
  Some page content is not contained by landmarks
    - **Selector:** `.nuxt-devtools-label`

---

### /program-overview

**Violations Found:** 3
**Passed Tests:** 19

#### Moderate Issues (2)

**1. Page should contain a level-one heading**
- **Rule ID:** page-has-heading-one
- **Impact:** moderate
- **WCAG:** 
- **Description:** Ensure that the page, or at least one of its frames contains a level-one heading
- **Help URL:** https://dequeuniversity.com/rules/axe/4.10/page-has-heading-one?application=playwright
- **Elements Affected:** 1
  - **Element 1:** `<html lang="en" data-capo="" style="--nuxt-devtools-safe-area-top: env(safe-area-inset-top, 0px); --...`
    - **Issue:** Fix all of the following:
  Page must have a level-one heading
    - **Selector:** `html`

**2. All page content should be contained by landmarks**
- **Rule ID:** region
- **Impact:** moderate
- **WCAG:** 
- **Description:** Ensure all page content is contained by landmarks
- **Help URL:** https://dequeuniversity.com/rules/axe/4.10/region?application=playwright
- **Elements Affected:** 3
  - **Element 1:** `<div data-v-30119c05="" data-v-8ab7e4d4="" style="z-index: 999999 !important;">`
    - **Issue:** Fix any of the following:
  Some page content is not contained by landmarks
    - **Selector:** `div[data-v-30119c05=""][data-v-8ab7e4d4=""]`
  - **Element 2:** `<div class="v-overlay-container">`
    - **Issue:** Fix any of the following:
  Some page content is not contained by landmarks
    - **Selector:** `.v-overlay-container`
  - **Element 3:** `<div data-v-ed978889="" class="nuxt-devtools-panel-content nuxt-devtools-label" title="Page load tim...`
    - **Issue:** Fix any of the following:
  Some page content is not contained by landmarks
    - **Selector:** `.nuxt-devtools-label`

#### Minor Issues (1)

**1. id attribute value must be unique**
- **Rule ID:** duplicate-id
- **Impact:** minor
- **WCAG:** wcag2a-obsolete, wcag411
- **Description:** Ensure every id attribute value is unique
- **Help URL:** https://dequeuniversity.com/rules/axe/4.10/duplicate-id?application=playwright
- **Elements Affected:** 1
  - **Element 1:** `<div id="program-overview" data-v-inspector="pages/program-overview/index.vue:3:5" data-v-87606d80="...`
    - **Issue:** Fix any of the following:
  Document has multiple static elements with the same id attribute: program-overview
    - **Selector:** `#main-content > div:nth-child(2) > div[data-v-87606d80=""]`

---

### /search

**Violations Found:** 1
**Passed Tests:** 21

#### Moderate Issues (1)

**1. All page content should be contained by landmarks**
- **Rule ID:** region
- **Impact:** moderate
- **WCAG:** 
- **Description:** Ensure all page content is contained by landmarks
- **Help URL:** https://dequeuniversity.com/rules/axe/4.10/region?application=playwright
- **Elements Affected:** 3
  - **Element 1:** `<div data-v-30119c05="" data-v-8ab7e4d4="" style="z-index: 999999 !important;">`
    - **Issue:** Fix any of the following:
  Some page content is not contained by landmarks
    - **Selector:** `div[data-v-30119c05=""][data-v-8ab7e4d4=""]`
  - **Element 2:** `<div class="v-overlay-container">`
    - **Issue:** Fix any of the following:
  Some page content is not contained by landmarks
    - **Selector:** `.v-overlay-container`
  - **Element 3:** `<div data-v-ed978889="" class="nuxt-devtools-panel-content nuxt-devtools-label" title="Page load tim...`
    - **Issue:** Fix any of the following:
  Some page content is not contained by landmarks
    - **Selector:** `.nuxt-devtools-label`

---

### /translate

**Violations Found:** 1
**Passed Tests:** 19

#### Moderate Issues (1)

**1. All page content should be contained by landmarks**
- **Rule ID:** region
- **Impact:** moderate
- **WCAG:** 
- **Description:** Ensure all page content is contained by landmarks
- **Help URL:** https://dequeuniversity.com/rules/axe/4.10/region?application=playwright
- **Elements Affected:** 3
  - **Element 1:** `<div data-v-30119c05="" data-v-8ab7e4d4="" style="z-index: 999999 !important;">`
    - **Issue:** Fix any of the following:
  Some page content is not contained by landmarks
    - **Selector:** `div[data-v-30119c05=""][data-v-8ab7e4d4=""]`
  - **Element 2:** `<div class="v-overlay-container">`
    - **Issue:** Fix any of the following:
  Some page content is not contained by landmarks
    - **Selector:** `.v-overlay-container`
  - **Element 3:** `<div data-v-ed978889="" class="nuxt-devtools-panel-content nuxt-devtools-label" title="Page load tim...`
    - **Issue:** Fix any of the following:
  Some page content is not contained by landmarks
    - **Selector:** `.nuxt-devtools-label`

---

### /contact

**Violations Found:** 2
**Passed Tests:** 19

#### Moderate Issues (2)

**1. Page should contain a level-one heading**
- **Rule ID:** page-has-heading-one
- **Impact:** moderate
- **WCAG:** 
- **Description:** Ensure that the page, or at least one of its frames contains a level-one heading
- **Help URL:** https://dequeuniversity.com/rules/axe/4.10/page-has-heading-one?application=playwright
- **Elements Affected:** 1
  - **Element 1:** `<html lang="en" data-capo="" style="--nuxt-devtools-safe-area-top: env(safe-area-inset-top, 0px); --...`
    - **Issue:** Fix all of the following:
  Page must have a level-one heading
    - **Selector:** `html`

**2. All page content should be contained by landmarks**
- **Rule ID:** region
- **Impact:** moderate
- **WCAG:** 
- **Description:** Ensure all page content is contained by landmarks
- **Help URL:** https://dequeuniversity.com/rules/axe/4.10/region?application=playwright
- **Elements Affected:** 3
  - **Element 1:** `<div data-v-30119c05="" data-v-8ab7e4d4="" style="z-index: 999999 !important;">`
    - **Issue:** Fix any of the following:
  Some page content is not contained by landmarks
    - **Selector:** `div[data-v-30119c05=""][data-v-8ab7e4d4=""]`
  - **Element 2:** `<div class="v-overlay-container">`
    - **Issue:** Fix any of the following:
  Some page content is not contained by landmarks
    - **Selector:** `.v-overlay-container`
  - **Element 3:** `<div data-v-ed978889="" class="nuxt-devtools-panel-content nuxt-devtools-label" title="Page load tim...`
    - **Issue:** Fix any of the following:
  Some page content is not contained by landmarks
    - **Selector:** `.nuxt-devtools-label`

---

### /biographies

**Violations Found:** 1
**Passed Tests:** 19

#### Moderate Issues (1)

**1. All page content should be contained by landmarks**
- **Rule ID:** region
- **Impact:** moderate
- **WCAG:** 
- **Description:** Ensure all page content is contained by landmarks
- **Help URL:** https://dequeuniversity.com/rules/axe/4.10/region?application=playwright
- **Elements Affected:** 3
  - **Element 1:** `<div data-v-30119c05="" data-v-8ab7e4d4="" style="z-index: 999999 !important;">`
    - **Issue:** Fix any of the following:
  Some page content is not contained by landmarks
    - **Selector:** `div[data-v-30119c05=""][data-v-8ab7e4d4=""]`
  - **Element 2:** `<div class="v-overlay-container">`
    - **Issue:** Fix any of the following:
  Some page content is not contained by landmarks
    - **Selector:** `.v-overlay-container`
  - **Element 3:** `<div data-v-ed978889="" class="nuxt-devtools-panel-content nuxt-devtools-label" title="Page load tim...`
    - **Issue:** Fix any of the following:
  Some page content is not contained by landmarks
    - **Selector:** `.nuxt-devtools-label`

---

### /announcements

**Violations Found:** 1
**Passed Tests:** 19

#### Moderate Issues (1)

**1. All page content should be contained by landmarks**
- **Rule ID:** region
- **Impact:** moderate
- **WCAG:** 
- **Description:** Ensure all page content is contained by landmarks
- **Help URL:** https://dequeuniversity.com/rules/axe/4.10/region?application=playwright
- **Elements Affected:** 3
  - **Element 1:** `<div data-v-30119c05="" data-v-8ab7e4d4="" style="z-index: 999999 !important;">`
    - **Issue:** Fix any of the following:
  Some page content is not contained by landmarks
    - **Selector:** `div[data-v-30119c05=""][data-v-8ab7e4d4=""]`
  - **Element 2:** `<div class="v-overlay-container">`
    - **Issue:** Fix any of the following:
  Some page content is not contained by landmarks
    - **Selector:** `.v-overlay-container`
  - **Element 3:** `<div data-v-ed978889="" class="nuxt-devtools-panel-content nuxt-devtools-label" title="Page load tim...`
    - **Issue:** Fix any of the following:
  Some page content is not contained by landmarks
    - **Selector:** `.nuxt-devtools-label`

---

### /resources

**Violations Found:** 3
**Passed Tests:** 18

#### Critical Issues (1)

**1. Images must have alternative text**
- **Rule ID:** image-alt
- **Impact:** critical
- **WCAG:** WCAG 2.1 Level A, wcag111
- **Description:** Ensure <img> elements have alternative text or a role of none or presentation
- **Help URL:** https://dequeuniversity.com/rules/axe/4.10/image-alt?application=playwright
- **Elements Affected:** 5
  - **Element 1:** `<img class="v-img__img v-img__img--cover" src="https://i2i.icjia-api.cloud/uploads/thumbnail_Meet_th...`
    - **Issue:** Fix any of the following:
  Element does not have an alt attribute
  aria-label attribute does not exist or is empty
  aria-labelledby attribute does not exist, references elements that do not exist or references elements that are empty
  Element has no title attribute
  Element's default semantics were not overridden with role="none" or role="presentation"
    - **Selector:** `.v-col-md-6.v-col-12.d-flex:nth-child(1) > .v-card--link.flex-column.info-card > .flex-no-wrap.justify-space-between.d-flex > .v-avatar.v-avatar--density-default.v-avatar--variant-flat > .v-responsive.v-img[data-v-0b9f8b3a=""] > .v-img__img.v-img__img--cover`
  - **Element 2:** `<img class="v-img__img v-img__img--cover" src="https://i2i.icjia-api.cloud/uploads/resources_Grants_...`
    - **Issue:** Fix any of the following:
  Element does not have an alt attribute
  aria-label attribute does not exist or is empty
  aria-labelledby attribute does not exist, references elements that do not exist or references elements that are empty
  Element has no title attribute
  Element's default semantics were not overridden with role="none" or role="presentation"
    - **Selector:** `.v-col-md-6.v-col-12.d-flex:nth-child(2) > .v-card--link.flex-column.info-card > .flex-no-wrap.justify-space-between.d-flex > .v-avatar.v-avatar--density-default.v-avatar--variant-flat > .v-responsive.v-img[data-v-0b9f8b3a=""] > .v-img__img.v-img__img--cover`
  - **Element 3:** `<img class="v-img__img v-img__img--cover" src="https://i2i.icjia-api.cloud/uploads/thumbnail_Trainin...`
    - **Issue:** Fix any of the following:
  Element does not have an alt attribute
  aria-label attribute does not exist or is empty
  aria-labelledby attribute does not exist, references elements that do not exist or references elements that are empty
  Element has no title attribute
  Element's default semantics were not overridden with role="none" or role="presentation"
    - **Selector:** `.v-col-md-6.v-col-12.d-flex:nth-child(3) > .v-card--link.flex-column.info-card > .flex-no-wrap.justify-space-between.d-flex > .v-avatar.v-avatar--density-default.v-avatar--variant-flat > .v-responsive.v-img[data-v-0b9f8b3a=""] > .v-img__img.v-img__img--cover`
  - **Element 4:** `<img class="v-img__img v-img__img--cover" src="https://i2i.icjia-api.cloud/uploads/thumbnail_i2i_Gra...`
    - **Issue:** Fix any of the following:
  Element does not have an alt attribute
  aria-label attribute does not exist or is empty
  aria-labelledby attribute does not exist, references elements that do not exist or references elements that are empty
  Element has no title attribute
  Element's default semantics were not overridden with role="none" or role="presentation"
    - **Selector:** `.v-col-md-6.v-col-12.d-flex:nth-child(4) > .v-card--link.flex-column.info-card > .flex-no-wrap.justify-space-between.d-flex > .v-avatar.v-avatar--density-default.v-avatar--variant-flat > .v-responsive.v-img[data-v-0b9f8b3a=""] > .v-img__img.v-img__img--cover`
  - **Element 5:** `<img class="v-img__img v-img__img--cover" src="https://i2i.icjia-api.cloud/uploads/Special_Announcem...`
    - **Issue:** Fix any of the following:
  Element does not have an alt attribute
  aria-label attribute does not exist or is empty
  aria-labelledby attribute does not exist, references elements that do not exist or references elements that are empty
  Element has no title attribute
  Element's default semantics were not overridden with role="none" or role="presentation"
    - **Selector:** `.v-col-md-6.v-col-12.d-flex:nth-child(5) > .v-card--link.flex-column.info-card > .flex-no-wrap.justify-space-between.d-flex > .v-avatar.v-avatar--density-default.v-avatar--variant-flat > .v-responsive.v-img[data-v-0b9f8b3a=""] > .v-img__img.v-img__img--cover`

#### Moderate Issues (2)

**1. Page should contain a level-one heading**
- **Rule ID:** page-has-heading-one
- **Impact:** moderate
- **WCAG:** 
- **Description:** Ensure that the page, or at least one of its frames contains a level-one heading
- **Help URL:** https://dequeuniversity.com/rules/axe/4.10/page-has-heading-one?application=playwright
- **Elements Affected:** 1
  - **Element 1:** `<html lang="en" data-capo="" style="--nuxt-devtools-safe-area-top: env(safe-area-inset-top, 0px); --...`
    - **Issue:** Fix all of the following:
  Page must have a level-one heading
    - **Selector:** `html`

**2. All page content should be contained by landmarks**
- **Rule ID:** region
- **Impact:** moderate
- **WCAG:** 
- **Description:** Ensure all page content is contained by landmarks
- **Help URL:** https://dequeuniversity.com/rules/axe/4.10/region?application=playwright
- **Elements Affected:** 3
  - **Element 1:** `<div data-v-30119c05="" data-v-8ab7e4d4="" style="z-index: 999999 !important;">`
    - **Issue:** Fix any of the following:
  Some page content is not contained by landmarks
    - **Selector:** `div[data-v-30119c05=""][data-v-8ab7e4d4=""]`
  - **Element 2:** `<div class="v-overlay-container">`
    - **Issue:** Fix any of the following:
  Some page content is not contained by landmarks
    - **Selector:** `.v-overlay-container`
  - **Element 3:** `<div data-v-ed978889="" class="nuxt-devtools-panel-content nuxt-devtools-label" title="Page load tim...`
    - **Issue:** Fix any of the following:
  Some page content is not contained by landmarks
    - **Selector:** `.nuxt-devtools-label`

---

### /cohorts

**Violations Found:** 3
**Passed Tests:** 19

#### Critical Issues (1)

**1. Images must have alternative text**
- **Rule ID:** image-alt
- **Impact:** critical
- **WCAG:** WCAG 2.1 Level A, wcag111
- **Description:** Ensure <img> elements have alternative text or a role of none or presentation
- **Help URL:** https://dequeuniversity.com/rules/axe/4.10/image-alt?application=playwright
- **Elements Affected:** 1
  - **Element 1:** `<img class="v-img__img v-img__img--contain" src="/logos/image-equiticity.jpg" style="">`
    - **Issue:** Fix any of the following:
  Element does not have an alt attribute
  aria-label attribute does not exist or is empty
  aria-labelledby attribute does not exist, references elements that do not exist or references elements that are empty
  Element has no title attribute
  Element's default semantics were not overridden with role="none" or role="presentation"
    - **Selector:** `img[src$="image-equiticity.jpg"]`

#### Moderate Issues (2)

**1. Page should contain a level-one heading**
- **Rule ID:** page-has-heading-one
- **Impact:** moderate
- **WCAG:** 
- **Description:** Ensure that the page, or at least one of its frames contains a level-one heading
- **Help URL:** https://dequeuniversity.com/rules/axe/4.10/page-has-heading-one?application=playwright
- **Elements Affected:** 1
  - **Element 1:** `<html lang="en" data-capo="" style="--nuxt-devtools-safe-area-top: env(safe-area-inset-top, 0px); --...`
    - **Issue:** Fix all of the following:
  Page must have a level-one heading
    - **Selector:** `html`

**2. All page content should be contained by landmarks**
- **Rule ID:** region
- **Impact:** moderate
- **WCAG:** 
- **Description:** Ensure all page content is contained by landmarks
- **Help URL:** https://dequeuniversity.com/rules/axe/4.10/region?application=playwright
- **Elements Affected:** 3
  - **Element 1:** `<div data-v-30119c05="" data-v-8ab7e4d4="" style="z-index: 999999 !important;">`
    - **Issue:** Fix any of the following:
  Some page content is not contained by landmarks
    - **Selector:** `div[data-v-30119c05=""][data-v-8ab7e4d4=""]`
  - **Element 2:** `<div class="v-overlay-container">`
    - **Issue:** Fix any of the following:
  Some page content is not contained by landmarks
    - **Selector:** `.v-overlay-container`
  - **Element 3:** `<div data-v-ed978889="" class="nuxt-devtools-panel-content nuxt-devtools-label" title="Page load tim...`
    - **Issue:** Fix any of the following:
  Some page content is not contained by landmarks
    - **Selector:** `.nuxt-devtools-label`

---

## Color Contrast Issues Summary

**Total Color Contrast Violations:** 1

### /privacy

**Element 1:**
- **HTML:** `<a href="mailto:webmaster@illinois.gov" rel="noopener noreferrer" data-v-inspector="node_modules/@nuxtjs/mdc/dist/runtime/components/prose/ProseA.vue:...`
- **Current Contrast Ratio:** 5.41:1
- **Required Contrast Ratio:** 7:1:1

