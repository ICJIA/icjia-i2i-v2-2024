# I2I Website Accessibility Audit Report

**Generated:** 2025-10-15T14:55:56.004Z
**Total Pages Audited:** 27
**Base URL:** http://localhost:8000

## Executive Summary

- **Total Accessibility Violations:** 1
- **Total Passed Tests:** 522
- **Pages with Violations:** 1/27
- **Pages with Errors:** 0/27

## Violations by Severity

- **Critical:** 0
- **Serious:** 1
- **Moderate:** 0
- **Minor:** 0

## Detailed Findings by Page

### /

**✅ No accessibility violations found**
**Passed Tests:** 20

### /privacy

**✅ No accessibility violations found**
**Passed Tests:** 19

### /training-and-technical-assistance

**✅ No accessibility violations found**
**Passed Tests:** 19

### /grant-opportunities

**✅ No accessibility violations found**
**Passed Tests:** 19

### /biographies/clair-daney

**✅ No accessibility violations found**
**Passed Tests:** 19

### /biographies/cornelius-davis

**✅ No accessibility violations found**
**Passed Tests:** 19

### /biographies/katherine-l-staten

**✅ No accessibility violations found**
**Passed Tests:** 19

### /biographies/courtney-wade

**✅ No accessibility violations found**
**Passed Tests:** 19

### /biographies/andrea-gatewood

**✅ No accessibility violations found**
**Passed Tests:** 19

### /biographies/brandon-hilton

**✅ No accessibility violations found**
**Passed Tests:** 19

### /biographies/chandrea-chaiyarat

**✅ No accessibility violations found**
**Passed Tests:** 19

### /biographies/shyam-limachia

**✅ No accessibility violations found**
**Passed Tests:** 19

### /biographies/aaliyah-gaston

**✅ No accessibility violations found**
**Passed Tests:** 19

### /biographies/jim-blissitt-iii

**✅ No accessibility violations found**
**Passed Tests:** 19

### /biographies/demetri-alexakos

**✅ No accessibility violations found**
**Passed Tests:** 19

### /biographies/dr-tasha-williams

**✅ No accessibility violations found**
**Passed Tests:** 19

### /graduations/2023-i2i-graduation

**✅ No accessibility violations found**
**Passed Tests:** 20

### /announcements/i2i-team-growth

**✅ No accessibility violations found**
**Passed Tests:** 19

### /graduations

**✅ No accessibility violations found**
**Passed Tests:** 20

### /program-overview

**✅ No accessibility violations found**
**Passed Tests:** 20

### /search

**✅ No accessibility violations found**
**Passed Tests:** 21

### /translate

**Violations Found:** 1
**Passed Tests:** 19

#### Serious Issues (1)

**1. Elements must meet enhanced color contrast ratio thresholds**
- **Rule ID:** color-contrast-enhanced
- **Impact:** serious
- **WCAG:** WCAG 2.1 Level AAA, wcag146
- **Description:** Ensure the contrast between foreground and background colors meets WCAG 2 AAA enhanced contrast ratio thresholds
- **Help URL:** https://dequeuniversity.com/rules/axe/4.10/color-contrast-enhanced?application=playwright
- **Elements Affected:** 1
  - **Element 1:** `<a href="mailto:LAPRequests@illinois.gov">LAPRequests@illinois.gov</a>`
    - **Issue:** Fix any of the following:
  Element has insufficient color contrast of 5.41 (foreground color: #0366d6, background color: #ffffff, font size: 12.0pt (16px), font weight: bold). Expected contrast ratio of 7:1
    - **Selector:** `.mt-3.text-center > a`

---

### /contact

**✅ No accessibility violations found**
**Passed Tests:** 20

### /biographies

**✅ No accessibility violations found**
**Passed Tests:** 19

### /announcements

**✅ No accessibility violations found**
**Passed Tests:** 19

### /resources

**✅ No accessibility violations found**
**Passed Tests:** 20

### /cohorts

**✅ No accessibility violations found**
**Passed Tests:** 20

## Color Contrast Issues Summary

**Total Color Contrast Violations:** 1

### /translate

**Element 1:**
- **HTML:** `<a href="mailto:LAPRequests@illinois.gov">LAPRequests@illinois.gov</a>`
- **Current Contrast Ratio:** 5.41:1
- **Required Contrast Ratio:** 7:1:1

