# IDS Accessibility Assessment — i2i v3 draft — LLM-ready edition

The official IDS assessment of the draft i2i website (v3--i2i.netlify.app) · September 22, 2026 · updated December 16, 2026

> **What this file is.** A plain-text copy of the report at https://i2i-docs.netlify.app/IDS-accessibility-assessment-i2i-v3draft.html, prepared so that anyone — a manager, an accessibility advocate, an auditor — can paste it into an AI assistant (Claude, ChatGPT, Gemini or any other) and ask it to check the document. Pictures are replaced with their written descriptions in square brackets; nothing else is changed. The Markdown source and, for the audit, the raw results as JSON are published beside it.
>
> **How to use it.** Paste the whole file into the assistant, then ask, for example: "Summarise what was checked and what was found." "List every claim in this document that could be verified against the live site, and say how." "Is anything here internally inconsistent?" "What would a screen-reader user still struggle with?" "Re-run the checks: which free tools were used, on which pages, and with what settings?"
>
> **A note on scale.** Numbers in the document are exact counts from the tools named beside them; times are Central Time on the date given. Where a tool could not decide something, the document says so and records the check that settled it.
>
> The raw results behind every table are at https://i2i-docs.netlify.app/IDS-accessibility-assessment-i2i-v3draft.json; the screenshots at https://i2i-docs.netlify.app/IDS-accessibility-assessment-i2i-v3draft-screens.html; the companion progress report at https://i2i-docs.netlify.app/i2i-v3-progress-report-v1.1.llm.md. Section 7 is an independent audit made with the official Lighthouse and axe-core packages and no MCP server, placed beside the MCP results page by page; section 8 is a third engine, HTML_CodeSniffer through Pa11y, which shares no code with axe-core; the section "How to get a second opinion" tells you how to repeat any of them.
>
> **If you are checking this site yourself and do not have ICJIA's MCP servers — you do not need them.** The four servers named in these reports (lightcap, axecap, contrastcap, viewcap) are thin wrappers that let an AI assistant drive four ordinary, free tools. The tools themselves produced every number in this document, and all four can be run without any assistant or server:
>
> - **Lighthouse (Google)** is built into the Chrome browser: open the page, press F12, choose the *Lighthouse* tab, tick all four categories, choose *Mobile* or *Desktop*, and click *Analyze page load*. Or paste the address into https://pagespeed.web.dev/. Or on a command line: `npx lighthouse <address> --view` (add `--preset=desktop` for the desktop profile).
> - **axe-core (Deque)** is the free axe DevTools browser extension for Chrome, Edge or Firefox: open the page, press F12, choose the *axe DevTools* tab and click *Scan all of my page* (tick *Best practices* to match these reports). Or on a command line: `npx @axe-core/cli <address>`. For dark mode, first set the browser's *Rendering* panel (or the device itself) to prefer a dark colour scheme.
> - **Colour contrast**: the axe scan above measures text on plain backgrounds; for text over a gradient or a photograph, select the text in Chrome DevTools and read the contrast ratio shown on its colour swatch, or use https://webaim.org/resources/contrastchecker/ or https://wave.webaim.org/.
> - **Screenshots**: Chrome DevTools > *Run command* > *Capture full size screenshot*, in a phone-sized and a desktop-sized window.
>
> Expect the same Accessibility, Best Practices and SEO scores to the point, 0 axe-core violations, and a Performance score within a few points (it is a timing measurement and moves a little between runs). The pages, the settings and the exact figures to compare against are all in this document. The accessibility audit also contains an independent audit made with exactly these official packages, with no MCP server involved, placed beside the MCP results page by page.
---


> ## If you read one thing, read this
>
> **December 16, 2026: the latest result.** All 37 pages were checked again on the deployed draft, at commit `217e51d`. axe-core found 0 violations (148 scans), Pa11y found 0 errors (74 scans), and Lighthouse scored accessibility 100 on every page (74 audits). **Closer tests in December, against WCAG 2.2 Level AA, found seven failures that the scanners do not report. All seven are fixed and re-tested** (section 14). Pa11y also reported one error on every page, about the footer logo's link, and that is fixed too. Pa11y still gives 94 warnings: each asks whether a logo is meant to be skipped by screen readers, and each is. No hands-on screen-reader test has been done yet, so this report does not claim full conformance. The paragraphs below are the September record.
>
> **The draft i2i website passes every automated accessibility check we can run, on every one of its 37 pages, on a phone and on a desktop, with the operating system set to light mode and to dark mode. All 37 were checked again on September 24, 2026, with all three engines: axe-core 0 violations (176 scans), Pa11y 0 errors and 0 warnings (152 scans), Lighthouse accessibility 100 on every page (74 audits); and twice more on September 25, 2026, on a phone and a desktop, with the same result each time: axe-core 0 violations (74 scans), Pa11y 0 errors and 0 warnings (74 scans), Lighthouse accessibility 100 on every page (74 audits).** The first audit, on September 22, covered the 35 pages then in the site map, and the two added that day (section 1).
>
> **210 axe-core scans found 0 violations, and 140 scans by a second, independently written engine (HTML_CodeSniffer, through Pa11y) found one error on one page, fixed the same day and confirmed gone on the live site. Its 2,884 warnings — questions for a human, not failures — were traced to ten patterns in the site's code and removed the same day: the re-run on the deployed site reports 0 errors and 0 warnings on all 37 pages, and a final check on the day's last deploy 0 errors and 0 warnings on all 37 pages.** 70 Google Lighthouse audits scored **100 out of 100 for accessibility on every page**, and 100 for best practice and findability (SEO) on every page too. Speed scored 100 on every desktop page and 97–100 on every phone page (average 99.9). Colour contrast was measured on every page four ways — by two rule engines in all four screen/colour modes, by pixel sampling, and by reviewing 70 full-page screenshots one by one — and passes everywhere.
>
> **Every picture now has a written description ("alt text") for screen readers, and it lives in one place.** The site's picture library in the content system held 96 images and not one had a description. All 96 were written on the day of the audit, September 22, 2026. The site was changed to read them, and the 57 pictures that appear on the site were checked one by one in the built pages: all 57 show their description. Every page has a working "Skip to main content" link.
>
> **Two things were found and fixed the same day**: a link that was told apart from its sentence by colour alone, and gallery photographs sent to phones at full camera size. **Three requests from i2i were also built the same day**: the Grant Opportunities page is back in the site map, an "archived" switch for every kind of content (with an Archive page that keeps retired material readable), and these reports in editions that an AI assistant can check.
>
> **September 23, 2026: four more fixes, and one failure outside the site.** Checking IDS's ADA website-classification workbook against the draft, page by page, found four things no scanner reports: a menu whose code described it wrongly, notices meant for i2i that would have reached the live site, archived content with no date on it, and nothing linking to the Archive page. All four are fixed and re-checked on the deployed draft: **148 axe-core scans, 0 violations**. The one failure found is outside the site: the **Newsletter** sign-up page, which Constant Contact hosts, is not accessible, and only ICJIA Communications, working with Constant Contact, can fix it (section 14; that day's first check reached Cloudflare's bot-check page instead of the form, corrected September 24). Later the same day the photo galleries were rebuilt for keyboard and screen-reader users, with Previous and Next photo buttons and a one-line keyboard guide on every gallery, and the two forms were checked step by step: no scanner failures, and four problems in how they reported mistakes, fixed the same day.
>
> **September 24, 2026: re-checked, and every note in IDS's workbook answered.** Each accessibility note IDS pre-filled in its classification workbook was checked against the draft, page by page, and every one is answered (section 14). The photo galleries now work with the left and right arrow keys as soon as a photo is on screen, with no Tab needed; long biographies are no longer cut off on phones; the team page is one column on a narrow screen and two on a wider one; search results are marked up as a proper list; the "i2i Team Growth" announcement and the 2023 graduation were archived, each old address saying so and how to ask for the page; and a heading-order warning, a side effect of a September 23 change, was found and fixed. The Newsletter page is still not accessible — checked again in an ordinary browser, it fails for missing field labels, an invalid language code, low contrast and limited zoom — and it belongs to ICJIA Communications, not i2i (section 14).
>
> **September 25, 2026: checked twice more, and Announcements taken out of view.** All 37 pages were checked again on the deployed draft, on a phone and a desktop, with all three engines: in the morning, and again after the day's one change to the site. Both times axe-core found 0 violations in 74 scans, Pa11y 0 errors and 0 warnings in 74 scans, and Lighthouse scored accessibility 100 in 74 audits; the two forms, checked the same morning as loaded, with their errors showing and after sending, had no failures either. The change: Announcements, whose one post was archived on September 24, is out of the menu, the Resources page, the site map and site search, and marked noindex, while it has no current post. The page still opens at its address, and it comes back by itself at the first site build after a new post is published (section 14).

> ## How this was tested
>
> **Three industry-standard accessibility scanners, and every page went through all three.** Google Lighthouse, Deque's axe-core and Pa11y are the free, widely used tools that accessibility professionals run. Lighthouse's accessibility checks are built on axe-core; Pa11y runs a separately written engine (HTML_CodeSniffer), so two independent sets of rules looked at every page.
>
> **Scanners are not the whole story, so manual testing is always recommended.** A scanner finds what a machine can measure — colour contrast, missing labels, page structure — but not whether a page makes sense to someone using a keyboard or a screen reader. This audit adds checks a scanner cannot make on its own — the "needs review" items (section 9), a screenshot-by-screenshot review of every page (section 10), the skip links (section 11) and every picture's description (section 12) — and a full manual review with a keyboard and a screen reader should still follow. **No screen-reader testing (JAWS, VoiceOver) has been done yet: every result in this report comes from automated tools.**

---

## Contents

1. [What was audited, when, and with what](#what-was-audited-when-and-with-what)
2. [The tools, in plain English](#the-tools-in-plain-english)
3. [The pages](#the-pages)
4. [Google Lighthouse — every page, mobile and desktop](#google-lighthouse-every-page-mobile-and-desktop)
5. [axe-core — every page, mobile and desktop](#axe-core-every-page-mobile-and-desktop)
6. [axe-core — light mode and dark mode](#axe-core-light-mode-and-dark-mode)
7. [A second, independent audit — the same checks without the MCP servers, side by side](#a-second-independent-audit-the-same-checks-without-the-mcp-servers-side-by-side)
8. [A third engine: Pa11y and HTML_CodeSniffer, every page, every mode](#a-third-engine-pa11y-and-html_codesniffer-every-page-every-mode)
9. [The "needs review" items, checked one by one](#the-needs-review-items-checked-one-by-one)
10. [Colour contrast, page by page, in every mode](#colour-contrast-page-by-page-in-every-mode)
11. [Skip links](#skip-links)
12. [Pictures and their alt text](#pictures-and-their-alt-text)
13. [Every picture in the content system, its alt text, and where it shows](#every-picture-in-the-content-system-its-alt-text-and-where-it-shows)
14. [What was fixed and built on September 22, 2026](#what-was-fixed-and-built-on-september-22-2026)
15. [What i2i still needs to do](#what-i2i-still-needs-to-do)
16. [Other observations](#other-observations)
17. [How to get a second opinion](#how-to-get-a-second-opinion)
18. [Appendix: raw evidence, settings, and machine-readable editions](#appendix-raw-evidence-settings-and-machine-readable-editions)

---

## 1. What was audited, when, and with what

| What | Detail |
|---|---|
| **Website** | The draft, at [https://v3--i2i.netlify.app](https://v3--i2i.netlify.app). The live site, i2i.illinois.gov, was not part of this audit. |
| **Version audited** | The `v3` branch at commit `cdfe9d6`, which is exactly what the draft address was serving during the morning audit. The fixes in section 14 were made on top of it the same day and deployed as commit `c452360`; section 7 and section 8 also carry the re-run of the official engines against that deployed version, and section 14 the final verification. |
| **When** | September 22, 2026, between 09:20:31 and 10:49:52 Central Time (UTC−5) for the audit itself, and 13:24:17–13:55:05 for the re-run after the fixes, and 16:19:58–16:22:14 for the final Pa11y check on the last deploy. Every table gives the exact time of each run. |
| **Pages** | All 35 pages in the site map — every page the site publishes — plus the two pages added on September 22, 2026 — checked on the local build that morning (section 3), and on the deployed site in the re-run. |
| **Screens** | Mobile and desktop, for every tool that can switch. |
| **Colour modes** | Light and dark (the operating system's "prefers dark" setting), for the accessibility scans, the contrast rule and the screenshots. |
| **Google Lighthouse** | Version 13.4.0, run through ICJIA's `lightcap` MCP server v0.2.0. Four categories: performance, accessibility, best practices, SEO. 70 runs. |
| **axe-core (Deque)** | Version 4.13.0. Run two ways: through ICJIA's `axecap` MCP server v0.2.0 (70 runs, WCAG 2.2 A + AA rules plus best-practice rules, "needs review" items included), and through a Playwright 1.60.0 script in Chrome 148.0.7778.96 so the browser could be switched between light and dark mode (140 runs, same rule set). |
| **contrastcap** | ICJIA's contrast MCP server v0.1.7, run on all 35 pages: 957 text elements measured by sampling the actual pixels behind the text. |
| **viewcap** | ICJIA's screenshot MCP server v0.1.4: 70 full-page captures (every page at mobile and desktop width), reviewed one by one for contrast and stitched into a gallery. |
| **Playwright checks** | Scripts that opened every page and listed every picture, icon and background image with its alt text; tested the skip links from the keyboard; captured every page in light and dark mode and compared the two pixel for pixel. |
| **Content system** | Strapi v4 at i2i.icjia-api.cloud: the picture library was read, every image was given alternative text, and the result was read back and verified. |
| **Standard** | WCAG 2.2, Level AA — the level ADA Title II and the Illinois Information Technology Accessibility Act point to. |

**How to read "needs review".** axe-core reports three things: *violations* (a definite failure), *passes*, and *needs review* (it could not decide by itself, usually because text sits on a gradient or a photograph and it cannot tell what colour is behind it). Needs-review items are not failures. Every one found here was checked individually, and section 9 records the outcome.

---

## 2. The tools, in plain English

**Google Lighthouse.** A free checker built into Google's Chrome browser (it also runs from the command line, which is how it was run here). It loads a page exactly as a visitor's browser would — for this audit, once as a mid-range Android phone on a slow connection and once as a desktop computer — and scores the page out of 100 in four categories: **Performance** (how fast it loads and settles), **Accessibility**, **Best Practices** (security and modern-web hygiene) and **SEO** (whether search engines can read and index it). Its accessibility score is built on the axe-core rules described next, plus a few of its own. A score of 100 means every automated check it can run passed. It does not mean a human has checked everything: Lighthouse itself lists the items a person still has to look at, and sections 9 to 13 of this report are those items. One thing to be clear about: Lighthouse's accessibility score is not a second opinion on axe-core, because it *is* axe-core underneath. Lighthouse's independent value is the performance, best-practice and SEO measurements. The genuinely separate accessibility engine is Pa11y, below.

**axe-core.** The open-source accessibility rule engine made by Deque Systems. It is the most widely used engine in the industry: the "axe DevTools" browser extension, Lighthouse itself, and many commercial scanners all run it underneath. It inspects the page as the browser has actually built it and tests each element against the parts of the WCAG standard that can be decided by a program — pictures without alt text, form fields without labels, colour contrast, heading order, misuse of ARIA, a page with no declared language, links with no name, and so on: around ninety rules. For each rule it reports *pass*, *violation*, or *needs review* when it cannot settle the question alone. Automated engines like axe-core catch roughly a third to a half of all accessibility problems; the rest — whether the alt text is *meaningful*, whether a skip link actually works, whether text over a photograph is readable — needs a person, which is what the rest of this report supplies.

**Pa11y and HTML_CodeSniffer.** Pa11y is an open-source command-line accessibility tester, and the rule engine inside it is HTML_CodeSniffer, written and maintained by Squiz. It shares no code with axe-core: a different team, a different reading of the same WCAG rules, and different gaps. It is deliberately stricter. As well as *errors* (definite failures) it reports *warnings* — things it cannot decide and wants a person to check, such as text whose background colour it cannot compute — and *notices*, which are reminders to check something by hand even when nothing looks wrong. Running it beside axe-core means the site has been tested by two independently written accessibility engines; the section on the third engine gives the results and what each warning and notice came to.

**Is Pa11y as good as axe-core?** Pa11y is not a rule engine but a harness: an open-source command-line tester created at Nature Publishing Group in 2013 and maintained since as a community project, widely run in continuous-integration pipelines through `pa11y-ci`. Its default engine is HTML_CodeSniffer, by Squiz — one of the two long-standing open-source WCAG engines, both on the W3C's list of evaluation tools — and Pa11y can equally be told to run axe-core, which says how the field ranks the two. axe-core is the de-facto standard (Lighthouse, Chrome DevTools, Microsoft Accessibility Insights and the Playwright and Cypress integrations all use it) and is written to report only what it can prove. HTML_CodeSniffer is older, smaller and updated less often; its value is exactly its difference: its rules map one-to-one onto the W3C's WCAG technique codes (H32, G18, F24), and it reports everything it cannot prove as a *warning* where axe-core stays silent. That is how it found the missing search button, for which axe-core has no rule. It is a respected second opinion, not a replacement — and its warnings are questions, not verdicts.

**contrastcap.** A custom-built contrast checker written at ICJIA — [github.com/ICJIA/contrastcap-mcp](https://github.com/ICJIA/contrastcap-mcp) — that measures colour contrast the way a reader's eye meets it. It loads the page in a real browser and samples the actual pixels behind every piece of text, so it can settle the cases axe-core marks "needs review" (text over gradients and photographs, where the rule engine cannot tell what the background colour is). It reports the measured ratio for every text element against the WCAG AA thresholds — 4.5 to 1 for ordinary text, 3 to 1 for large text — and suggests a passing colour when one fails. It works on one page or a whole site, with any AI assistant that can use MCP servers (below), and it was run here on all 35 pages: section 10.

**viewcap.** Another ICJIA MCP server — [github.com/ICJIA/viewcap-mcp](https://github.com/ICJIA/viewcap-mcp) — that takes full-page screenshots at any screen width, tiled so that an assistant can read the whole page. It produced the phone and desktop captures that were reviewed one by one for this audit, and that make up the [screenshot gallery](IDS-accessibility-assessment-i2i-v3draft-screens.html).

**lightcap and axecap.** The ICJIA MCP servers that drive Lighthouse and axe-core and return compact, exact results — [github.com/ICJIA/lightcap-mcp](https://github.com/ICJIA/lightcap-mcp) and [github.com/ICJIA/axecap-mcp](https://github.com/ICJIA/axecap-mcp).

**What an MCP server is, and why it works for an audit.** MCP, the Model Context Protocol, is an open standard for connecting an AI assistant to tools. An MCP server is a small program that offers the assistant a set of named actions — "run a Lighthouse audit on this address", "measure the contrast on this page", "take a full-page screenshot" — and hands back the result in a form the assistant can read. The assistant does not estimate or remember; it asks the tool, the tool runs the real browser and the real rule engine, and the exact numbers come back. That is why it works here. The checks are the same industry-standard checks a human auditor would run by hand, one page at a time, in a browser extension. Through MCP servers they can be run on every page, in every mode, in the same way, with every result recorded and time-stamped — and because the servers are open source, anyone with the same tools can run the same checks and compare. The assistant's part is the part a person still has to do: deciding what to run, reading the "needs review" cases, looking at the screenshots, writing alt text, and writing this up. The measurements are the tools'.

**WCAG, AA, and the law.** The Web Content Accessibility Guidelines are the international standard for accessible websites. Level AA is the level that the ADA Title II rule for state and local government, and the Illinois Information Technology Accessibility Act, require. Everything in this report is measured against WCAG 2.2 Level AA.

---

## 3. The pages

The 35 pages in the site map on the day of the audit:

| # | Page | Address |
|---|---|---|
| 1 | Institute 2 Innovate (i2i) \| Illinois Capacity Building | [https://v3--i2i.netlify.app/](https://v3--i2i.netlify.app/) |
| 2 | Announcements | [https://v3--i2i.netlify.app/announcements/](https://v3--i2i.netlify.app/announcements/) |
| 3 | i2i Team Growth | [https://v3--i2i.netlify.app/announcements/i2i-team-growth/](https://v3--i2i.netlify.app/announcements/i2i-team-growth/) |
| 4 | Meet the Team | [https://v3--i2i.netlify.app/biographies/](https://v3--i2i.netlify.app/biographies/) |
| 5 | Aaliyah Gaston | [https://v3--i2i.netlify.app/biographies/aaliyah-gaston/](https://v3--i2i.netlify.app/biographies/aaliyah-gaston/) |
| 6 | Andrea Gatewood | [https://v3--i2i.netlify.app/biographies/andrea-gatewood/](https://v3--i2i.netlify.app/biographies/andrea-gatewood/) |
| 7 | Dr. Michelle Martinez | [https://v3--i2i.netlify.app/biographies/biography/](https://v3--i2i.netlify.app/biographies/biography/) |
| 8 | Brandon Hilton | [https://v3--i2i.netlify.app/biographies/brandon-hilton/](https://v3--i2i.netlify.app/biographies/brandon-hilton/) |
| 9 | Chandrea Chaiyarat | [https://v3--i2i.netlify.app/biographies/chandrea-chaiyarat/](https://v3--i2i.netlify.app/biographies/chandrea-chaiyarat/) |
| 10 | Clair Daney | [https://v3--i2i.netlify.app/biographies/clair-daney/](https://v3--i2i.netlify.app/biographies/clair-daney/) |
| 11 | Dr. Cornelius Davis Sr. | [https://v3--i2i.netlify.app/biographies/cornelius-davis/](https://v3--i2i.netlify.app/biographies/cornelius-davis/) |
| 12 | Courtney Wade | [https://v3--i2i.netlify.app/biographies/courtney-wade/](https://v3--i2i.netlify.app/biographies/courtney-wade/) |
| 13 | Demetri Alexakos | [https://v3--i2i.netlify.app/biographies/demetri-alexakos/](https://v3--i2i.netlify.app/biographies/demetri-alexakos/) |
| 14 | Dr. Tasha Williams | [https://v3--i2i.netlify.app/biographies/dr-tasha-williams/](https://v3--i2i.netlify.app/biographies/dr-tasha-williams/) |
| 15 | Katherine L. Staten | [https://v3--i2i.netlify.app/biographies/katherine-l-staten/](https://v3--i2i.netlify.app/biographies/katherine-l-staten/) |
| 16 | The i2i Cohorts | [https://v3--i2i.netlify.app/cohorts/](https://v3--i2i.netlify.app/cohorts/) |
| 17 | Contact i2i | [https://v3--i2i.netlify.app/contact/](https://v3--i2i.netlify.app/contact/) |
| 18 | Cohort Graduations | [https://v3--i2i.netlify.app/graduations/](https://v3--i2i.netlify.app/graduations/) |
| 19 | 2023 Graduation | [https://v3--i2i.netlify.app/graduations/2023-i2i-graduation/](https://v3--i2i.netlify.app/graduations/2023-i2i-graduation/) |
| 20 | State of Illinois Privacy Policy | [https://v3--i2i.netlify.app/privacy/](https://v3--i2i.netlify.app/privacy/) |
| 21 | The PARLOR Process | [https://v3--i2i.netlify.app/program-approach/](https://v3--i2i.netlify.app/program-approach/) |
| 22 | i2i Overview | [https://v3--i2i.netlify.app/program-overview/](https://v3--i2i.netlify.app/program-overview/) |
| 23 | Resources | [https://v3--i2i.netlify.app/resources/](https://v3--i2i.netlify.app/resources/) |
| 24 | Search i2i | [https://v3--i2i.netlify.app/search/](https://v3--i2i.netlify.app/search/) |
| 25 | Community Spotlight Submission | [https://v3--i2i.netlify.app/spotlight-submission/](https://v3--i2i.netlify.app/spotlight-submission/) |
| 26 | Cohort Spotlights | [https://v3--i2i.netlify.app/spotlights/](https://v3--i2i.netlify.app/spotlights/) |
| 27 | Spotlight on CHM Bible Theatre Productions (CHMBT) | [https://v3--i2i.netlify.app/spotlights/chm-bible-theatre-productions/](https://v3--i2i.netlify.app/spotlights/chm-bible-theatre-productions/) |
| 28 | Spotlight on Equiticity | [https://v3--i2i.netlify.app/spotlights/equiticity/](https://v3--i2i.netlify.app/spotlights/equiticity/) |
| 29 | Spotlight on Metro East Organizing Coalition (MEOC) | [https://v3--i2i.netlify.app/spotlights/metro-east-organizing-coalition/](https://v3--i2i.netlify.app/spotlights/metro-east-organizing-coalition/) |
| 30 | Spotlight on Public Narrative | [https://v3--i2i.netlify.app/spotlights/public-narrative/](https://v3--i2i.netlify.app/spotlights/public-narrative/) |
| 31 | Spotlight on Reassemble, Education, & Training Inc (R.E.T) | [https://v3--i2i.netlify.app/spotlights/reassemble-education-and-training/](https://v3--i2i.netlify.app/spotlights/reassemble-education-and-training/) |
| 32 | Spotlight on True Believers Community Connections (TBCC) | [https://v3--i2i.netlify.app/spotlights/true-believers-community-connections/](https://v3--i2i.netlify.app/spotlights/true-believers-community-connections/) |
| 33 | Spotlight on The Urban Male Network | [https://v3--i2i.netlify.app/spotlights/urban-male-network/](https://v3--i2i.netlify.app/spotlights/urban-male-network/) |
| 34 | Spotlight on Vision of Restoration | [https://v3--i2i.netlify.app/spotlights/vision-of-restoration/](https://v3--i2i.netlify.app/spotlights/vision-of-restoration/) |
| 35 | Training & Technical Assistance | [https://v3--i2i.netlify.app/training-and-technical-assistance/](https://v3--i2i.netlify.app/training-and-technical-assistance/) |

**Two pages were added the same day** and were not yet on the draft address during the morning audit: [Grant Opportunities](https://v3--i2i.netlify.app/grant-opportunities/), restored at i2i's request (section 14), and [Archive](https://v3--i2i.netlify.app/archive/), new (section 14). Both were checked on the local build with the same tools: axe-core found 0 violations on each (desktop and phone), and Lighthouse on a phone scored Grant Opportunities 100 / 100 / 100 / 100 and Archive 100 / 100 / 100 / 100. They reached the draft address with that afternoon's publish of the `v3` branch and are in every re-check since (sections 7, 8 and 14).

**The site map since then.** On September 25, 2026 it lists 32 of the 37 pages. The other five still open at their addresses and are in every re-check, but are left out on purpose: the Archive page, the three addresses archived on September 24, and, while it has no current post, Announcements (section 14).

---

## 4. Google Lighthouse — every page, mobile and desktop

Scores are out of 100. "Mobile" is Lighthouse's standard mobile emulation (a mid-range Android phone, 412 × 823 screen, slowed CPU and network). "Desktop" is its standard desktop profile (1350 × 940).

**Every page scored 100 for Accessibility, Best Practices and SEO on both screens. Performance was 100 on every desktop page; on mobile it averaged 99.9, with 32 of 35 pages at 100.**

| Result | Page | Mobile: Perf / A11y / BP / SEO | Mobile run at | Desktop: Perf / A11y / BP / SEO | Desktop run at |
|---|---|---|---|---|---|
| ✅ Pass | [Institute 2 Innovate (i2i) \| Illinois Capacity Building](https://v3--i2i.netlify.app/) | **100 / 100 / 100 / 100** | 09:20:31 | **100 / 100 / 100 / 100** | 09:38:09 |
| ✅ Pass | [Announcements](https://v3--i2i.netlify.app/announcements/) | **100 / 100 / 100 / 100** | 09:20:38 | **100 / 100 / 100 / 100** | 09:38:16 |
| Perf 97 · mobile | [i2i Team Growth](https://v3--i2i.netlify.app/announcements/i2i-team-growth/) | **97 / 100 / 100 / 100** | 09:22:00 | **100 / 100 / 100 / 100** | 09:38:22 |
| ✅ Pass | [Meet the Team](https://v3--i2i.netlify.app/biographies/) | **100 / 100 / 100 / 100** | 09:20:44 | **100 / 100 / 100 / 100** | 09:38:29 |
| ✅ Pass | [Aaliyah Gaston](https://v3--i2i.netlify.app/biographies/aaliyah-gaston/) | **100 / 100 / 100 / 100** | 09:33:25 | **100 / 100 / 100 / 100** | 09:39:00 |
| ✅ Pass | [Andrea Gatewood](https://v3--i2i.netlify.app/biographies/andrea-gatewood/) | **100 / 100 / 100 / 100** | 09:33:31 | **100 / 100 / 100 / 100** | 09:39:06 |
| ✅ Pass | [Dr. Michelle Martinez](https://v3--i2i.netlify.app/biographies/biography/) | **100 / 100 / 100 / 100** | 09:34:39 | **100 / 100 / 100 / 100** | 09:39:12 |
| ✅ Pass | [Brandon Hilton](https://v3--i2i.netlify.app/biographies/brandon-hilton/) | **100 / 100 / 100 / 100** | 09:34:46 | **100 / 100 / 100 / 100** | 09:39:19 |
| ✅ Pass | [Chandrea Chaiyarat](https://v3--i2i.netlify.app/biographies/chandrea-chaiyarat/) | **100 / 100 / 100 / 100** | 09:34:52 | **100 / 100 / 100 / 100** | 09:40:35 |
| ✅ Pass | [Clair Daney](https://v3--i2i.netlify.app/biographies/clair-daney/) | **100 / 100 / 100 / 100** | 09:34:59 | **100 / 100 / 100 / 100** | 09:40:41 |
| ✅ Pass | [Dr. Cornelius Davis Sr.](https://v3--i2i.netlify.app/biographies/cornelius-davis/) | **100 / 100 / 100 / 100** | 09:36:13 | **100 / 100 / 100 / 100** | 09:40:48 |
| ✅ Pass | [Courtney Wade](https://v3--i2i.netlify.app/biographies/courtney-wade/) | **100 / 100 / 100 / 100** | 09:36:20 | **100 / 100 / 100 / 100** | 09:40:54 |
| ✅ Pass | [Demetri Alexakos](https://v3--i2i.netlify.app/biographies/demetri-alexakos/) | **100 / 100 / 100 / 100** | 09:36:26 | **100 / 100 / 100 / 100** | 09:41:24 |
| ✅ Pass | [Dr. Tasha Williams](https://v3--i2i.netlify.app/biographies/dr-tasha-williams/) | **100 / 100 / 100 / 100** | 09:36:33 | **100 / 100 / 100 / 100** | 09:41:31 |
| ✅ Pass | [Katherine L. Staten](https://v3--i2i.netlify.app/biographies/katherine-l-staten/) | **100 / 100 / 100 / 100** | 09:36:39 | **100 / 100 / 100 / 100** | 09:41:37 |
| ✅ Pass | [The i2i Cohorts](https://v3--i2i.netlify.app/cohorts/) | **100 / 100 / 100 / 100** | 09:22:07 | **100 / 100 / 100 / 100** | 09:41:43 |
| ✅ Pass | [Contact i2i](https://v3--i2i.netlify.app/contact/) | **100 / 100 / 100 / 100** | 09:22:14 | **100 / 100 / 100 / 100** | 09:42:18 |
| ✅ Pass | [Cohort Graduations](https://v3--i2i.netlify.app/graduations/) | **100 / 100 / 100 / 100** | 09:23:35 | **100 / 100 / 100 / 100** | 09:42:24 |
| ✅ Pass | [2023 Graduation](https://v3--i2i.netlify.app/graduations/2023-i2i-graduation/) | **100 / 100 / 100 / 100** | 09:23:41 | **100 / 100 / 100 / 100** | 09:42:30 |
| ✅ Pass | [State of Illinois Privacy Policy](https://v3--i2i.netlify.app/privacy/) | **100 / 100 / 100 / 100** | 09:23:48 | **100 / 100 / 100 / 100** | 09:42:37 |
| ✅ Pass | [The PARLOR Process](https://v3--i2i.netlify.app/program-approach/) | **100 / 100 / 100 / 100** | 09:26:01 | **100 / 100 / 100 / 100** | 09:44:05 |
| ✅ Pass | [i2i Overview](https://v3--i2i.netlify.app/program-overview/) | **100 / 100 / 100 / 100** | 09:26:08 | **100 / 100 / 100 / 100** | 09:44:11 |
| Perf 99 · mobile | [Resources](https://v3--i2i.netlify.app/resources/) | **99 / 100 / 100 / 100** | 09:26:14 | **100 / 100 / 100 / 100** | 09:44:18 |
| ✅ Pass | [Search i2i](https://v3--i2i.netlify.app/search/) | **100 / 100 / 100 / 100** | 09:27:49 | **100 / 100 / 100 / 100** | 09:44:25 |
| ✅ Pass | [Community Spotlight Submission](https://v3--i2i.netlify.app/spotlight-submission/) | **100 / 100 / 100 / 100** | 09:27:55 | **100 / 100 / 100 / 100** | 09:45:04 |
| ✅ Pass | [Cohort Spotlights](https://v3--i2i.netlify.app/spotlights/) | **100 / 100 / 100 / 100** | 09:28:02 | **100 / 100 / 100 / 100** | 09:45:11 |
| ✅ Pass | [Spotlight on CHM Bible Theatre Productions (CHMBT)](https://v3--i2i.netlify.app/spotlights/chm-bible-theatre-productions/) | **100 / 100 / 100 / 100** | 09:29:19 | **100 / 100 / 100 / 100** | 09:45:17 |
| ✅ Pass | [Spotlight on Equiticity](https://v3--i2i.netlify.app/spotlights/equiticity/) | **100 / 100 / 100 / 100** | 09:29:25 | **100 / 100 / 100 / 100** | 09:45:24 |
| ✅ Pass | [Spotlight on Metro East Organizing Coalition (MEOC)](https://v3--i2i.netlify.app/spotlights/metro-east-organizing-coalition/) | **100 / 100 / 100 / 100** | 09:29:32 | **100 / 100 / 100 / 100** | 09:45:56 |
| ✅ Pass | [Spotlight on Public Narrative](https://v3--i2i.netlify.app/spotlights/public-narrative/) | **100 / 100 / 100 / 100** | 09:31:07 | **100 / 100 / 100 / 100** | 09:46:02 |
| Perf 99 · mobile | [Spotlight on Reassemble, Education, & Training Inc (R.E.T)](https://v3--i2i.netlify.app/spotlights/reassemble-education-and-training/) | **99 / 100 / 100 / 100** | 09:31:13 | **100 / 100 / 100 / 100** | 09:46:09 |
| ✅ Pass | [Spotlight on True Believers Community Connections (TBCC)](https://v3--i2i.netlify.app/spotlights/true-believers-community-connections/) | **100 / 100 / 100 / 100** | 09:31:19 | **100 / 100 / 100 / 100** | 09:46:15 |
| ✅ Pass | [Spotlight on The Urban Male Network](https://v3--i2i.netlify.app/spotlights/urban-male-network/) | **100 / 100 / 100 / 100** | 09:31:26 | **100 / 100 / 100 / 100** | 09:46:45 |
| ✅ Pass | [Spotlight on Vision of Restoration](https://v3--i2i.netlify.app/spotlights/vision-of-restoration/) | **100 / 100 / 100 / 100** | 09:33:12 | **100 / 100 / 100 / 100** | 09:46:51 |
| ✅ Pass | [Training & Technical Assistance](https://v3--i2i.netlify.app/training-and-technical-assistance/) | **100 / 100 / 100 / 100** | 09:33:18 | **100 / 100 / 100 / 100** | 09:46:57 |

Lighthouse's accessibility category runs 76 automated checks per page and lists 10 further checks for a human to do. On every page every applicable automated check passed; the ones a tool cannot decide are covered by sections 9 to 13.

**The three mobile runs below 100 for performance**, and why:

| Page | Score | What Lighthouse measured |
|---|---|---|
| [i2i Team Growth](https://v3--i2i.netlify.app/announcements/i2i-team-growth/) | 97 | LCP request discovery:; Network dependency tree: |
| [Resources](https://v3--i2i.netlify.app/resources/) | 99 | LCP request discovery:; Network dependency tree: |
| [Spotlight on Reassemble, Education, & Training Inc (R.E.T)](https://v3--i2i.netlify.app/spotlights/reassemble-education-and-training/) | 99 | Network dependency tree: |

Lighthouse also reported *estimated savings* on several gallery pages: the full-size photograph in each gallery was being sent at its original camera size (one was 2.6 MB). That is fixed — section 14.

---

## 5. axe-core — every page, mobile and desktop

axe-core, run through the `axecap` MCP server. Rule set: WCAG 2.0, 2.1 and 2.2 at Levels A and AA, plus axe's best-practice rules. Desktop is a 1350 × 940 window; mobile is an iPhone-sized 375 × 812 window.

**70 runs, 0 violations.** "Rules passed" counts the rules that applied to the page and passed. "Needs review" items are resolved in section 9.

| Result | Page | Desktop: violations | Desktop: rules passed | Desktop: needs review | Desktop run at | Mobile: violations | Mobile: rules passed | Mobile: needs review | Mobile run at |
|---|---|---|---|---|---|---|---|---|---|
| ✅ Pass | [Institute 2 Innovate (i2i) \| Illinois Capacity Building](https://v3--i2i.netlify.app/) | **0** | 40 | color-contrast (12) | 09:20:50 | **0** | 40 | color-contrast (12) | 09:36:44 |
| ✅ Pass | [Announcements](https://v3--i2i.netlify.app/announcements/) | **0** | 40 | — | 09:20:51 | **0** | 40 | — | 09:36:45 |
| ✅ Pass | [i2i Team Growth](https://v3--i2i.netlify.app/announcements/i2i-team-growth/) | **0** | 40 | — | 09:22:20 | **0** | 40 | — | 09:36:46 |
| ✅ Pass | [Meet the Team](https://v3--i2i.netlify.app/biographies/) | **0** | 39 | — | 09:20:51 | **0** | 39 | — | 09:36:46 |
| ✅ Pass | [Aaliyah Gaston](https://v3--i2i.netlify.app/biographies/aaliyah-gaston/) | **0** | 39 | — | 09:31:31 | **0** | 39 | — | 09:36:47 |
| ✅ Pass | [Andrea Gatewood](https://v3--i2i.netlify.app/biographies/andrea-gatewood/) | **0** | 39 | — | 09:31:32 | **0** | 39 | — | 09:38:34 |
| ✅ Pass | [Dr. Michelle Martinez](https://v3--i2i.netlify.app/biographies/biography/) | **0** | 39 | — | 09:31:33 | **0** | 39 | — | 09:38:35 |
| ✅ Pass | [Brandon Hilton](https://v3--i2i.netlify.app/biographies/brandon-hilton/) | **0** | 39 | — | 09:31:33 | **0** | 39 | — | 09:38:36 |
| ✅ Pass | [Chandrea Chaiyarat](https://v3--i2i.netlify.app/biographies/chandrea-chaiyarat/) | **0** | 39 | — | 09:33:36 | **0** | 39 | — | 09:38:36 |
| ✅ Pass | [Clair Daney](https://v3--i2i.netlify.app/biographies/clair-daney/) | **0** | 39 | — | 09:33:37 | **0** | 39 | — | 09:38:37 |
| ✅ Pass | [Dr. Cornelius Davis Sr.](https://v3--i2i.netlify.app/biographies/cornelius-davis/) | **0** | 39 | — | 09:33:38 | **0** | 39 | — | 09:38:38 |
| ✅ Pass | [Courtney Wade](https://v3--i2i.netlify.app/biographies/courtney-wade/) | **0** | 39 | — | 09:33:38 | **0** | 39 | — | 09:39:24 |
| ✅ Pass | [Demetri Alexakos](https://v3--i2i.netlify.app/biographies/demetri-alexakos/) | **0** | 39 | — | 09:35:04 | **0** | 39 | — | 09:39:25 |
| ✅ Pass | [Dr. Tasha Williams](https://v3--i2i.netlify.app/biographies/dr-tasha-williams/) | **0** | 39 | — | 09:35:05 | **0** | 39 | — | 09:39:25 |
| ✅ Pass | [Katherine L. Staten](https://v3--i2i.netlify.app/biographies/katherine-l-staten/) | **0** | 39 | — | 09:35:06 | **0** | 39 | — | 09:39:26 |
| ✅ Pass | [The i2i Cohorts](https://v3--i2i.netlify.app/cohorts/) | **0** | 43 | — | 09:20:52 | **0** | 43 | — | 09:39:27 |
| ✅ Pass | [Contact i2i](https://v3--i2i.netlify.app/contact/) | **0** | 45 | — | 09:22:20 | **0** | 45 | — | 09:39:27 |
| ✅ Pass | [Cohort Graduations](https://v3--i2i.netlify.app/graduations/) | **0** | 39 | — | 09:22:21 | **0** | 39 | — | 09:40:59 |
| ✅ Pass | [2023 Graduation](https://v3--i2i.netlify.app/graduations/2023-i2i-graduation/) | **0** | 43 | — | 09:22:21 | **0** | 43 | — | 09:41:00 |
| ✅ Pass | [State of Illinois Privacy Policy](https://v3--i2i.netlify.app/privacy/) | **0** | 43 | — | 09:23:53 | **0** | 40 | — | 09:41:01 |
| ✅ Pass | [The PARLOR Process](https://v3--i2i.netlify.app/program-approach/) | **0** | 41 | color-contrast (18) | 09:23:54 | **0** | 41 | color-contrast (18) | 09:41:02 |
| ✅ Pass | [i2i Overview](https://v3--i2i.netlify.app/program-overview/) | **0** | 41 | color-contrast (3), link-in-text-block (1) | 09:23:54 | **0** | 41 | color-contrast (3), link-in-text-block (1) | 09:41:02 |
| ✅ Pass | [Resources](https://v3--i2i.netlify.app/resources/) | **0** | 39 | — | 09:23:55 | **0** | 39 | — | 09:41:03 |
| ✅ Pass | [Search i2i](https://v3--i2i.netlify.app/search/) | **0** | 45 | — | 09:26:20 | **0** | 45 | — | 09:41:49 |
| ✅ Pass | [Community Spotlight Submission](https://v3--i2i.netlify.app/spotlight-submission/) | **0** | 45 | — | 09:26:21 | **0** | 45 | — | 09:41:50 |
| ✅ Pass | [Cohort Spotlights](https://v3--i2i.netlify.app/spotlights/) | **0** | 39 | — | 09:26:21 | **0** | 39 | — | 09:41:51 |
| ✅ Pass | [Spotlight on CHM Bible Theatre Productions (CHMBT)](https://v3--i2i.netlify.app/spotlights/chm-bible-theatre-productions/) | **0** | 44 | color-contrast (1) | 09:26:22 | **0** | 44 | color-contrast (1) | 09:41:51 |
| ✅ Pass | [Spotlight on Equiticity](https://v3--i2i.netlify.app/spotlights/equiticity/) | **0** | 42 | color-contrast (1) | 09:28:07 | **0** | 43 | color-contrast (1) | 09:41:52 |
| ✅ Pass | [Spotlight on Metro East Organizing Coalition (MEOC)](https://v3--i2i.netlify.app/spotlights/metro-east-organizing-coalition/) | **0** | 42 | color-contrast (1) | 09:28:08 | **0** | 43 | color-contrast (1) | 09:41:53 |
| ✅ Pass | [Spotlight on Public Narrative](https://v3--i2i.netlify.app/spotlights/public-narrative/) | **0** | 41 | color-contrast (1) | 09:28:08 | **0** | 41 | color-contrast (1) | 09:42:42 |
| ✅ Pass | [Spotlight on Reassemble, Education, & Training Inc (R.E.T)](https://v3--i2i.netlify.app/spotlights/reassemble-education-and-training/) | **0** | 40 | color-contrast (1) | 09:28:09 | **0** | 41 | color-contrast (1) | 09:42:43 |
| ✅ Pass | [Spotlight on True Believers Community Connections (TBCC)](https://v3--i2i.netlify.app/spotlights/true-believers-community-connections/) | **0** | 43 | color-contrast (1) | 09:29:37 | **0** | 43 | color-contrast (1) | 09:42:44 |
| ✅ Pass | [Spotlight on The Urban Male Network](https://v3--i2i.netlify.app/spotlights/urban-male-network/) | **0** | 41 | color-contrast (1) | 09:29:38 | **0** | 41 | color-contrast (1) | 09:42:44 |
| ✅ Pass | [Spotlight on Vision of Restoration](https://v3--i2i.netlify.app/spotlights/vision-of-restoration/) | **0** | 41 | color-contrast (1) | 09:29:38 | **0** | 41 | color-contrast (1) | 09:42:45 |
| ✅ Pass | [Training & Technical Assistance](https://v3--i2i.netlify.app/training-and-technical-assistance/) | **0** | 42 | — | 09:29:39 | **0** | 42 | — | 09:42:46 |

---

## 6. axe-core — light mode and dark mode

The same axe-core engine and rule set, driven directly in Chrome so that each page could be loaded four ways: desktop light, desktop dark, mobile light, mobile dark. "Dark" means the browser was told the visitor's operating system prefers a dark colour scheme — the same signal a phone sends when dark mode is switched on. Desktop 1350 × 940; phone 412 × 823.

**140 runs, 0 violations.**

**About dark mode on this site.** The draft does not have a dark theme: it looks the same whether or not the visitor's device is in dark mode. That is a deliberate design choice, not a gap. The audit confirmed it three ways — the page background colour was recorded in every run and was identical in light and dark on all 35 pages; the accessibility results were identical; and every page was captured in full in both modes at both widths and compared pixel for pixel: 70 of 70 pairs were identical to the pixel (section 10). So the dark-mode runs prove that turning dark mode on cannot change a result, rather than testing a second set of colours.

| Result | Page | Desktop · light | Desktop · dark | Mobile · light | Mobile · dark | Run at (first → last) |
|---|---|---|---|---|---|---|
| ✅ Pass | [Institute 2 Innovate (i2i) \| Illinois Capacity Building](https://v3--i2i.netlify.app/) | 0 violations · 40 passed · review: color-contrast×12 | 0 violations · 40 passed · review: color-contrast×12 | 0 violations · 40 passed · review: color-contrast×12 | 0 violations · 40 passed · review: color-contrast×12 | 09:25:36 → 09:25:40 |
| ✅ Pass | [Announcements](https://v3--i2i.netlify.app/announcements/) | 0 violations · 40 passed | 0 violations · 40 passed | 0 violations · 40 passed | 0 violations · 40 passed | 09:25:41 → 09:25:46 |
| ✅ Pass | [i2i Team Growth](https://v3--i2i.netlify.app/announcements/i2i-team-growth/) | 0 violations · 40 passed | 0 violations · 40 passed | 0 violations · 40 passed | 0 violations · 40 passed | 09:25:47 → 09:25:51 |
| ✅ Pass | [Meet the Team](https://v3--i2i.netlify.app/biographies/) | 0 violations · 39 passed | 0 violations · 39 passed | 0 violations · 39 passed | 0 violations · 39 passed | 09:25:52 → 09:25:57 |
| ✅ Pass | [Aaliyah Gaston](https://v3--i2i.netlify.app/biographies/aaliyah-gaston/) | 0 violations · 39 passed | 0 violations · 39 passed | 0 violations · 39 passed | 0 violations · 39 passed | 09:25:58 → 09:26:03 |
| ✅ Pass | [Andrea Gatewood](https://v3--i2i.netlify.app/biographies/andrea-gatewood/) | 0 violations · 39 passed | 0 violations · 39 passed | 0 violations · 39 passed | 0 violations · 39 passed | 09:26:04 → 09:26:08 |
| ✅ Pass | [Dr. Michelle Martinez](https://v3--i2i.netlify.app/biographies/biography/) | 0 violations · 39 passed | 0 violations · 39 passed | 0 violations · 39 passed | 0 violations · 39 passed | 09:26:09 → 09:26:14 |
| ✅ Pass | [Brandon Hilton](https://v3--i2i.netlify.app/biographies/brandon-hilton/) | 0 violations · 39 passed | 0 violations · 39 passed | 0 violations · 39 passed | 0 violations · 39 passed | 09:26:15 → 09:26:19 |
| ✅ Pass | [Chandrea Chaiyarat](https://v3--i2i.netlify.app/biographies/chandrea-chaiyarat/) | 0 violations · 39 passed | 0 violations · 39 passed | 0 violations · 39 passed | 0 violations · 39 passed | 09:26:20 → 09:26:25 |
| ✅ Pass | [Clair Daney](https://v3--i2i.netlify.app/biographies/clair-daney/) | 0 violations · 39 passed | 0 violations · 39 passed | 0 violations · 39 passed | 0 violations · 39 passed | 09:26:26 → 09:26:30 |
| ✅ Pass | [Dr. Cornelius Davis Sr.](https://v3--i2i.netlify.app/biographies/cornelius-davis/) | 0 violations · 39 passed | 0 violations · 39 passed | 0 violations · 39 passed | 0 violations · 39 passed | 09:26:31 → 09:26:36 |
| ✅ Pass | [Courtney Wade](https://v3--i2i.netlify.app/biographies/courtney-wade/) | 0 violations · 39 passed | 0 violations · 39 passed | 0 violations · 39 passed | 0 violations · 39 passed | 09:26:37 → 09:26:41 |
| ✅ Pass | [Demetri Alexakos](https://v3--i2i.netlify.app/biographies/demetri-alexakos/) | 0 violations · 39 passed | 0 violations · 39 passed | 0 violations · 39 passed | 0 violations · 39 passed | 09:26:42 → 09:26:47 |
| ✅ Pass | [Dr. Tasha Williams](https://v3--i2i.netlify.app/biographies/dr-tasha-williams/) | 0 violations · 39 passed | 0 violations · 39 passed | 0 violations · 39 passed | 0 violations · 39 passed | 09:26:48 → 09:26:52 |
| ✅ Pass | [Katherine L. Staten](https://v3--i2i.netlify.app/biographies/katherine-l-staten/) | 0 violations · 39 passed | 0 violations · 39 passed | 0 violations · 39 passed | 0 violations · 39 passed | 09:26:54 → 09:26:58 |
| ✅ Pass | [The i2i Cohorts](https://v3--i2i.netlify.app/cohorts/) | 0 violations · 43 passed | 0 violations · 43 passed | 0 violations · 43 passed | 0 violations · 43 passed | 09:26:59 → 09:27:04 |
| ✅ Pass | [Contact i2i](https://v3--i2i.netlify.app/contact/) | 0 violations · 45 passed | 0 violations · 45 passed | 0 violations · 45 passed | 0 violations · 45 passed | 09:27:05 → 09:27:09 |
| ✅ Pass | [Cohort Graduations](https://v3--i2i.netlify.app/graduations/) | 0 violations · 39 passed | 0 violations · 39 passed | 0 violations · 39 passed | 0 violations · 39 passed | 09:27:11 → 09:27:15 |
| ✅ Pass | [2023 Graduation](https://v3--i2i.netlify.app/graduations/2023-i2i-graduation/) | 0 violations · 43 passed | 0 violations · 43 passed | 0 violations · 43 passed | 0 violations · 43 passed | 09:27:16 → 09:27:21 |
| ✅ Pass | [State of Illinois Privacy Policy](https://v3--i2i.netlify.app/privacy/) | 0 violations · 43 passed | 0 violations · 43 passed | 0 violations · 40 passed | 0 violations · 40 passed | 09:27:22 → 09:27:26 |
| ✅ Pass | [The PARLOR Process](https://v3--i2i.netlify.app/program-approach/) | 0 violations · 41 passed · review: color-contrast×18 | 0 violations · 41 passed · review: color-contrast×18 | 0 violations · 41 passed · review: color-contrast×18 | 0 violations · 41 passed · review: color-contrast×18 | 09:27:27 → 09:27:32 |
| ✅ Pass | [i2i Overview](https://v3--i2i.netlify.app/program-overview/) | 0 violations · 41 passed · review: color-contrast×3, link-in-text-block×1 | 0 violations · 41 passed · review: color-contrast×3, link-in-text-block×1 | 0 violations · 41 passed · review: color-contrast×3, link-in-text-block×1 | 0 violations · 41 passed · review: color-contrast×3, link-in-text-block×1 | 09:27:33 → 09:27:37 |
| ✅ Pass | [Resources](https://v3--i2i.netlify.app/resources/) | 0 violations · 39 passed | 0 violations · 39 passed | 0 violations · 39 passed | 0 violations · 39 passed | 09:27:38 → 09:27:43 |
| ✅ Pass | [Search i2i](https://v3--i2i.netlify.app/search/) | 0 violations · 45 passed | 0 violations · 45 passed | 0 violations · 45 passed | 0 violations · 45 passed | 09:27:44 → 09:27:48 |
| ✅ Pass | [Community Spotlight Submission](https://v3--i2i.netlify.app/spotlight-submission/) | 0 violations · 45 passed | 0 violations · 45 passed | 0 violations · 45 passed | 0 violations · 45 passed | 09:27:49 → 09:27:53 |
| ✅ Pass | [Cohort Spotlights](https://v3--i2i.netlify.app/spotlights/) | 0 violations · 39 passed | 0 violations · 39 passed | 0 violations · 39 passed | 0 violations · 39 passed | 09:27:54 → 09:27:59 |
| ✅ Pass | [Spotlight on CHM Bible Theatre Productions (CHMBT)](https://v3--i2i.netlify.app/spotlights/chm-bible-theatre-productions/) | 0 violations · 44 passed · review: color-contrast×1 | 0 violations · 44 passed · review: color-contrast×1 | 0 violations · 44 passed · review: color-contrast×1 | 0 violations · 44 passed · review: color-contrast×1 | 09:28:00 → 09:28:05 |
| ✅ Pass | [Spotlight on Equiticity](https://v3--i2i.netlify.app/spotlights/equiticity/) | 0 violations · 42 passed · review: color-contrast×1 | 0 violations · 42 passed · review: color-contrast×1 | 0 violations · 43 passed · review: color-contrast×1 | 0 violations · 43 passed · review: color-contrast×1 | 09:28:06 → 09:28:10 |
| ✅ Pass | [Spotlight on Metro East Organizing Coalition (MEOC)](https://v3--i2i.netlify.app/spotlights/metro-east-organizing-coalition/) | 0 violations · 42 passed · review: color-contrast×1 | 0 violations · 42 passed · review: color-contrast×1 | 0 violations · 43 passed · review: color-contrast×1 | 0 violations · 43 passed · review: color-contrast×1 | 09:28:11 → 09:28:16 |
| ✅ Pass | [Spotlight on Public Narrative](https://v3--i2i.netlify.app/spotlights/public-narrative/) | 0 violations · 41 passed · review: color-contrast×1 | 0 violations · 41 passed · review: color-contrast×1 | 0 violations · 41 passed · review: color-contrast×1 | 0 violations · 41 passed · review: color-contrast×1 | 09:28:17 → 09:28:21 |
| ✅ Pass | [Spotlight on Reassemble, Education, & Training Inc (R.E.T)](https://v3--i2i.netlify.app/spotlights/reassemble-education-and-training/) | 0 violations · 40 passed · review: color-contrast×1 | 0 violations · 40 passed · review: color-contrast×1 | 0 violations · 41 passed · review: color-contrast×1 | 0 violations · 41 passed · review: color-contrast×1 | 09:28:22 → 09:28:27 |
| ✅ Pass | [Spotlight on True Believers Community Connections (TBCC)](https://v3--i2i.netlify.app/spotlights/true-believers-community-connections/) | 0 violations · 43 passed · review: color-contrast×1 | 0 violations · 43 passed · review: color-contrast×1 | 0 violations · 43 passed · review: color-contrast×1 | 0 violations · 43 passed · review: color-contrast×1 | 09:28:28 → 09:28:32 |
| ✅ Pass | [Spotlight on The Urban Male Network](https://v3--i2i.netlify.app/spotlights/urban-male-network/) | 0 violations · 41 passed · review: color-contrast×1 | 0 violations · 41 passed · review: color-contrast×1 | 0 violations · 41 passed · review: color-contrast×1 | 0 violations · 41 passed · review: color-contrast×1 | 09:28:33 → 09:28:38 |
| ✅ Pass | [Spotlight on Vision of Restoration](https://v3--i2i.netlify.app/spotlights/vision-of-restoration/) | 0 violations · 41 passed · review: color-contrast×1 | 0 violations · 41 passed · review: color-contrast×1 | 0 violations · 41 passed · review: color-contrast×1 | 0 violations · 41 passed · review: color-contrast×1 | 09:28:39 → 09:28:43 |
| ✅ Pass | [Training & Technical Assistance](https://v3--i2i.netlify.app/training-and-technical-assistance/) | 0 violations · 42 passed | 0 violations · 42 passed | 0 violations · 42 passed | 0 violations · 42 passed | 09:28:44 → 09:28:48 |

---

## 7. A second, independent audit — the same checks without the MCP servers, side by side

The MCP servers used in sections 4 to 6 were written at ICJIA. A reader who does not want to take them on trust can compare their results with the official tools run directly, which is what this section does. **Nothing in it touches an MCP server.** The official `lighthouse` package and the official `axe-core` package were downloaded from the npm registry (their version numbers and cryptographic integrity hashes are below, so anyone can confirm they are the published packages), and both were driven inside the copy of Google Chrome installed on the audit machine — not the browser bundled with the MCP servers.

| Check | The MCP audit (sections 4–6) | The independent audit (this section) |
|---|---|---|
| Lighthouse | lightcap v0.2.0 wrapping Lighthouse 13.4.0; 70 runs (35 pages × mobile/desktop, light) | `lighthouse` 13.4.0 from registry.npmjs.org (integrity `sha512-QumN5pLuQvLLGWpIeUe7+LBH7oHgd0BdD3wIIncVTXe+5wiLBiO2E7pQjNDUWu1si1r0iPKtXOPTZ0sUPXHivA==`), driven through `puppeteer-core` 24.43.1 in Chrome/153.0.0.0 (installed on the Mac); 140 runs (35 pages × mobile/desktop × light/dark). The colour scheme is emulated on the page before Lighthouse navigates and confirmed afterwards: 70 of 70 dark runs confirmed dark. |
| axe-core | axecap v0.2.0 wrapping axe-core 4.13.0 (70 runs), plus the 140-run Playwright matrix using the axe-core copy that ships with axecap | `axe-core` 4.13.0 from registry.npmjs.org (integrity `sha512-UzGt8zg7Ny8djbYMhxl2zuEevVa7r2gJjYY5Lwr1xM7+XU2nd6CkIWFTVcCIbAP63vSz71NaVyyuSk9lHKcy0A==`; `axe.min.js` SHA-256 `c24f097bd2f451d4f933e8bc7d8d539f8672a2ebcb5cc9f9f3eec8ca9470a0c1`), injected by Playwright into the installed Google Chrome 153.0.8010.53; 140 runs (35 pages × desktop/mobile × light/dark), same rule tags |
| When | 09:20:31–09:28:48 CT | axe-core 11:13:55–11:16:24 CT; Lighthouse 11:22:04–11:27:05 CT |

**Result.** axe-core: 140 of 140 independent runs gave exactly the MCP result (same number of violations — 0 — and the same "needs review" items). Lighthouse: of 140 independent runs, 129 matched the MCP scores in all four categories to the point, 11 matched Accessibility, Best Practices and SEO exactly and differed only in Performance (the largest gap 2 points — Lighthouse's Performance score is a timing measurement and is expected to move a few points between runs even on the same machine; the other three scores are deterministic and matched every time). Dark mode made no difference in any independent run, which is the expected result for a site with no dark theme (section 6).

### Lighthouse, side by side

Scores are Performance / Accessibility / Best Practices / SEO. The MCP audit ran in light mode only (Lighthouse has no dark-mode setting of its own); the independent audit ran both.

| Result | Page | MCP: mobile | Independent: mobile light | Independent: mobile dark | MCP: desktop | Independent: desktop light | Independent: desktop dark | Differences | Errors / remediation |
|---|---|---|---|---|---|---|---|---|---|
| ✅ Pass | [Institute 2 Innovate (i2i) \| Illinois Capacity Building](https://v3--i2i.netlify.app/) | 100 / 100 / 100 / 100 | 100 / 100 / 100 / 100 | 100 / 100 / 100 / 100 | 100 / 100 / 100 / 100 | 100 / 100 / 100 / 100 | 100 / 100 / 100 / 100 | None — identical | None; splash text over a gradient passes by pixel check |
| ✅ Pass | [Announcements](https://v3--i2i.netlify.app/announcements/) | 100 / 100 / 100 / 100 | 100 / 100 / 100 / 100 | 100 / 100 / 100 / 100 | 100 / 100 / 100 / 100 | 100 / 100 / 100 / 100 | 100 / 100 / 100 / 100 | None — identical | None needed |
| Perf 97 · mobile | [i2i Team Growth](https://v3--i2i.netlify.app/announcements/i2i-team-growth/) | 97 / 100 / 100 / 100 | 98 / 100 / 100 / 100 | 98 / 100 / 100 / 100 | 100 / 100 / 100 / 100 | 100 / 100 / 100 / 100 | 100 / 100 / 100 / 100 | mobile light: performance 97 vs 98; mobile dark: performance 97 vs 98 | None needed |
| ✅ Pass | [Meet the Team](https://v3--i2i.netlify.app/biographies/) | 100 / 100 / 100 / 100 | 100 / 100 / 100 / 100 | 100 / 100 / 100 / 100 | 100 / 100 / 100 / 100 | 100 / 100 / 100 / 100 | 100 / 100 / 100 / 100 | None — identical | None needed |
| ✅ Pass | [Aaliyah Gaston](https://v3--i2i.netlify.app/biographies/aaliyah-gaston/) | 100 / 100 / 100 / 100 | 100 / 100 / 100 / 100 | 100 / 100 / 100 / 100 | 100 / 100 / 100 / 100 | 100 / 100 / 100 / 100 | 100 / 100 / 100 / 100 | None — identical | None needed |
| ✅ Pass | [Andrea Gatewood](https://v3--i2i.netlify.app/biographies/andrea-gatewood/) | 100 / 100 / 100 / 100 | 100 / 100 / 100 / 100 | 100 / 100 / 100 / 100 | 100 / 100 / 100 / 100 | 100 / 100 / 100 / 100 | 100 / 100 / 100 / 100 | None — identical | None needed |
| ✅ Pass | [Dr. Michelle Martinez](https://v3--i2i.netlify.app/biographies/biography/) | 100 / 100 / 100 / 100 | 100 / 100 / 100 / 100 | 100 / 100 / 100 / 100 | 100 / 100 / 100 / 100 | 100 / 100 / 100 / 100 | 100 / 100 / 100 / 100 | None — identical | None needed |
| ✅ Pass | [Brandon Hilton](https://v3--i2i.netlify.app/biographies/brandon-hilton/) | 100 / 100 / 100 / 100 | 100 / 100 / 100 / 100 | 100 / 100 / 100 / 100 | 100 / 100 / 100 / 100 | 100 / 100 / 100 / 100 | 100 / 100 / 100 / 100 | None — identical | None needed |
| ✅ Pass | [Chandrea Chaiyarat](https://v3--i2i.netlify.app/biographies/chandrea-chaiyarat/) | 100 / 100 / 100 / 100 | 100 / 100 / 100 / 100 | 100 / 100 / 100 / 100 | 100 / 100 / 100 / 100 | 100 / 100 / 100 / 100 | 100 / 100 / 100 / 100 | None — identical | None needed |
| ✅ Pass | [Clair Daney](https://v3--i2i.netlify.app/biographies/clair-daney/) | 100 / 100 / 100 / 100 | 100 / 100 / 100 / 100 | 100 / 100 / 100 / 100 | 100 / 100 / 100 / 100 | 100 / 100 / 100 / 100 | 100 / 100 / 100 / 100 | None — identical | None needed |
| ✅ Pass | [Dr. Cornelius Davis Sr.](https://v3--i2i.netlify.app/biographies/cornelius-davis/) | 100 / 100 / 100 / 100 | 100 / 100 / 100 / 100 | 100 / 100 / 100 / 100 | 100 / 100 / 100 / 100 | 100 / 100 / 100 / 100 | 100 / 100 / 100 / 100 | None — identical | None needed |
| ✅ Pass | [Courtney Wade](https://v3--i2i.netlify.app/biographies/courtney-wade/) | 100 / 100 / 100 / 100 | 100 / 100 / 100 / 100 | 100 / 100 / 100 / 100 | 100 / 100 / 100 / 100 | 100 / 100 / 100 / 100 | 100 / 100 / 100 / 100 | None — identical | None needed |
| ✅ Pass | [Demetri Alexakos](https://v3--i2i.netlify.app/biographies/demetri-alexakos/) | 100 / 100 / 100 / 100 | 100 / 100 / 100 / 100 | 100 / 100 / 100 / 100 | 100 / 100 / 100 / 100 | 100 / 100 / 100 / 100 | 100 / 100 / 100 / 100 | None — identical | None needed |
| ✅ Pass | [Dr. Tasha Williams](https://v3--i2i.netlify.app/biographies/dr-tasha-williams/) | 100 / 100 / 100 / 100 | 100 / 100 / 100 / 100 | 100 / 100 / 100 / 100 | 100 / 100 / 100 / 100 | 100 / 100 / 100 / 100 | 100 / 100 / 100 / 100 | None — identical | None needed |
| ✅ Pass | [Katherine L. Staten](https://v3--i2i.netlify.app/biographies/katherine-l-staten/) | 100 / 100 / 100 / 100 | 100 / 100 / 100 / 100 | 100 / 100 / 100 / 100 | 100 / 100 / 100 / 100 | 100 / 100 / 100 / 100 | 100 / 100 / 100 / 100 | None — identical | None needed |
| Perf 99 · mobile | [The i2i Cohorts](https://v3--i2i.netlify.app/cohorts/) | 100 / 100 / 100 / 100 | 100 / 100 / 100 / 100 | 99 / 100 / 100 / 100 | 100 / 100 / 100 / 100 | 100 / 100 / 100 / 100 | 100 / 100 / 100 / 100 | mobile dark: performance 100 vs 99 | None needed |
| Perf 99 · mobile | [Contact i2i](https://v3--i2i.netlify.app/contact/) | 100 / 100 / 100 / 100 | 99 / 100 / 100 / 100 | 99 / 100 / 100 / 100 | 100 / 100 / 100 / 100 | 100 / 100 / 100 / 100 | 100 / 100 / 100 / 100 | mobile light: performance 100 vs 99; mobile dark: performance 100 vs 99 | None needed |
| Perf 99 · mobile | [Cohort Graduations](https://v3--i2i.netlify.app/graduations/) | 100 / 100 / 100 / 100 | 99 / 100 / 100 / 100 | 99 / 100 / 100 / 100 | 100 / 100 / 100 / 100 | 100 / 100 / 100 / 100 | 100 / 100 / 100 / 100 | mobile light: performance 100 vs 99; mobile dark: performance 100 vs 99 | None needed |
| ✅ Pass | [2023 Graduation](https://v3--i2i.netlify.app/graduations/2023-i2i-graduation/) | 100 / 100 / 100 / 100 | 100 / 100 / 100 / 100 | 100 / 100 / 100 / 100 | 100 / 100 / 100 / 100 | 100 / 100 / 100 / 100 | 100 / 100 / 100 / 100 | None — identical | None needed |
| ✅ Pass | [State of Illinois Privacy Policy](https://v3--i2i.netlify.app/privacy/) | 100 / 100 / 100 / 100 | 100 / 100 / 100 / 100 | 100 / 100 / 100 / 100 | 100 / 100 / 100 / 100 | 100 / 100 / 100 / 100 | 100 / 100 / 100 / 100 | None — identical | None needed |
| ✅ Pass | [The PARLOR Process](https://v3--i2i.netlify.app/program-approach/) | 100 / 100 / 100 / 100 | 100 / 100 / 100 / 100 | 100 / 100 / 100 / 100 | 100 / 100 / 100 / 100 | 100 / 100 / 100 / 100 | 100 / 100 / 100 / 100 | None — identical | None; the PARLOR letters are white on navy (contrastcap false positive, section 7) |
| Perf 98 · mobile | [i2i Overview](https://v3--i2i.netlify.app/program-overview/) | 100 / 100 / 100 / 100 | 98 / 100 / 100 / 100 | 100 / 100 / 100 / 100 | 100 / 100 / 100 / 100 | 100 / 100 / 100 / 100 | 100 / 100 / 100 / 100 | mobile light: performance 100 vs 98 | "The PARLOR Process" link underlined (fixed on September 22, 2026); the contrast note over the gradient passes by pixel check |
| Perf 99 · mobile | [Resources](https://v3--i2i.netlify.app/resources/) | 99 / 100 / 100 / 100 | 99 / 100 / 100 / 100 | 99 / 100 / 100 / 100 | 100 / 100 / 100 / 100 | 100 / 100 / 100 / 100 | 100 / 100 / 100 / 100 | None — identical | None needed |
| ✅ Pass | [Search i2i](https://v3--i2i.netlify.app/search/) | 100 / 100 / 100 / 100 | 100 / 100 / 100 / 100 | 100 / 100 / 100 / 100 | 100 / 100 / 100 / 100 | 100 / 100 / 100 / 100 | 100 / 100 / 100 / 100 | None — identical | None needed |
| ✅ Pass | [Community Spotlight Submission](https://v3--i2i.netlify.app/spotlight-submission/) | 100 / 100 / 100 / 100 | 100 / 100 / 100 / 100 | 100 / 100 / 100 / 100 | 100 / 100 / 100 / 100 | 100 / 100 / 100 / 100 | 100 / 100 / 100 / 100 | None — identical | None needed |
| ✅ Pass | [Cohort Spotlights](https://v3--i2i.netlify.app/spotlights/) | 100 / 100 / 100 / 100 | 100 / 100 / 100 / 100 | 100 / 100 / 100 / 100 | 100 / 100 / 100 / 100 | 100 / 100 / 100 / 100 | 100 / 100 / 100 / 100 | None — identical | None needed |
| ✅ Pass | [Spotlight on CHM Bible Theatre Productions (CHMBT)](https://v3--i2i.netlify.app/spotlights/chm-bible-theatre-productions/) | 100 / 100 / 100 / 100 | 100 / 100 / 100 / 100 | 100 / 100 / 100 / 100 | 100 / 100 / 100 / 100 | 100 / 100 / 100 / 100 | 100 / 100 / 100 / 100 | None — identical | None; the decorative "→" glyph is exempt |
| Perf 99 · mobile | [Spotlight on Equiticity](https://v3--i2i.netlify.app/spotlights/equiticity/) | 100 / 100 / 100 / 100 | 99 / 100 / 100 / 100 | 100 / 100 / 100 / 100 | 100 / 100 / 100 / 100 | 100 / 100 / 100 / 100 | 100 / 100 / 100 / 100 | mobile light: performance 100 vs 99 | None; the decorative "→" glyph is exempt |
| ✅ Pass | [Spotlight on Metro East Organizing Coalition (MEOC)](https://v3--i2i.netlify.app/spotlights/metro-east-organizing-coalition/) | 100 / 100 / 100 / 100 | 100 / 100 / 100 / 100 | 100 / 100 / 100 / 100 | 100 / 100 / 100 / 100 | 100 / 100 / 100 / 100 | 100 / 100 / 100 / 100 | None — identical | None; the decorative "→" glyph is exempt |
| ✅ Pass | [Spotlight on Public Narrative](https://v3--i2i.netlify.app/spotlights/public-narrative/) | 100 / 100 / 100 / 100 | 100 / 100 / 100 / 100 | 100 / 100 / 100 / 100 | 100 / 100 / 100 / 100 | 100 / 100 / 100 / 100 | 100 / 100 / 100 / 100 | None — identical | None; the decorative "→" glyph is exempt |
| Perf 99 · mobile | [Spotlight on Reassemble, Education, & Training Inc (R.E.T)](https://v3--i2i.netlify.app/spotlights/reassemble-education-and-training/) | 99 / 100 / 100 / 100 | 100 / 100 / 100 / 100 | 100 / 100 / 100 / 100 | 100 / 100 / 100 / 100 | 100 / 100 / 100 / 100 | 100 / 100 / 100 / 100 | mobile light: performance 99 vs 100; mobile dark: performance 99 vs 100 | None; the decorative "→" glyph is exempt |
| ✅ Pass | [Spotlight on True Believers Community Connections (TBCC)](https://v3--i2i.netlify.app/spotlights/true-believers-community-connections/) | 100 / 100 / 100 / 100 | 100 / 100 / 100 / 100 | 100 / 100 / 100 / 100 | 100 / 100 / 100 / 100 | 100 / 100 / 100 / 100 | 100 / 100 / 100 / 100 | None — identical | None; the decorative "→" glyph is exempt |
| ✅ Pass | [Spotlight on The Urban Male Network](https://v3--i2i.netlify.app/spotlights/urban-male-network/) | 100 / 100 / 100 / 100 | 100 / 100 / 100 / 100 | 100 / 100 / 100 / 100 | 100 / 100 / 100 / 100 | 100 / 100 / 100 / 100 | 100 / 100 / 100 / 100 | None — identical | None; the decorative "→" glyph is exempt |
| ✅ Pass | [Spotlight on Vision of Restoration](https://v3--i2i.netlify.app/spotlights/vision-of-restoration/) | 100 / 100 / 100 / 100 | 100 / 100 / 100 / 100 | 100 / 100 / 100 / 100 | 100 / 100 / 100 / 100 | 100 / 100 / 100 / 100 | 100 / 100 / 100 / 100 | None — identical | None; the decorative "→" glyph is exempt |
| ✅ Pass | [Training & Technical Assistance](https://v3--i2i.netlify.app/training-and-technical-assistance/) | 100 / 100 / 100 / 100 | 100 / 100 / 100 / 100 | 100 / 100 / 100 / 100 | 100 / 100 / 100 / 100 | 100 / 100 / 100 / 100 | 100 / 100 / 100 / 100 | None — identical | None needed |

### axe-core, side by side

Each cell is violations · rules passed, and any "needs review" items. The MCP column repeats sections 5 and 6 (axecap desktop/mobile in light mode, and the four-mode matrix).

| Result | Page | MCP: axecap desktop · mobile (violations) | MCP: four-mode matrix (violations) | Independent: desktop light | Independent: desktop dark | Independent: mobile light | Independent: mobile dark | Same result? | Errors / remediation |
|---|---|---|---|---|---|---|---|---|---|
| ✅ Pass | [Institute 2 Innovate (i2i) \| Illinois Capacity Building](https://v3--i2i.netlify.app/) | 0 · 0 (review: color-contrast) | 0 · 0 · 0 · 0 | 0 v · 40 pass · review color-contrast | 0 v · 40 pass · review color-contrast | 0 v · 40 pass · review color-contrast | 0 v · 40 pass · review color-contrast | **Yes** | None; splash text over a gradient passes by pixel check |
| ✅ Pass | [Announcements](https://v3--i2i.netlify.app/announcements/) | 0 · 0 | 0 · 0 · 0 · 0 | 0 v · 40 pass | 0 v · 40 pass | 0 v · 40 pass | 0 v · 40 pass | **Yes** | None needed |
| ✅ Pass | [i2i Team Growth](https://v3--i2i.netlify.app/announcements/i2i-team-growth/) | 0 · 0 | 0 · 0 · 0 · 0 | 0 v · 40 pass | 0 v · 40 pass | 0 v · 40 pass | 0 v · 40 pass | **Yes** | None needed |
| ✅ Pass | [Meet the Team](https://v3--i2i.netlify.app/biographies/) | 0 · 0 | 0 · 0 · 0 · 0 | 0 v · 39 pass | 0 v · 39 pass | 0 v · 39 pass | 0 v · 39 pass | **Yes** | None needed |
| ✅ Pass | [Aaliyah Gaston](https://v3--i2i.netlify.app/biographies/aaliyah-gaston/) | 0 · 0 | 0 · 0 · 0 · 0 | 0 v · 39 pass | 0 v · 39 pass | 0 v · 39 pass | 0 v · 39 pass | **Yes** | None needed |
| ✅ Pass | [Andrea Gatewood](https://v3--i2i.netlify.app/biographies/andrea-gatewood/) | 0 · 0 | 0 · 0 · 0 · 0 | 0 v · 39 pass | 0 v · 39 pass | 0 v · 39 pass | 0 v · 39 pass | **Yes** | None needed |
| ✅ Pass | [Dr. Michelle Martinez](https://v3--i2i.netlify.app/biographies/biography/) | 0 · 0 | 0 · 0 · 0 · 0 | 0 v · 39 pass | 0 v · 39 pass | 0 v · 39 pass | 0 v · 39 pass | **Yes** | None needed |
| ✅ Pass | [Brandon Hilton](https://v3--i2i.netlify.app/biographies/brandon-hilton/) | 0 · 0 | 0 · 0 · 0 · 0 | 0 v · 39 pass | 0 v · 39 pass | 0 v · 39 pass | 0 v · 39 pass | **Yes** | None needed |
| ✅ Pass | [Chandrea Chaiyarat](https://v3--i2i.netlify.app/biographies/chandrea-chaiyarat/) | 0 · 0 | 0 · 0 · 0 · 0 | 0 v · 39 pass | 0 v · 39 pass | 0 v · 39 pass | 0 v · 39 pass | **Yes** | None needed |
| ✅ Pass | [Clair Daney](https://v3--i2i.netlify.app/biographies/clair-daney/) | 0 · 0 | 0 · 0 · 0 · 0 | 0 v · 39 pass | 0 v · 39 pass | 0 v · 39 pass | 0 v · 39 pass | **Yes** | None needed |
| ✅ Pass | [Dr. Cornelius Davis Sr.](https://v3--i2i.netlify.app/biographies/cornelius-davis/) | 0 · 0 | 0 · 0 · 0 · 0 | 0 v · 39 pass | 0 v · 39 pass | 0 v · 39 pass | 0 v · 39 pass | **Yes** | None needed |
| ✅ Pass | [Courtney Wade](https://v3--i2i.netlify.app/biographies/courtney-wade/) | 0 · 0 | 0 · 0 · 0 · 0 | 0 v · 39 pass | 0 v · 39 pass | 0 v · 39 pass | 0 v · 39 pass | **Yes** | None needed |
| ✅ Pass | [Demetri Alexakos](https://v3--i2i.netlify.app/biographies/demetri-alexakos/) | 0 · 0 | 0 · 0 · 0 · 0 | 0 v · 39 pass | 0 v · 39 pass | 0 v · 39 pass | 0 v · 39 pass | **Yes** | None needed |
| ✅ Pass | [Dr. Tasha Williams](https://v3--i2i.netlify.app/biographies/dr-tasha-williams/) | 0 · 0 | 0 · 0 · 0 · 0 | 0 v · 39 pass | 0 v · 39 pass | 0 v · 39 pass | 0 v · 39 pass | **Yes** | None needed |
| ✅ Pass | [Katherine L. Staten](https://v3--i2i.netlify.app/biographies/katherine-l-staten/) | 0 · 0 | 0 · 0 · 0 · 0 | 0 v · 39 pass | 0 v · 39 pass | 0 v · 39 pass | 0 v · 39 pass | **Yes** | None needed |
| ✅ Pass | [The i2i Cohorts](https://v3--i2i.netlify.app/cohorts/) | 0 · 0 | 0 · 0 · 0 · 0 | 0 v · 43 pass | 0 v · 43 pass | 0 v · 43 pass | 0 v · 43 pass | **Yes** | None needed |
| ✅ Pass | [Contact i2i](https://v3--i2i.netlify.app/contact/) | 0 · 0 | 0 · 0 · 0 · 0 | 0 v · 45 pass | 0 v · 45 pass | 0 v · 45 pass | 0 v · 45 pass | **Yes** | None needed |
| ✅ Pass | [Cohort Graduations](https://v3--i2i.netlify.app/graduations/) | 0 · 0 | 0 · 0 · 0 · 0 | 0 v · 39 pass | 0 v · 39 pass | 0 v · 39 pass | 0 v · 39 pass | **Yes** | None needed |
| ✅ Pass | [2023 Graduation](https://v3--i2i.netlify.app/graduations/2023-i2i-graduation/) | 0 · 0 | 0 · 0 · 0 · 0 | 0 v · 43 pass | 0 v · 43 pass | 0 v · 43 pass | 0 v · 43 pass | **Yes** | None needed |
| ✅ Pass | [State of Illinois Privacy Policy](https://v3--i2i.netlify.app/privacy/) | 0 · 0 | 0 · 0 · 0 · 0 | 0 v · 43 pass | 0 v · 43 pass | 0 v · 40 pass | 0 v · 40 pass | **Yes** | None needed |
| ✅ Pass | [The PARLOR Process](https://v3--i2i.netlify.app/program-approach/) | 0 · 0 (review: color-contrast) | 0 · 0 · 0 · 0 | 0 v · 41 pass · review color-contrast | 0 v · 41 pass · review color-contrast | 0 v · 41 pass · review color-contrast | 0 v · 41 pass · review color-contrast | **Yes** | None; the PARLOR letters are white on navy (contrastcap false positive, section 7) |
| ✅ Pass | [i2i Overview](https://v3--i2i.netlify.app/program-overview/) | 0 · 0 (review: color-contrast, link-in-text-block) | 0 · 0 · 0 · 0 | 0 v · 41 pass · review color-contrast, link-in-text-block | 0 v · 41 pass · review color-contrast, link-in-text-block | 0 v · 41 pass · review color-contrast, link-in-text-block | 0 v · 41 pass · review color-contrast, link-in-text-block | **Yes** | "The PARLOR Process" link underlined (fixed on September 22, 2026); the contrast note over the gradient passes by pixel check |
| ✅ Pass | [Resources](https://v3--i2i.netlify.app/resources/) | 0 · 0 | 0 · 0 · 0 · 0 | 0 v · 39 pass | 0 v · 39 pass | 0 v · 39 pass | 0 v · 39 pass | **Yes** | None needed |
| ✅ Pass | [Search i2i](https://v3--i2i.netlify.app/search/) | 0 · 0 | 0 · 0 · 0 · 0 | 0 v · 45 pass | 0 v · 45 pass | 0 v · 45 pass | 0 v · 45 pass | **Yes** | None needed |
| ✅ Pass | [Community Spotlight Submission](https://v3--i2i.netlify.app/spotlight-submission/) | 0 · 0 | 0 · 0 · 0 · 0 | 0 v · 45 pass | 0 v · 45 pass | 0 v · 45 pass | 0 v · 45 pass | **Yes** | None needed |
| ✅ Pass | [Cohort Spotlights](https://v3--i2i.netlify.app/spotlights/) | 0 · 0 | 0 · 0 · 0 · 0 | 0 v · 39 pass | 0 v · 39 pass | 0 v · 39 pass | 0 v · 39 pass | **Yes** | None needed |
| ✅ Pass | [Spotlight on CHM Bible Theatre Productions (CHMBT)](https://v3--i2i.netlify.app/spotlights/chm-bible-theatre-productions/) | 0 · 0 (review: color-contrast) | 0 · 0 · 0 · 0 | 0 v · 44 pass · review color-contrast | 0 v · 44 pass · review color-contrast | 0 v · 44 pass · review color-contrast | 0 v · 44 pass · review color-contrast | **Yes** | None; the decorative "→" glyph is exempt |
| ✅ Pass | [Spotlight on Equiticity](https://v3--i2i.netlify.app/spotlights/equiticity/) | 0 · 0 (review: color-contrast) | 0 · 0 · 0 · 0 | 0 v · 42 pass · review color-contrast | 0 v · 42 pass · review color-contrast | 0 v · 43 pass · review color-contrast | 0 v · 43 pass · review color-contrast | **Yes** | None; the decorative "→" glyph is exempt |
| ✅ Pass | [Spotlight on Metro East Organizing Coalition (MEOC)](https://v3--i2i.netlify.app/spotlights/metro-east-organizing-coalition/) | 0 · 0 (review: color-contrast) | 0 · 0 · 0 · 0 | 0 v · 42 pass · review color-contrast | 0 v · 42 pass · review color-contrast | 0 v · 43 pass · review color-contrast | 0 v · 43 pass · review color-contrast | **Yes** | None; the decorative "→" glyph is exempt |
| ✅ Pass | [Spotlight on Public Narrative](https://v3--i2i.netlify.app/spotlights/public-narrative/) | 0 · 0 (review: color-contrast) | 0 · 0 · 0 · 0 | 0 v · 41 pass · review color-contrast | 0 v · 41 pass · review color-contrast | 0 v · 41 pass · review color-contrast | 0 v · 41 pass · review color-contrast | **Yes** | None; the decorative "→" glyph is exempt |
| ✅ Pass | [Spotlight on Reassemble, Education, & Training Inc (R.E.T)](https://v3--i2i.netlify.app/spotlights/reassemble-education-and-training/) | 0 · 0 (review: color-contrast) | 0 · 0 · 0 · 0 | 0 v · 40 pass · review color-contrast | 0 v · 40 pass · review color-contrast | 0 v · 41 pass · review color-contrast | 0 v · 41 pass · review color-contrast | **Yes** | None; the decorative "→" glyph is exempt |
| ✅ Pass | [Spotlight on True Believers Community Connections (TBCC)](https://v3--i2i.netlify.app/spotlights/true-believers-community-connections/) | 0 · 0 (review: color-contrast) | 0 · 0 · 0 · 0 | 0 v · 43 pass · review color-contrast | 0 v · 43 pass · review color-contrast | 0 v · 43 pass · review color-contrast | 0 v · 43 pass · review color-contrast | **Yes** | None; the decorative "→" glyph is exempt |
| ✅ Pass | [Spotlight on The Urban Male Network](https://v3--i2i.netlify.app/spotlights/urban-male-network/) | 0 · 0 (review: color-contrast) | 0 · 0 · 0 · 0 | 0 v · 41 pass · review color-contrast | 0 v · 41 pass · review color-contrast | 0 v · 41 pass · review color-contrast | 0 v · 41 pass · review color-contrast | **Yes** | None; the decorative "→" glyph is exempt |
| ✅ Pass | [Spotlight on Vision of Restoration](https://v3--i2i.netlify.app/spotlights/vision-of-restoration/) | 0 · 0 (review: color-contrast) | 0 · 0 · 0 · 0 | 0 v · 41 pass · review color-contrast | 0 v · 41 pass · review color-contrast | 0 v · 41 pass · review color-contrast | 0 v · 41 pass · review color-contrast | **Yes** | None; the decorative "→" glyph is exempt |
| ✅ Pass | [Training & Technical Assistance](https://v3--i2i.netlify.app/training-and-technical-assistance/) | 0 · 0 | 0 · 0 · 0 · 0 | 0 v · 42 pass | 0 v · 42 pass | 0 v · 42 pass | 0 v · 42 pass | **Yes** | None needed |

### After the fixes: the same official engines on the deployed site

Everything in section 14 was deployed as commit `c452360`, and the two official engines were run again the same way against the deployed draft. Lighthouse: 148 runs (37 pages × mobile/desktop × light/dark), 13:35:38–13:41:04 CT, 0 failed. axe-core: 148 runs, 13:24:17–13:27:05 CT, **0 violations**, 44 needs-review items of the same three kinds as before (section 9). The table gives the light-mode scores; dark mode was identical on every page, as before. A performance score is a timing and moves a point or two between runs; the other three are exact.

| Result | Page | Performance, mobile (before → after) | Performance, desktop (before → after) | Accessibility | Best practices | SEO | axe-core violations (desktop light · dark · mobile light · dark) |
|---|---|---|---|---|---|---|---|
| ✅ Pass | [Institute 2 Innovate (i2i) \| Illinois Capacity Building](https://v3--i2i.netlify.app/) | 100 → 100 | 100 → 100 | 100 | 100 | 100 | 0 · 0 · 0 · 0 |
| ✅ Pass | [Announcements](https://v3--i2i.netlify.app/announcements/) | 100 → 100 | 100 → 100 | 100 | 100 | 100 | 0 · 0 · 0 · 0 |
| Perf 99 · mobile | [i2i Team Growth](https://v3--i2i.netlify.app/announcements/i2i-team-growth/) | 98 → 99 | 100 → 100 | 100 | 100 | 100 | 0 · 0 · 0 · 0 |
| ✅ Pass | [Archive](https://v3--i2i.netlify.app/archive/) | — → 100 | — → 100 | 100 | 100 | 100 | 0 · 0 · 0 · 0 |
| ✅ Pass | [Meet the Team](https://v3--i2i.netlify.app/biographies/) | 100 → 100 | 100 → 100 | 100 | 100 | 100 | 0 · 0 · 0 · 0 |
| ✅ Pass | [Aaliyah Gaston](https://v3--i2i.netlify.app/biographies/aaliyah-gaston/) | 100 → 100 | 100 → 100 | 100 | 100 | 100 | 0 · 0 · 0 · 0 |
| ✅ Pass | [Andrea Gatewood](https://v3--i2i.netlify.app/biographies/andrea-gatewood/) | 100 → 100 | 100 → 100 | 100 | 100 | 100 | 0 · 0 · 0 · 0 |
| ✅ Pass | [Dr. Michelle Martinez](https://v3--i2i.netlify.app/biographies/biography/) | 100 → 100 | 100 → 100 | 100 | 100 | 100 | 0 · 0 · 0 · 0 |
| ✅ Pass | [Brandon Hilton](https://v3--i2i.netlify.app/biographies/brandon-hilton/) | 100 → 100 | 100 → 100 | 100 | 100 | 100 | 0 · 0 · 0 · 0 |
| ✅ Pass | [Chandrea Chaiyarat](https://v3--i2i.netlify.app/biographies/chandrea-chaiyarat/) | 100 → 100 | 100 → 100 | 100 | 100 | 100 | 0 · 0 · 0 · 0 |
| ✅ Pass | [Clair Daney](https://v3--i2i.netlify.app/biographies/clair-daney/) | 100 → 100 | 100 → 100 | 100 | 100 | 100 | 0 · 0 · 0 · 0 |
| ✅ Pass | [Dr. Cornelius Davis Sr.](https://v3--i2i.netlify.app/biographies/cornelius-davis/) | 100 → 100 | 100 → 100 | 100 | 100 | 100 | 0 · 0 · 0 · 0 |
| ✅ Pass | [Courtney Wade](https://v3--i2i.netlify.app/biographies/courtney-wade/) | 100 → 100 | 100 → 100 | 100 | 100 | 100 | 0 · 0 · 0 · 0 |
| ✅ Pass | [Demetri Alexakos](https://v3--i2i.netlify.app/biographies/demetri-alexakos/) | 100 → 100 | 100 → 100 | 100 | 100 | 100 | 0 · 0 · 0 · 0 |
| ✅ Pass | [Dr. Tasha Williams](https://v3--i2i.netlify.app/biographies/dr-tasha-williams/) | 100 → 100 | 100 → 100 | 100 | 100 | 100 | 0 · 0 · 0 · 0 |
| ✅ Pass | [Katherine L. Staten](https://v3--i2i.netlify.app/biographies/katherine-l-staten/) | 100 → 100 | 100 → 100 | 100 | 100 | 100 | 0 · 0 · 0 · 0 |
| Perf 99 · mobile | [The i2i Cohorts](https://v3--i2i.netlify.app/cohorts/) | 100 → 99 | 100 → 100 | 100 | 100 | 100 | 0 · 0 · 0 · 0 |
| Perf 99 · mobile | [Contact i2i](https://v3--i2i.netlify.app/contact/) | 99 → 99 | 100 → 100 | 100 | 100 | 100 | 0 · 0 · 0 · 0 |
| Perf 99 · mobile | [Cohort Graduations](https://v3--i2i.netlify.app/graduations/) | 99 → 99 | 100 → 100 | 100 | 100 | 100 | 0 · 0 · 0 · 0 |
| Perf 99 · mobile | [2023 Graduation](https://v3--i2i.netlify.app/graduations/2023-i2i-graduation/) | 100 → 99 | 100 → 100 | 100 | 100 | 100 | 0 · 0 · 0 · 0 |
| ✅ Pass | [Grant Opportunities](https://v3--i2i.netlify.app/grant-opportunities/) | — → 100 | — → 100 | 100 | 100 | 100 | 0 · 0 · 0 · 0 |
| ✅ Pass | [State of Illinois Privacy Policy](https://v3--i2i.netlify.app/privacy/) | 100 → 100 | 100 → 100 | 100 | 100 | 100 | 0 · 0 · 0 · 0 |
| ✅ Pass | [The PARLOR Process](https://v3--i2i.netlify.app/program-approach/) | 100 → 100 | 100 → 100 | 100 | 100 | 100 | 0 · 0 · 0 · 0 |
| ✅ Pass | [i2i Overview](https://v3--i2i.netlify.app/program-overview/) | 98 → 100 | 100 → 100 | 100 | 100 | 100 | 0 · 0 · 0 · 0 |
| Perf 99 · mobile | [Resources](https://v3--i2i.netlify.app/resources/) | 99 → 99 | 100 → 100 | 100 | 100 | 100 | 0 · 0 · 0 · 0 |
| ✅ Pass | [Search i2i](https://v3--i2i.netlify.app/search/) | 100 → 100 | 100 → 100 | 100 | 100 | 100 | 0 · 0 · 0 · 0 |
| ✅ Pass | [Community Spotlight Submission](https://v3--i2i.netlify.app/spotlight-submission/) | 100 → 100 | 100 → 100 | 100 | 100 | 100 | 0 · 0 · 0 · 0 |
| ✅ Pass | [Cohort Spotlights](https://v3--i2i.netlify.app/spotlights/) | 100 → 100 | 100 → 100 | 100 | 100 | 100 | 0 · 0 · 0 · 0 |
| ✅ Pass | [Spotlight on CHM Bible Theatre Productions (CHMBT)](https://v3--i2i.netlify.app/spotlights/chm-bible-theatre-productions/) | 100 → 100 | 100 → 100 | 100 | 100 | 100 | 0 · 0 · 0 · 0 |
| ✅ Pass | [Spotlight on Equiticity](https://v3--i2i.netlify.app/spotlights/equiticity/) | 99 → 100 | 100 → 100 | 100 | 100 | 100 | 0 · 0 · 0 · 0 |
| ✅ Pass | [Spotlight on Metro East Organizing Coalition (MEOC)](https://v3--i2i.netlify.app/spotlights/metro-east-organizing-coalition/) | 100 → 100 | 100 → 100 | 100 | 100 | 100 | 0 · 0 · 0 · 0 |
| ✅ Pass | [Spotlight on Public Narrative](https://v3--i2i.netlify.app/spotlights/public-narrative/) | 100 → 100 | 100 → 100 | 100 | 100 | 100 | 0 · 0 · 0 · 0 |
| ✅ Pass | [Spotlight on Reassemble, Education, & Training Inc (R.E.T)](https://v3--i2i.netlify.app/spotlights/reassemble-education-and-training/) | 100 → 100 | 100 → 100 | 100 | 100 | 100 | 0 · 0 · 0 · 0 |
| ✅ Pass | [Spotlight on True Believers Community Connections (TBCC)](https://v3--i2i.netlify.app/spotlights/true-believers-community-connections/) | 100 → 100 | 100 → 100 | 100 | 100 | 100 | 0 · 0 · 0 · 0 |
| ✅ Pass | [Spotlight on The Urban Male Network](https://v3--i2i.netlify.app/spotlights/urban-male-network/) | 100 → 100 | 100 → 100 | 100 | 100 | 100 | 0 · 0 · 0 · 0 |
| ✅ Pass | [Spotlight on Vision of Restoration](https://v3--i2i.netlify.app/spotlights/vision-of-restoration/) | 100 → 100 | 100 → 100 | 100 | 100 | 100 | 0 · 0 · 0 · 0 |
| ✅ Pass | [Training & Technical Assistance](https://v3--i2i.netlify.app/training-and-technical-assistance/) | 100 → 100 | 100 → 100 | 100 | 100 | 100 | 0 · 0 · 0 · 0 |

The full Lighthouse result of every independent run (the JSON Lighthouse itself produces) and the axe-core results file are kept with the rest of the evidence (appendix), so any single number here can be traced to its source.

---

## 8. A third engine: Pa11y and HTML_CodeSniffer, every page, every mode

Lighthouse and axecap both rest on axe-core, so a second engine written by different people was run as well. Pa11y 10.0.0 (integrity `sha512-bgNMoSH/a57sLhlllkKstcI6KRWsHVhBhZyWRbM9Z4uV9+nFsnra213QdO+KPVKD9mRtzQj48510CHLG4BBDZg==`) wraps HTML_CodeSniffer by Squiz, which shares no code with axe-core (what it is and how it compares: section 2). It was downloaded from the npm registry and run through `puppeteer-core` in the installed Google Chrome — the same setup as section 7 — on every page at desktop (1350 × 940) and phone (412 × 823) width, in light and dark mode (emulated on the page and confirmed after each run), against the WCAG 2 AA standard, keeping errors, warnings and notices: **140 runs, 0 failed.** Separately, `pa11y-ci` was pointed at the site map itself — the way a third party would do it — and reported 36 of 37 pages passing with 1 page in error (the same one) before the fix, and **37 of 37 pages passing with 0 in error** when it was run again at 12:20:35 CT, after the fix had been deployed. The faulted page was also re-run by the same four-mode script against the deployed site (12:19:38–12:19:43 CT): the Search button is present and there are **0 errors in all four modes**.

> **How to read this section.** Pa11y gives no score. HTML_CodeSniffer reports three kinds of thing, and only the first is a failure. An **error** ❌ is a definite failure and the only thing that fails a page. A **warning** ⚠️ is a *question*: the engine saying "I cannot decide this by machine; a person should look" — and it asks the same question again on every page the same pattern appears on, so one pattern in a shared header becomes 35 warnings. A **notice** ℹ️ is a *reminder* that a rule applies to the page, raised whether or not anything is wrong. **A page passes when its error count is 0.** Every page passed except one, which was fixed the same day. The 2,884 questions of the first run came from ten repeated patterns in the site's code; every one was answered in the code the same day, and the table of kinds below says for each what it asked, why axe-core had never raised it, what was changed, and how anyone can check. The re-run on the deployed site reports **0 questions on all 37 pages**. Reminders cannot be removed — they are the engine's checklist — and the table at the end says which check in this report covers each.

**Legend:** ✅ pass, or a count of 0 · ❌ a failure (the one found was fixed the same day) · ⚠️ a *question* the engine put to a person because it could not decide by machine — not a failure; every one was answered in the site's code the same day · ℹ️ a *reminder* from the engine's fixed checklist, raised on every page of every website — not a finding.

**For scale.** The same engine with the same settings (warnings and notices switched on, WCAG 2 AA), run the same day on two reference pages: the W3C Web Accessibility Initiative home page — 1 error, 16 warnings, 116 notices; the axe page at deque.com (the makers of axe-core) — 3 errors, 28 warnings, 261 notices. Reminders are what this engine prints on every site, including the sites of the people who write the standards and the tools. This site's pages carry 62 to 97 each, with 0 errors and 0 questions.

### Every page after the fixes — the deployed site on September 22, 2026

The same script, engine and settings, against the deployed draft at commit `c452360`, 13:27:06–13:29:17 CT, on all 37 pages (the two pages added on September 22, 2026 included): **148 runs, 0 errors, 0 questions, 10,732 reminders.** Not one question on any page. `pa11y-ci` against the site map, run again at 13:35:38 CT: **37 of 37 pages pass, 0 in error.** **Checked once more on the last deploy of the day** (commit `617c3be`, after the captions and the Siteimprove-related stylesheet change), 16:19:58–16:22:14 CT, same 148 runs: **0 errors, 0 questions**, 10,732 reminders; `pa11y-ci` over the site map at 16:23:50 CT: 37 of 37 pages pass.

| Result | Page | Errors ❌ | Questions ⚠️ (desktop · mobile) | Reminders ℹ️ (desktop · mobile; the checklist, not findings) | Run at |
|---|---|---|---|---|---|
| ✅ Pass | [Institute 2 Innovate (i2i) \| Illinois Capacity Building](https://v3--i2i.netlify.app/) | ✅ 0 in all four modes | ✅ 0 · 0 | ℹ️ 68 · 68 | 13:27:08 |
| ✅ Pass | [Announcements](https://v3--i2i.netlify.app/announcements/) | ✅ 0 in all four modes | ✅ 0 · 0 | ℹ️ 63 · 63 | 13:27:12 |
| ✅ Pass | [i2i Team Growth](https://v3--i2i.netlify.app/announcements/i2i-team-growth/) | ✅ 0 in all four modes | ✅ 0 · 0 | ℹ️ 66 · 66 | 13:27:15 |
| ✅ Pass | [Archive](https://v3--i2i.netlify.app/archive/) | ✅ 0 in all four modes | ✅ 0 · 0 | ℹ️ 62 · 62 | 13:27:19 |
| ✅ Pass | [Meet the Team](https://v3--i2i.netlify.app/biographies/) | ✅ 0 in all four modes | ✅ 0 · 0 | ℹ️ 95 · 95 | 13:27:22 |
| ✅ Pass | [Aaliyah Gaston](https://v3--i2i.netlify.app/biographies/aaliyah-gaston/) | ✅ 0 in all four modes | ✅ 0 · 0 | ℹ️ 66 · 66 | 13:27:26 |
| ✅ Pass | [Andrea Gatewood](https://v3--i2i.netlify.app/biographies/andrea-gatewood/) | ✅ 0 in all four modes | ✅ 0 · 0 | ℹ️ 66 · 66 | 13:27:29 |
| ✅ Pass | [Dr. Michelle Martinez](https://v3--i2i.netlify.app/biographies/biography/) | ✅ 0 in all four modes | ✅ 0 · 0 | ℹ️ 66 · 66 | 13:27:33 |
| ✅ Pass | [Brandon Hilton](https://v3--i2i.netlify.app/biographies/brandon-hilton/) | ✅ 0 in all four modes | ✅ 0 · 0 | ℹ️ 66 · 66 | 13:27:36 |
| ✅ Pass | [Chandrea Chaiyarat](https://v3--i2i.netlify.app/biographies/chandrea-chaiyarat/) | ✅ 0 in all four modes | ✅ 0 · 0 | ℹ️ 66 · 66 | 13:27:40 |
| ✅ Pass | [Clair Daney](https://v3--i2i.netlify.app/biographies/clair-daney/) | ✅ 0 in all four modes | ✅ 0 · 0 | ℹ️ 66 · 66 | 13:27:44 |
| ✅ Pass | [Dr. Cornelius Davis Sr.](https://v3--i2i.netlify.app/biographies/cornelius-davis/) | ✅ 0 in all four modes | ✅ 0 · 0 | ℹ️ 66 · 66 | 13:27:47 |
| ✅ Pass | [Courtney Wade](https://v3--i2i.netlify.app/biographies/courtney-wade/) | ✅ 0 in all four modes | ✅ 0 · 0 | ℹ️ 66 · 66 | 13:27:51 |
| ✅ Pass | [Demetri Alexakos](https://v3--i2i.netlify.app/biographies/demetri-alexakos/) | ✅ 0 in all four modes | ✅ 0 · 0 | ℹ️ 66 · 66 | 13:27:54 |
| ✅ Pass | [Dr. Tasha Williams](https://v3--i2i.netlify.app/biographies/dr-tasha-williams/) | ✅ 0 in all four modes | ✅ 0 · 0 | ℹ️ 66 · 66 | 13:27:58 |
| ✅ Pass | [Katherine L. Staten](https://v3--i2i.netlify.app/biographies/katherine-l-staten/) | ✅ 0 in all four modes | ✅ 0 · 0 | ℹ️ 66 · 66 | 13:28:01 |
| ✅ Pass | [The i2i Cohorts](https://v3--i2i.netlify.app/cohorts/) | ✅ 0 in all four modes | ✅ 0 · 0 | ℹ️ 88 · 88 | 13:28:05 |
| ✅ Pass | [Contact i2i](https://v3--i2i.netlify.app/contact/) | ✅ 0 in all four modes | ✅ 0 · 0 | ℹ️ 88 · 88 | 13:28:08 |
| ✅ Pass | [Cohort Graduations](https://v3--i2i.netlify.app/graduations/) | ✅ 0 in all four modes | ✅ 0 · 0 | ℹ️ 65 · 65 | 13:28:12 |
| ✅ Pass | [2023 Graduation](https://v3--i2i.netlify.app/graduations/2023-i2i-graduation/) | ✅ 0 in all four modes | ✅ 0 · 0 | ℹ️ 97 · 97 | 13:28:15 |
| ✅ Pass | [Grant Opportunities](https://v3--i2i.netlify.app/grant-opportunities/) | ✅ 0 in all four modes | ✅ 0 · 0 | ℹ️ 64 · 64 | 13:28:19 |
| ✅ Pass | [State of Illinois Privacy Policy](https://v3--i2i.netlify.app/privacy/) | ✅ 0 in all four modes | ✅ 0 · 0 | ℹ️ 80 · 80 | 13:28:22 |
| ✅ Pass | [The PARLOR Process](https://v3--i2i.netlify.app/program-approach/) | ✅ 0 in all four modes | ✅ 0 · 0 | ℹ️ 62 · 62 | 13:28:26 |
| ✅ Pass | [i2i Overview](https://v3--i2i.netlify.app/program-overview/) | ✅ 0 in all four modes | ✅ 0 · 0 | ℹ️ 65 · 65 | 13:28:30 |
| ✅ Pass | [Resources](https://v3--i2i.netlify.app/resources/) | ✅ 0 in all four modes | ✅ 0 · 0 | ℹ️ 77 · 77 | 13:28:33 |
| ✅ Pass | [Search i2i](https://v3--i2i.netlify.app/search/) | ✅ 0 in all four modes | ✅ 0 · 0 | ℹ️ 70 · 70 | 13:28:37 |
| ✅ Pass | [Community Spotlight Submission](https://v3--i2i.netlify.app/spotlight-submission/) | ✅ 0 in all four modes | ✅ 0 · 0 | ℹ️ 78 · 78 | 13:28:40 |
| ✅ Pass | [Cohort Spotlights](https://v3--i2i.netlify.app/spotlights/) | ✅ 0 in all four modes | ✅ 0 · 0 | ℹ️ 86 · 86 | 13:28:43 |
| ✅ Pass | [Spotlight on CHM Bible Theatre Productions (CHMBT)](https://v3--i2i.netlify.app/spotlights/chm-bible-theatre-productions/) | ✅ 0 in all four modes | ✅ 0 · 0 | ℹ️ 92 · 92 | 13:28:47 |
| ✅ Pass | [Spotlight on Equiticity](https://v3--i2i.netlify.app/spotlights/equiticity/) | ✅ 0 in all four modes | ✅ 0 · 0 | ℹ️ 76 · 76 | 13:28:51 |
| ✅ Pass | [Spotlight on Metro East Organizing Coalition (MEOC)](https://v3--i2i.netlify.app/spotlights/metro-east-organizing-coalition/) | ✅ 0 in all four modes | ✅ 0 · 0 | ℹ️ 79 · 79 | 13:28:54 |
| ✅ Pass | [Spotlight on Public Narrative](https://v3--i2i.netlify.app/spotlights/public-narrative/) | ✅ 0 in all four modes | ✅ 0 · 0 | ℹ️ 67 · 67 | 13:28:58 |
| ✅ Pass | [Spotlight on Reassemble, Education, & Training Inc (R.E.T)](https://v3--i2i.netlify.app/spotlights/reassemble-education-and-training/) | ✅ 0 in all four modes | ✅ 0 · 0 | ℹ️ 79 · 79 | 13:29:01 |
| ✅ Pass | [Spotlight on True Believers Community Connections (TBCC)](https://v3--i2i.netlify.app/spotlights/true-believers-community-connections/) | ✅ 0 in all four modes | ✅ 0 · 0 | ℹ️ 94 · 94 | 13:29:05 |
| ✅ Pass | [Spotlight on The Urban Male Network](https://v3--i2i.netlify.app/spotlights/urban-male-network/) | ✅ 0 in all four modes | ✅ 0 · 0 | ℹ️ 66 · 66 | 13:29:08 |
| ✅ Pass | [Spotlight on Vision of Restoration](https://v3--i2i.netlify.app/spotlights/vision-of-restoration/) | ✅ 0 in all four modes | ✅ 0 · 0 | ℹ️ 66 · 66 | 13:29:12 |
| ✅ Pass | [Training & Technical Assistance](https://v3--i2i.netlify.app/training-and-technical-assistance/) | ✅ 0 in all four modes | ✅ 0 · 0 | ℹ️ 64 · 64 | 13:29:15 |

### The ten kinds of question the first run raised — each answered in the code

Every warning the first run raised was one of these 11 codes (8 kinds; two codes are the same question at two text sizes). "Raised" is the count in the first run across all 140 runs; "Status" gives the count in the re-run on the deployed site. None of the changes alters how a page looks; each makes the page measurable by machine where before the engine could only ask for it to be checked. Any kind can be re-checked on any page with `npx pa11y <address> --include-warnings --reporter cli`, which prints each warning with the code in this table; the Status column is exactly that run, over all 37 pages.

| Question (HTML_CodeSniffer code) | Raised | Pages | What it means | Why axe-core had not reported it | What was changed in the site | Status | How to check it yourself |
|---|---|---|---|---|---|---|---|
| **Text in a floating panel, or hidden text — what is behind it?** `1_4_3.G18.Abs` | 1,436 | 35 | Text inside an absolutely positioned element — the drop-down and mobile menu panels, and screen-reader-only text — so this engine, which reads only an element's ancestors, cannot tell what colour is behind the text. | axe-core samples what is actually rendered under the text, so it measured these (dark grey on white, 15.9:1 in the menus) and passed them. A difference of method, not a miss. | Each menu item carries its own white background. The biography name is the visible h1 instead of a hidden one; the search box has a visible label; "(opens in new tab)" is carried in the link's aria-label, as the footer and Contact page already did. | ✅ Fixed · 1,436 → 0 | Open a page, open the Resources menu, and in Chrome DevTools select a menu item: the colour swatch shows the contrast ratio (15.9:1). Or re-run `npx pa11y <page> --include-warnings`: no G18.Abs is reported. |
| **A colour set without its partner colour** `1_4_3_F24.F24.BGColour` | 544 | 35 | A colour set in an element's inline style without its partner — a background with no text colour, or the reverse. Failure technique F24 says the pair must be set together, so a reader's own stylesheet cannot combine one with the other. | axe-core has no rule for the coding pattern; it measures the rendered contrast, which passed everywhere. The pattern is a risk, not a rendered failure. | Every inline colour moved into a stylesheet rule that sets the pair; the page background and the Contact buttons' colours arrive as CSS custom properties. Same values; no inline colours left. | ✅ Fixed · 544 → 0 | View the page source: no `style="color…"` or `style="background…"` remains on any element. Or re-run pa11y with warnings: no F24 is reported. |
| **A colour set without its partner colour** `1_4_3_F24.F24.FGColour` | 260 | 16 | A colour set in an element's inline style without its partner — a background with no text colour, or the reverse. Failure technique F24 says the pair must be set together, so a reader's own stylesheet cannot combine one with the other. | axe-core has no rule for the coding pattern; it measures the rendered contrast, which passed everywhere. The pattern is a risk, not a rendered failure. | Every inline colour moved into a stylesheet rule that sets the pair; the page background and the Contact buttons' colours arrive as CSS custom properties. Same values; no inline colours left. | ✅ Fixed · 260 → 0 | View the page source: no `style="color…"` or `style="background…"` remains on any element. Or re-run pa11y with warnings: no F24 is reported. |
| **Links not marked up as a list** `1_3_1.H48` | 200 | 35 | A run of two or more links that is not marked up as a list, so assistive technology cannot say how many there are or jump between them. | axe-core checks that lists are well-formed; it has no rule that a group of links must be a list. Technique H48 is a recommendation, not a failure. | The footer line, the home-page Directory, the card grids (announcements, spotlights, graduations, resources), the Contact buttons and the biography back-links are lists, so assistive technology can report "list, N items". | ✅ Fixed · 200 → 0 | Inspect the footer: each link sits in an `<li>` inside a `<ul>`. |
| **Text over a gradient** `1_4_3.G18.BgImage` | 188 | 3 | Text placed over a background image or gradient — the home splash, the Directory and i2i Overview washes, the "Logo needed" tiles — which this engine cannot measure. | axe-core marks the same text "needs review" (section 9): both engines decline to measure a gradient. The pixel sampling in section 10 is the measurement. | The decorative washes are now their own elements behind the content, so each section carries a solid colour a checker can measure; the hero's orange periods are drawn by CSS instead of being text. Same pixels. axe-core still asks for a human check on the gradient text, exactly as before. | ✅ Fixed · 188 → 0 | Inspect the home page's Directory section: it carries a solid `background-color`, and the gradient is a separate element behind the content. Measure the text with DevTools or contrastcap (section 10: pass). |
| **Fixed header — does the page reflow?** `1_4_10.C32,C31,C33,C38,SCR34,G206` | 140 | 35 | "This element has position: fixed. This may require scrolling in two dimensions" — a reminder about reflow (WCAG 1.4.10), raised for the site header on every page. | axe-core has no reflow rule; reflow is measured, not inferred. The measurement: no page needs horizontal scrolling at 320 px (section 14). | The header is sticky instead of fixed: the same place on screen, but in normal flow, so the page no longer needs padding to clear it and in-page jumps land below it. | ✅ Fixed · 140 → 0 | Inspect the header: `position: sticky`. Narrow the browser window to 320 px wide: no horizontal scrollbar appears on any page (section 14). |
| **Text in a floating panel, or hidden text — what is behind it?** `1_4_3.G145.Abs` | 44 | 11 | Text inside an absolutely positioned element — the drop-down and mobile menu panels, and screen-reader-only text — so this engine, which reads only an element's ancestors, cannot tell what colour is behind the text. | axe-core samples what is actually rendered under the text, so it measured these (dark grey on white, 15.9:1 in the menus) and passed them. A difference of method, not a miss. | Each menu item carries its own white background. The biography name is the visible h1 instead of a hidden one; the search box has a visible label; "(opens in new tab)" is carried in the link's aria-label, as the footer and Contact page already did. | ✅ Fixed · 44 → 0 | Open a page, open the Resources menu, and in Chrome DevTools select a menu item: the colour swatch shows the contrast ratio (15.9:1). Or re-run `npx pa11y <page> --include-warnings`: no G18.Abs is reported. |
| **Text over a gradient** `1_4_3.G145.BgImage` | 32 | 2 | Text placed over a background image or gradient — the home splash, the Directory and i2i Overview washes, the "Logo needed" tiles — which this engine cannot measure. | axe-core marks the same text "needs review" (section 9): both engines decline to measure a gradient. The pixel sampling in section 10 is the measurement. | The decorative washes are now their own elements behind the content, so each section carries a solid colour a checker can measure; the hero's orange periods are drawn by CSS instead of being text. Same pixels. axe-core still asks for a human check on the gradient text, exactly as before. | ✅ Fixed · 32 → 0 | Inspect the home page's Directory section: it carries a solid `background-color`, and the gradient is a separate element behind the content. Measure the text with DevTools or contrastcap (section 10: pass). |
| **A bold line that could be a heading** `1_3_1.H42` | 20 | 3 | A paragraph whose only content is bold, which "should be a heading if it is intended as one". | axe-core's equivalent rule, p-as-heading, is experimental and off by default. | The lead-in lines ("In this course, you will learn to:", "If your organization…") are bold by stylesheet rule, not by <strong>; the one content-system body with bold-only labels (a spotlight) had each label merged with its text. | ✅ Fixed · 20 → 0 | Inspect the lead-in lines on the Overview and Training pages: a `<p>` with no `<strong>` child. On the Urban Male Network spotlight, each list item keeps its bold label and its text in one paragraph. |
| **The first heading is not the h1** `1_3_1_A.G141` | 16 | 2 | The first heading on the page is an h2 — a red content notice placed above the page title — so a reader who navigates by headings meets it before the title. | axe-core's heading-order rule flags skipped levels, not an h2 that precedes the h1; its page-has-heading-one rule only asks that an h1 exists. | A notice that sits above the page title now carries its title as a paragraph; the panel is still named by it for assistive technology, so nothing is lost. | ✅ Fixed · 16 → 0 | On the Announcements and Contact pages, the first heading element in the source is the `<h1>` (the page title); the notice title is a `<p>`. The page's heading outline starts with the page title. |
| **A blank picture description** `1_1_1.H67.2` | 4 | 1 | A picture with empty alt text — "confirm it is meant to be ignored". | axe-core accepts alt="" as the correct way to mark a decorative picture and does not ask. | The splash logo says "i2i logo". | ✅ Fixed · 4 → 0 | Inspect the home-page logo: `alt="i2i logo"`. |

### The first run, page by page, for the record

This is the run that found the questions. Errors are given for all four modes; questions and reminders were identical in dark mode, so they are given once per screen width (desktop · mobile). "What they were" lists the kinds behind that page's questions on desktop (the phone count differs only by the phone menu's items), using the names from the table above; "→ 0" is the same page in the re-run after the fixes.

| Result | Page | Errors ❌ | Questions ⚠️ (desktop · mobile) | What they were | Reminders ℹ️ (desktop · mobile) | Run at |
|---|---|---|---|---|---|---|
| ✅ Pass | [Institute 2 Innovate (i2i) \| Illinois Capacity Building](https://v3--i2i.netlify.app/) | ✅ 0 in all four modes | ⚠️ 27 · 31 → ✅ 0 | text over a gradient ×12 · text in a floating panel, or hidden text ×8 · a colour set without its partner colour ×3 · links not marked up as a list ×2 · fixed header ×1 · a blank picture description ×1 | ℹ️ 67 · 67 | 11:59:35 |
| ✅ Pass | [Announcements](https://v3--i2i.netlify.app/announcements/) | ✅ 0 in all four modes | ⚠️ 20 · 24 → ✅ 0 | a colour set without its partner colour ×8 · text in a floating panel, or hidden text ×8 · the first heading is not the h1 ×2 · fixed header ×1 · links not marked up as a list ×1 | ℹ️ 63 · 63 | 11:59:38 |
| ✅ Pass | [i2i Team Growth](https://v3--i2i.netlify.app/announcements/i2i-team-growth/) | ✅ 0 in all four modes | ⚠️ 13 · 17 → ✅ 0 | text in a floating panel, or hidden text ×8 · a colour set without its partner colour ×3 · fixed header ×1 · links not marked up as a list ×1 | ℹ️ 66 · 66 | 11:59:42 |
| ✅ Pass | [Meet the Team](https://v3--i2i.netlify.app/biographies/) | ✅ 0 in all four modes | ⚠️ 47 · 51 → ✅ 0 | a colour set without its partner colour ×37 · text in a floating panel, or hidden text ×8 · fixed header ×1 · links not marked up as a list ×1 | ℹ️ 95 · 95 | 11:59:45 |
| ✅ Pass | [Aaliyah Gaston](https://v3--i2i.netlify.app/biographies/aaliyah-gaston/) | ✅ 0 in all four modes | ⚠️ 17 · 21 → ✅ 0 | text in a floating panel, or hidden text ×9 · a colour set without its partner colour ×5 · links not marked up as a list ×2 · fixed header ×1 | ℹ️ 66 · 66 | 11:59:49 |
| ✅ Pass | [Andrea Gatewood](https://v3--i2i.netlify.app/biographies/andrea-gatewood/) | ✅ 0 in all four modes | ⚠️ 17 · 21 → ✅ 0 | text in a floating panel, or hidden text ×9 · a colour set without its partner colour ×5 · links not marked up as a list ×2 · fixed header ×1 | ℹ️ 66 · 66 | 11:59:53 |
| ✅ Pass | [Dr. Michelle Martinez](https://v3--i2i.netlify.app/biographies/biography/) | ✅ 0 in all four modes | ⚠️ 17 · 21 → ✅ 0 | text in a floating panel, or hidden text ×9 · a colour set without its partner colour ×5 · links not marked up as a list ×2 · fixed header ×1 | ℹ️ 66 · 66 | 11:59:56 |
| ✅ Pass | [Brandon Hilton](https://v3--i2i.netlify.app/biographies/brandon-hilton/) | ✅ 0 in all four modes | ⚠️ 17 · 21 → ✅ 0 | text in a floating panel, or hidden text ×9 · a colour set without its partner colour ×5 · links not marked up as a list ×2 · fixed header ×1 | ℹ️ 66 · 66 | 12:00:00 |
| ✅ Pass | [Chandrea Chaiyarat](https://v3--i2i.netlify.app/biographies/chandrea-chaiyarat/) | ✅ 0 in all four modes | ⚠️ 17 · 21 → ✅ 0 | text in a floating panel, or hidden text ×9 · a colour set without its partner colour ×5 · links not marked up as a list ×2 · fixed header ×1 | ℹ️ 66 · 66 | 12:00:03 |
| ✅ Pass | [Clair Daney](https://v3--i2i.netlify.app/biographies/clair-daney/) | ✅ 0 in all four modes | ⚠️ 17 · 21 → ✅ 0 | text in a floating panel, or hidden text ×9 · a colour set without its partner colour ×5 · links not marked up as a list ×2 · fixed header ×1 | ℹ️ 66 · 66 | 12:00:07 |
| ✅ Pass | [Dr. Cornelius Davis Sr.](https://v3--i2i.netlify.app/biographies/cornelius-davis/) | ✅ 0 in all four modes | ⚠️ 17 · 21 → ✅ 0 | text in a floating panel, or hidden text ×9 · a colour set without its partner colour ×5 · links not marked up as a list ×2 · fixed header ×1 | ℹ️ 66 · 66 | 12:00:10 |
| ✅ Pass | [Courtney Wade](https://v3--i2i.netlify.app/biographies/courtney-wade/) | ✅ 0 in all four modes | ⚠️ 17 · 21 → ✅ 0 | text in a floating panel, or hidden text ×9 · a colour set without its partner colour ×5 · links not marked up as a list ×2 · fixed header ×1 | ℹ️ 66 · 66 | 12:00:14 |
| ✅ Pass | [Demetri Alexakos](https://v3--i2i.netlify.app/biographies/demetri-alexakos/) | ✅ 0 in all four modes | ⚠️ 17 · 21 → ✅ 0 | text in a floating panel, or hidden text ×9 · a colour set without its partner colour ×5 · links not marked up as a list ×2 · fixed header ×1 | ℹ️ 66 · 66 | 12:00:17 |
| ✅ Pass | [Dr. Tasha Williams](https://v3--i2i.netlify.app/biographies/dr-tasha-williams/) | ✅ 0 in all four modes | ⚠️ 17 · 21 → ✅ 0 | text in a floating panel, or hidden text ×9 · a colour set without its partner colour ×5 · links not marked up as a list ×2 · fixed header ×1 | ℹ️ 66 · 66 | 12:00:21 |
| ✅ Pass | [Katherine L. Staten](https://v3--i2i.netlify.app/biographies/katherine-l-staten/) | ✅ 0 in all four modes | ⚠️ 17 · 21 → ✅ 0 | text in a floating panel, or hidden text ×9 · a colour set without its partner colour ×5 · links not marked up as a list ×2 · fixed header ×1 | ℹ️ 66 · 66 | 12:00:24 |
| ✅ Pass | [The i2i Cohorts](https://v3--i2i.netlify.app/cohorts/) | ✅ 0 in all four modes | ⚠️ 53 · 57 → ✅ 0 | text over a gradient ×40 · text in a floating panel, or hidden text ×8 · a colour set without its partner colour ×3 · fixed header ×1 · links not marked up as a list ×1 | ℹ️ 88 · 88 | 12:00:28 |
| ✅ Pass | [Contact i2i](https://v3--i2i.netlify.app/contact/) | ✅ 0 in all four modes | ⚠️ 22 · 26 → ✅ 0 | a colour set without its partner colour ×9 · text in a floating panel, or hidden text ×8 · the first heading is not the h1 ×2 · links not marked up as a list ×2 · fixed header ×1 | ℹ️ 88 · 88 | 12:00:32 |
| ✅ Pass | [Cohort Graduations](https://v3--i2i.netlify.app/graduations/) | ✅ 0 in all four modes | ⚠️ 17 · 21 → ✅ 0 | text in a floating panel, or hidden text ×8 · a colour set without its partner colour ×7 · fixed header ×1 · links not marked up as a list ×1 | ℹ️ 65 · 65 | 12:00:35 |
| ✅ Pass | [2023 Graduation](https://v3--i2i.netlify.app/graduations/2023-i2i-graduation/) | ✅ 0 in all four modes | ⚠️ 13 · 17 → ✅ 0 | text in a floating panel, or hidden text ×8 · a colour set without its partner colour ×3 · fixed header ×1 · links not marked up as a list ×1 | ℹ️ 97 · 97 | 12:00:39 |
| ✅ Pass | [State of Illinois Privacy Policy](https://v3--i2i.netlify.app/privacy/) | ✅ 0 in all four modes | ⚠️ 13 · 17 → ✅ 0 | text in a floating panel, or hidden text ×8 · a colour set without its partner colour ×3 · fixed header ×1 · links not marked up as a list ×1 | ℹ️ 80 · 80 | 12:00:42 |
| ✅ Pass | [The PARLOR Process](https://v3--i2i.netlify.app/program-approach/) | ✅ 0 in all four modes | ⚠️ 13 · 17 → ✅ 0 | text in a floating panel, or hidden text ×8 · a colour set without its partner colour ×3 · fixed header ×1 · links not marked up as a list ×1 | ℹ️ 62 · 62 | 12:00:46 |
| ✅ Pass | [i2i Overview](https://v3--i2i.netlify.app/program-overview/) | ✅ 0 in all four modes | ⚠️ 17 · 21 → ✅ 0 | text in a floating panel, or hidden text ×8 · a colour set without its partner colour ×3 · text over a gradient ×3 · fixed header ×1 · a bold line that could be a heading ×1 · links not marked up as a list ×1 | ℹ️ 65 · 65 | 12:00:49 |
| ✅ Pass | [Resources](https://v3--i2i.netlify.app/resources/) | ✅ 0 in all four modes | ⚠️ 14 · 18 → ✅ 0 | text in a floating panel, or hidden text ×8 · a colour set without its partner colour ×3 · links not marked up as a list ×2 · fixed header ×1 | ℹ️ 77 · 77 | 12:00:53 |
| ❌ Fail → ✅ fixed the same day | [Search i2i](https://v3--i2i.netlify.app/search/) | ❌ 1 · 1 · 1 · 1 — the search form had no submit button (H32.2); a "Search" button added, 0 errors on the rebuilt and the deployed page | ⚠️ 15 · 19 → ✅ 0 | text in a floating panel, or hidden text ×9 · a colour set without its partner colour ×4 · fixed header ×1 · links not marked up as a list ×1 | ℹ️ 69 · 69 | 12:00:56 |
| ✅ Pass | [Community Spotlight Submission](https://v3--i2i.netlify.app/spotlight-submission/) | ✅ 0 in all four modes | ⚠️ 13 · 17 → ✅ 0 | text in a floating panel, or hidden text ×8 · a colour set without its partner colour ×3 · fixed header ×1 · links not marked up as a list ×1 | ℹ️ 78 · 78 | 12:01:00 |
| ✅ Pass | [Cohort Spotlights](https://v3--i2i.netlify.app/spotlights/) | ✅ 0 in all four modes | ⚠️ 38 · 42 → ✅ 0 | a colour set without its partner colour ×27 · text in a floating panel, or hidden text ×8 · links not marked up as a list ×2 · fixed header ×1 | ℹ️ 86 · 86 | 12:01:03 |
| ✅ Pass | [Spotlight on CHM Bible Theatre Productions (CHMBT)](https://v3--i2i.netlify.app/spotlights/chm-bible-theatre-productions/) | ✅ 0 in all four modes | ⚠️ 14 · 18 → ✅ 0 | text in a floating panel, or hidden text ×9 · a colour set without its partner colour ×3 · fixed header ×1 · links not marked up as a list ×1 | ℹ️ 92 · 92 | 12:01:07 |
| ✅ Pass | [Spotlight on Equiticity](https://v3--i2i.netlify.app/spotlights/equiticity/) | ✅ 0 in all four modes | ⚠️ 14 · 18 → ✅ 0 | text in a floating panel, or hidden text ×9 · a colour set without its partner colour ×3 · fixed header ×1 · links not marked up as a list ×1 | ℹ️ 76 · 76 | 12:01:10 |
| ✅ Pass | [Spotlight on Metro East Organizing Coalition (MEOC)](https://v3--i2i.netlify.app/spotlights/metro-east-organizing-coalition/) | ✅ 0 in all four modes | ⚠️ 14 · 18 → ✅ 0 | text in a floating panel, or hidden text ×9 · a colour set without its partner colour ×3 · fixed header ×1 · links not marked up as a list ×1 | ℹ️ 79 · 79 | 12:01:14 |
| ✅ Pass | [Spotlight on Public Narrative](https://v3--i2i.netlify.app/spotlights/public-narrative/) | ✅ 0 in all four modes | ⚠️ 14 · 18 → ✅ 0 | text in a floating panel, or hidden text ×9 · a colour set without its partner colour ×3 · fixed header ×1 · links not marked up as a list ×1 | ℹ️ 67 · 67 | 12:01:17 |
| ✅ Pass | [Spotlight on Reassemble, Education, & Training Inc (R.E.T)](https://v3--i2i.netlify.app/spotlights/reassemble-education-and-training/) | ✅ 0 in all four modes | ⚠️ 14 · 18 → ✅ 0 | text in a floating panel, or hidden text ×9 · a colour set without its partner colour ×3 · fixed header ×1 · links not marked up as a list ×1 | ℹ️ 79 · 79 | 12:01:21 |
| ✅ Pass | [Spotlight on True Believers Community Connections (TBCC)](https://v3--i2i.netlify.app/spotlights/true-believers-community-connections/) | ✅ 0 in all four modes | ⚠️ 14 · 18 → ✅ 0 | text in a floating panel, or hidden text ×9 · a colour set without its partner colour ×3 · fixed header ×1 · links not marked up as a list ×1 | ℹ️ 94 · 94 | 12:01:24 |
| ✅ Pass | [Spotlight on The Urban Male Network](https://v3--i2i.netlify.app/spotlights/urban-male-network/) | ✅ 0 in all four modes | ⚠️ 17 · 21 → ✅ 0 | text in a floating panel, or hidden text ×9 · a colour set without its partner colour ×3 · a bold line that could be a heading ×3 · fixed header ×1 · links not marked up as a list ×1 | ℹ️ 66 · 66 | 12:01:28 |
| ✅ Pass | [Spotlight on Vision of Restoration](https://v3--i2i.netlify.app/spotlights/vision-of-restoration/) | ✅ 0 in all four modes | ⚠️ 14 · 18 → ✅ 0 | text in a floating panel, or hidden text ×9 · a colour set without its partner colour ×3 · fixed header ×1 · links not marked up as a list ×1 | ℹ️ 66 · 66 | 12:01:31 |
| ✅ Pass | [Training & Technical Assistance](https://v3--i2i.netlify.app/training-and-technical-assistance/) | ✅ 0 in all four modes | ⚠️ 14 · 18 → ✅ 0 | text in a floating panel, or hidden text ×8 · a colour set without its partner colour ×3 · fixed header ×1 · a bold line that could be a heading ×1 · links not marked up as a list ×1 | ℹ️ 64 · 64 | 12:01:35 |

### The reminders (notices)

Reminders are not findings. HTML_CodeSniffer raises most of them on every page it sees, to remind the reader of criteria that no program can decide — "check that the page title describes the page", "check that each link's text says where it goes" (once per link, which is why a page with many links has many reminders). They cannot be reduced by changing the site and they are not counted against it; the reference pages above carry 116 and 261 each. The 10,732 reminders of the re-run break down as follows; the right-hand column names the check in this report that covers each.

| Reminder (HTML_CodeSniffer code) | Times raised | Pages | What it asks a person to check | Which check in this report covers it |
|---|---|---|---|---|
| ℹ️ `2_4_4.H77,H78,H79,H80,H81` | 5,032 | 37 | Check that each link's text says where it goes (raised once per link) | Every link has a name (axe-core link-name rule passed on every page); read through in the captures. No change. |
| ℹ️ `1_1_1.G94.Image` | 676 | 37 | Check that each picture's alt text says what the picture shows, and that complex pictures have a longer description (once per picture) | Sections 12 and 13: every picture, its alt text, verified in the source. No change. |
| ℹ️ `1_1_1.G73,G74` | 676 | 37 | Check that each picture's alt text says what the picture shows, and that complex pictures have a longer description (once per picture) | Sections 12 and 13: every picture, its alt text, verified in the source. No change. |
| ℹ️ `3_2_1.G107` | 256 | 10 | Check that focusing a form field does not change the page (once per field) | The forms and the search box were used from the keyboard; nothing changes on focus. No change. |
| ℹ️ `2_4_2.H25.2` | 148 | 37 | Check that the page title describes the page | The titles are listed in section 11; each names its page. No change. |
| ℹ️ `1_3_2.G57` | 148 | 37 | A reminder to check this success criterion by hand | Covered by the individual checks in sections 9 to 13; nothing found. |
| ℹ️ `1_3_3.G96` | 148 | 37 | A reminder to check this success criterion by hand | Covered by the individual checks in sections 9 to 13; nothing found. |
| ℹ️ `1_3_4.` | 148 | 37 | A reminder to check this success criterion by hand | Covered by the individual checks in sections 9 to 13; nothing found. |
| ℹ️ `1_4_1.G14,G182` | 148 | 37 | A reminder to check this success criterion by hand | Covered by the individual checks in sections 9 to 13; nothing found. |
| ℹ️ `1_4_4.G142` | 148 | 37 | A reminder to check this success criterion by hand | Covered by the individual checks in sections 9 to 13; nothing found. |
| ℹ️ `1_4_5.G140,C22,C30.AALevel` | 148 | 37 | A reminder to check this success criterion by hand | Covered by the individual checks in sections 9 to 13; nothing found. |
| ℹ️ `1_4_10.C32,C31,C33,C38,SCR34,G206` | 148 | 37 | A reminder to check this success criterion by hand | Covered by the individual checks in sections 9 to 13; nothing found. |
| ℹ️ `1_4_11.G195,G207,G18,G145,G174,F78` | 148 | 37 | A reminder to check this success criterion by hand | Covered by the individual checks in sections 9 to 13; nothing found. |
| ℹ️ `1_4_12.C36,C35` | 148 | 37 | A reminder to check this success criterion by hand | Covered by the individual checks in sections 9 to 13; nothing found. |
| ℹ️ `1_4_13.F95` | 148 | 37 | A reminder to check this success criterion by hand | Covered by the individual checks in sections 9 to 13; nothing found. |
| ℹ️ `2_1_4.` | 148 | 37 | A reminder to check this success criterion by hand | Covered by the individual checks in sections 9 to 13; nothing found. |
| ℹ️ `2_2_2.SCR33,SCR22,G187,G152,G186,G191` | 148 | 37 | A reminder to check this success criterion by hand | Covered by the individual checks in sections 9 to 13; nothing found. |
| ℹ️ `2_3_1.G19,G176` | 148 | 37 | A reminder to check this success criterion by hand | Covered by the individual checks in sections 9 to 13; nothing found. |
| ℹ️ `2_4_1.G1,G123,G124,H69` | 148 | 37 | Check that repeated blocks can be skipped | Skip links on every page, tested (section 11). No change. |
| ℹ️ `2_4_3.H4.2` | 148 | 37 | A reminder to check this success criterion by hand | Covered by the individual checks in sections 9 to 13; nothing found. |
| ℹ️ `2_4_5.G125,G64,G63,G161,G126,G185` | 148 | 37 | A reminder to check this success criterion by hand | Covered by the individual checks in sections 9 to 13; nothing found. |
| ℹ️ `2_4_6.G130,G131` | 148 | 37 | A reminder to check this success criterion by hand | Covered by the individual checks in sections 9 to 13; nothing found. |
| ℹ️ `2_4_7.G149,G165,G195,C15,SCR31` | 148 | 37 | Check that keyboard focus is visible | A visible focus ring was confirmed on the skip link and form controls (section 11). No change. |
| ℹ️ `2_5_1.` | 148 | 37 | A reminder to check this success criterion by hand | Covered by the individual checks in sections 9 to 13; nothing found. |
| ℹ️ `2_5_2.` | 148 | 37 | A reminder to check this success criterion by hand | Covered by the individual checks in sections 9 to 13; nothing found. |
| ℹ️ `2_5_3.F96` | 148 | 37 | A reminder to check this success criterion by hand | Covered by the individual checks in sections 9 to 13; nothing found. |
| ℹ️ `2_5_4.` | 148 | 37 | A reminder to check this success criterion by hand | Covered by the individual checks in sections 9 to 13; nothing found. |
| ℹ️ `3_1_2.H58` | 148 | 37 | A reminder to check this success criterion by hand | Covered by the individual checks in sections 9 to 13; nothing found. |
| ℹ️ `3_2_3.G61` | 148 | 37 | A reminder to check this success criterion by hand | Covered by the individual checks in sections 9 to 13; nothing found. |
| ℹ️ `3_2_4.G197` | 148 | 37 | A reminder to check this success criterion by hand | Covered by the individual checks in sections 9 to 13; nothing found. |
| ℹ️ `4_1_3.` | 148 | 37 | A reminder to check this success criterion by hand | Covered by the individual checks in sections 9 to 13; nothing found. |
| ℹ️ `1_3_5.H98` | 48 | 3 | Check that personal-data fields declare their purpose (autocomplete) | The contact fields (name, email, phone) could carry autocomplete attributes; a small improvement, noted in section 16. |
| ℹ️ `3_3_1.G83,G84,G85` | 12 | 3 | Reminders about forms: errors identified, labels present, corrections suggested, legal commitments confirmable | Both forms mark every field required, name each missing field in a red notice and send nothing until complete (Week 3 checks); no legal or financial commitment is made. No change. |
| ℹ️ `3_3_2.G131,G89,G184,H90` | 12 | 3 | Reminders about forms: errors identified, labels present, corrections suggested, legal commitments confirmable | Both forms mark every field required, name each missing field in a red notice and send nothing until complete (Week 3 checks); no legal or financial commitment is made. No change. |
| ℹ️ `3_3_3.G177` | 12 | 3 | Reminders about forms: errors identified, labels present, corrections suggested, legal commitments confirmable | Both forms mark every field required, name each missing field in a red notice and send nothing until complete (Week 3 checks); no legal or financial commitment is made. No change. |
| ℹ️ `3_3_4.G98,G99,G155,G164,G168.LegalForms` | 12 | 3 | Reminders about forms: errors identified, labels present, corrections suggested, legal commitments confirmable | Both forms mark every field required, name each missing field in a red notice and send nothing until complete (Week 3 checks); no legal or financial commitment is made. No change. |

**Reading the two engines together.** axe-core reports only what it can prove and stays quiet otherwise; HTML_CodeSniffer reports everything it cannot prove as a question or a reminder, which is why the counts looked so different for the same site. Neither engine found a failure the other missed except the search form: axe-core has no rule for a form without a submit control, HTML_CodeSniffer does. Every question the second engine raised turned out to be either a question axe-core had already answered by measuring (contrast under positioned elements), a coding pattern axe-core does not police (inline colours, link groups, bold lead-ins), or a reminder for a check both engines leave to people (gradients, reflow). None was a failure axe-core had missed — and all of them were still worth answering in the code, because a site that machines can measure fully is a site that stays checkable after every change. That is the value of running both.

---

## 9. The "needs review" items, checked one by one

**Re-run after the fixes.** The same 148-run light/dark matrix on the deployed site at commit `c452360` (13:51:39–13:55:05 CT): 0 violations; 164 needs-review items, all of the kinds already checked below — text over a decorative gradient: 44; a symbol rather than words (the → arrows): 48; a CSS-drawn marker beside the text (the PARLOR steps): 72. Nothing new to check.

axe-core marked five groups of elements "needs review" — the same five in every mode and in both tools, because the reason is the same each time: text over a gradient or a decorative glyph. Each was checked individually. **Four are fine. One was a real problem, and it is fixed.**

| Where | What axe-core said | How it was checked | Outcome |
|---|---|---|---|
| [Home](https://v3--i2i.netlify.app/) — the opening panel ("Institute to Innovate", "Capacity. Equity. Grassroots. Community.", "Directory", and its lede) | Background colour could not be determined because of a gradient | contrastcap sampled the actual pixels behind each piece of text: 36 of 36 text elements on the page pass WCAG AA | **Pass** |
| [Home](https://v3--i2i.netlify.app/) and every [Spotlight](https://v3--i2i.netlify.app/spotlights/) page — the "→" arrows on card links | Content contains only non-text characters | The arrows are decorative, hidden from screen readers (`aria-hidden`), and each sits beside the words it points from | **Pass** — decorative glyphs are exempt from the contrast rule |
| [The PARLOR Process](https://v3--i2i.netlify.app/program-approach/) — the six large letters P, A, R, L, O, R and the step names beside them | Background could not be determined because of a pseudo-element | The letters are white on a navy circle: 15.3:1 in the stylesheet, and a screenshot confirmed it (below). contrastcap's pixel sampler reported 1.21:1 for the letters, but it had sampled the page background beside the circle, not the circle — a known limitation of pixel sampling on small round shapes. The step names and details pass at 28 of 28 sampled elements | **Pass** |
| [i2i Overview](https://v3--i2i.netlify.app/program-overview/) — the "i2i Overview" heading and the "Next:" line at the foot of the page | Background could not be determined because of a gradient | contrastcap: heading passes; the "Next:" text measures 6.73:1 against the sampled gradient (4.5:1 is required) | **Pass** |
| [i2i Overview](https://v3--i2i.netlify.app/program-overview/) — the link "The PARLOR Process" inside that "Next:" sentence | A link inside a block of text that may be told apart from the text by colour alone (WCAG 1.4.1, Level A) | Measured from the page's colours: the link is navy (`#0e4474`) in a near-black (`#1a1a1a`) sentence — only 1.7:1 apart, where 3:1 is needed — and it had no underline. A visitor who cannot see that colour difference had no way to know it was a link | **Real issue — fixed on September 22, 2026** (the link is now underlined; section 14) |

[Picture: The first PARLOR step, showing the white letter P on a navy circle beside the step name "Planning".]

---

## 10. Colour contrast, page by page, in every mode

**Re-check after the fixes.** The colour values did not change — the same colours moved from inline styles into stylesheet rules — but the six pages whose markup changed most were measured again with contrastcap on the deployed site at commit `c452360` (13:53:13–13:53:19 CT): / 35/35, /cohorts/ 44/44, /program-overview/ 67/67, /biographies/aaliyah-gaston/ 16/16, /contact/ 41/41, /spotlights/ 35/35 — **238 of 238 text elements pass**, 0 fail. axecap on 6 page/screen combinations the same minute: 0 violations, needs-review only on the gradient text already checked in section 9.

**A fourth engine, because a manager ran one.** Siteimprove's browser extension reported the four footer links — "Illinois Criminal Justice Information Authority", "Privacy", "Contact", "Newsletter" — at **1.51:1**: the browser's default link blue (#0000ee) on the footer's navy (#082c4f). Every browser shows them white, 14.2:1, and so did axe-core, HTML_CodeSniffer and contrastcap. Siteimprove's engine is open source (Alfa), so it was run here, on every page: Siteimprove Alfa (@siteimprove/alfa-rules 0.119.0), rule SIA-R69 text contrast, 16:12:07–16:12:20 CT against https://v3--i2i.netlify.app: **148 failures on 37 of 37 pages** — the same four links on every page, and nothing else. The cause was found by bisecting the stylesheet with that engine: it rejects an entire style block that contains a CSS `@property` rule (Tailwind, the site's styling toolkit, registers 37 of its variables that way), and with the block rejected it fell back to the browser default for the one place a dark background is set on the element itself. It is a defect in that engine, not a colour on the page — but a checker a manager can run should see the real colours, so the build now gives those 37 registrations a style block of their own, which browsers treat identically. Run again after the change (16:15:39–16:15:53 CT against https://v3--i2i.netlify.app): **0 failures on 37 pages**, 1017 text elements passed — more than before, because the engine now reads every rule. Scripts and results: appendix.

Contrast was checked four ways, and the table gives all four for every page:

1. **contrastcap** — ICJIA's pixel-sampling checker, run on every page at desktop width in light mode (its only mode). It measures every text element against the real pixels behind it, so it settles the gradient and photograph cases that a rule engine cannot.
2. **The axe-core colour-contrast rule** in all four modes — desktop and mobile, light and dark — from the 140-run matrix in section 6. This is the same rule contrastcap was built to complement.
3. **Dark mode compared pixel for pixel with light mode** on every page at both widths (70 pairs). Where the two captures are identical, every contrast result for light mode holds for dark mode by definition.
4. **Reviewed screenshot by screenshot.** Every page was captured in full with viewcap at mobile width (412 px) and desktop width (1072 px) and read through by the auditor looking for text that is hard to read (70 captures, September 22). The [screenshot gallery](IDS-accessibility-assessment-i2i-v3draft-screens.html) now holds the September 24 recapture: all 37 pages, 74 images, as the draft stands after that day's changes.

**Result: no contrast failure on any page in any mode.** contrastcap measured 957 text elements across the 35 pages: 950 pass, 6 were flagged (all six the PARLOR letters, a sampling false positive explained in section 9) and 1 was a warning that passes. The axe-core rule found 0 violations in 140 runs. 70 of 70 light/dark pairs were identical. Nothing hard to read was found in the screenshots.

| Result | Page | contrastcap (pass / measured, time) | axe colour-contrast rule, 4 modes | Dark vs light (pixels that differ, mobile · desktop) | Screenshot review (mobile · desktop) | Issue(s) | Remediation |
|---|---|---|---|---|---|---|---|
| ✅ Pass | [Institute 2 Innovate (i2i) \| Illinois Capacity Building](https://v3--i2i.netlify.app/) | 36 / 36, 09:31:00 | 0 violations; needs-review items settled in section 9 | 0 · 0 of 412×1891 · 1072×1591 | OK · OK (captured 10:27:12 · 10:30:23) | Splash and Directory text sits on a gradient; the rule engine could not read the background | Settled by pixel sampling: 36 of 36 pass |
| ✅ Pass | [Announcements](https://v3--i2i.netlify.app/announcements/) | 23 / 23, 10:27:13 | 0 violations | 0 · 0 of 412×1243 · 1072×1059 | OK · OK (captured 10:30:20 · 10:30:25) | None | No action needed |
| ✅ Pass | [i2i Team Growth](https://v3--i2i.netlify.app/announcements/i2i-team-growth/) | 20 / 20, 10:27:15 | 0 violations | 0 · 0 of 412×1220 · 1072×1235 | OK · OK (captured 10:30:27 · 10:30:30) | None | No action needed |
| ✅ Pass | [Meet the Team](https://v3--i2i.netlify.app/biographies/) | 46 / 46, 10:27:16 | 0 violations | 0 · 0 of 412×8816 · 1072×6532 | OK · OK (captured 10:32:27 · 10:32:30) | None | No action needed |
| ✅ Pass | [Aaliyah Gaston](https://v3--i2i.netlify.app/biographies/aaliyah-gaston/) | 17 / 17, 10:37:44 | 0 violations | 0 · 0 of 412×1116 · 1072×1011 | OK · OK (captured 10:32:33 · 10:32:35) | None | No action needed |
| ✅ Pass | [Andrea Gatewood](https://v3--i2i.netlify.app/biographies/andrea-gatewood/) | 17 / 17, 10:37:45 | 0 violations | 0 · 0 of 412×1116 · 1072×966 | OK · OK (captured 10:32:38 · 10:32:41) | None | No action needed |
| ✅ Pass | [Dr. Michelle Martinez](https://v3--i2i.netlify.app/biographies/biography/) | 17 / 17, 10:37:46 | 0 violations | 0 · 0 of 412×1116 · 1072×1072 | OK · OK (captured 10:34:06 · 10:34:08) | None | No action needed |
| ✅ Pass | [Brandon Hilton](https://v3--i2i.netlify.app/biographies/brandon-hilton/) | 17 / 17, 10:37:47 | 0 violations | 0 · 0 of 412×1116 · 1072×1072 | OK · OK (captured 10:34:11 · 10:34:14) | None | No action needed |
| ✅ Pass | [Chandrea Chaiyarat](https://v3--i2i.netlify.app/biographies/chandrea-chaiyarat/) | 17 / 17, 10:39:19 | 0 violations | 0 · 0 of 412×1116 · 1072×1033 | OK · OK (captured 10:34:16 · 10:34:19) | None | No action needed |
| ✅ Pass | [Clair Daney](https://v3--i2i.netlify.app/biographies/clair-daney/) | 17 / 17, 10:39:20 | 0 violations | 0 · 0 of 412×987 · 1072×900 | OK · OK (captured 10:37:28 · 10:37:31) | None | No action needed |
| ✅ Pass | [Dr. Cornelius Davis Sr.](https://v3--i2i.netlify.app/biographies/cornelius-davis/) | 17 / 17, 10:39:21 | 0 violations | 0 · 0 of 412×1116 · 1072×966 | OK · OK (captured 10:37:34 · 10:37:36) | None | No action needed |
| ✅ Pass | [Courtney Wade](https://v3--i2i.netlify.app/biographies/courtney-wade/) | 17 / 17, 10:39:23 | 0 violations | 0 · 0 of 412×1032 · 1072×900 | OK · OK (captured 10:37:39 · 10:37:42) | None | No action needed |
| ✅ Pass | [Demetri Alexakos](https://v3--i2i.netlify.app/biographies/demetri-alexakos/) | 17 / 17, 10:39:24 | 0 violations | 0 · 0 of 412×1116 · 1072×1011 | OK · OK (captured 10:39:00 · 10:39:03) | None | No action needed |
| ✅ Pass | [Dr. Tasha Williams](https://v3--i2i.netlify.app/biographies/dr-tasha-williams/) | 17 / 17, 10:40:53 | 0 violations | 0 · 0 of 412×1116 · 1072×1072 | OK · OK (captured 10:39:06 · 10:39:08) | None | No action needed |
| ✅ Pass | [Katherine L. Staten](https://v3--i2i.netlify.app/biographies/katherine-l-staten/) | 17 / 17, 10:40:54 | 0 violations | 0 · 0 of 412×987 · 1072×900 | OK · OK (captured 10:39:10 · 10:39:13) | None | No action needed |
| ✅ Pass | [The i2i Cohorts](https://v3--i2i.netlify.app/cohorts/) | 45 / 45, 10:27:17 | 0 violations | 0 · 0 of 412×2885 · 1072×1941 | OK · OK (captured 10:39:16 · 10:39:18) | None | No action needed |
| ✅ Pass | [Contact i2i](https://v3--i2i.netlify.app/contact/) | 42 / 42, 10:30:31 | 0 violations | 0 · 0 of 412×2936 · 1072×2633 | OK · OK (captured 10:40:36 · 10:40:38) | None | No action needed |
| ✅ Pass | [Cohort Graduations](https://v3--i2i.netlify.app/graduations/) | 17 / 17, 10:30:32 | 0 violations | 0 · 0 of 412×1124 · 1072×1120 | OK · OK (captured 10:40:40 · 10:40:42) | None | No action needed |
| ✅ Pass | [2023 Graduation](https://v3--i2i.netlify.app/graduations/2023-i2i-graduation/) | 30 / 30, 10:30:34 | 0 violations | 0 · 0 of 412×2408 · 1072×2236 | OK · OK (captured 10:40:44 · 10:40:46) | None | No action needed |
| ✅ Pass | [State of Illinois Privacy Policy](https://v3--i2i.netlify.app/privacy/) | 41 / 41, 10:30:35 | 0 violations | 0 · 0 of 412×4850 · 1072×3315 | OK · OK (captured 10:40:49 · 10:40:52) | None | No action needed |
| ✅ Pass · 6 flags were a false positive | [The PARLOR Process](https://v3--i2i.netlify.app/program-approach/) | 28 / 34 (6 flagged), 09:31:02 | 0 violations; needs-review items settled in section 9 | 0 · 0 of 412×1529 · 1072×1306 | OK · OK (captured 10:43:36 · 10:43:39) | contrastcap flagged the six PARLOR letters at 1.21:1 | False positive — white on navy, 15.3:1; screenshot in section 9. No change |
| ✅ Pass · 1 warning passes as measured | [i2i Overview](https://v3--i2i.netlify.app/program-overview/) | 67 / 68 (1 warning), 10:31:03 | 0 violations; needs-review items settled in section 9 | 0 · 0 of 412×5470 · 1072×3481 | OK · OK (captured 10:43:42 · 10:43:45) | "Next:" line over a gradient (warning, 6.73:1); the "The PARLOR Process" link was distinguishable by colour alone | Warning passes as measured. The link is now underlined (fixed on September 22, 2026) |
| ✅ Pass | [Resources](https://v3--i2i.netlify.app/resources/) | 21 / 21, 10:30:36 | 0 violations | 0 · 0 of 412×1393 · 1072×907 | OK · OK (captured 10:43:47 · 10:43:50) | None | No action needed |
| ✅ Pass | [Search i2i](https://v3--i2i.netlify.app/search/) | 17 / 17, 10:32:42 | 0 violations | 0 · 0 of 412×823 · 1072×900 | OK · OK (captured 10:43:51 · 10:43:53) | None | No action needed |
| ✅ Pass | [Community Spotlight Submission](https://v3--i2i.netlify.app/spotlight-submission/) | 31 / 31, 10:32:43 | 0 violations | 0 · 0 of 412×1626 · 1072×1533 | OK · OK (captured 10:46:15 · 10:46:18) | None | No action needed |
| ✅ Pass | [Cohort Spotlights](https://v3--i2i.netlify.app/spotlights/) | 36 / 36, 10:32:44 | 0 violations | 0 · 0 of 412×4609 · 1072×3054 | OK · OK (captured 10:46:20 · 10:46:23) | None | No action needed |
| ✅ Pass | [Spotlight on CHM Bible Theatre Productions (CHMBT)](https://v3--i2i.netlify.app/spotlights/chm-bible-theatre-productions/) | 30 / 30, 10:32:45 | 0 violations; needs-review items settled in section 9 | 0 · 0 of 412×3088 · 1072×2832 | OK · OK (captured 10:46:26 · 10:46:28) | A decorative "→" glyph beside a link | Exempt (decorative, hidden from screen readers). No change |
| ✅ Pass | [Spotlight on Equiticity](https://v3--i2i.netlify.app/spotlights/equiticity/) | 27 / 27, 09:31:04 | 0 violations; needs-review items settled in section 9 | 0 · 0 of 412×2309 · 1072×2130 | OK · OK (captured 10:46:30 · 10:46:31) | A decorative "→" glyph beside a link | Exempt (decorative, hidden from screen readers). No change |
| ✅ Pass | [Spotlight on Metro East Organizing Coalition (MEOC)](https://v3--i2i.netlify.app/spotlights/metro-east-organizing-coalition/) | 28 / 28, 10:32:46 | 0 violations; needs-review items settled in section 9 | 0 · 0 of 412×2892 · 1072×2740 | OK · OK (captured 10:47:54 · 10:47:56) | A decorative "→" glyph beside a link | Exempt (decorative, hidden from screen readers). No change |
| ✅ Pass | [Spotlight on Public Narrative](https://v3--i2i.netlify.app/spotlights/public-narrative/) | 26 / 26, 10:34:20 | 0 violations; needs-review items settled in section 9 | 0 · 0 of 412×2210 · 1072×1696 | OK · OK (captured 10:47:58 · 10:48:01) | A decorative "→" glyph beside a link | Exempt (decorative, hidden from screen readers). No change |
| ✅ Pass | [Spotlight on Reassemble, Education, & Training Inc (R.E.T)](https://v3--i2i.netlify.app/spotlights/reassemble-education-and-training/) | 28 / 28, 10:34:21 | 0 violations; needs-review items settled in section 9 | 0 · 0 of 412×2957 · 1072×2625 | OK · OK (captured 10:48:04 · 10:48:06) | A decorative "→" glyph beside a link | Exempt (decorative, hidden from screen readers). No change |
| ✅ Pass | [Spotlight on True Believers Community Connections (TBCC)](https://v3--i2i.netlify.app/spotlights/true-believers-community-connections/) | 34 / 34, 10:34:22 | 0 violations; needs-review items settled in section 9 | 0 · 0 of 412×3098 · 1072×2948 | OK · OK (captured 10:48:09 · 10:48:11) | A decorative "→" glyph beside a link | Exempt (decorative, hidden from screen readers). No change |
| ✅ Pass | [Spotlight on The Urban Male Network](https://v3--i2i.netlify.app/spotlights/urban-male-network/) | 28 / 28, 10:34:23 | 0 violations; needs-review items settled in section 9 | 0 · 0 of 412×2341 · 1072×1787 | OK · OK (captured 10:49:38 · 10:49:41) | A decorative "→" glyph beside a link | Exempt (decorative, hidden from screen readers). No change |
| ✅ Pass | [Spotlight on Vision of Restoration](https://v3--i2i.netlify.app/spotlights/vision-of-restoration/) | 26 / 26, 10:34:24 | 0 violations; needs-review items settled in section 9 | 0 · 0 of 412×2233 · 1072×1679 | OK · OK (captured 10:49:43 · 10:49:46) | A decorative "→" glyph beside a link | Exempt (decorative, hidden from screen readers). No change |
| ✅ Pass | [Training & Technical Assistance](https://v3--i2i.netlify.app/training-and-technical-assistance/) | 36 / 36, 10:37:43 | 0 violations | 0 · 0 of 412×2536 · 1072×1742 | OK · OK (captured 10:49:49 · 10:49:52) | None | No action needed |

A note on the screenshots: the September 22 captures were built by viewcap from viewport-sized tiles, where a repeated strip at a tile edge was an artefact of the capture, not of the page. The September 24 recapture avoids that: pages that fit in two screens were captured with viewcap, the bottom of each page taken separately and matched to it pixel for pixel; longer pages were captured with Chrome's own full-page capture (through Playwright). Each caption in the gallery names its tool.

---

## 11. Skip links

A skip link is the first thing a keyboard user reaches on a page: one press of the Tab key, and Enter jumps straight to the main content instead of through the whole menu. Screen-reader and keyboard-only visitors depend on it. Every page was tested from the keyboard, on desktop and on phone.

**Found on all 35 pages checked on September 22, and on all 37 on September 24:** two skip links — "Skip to main content" and "Skip to navigation" — as the very first links in the page. They are hidden until reached by keyboard, then slide into view at the top-left as a black label with white text and a visible focus ring (screenshot below). Pressing Enter moves focus to the main content area on every page. On September 22 the [Search](https://v3--i2i.netlify.app/search/) page behaved differently: the cursor was placed in the search box on arrival, so the first Tab press moved past the skip links. **Changed on September 24, 2026:** the Search page no longer moves the cursor, so on every page, all 37, every archived address and the 404 page, the skip links are the first two Tab stops, show when focused, and take focus where they say. A browser test checks every page on every build.

[Picture: The home page with the "Skip to main content" link showing at the top-left after one press of the Tab key.]

| Page | Skip link text | Where it goes | First Tab stop (desktop) | First Tab stop (mobile) | Enter lands on | Landmarks (main / nav / header / footer) |
|---|---|---|---|---|---|---|
| [Institute 2 Innovate (i2i) \| Illinois Capacity Building](https://v3--i2i.netlify.app/) | Skip to main content | `#main-content` (present) | Skip to main content | Skip to main content | `main#main-content` | 1 / 3 / 1 / 1 |
| [Announcements](https://v3--i2i.netlify.app/announcements/) | Skip to main content | `#main-content` (present) | Skip to main content | Skip to main content | `main#main-content` | 1 / 3 / 1 / 1 |
| [i2i Team Growth](https://v3--i2i.netlify.app/announcements/i2i-team-growth/) | Skip to main content | `#main-content` (present) | Skip to main content | Skip to main content | `main#main-content` | 1 / 3 / 2 / 1 |
| [Meet the Team](https://v3--i2i.netlify.app/biographies/) | Skip to main content | `#main-content` (present) | Skip to main content | Skip to main content | `main#main-content` | 1 / 3 / 1 / 1 |
| [Aaliyah Gaston](https://v3--i2i.netlify.app/biographies/aaliyah-gaston/) | Skip to main content | `#main-content` (present) | Skip to main content | Skip to main content | `main#main-content` | 1 / 3 / 1 / 1 |
| [Andrea Gatewood](https://v3--i2i.netlify.app/biographies/andrea-gatewood/) | Skip to main content | `#main-content` (present) | Skip to main content | Skip to main content | `main#main-content` | 1 / 3 / 1 / 1 |
| [Dr. Michelle Martinez](https://v3--i2i.netlify.app/biographies/biography/) | Skip to main content | `#main-content` (present) | Skip to main content | Skip to main content | `main#main-content` | 1 / 3 / 1 / 1 |
| [Brandon Hilton](https://v3--i2i.netlify.app/biographies/brandon-hilton/) | Skip to main content | `#main-content` (present) | Skip to main content | Skip to main content | `main#main-content` | 1 / 3 / 1 / 1 |
| [Chandrea Chaiyarat](https://v3--i2i.netlify.app/biographies/chandrea-chaiyarat/) | Skip to main content | `#main-content` (present) | Skip to main content | Skip to main content | `main#main-content` | 1 / 3 / 1 / 1 |
| [Clair Daney](https://v3--i2i.netlify.app/biographies/clair-daney/) | Skip to main content | `#main-content` (present) | Skip to main content | Skip to main content | `main#main-content` | 1 / 3 / 1 / 1 |
| [Dr. Cornelius Davis Sr.](https://v3--i2i.netlify.app/biographies/cornelius-davis/) | Skip to main content | `#main-content` (present) | Skip to main content | Skip to main content | `main#main-content` | 1 / 3 / 1 / 1 |
| [Courtney Wade](https://v3--i2i.netlify.app/biographies/courtney-wade/) | Skip to main content | `#main-content` (present) | Skip to main content | Skip to main content | `main#main-content` | 1 / 3 / 1 / 1 |
| [Demetri Alexakos](https://v3--i2i.netlify.app/biographies/demetri-alexakos/) | Skip to main content | `#main-content` (present) | Skip to main content | Skip to main content | `main#main-content` | 1 / 3 / 1 / 1 |
| [Dr. Tasha Williams](https://v3--i2i.netlify.app/biographies/dr-tasha-williams/) | Skip to main content | `#main-content` (present) | Skip to main content | Skip to main content | `main#main-content` | 1 / 3 / 1 / 1 |
| [Katherine L. Staten](https://v3--i2i.netlify.app/biographies/katherine-l-staten/) | Skip to main content | `#main-content` (present) | Skip to main content | Skip to main content | `main#main-content` | 1 / 3 / 1 / 1 |
| [The i2i Cohorts](https://v3--i2i.netlify.app/cohorts/) | Skip to main content | `#main-content` (present) | Skip to main content | Skip to main content | `main#main-content` | 1 / 3 / 1 / 1 |
| [Contact i2i](https://v3--i2i.netlify.app/contact/) | Skip to main content | `#main-content` (present) | Skip to main content | Skip to main content | `main#main-content` | 1 / 3 / 1 / 1 |
| [Cohort Graduations](https://v3--i2i.netlify.app/graduations/) | Skip to main content | `#main-content` (present) | Skip to main content | Skip to main content | `main#main-content` | 1 / 3 / 1 / 1 |
| [2023 Graduation](https://v3--i2i.netlify.app/graduations/2023-i2i-graduation/) | Skip to main content | `#main-content` (present) | Skip to main content | Skip to main content | `main#main-content` | 1 / 4 / 2 / 1 |
| [State of Illinois Privacy Policy](https://v3--i2i.netlify.app/privacy/) | Skip to main content | `#main-content` (present) | Skip to main content | Skip to main content | `main#main-content` | 1 / 4 / 1 / 1 |
| [The PARLOR Process](https://v3--i2i.netlify.app/program-approach/) | Skip to main content | `#main-content` (present) | Skip to main content | Skip to main content | `main#main-content` | 1 / 3 / 1 / 1 |
| [i2i Overview](https://v3--i2i.netlify.app/program-overview/) | Skip to main content | `#main-content` (present) | Skip to main content | Skip to main content | `main#main-content` | 1 / 3 / 1 / 2 |
| [Resources](https://v3--i2i.netlify.app/resources/) | Skip to main content | `#main-content` (present) | Skip to main content | Skip to main content | `main#main-content` | 1 / 3 / 1 / 1 |
| [Search i2i](https://v3--i2i.netlify.app/search/) | Skip to main content | `#main-content` (present) | Clear | Clear | n/a (cursor starts in the search box) | 1 / 3 / 1 / 1 |
| [Community Spotlight Submission](https://v3--i2i.netlify.app/spotlight-submission/) | Skip to main content | `#main-content` (present) | Skip to main content | Skip to main content | `main#main-content` | 1 / 3 / 1 / 1 |
| [Cohort Spotlights](https://v3--i2i.netlify.app/spotlights/) | Skip to main content | `#main-content` (present) | Skip to main content | Skip to main content | `main#main-content` | 1 / 3 / 1 / 1 |
| [Spotlight on CHM Bible Theatre Productions (CHMBT)](https://v3--i2i.netlify.app/spotlights/chm-bible-theatre-productions/) | Skip to main content | `#main-content` (present) | Skip to main content | Skip to main content | `main#main-content` | 1 / 3 / 2 / 1 |
| [Spotlight on Equiticity](https://v3--i2i.netlify.app/spotlights/equiticity/) | Skip to main content | `#main-content` (present) | Skip to main content | Skip to main content | `main#main-content` | 1 / 3 / 2 / 1 |
| [Spotlight on Metro East Organizing Coalition (MEOC)](https://v3--i2i.netlify.app/spotlights/metro-east-organizing-coalition/) | Skip to main content | `#main-content` (present) | Skip to main content | Skip to main content | `main#main-content` | 1 / 3 / 2 / 1 |
| [Spotlight on Public Narrative](https://v3--i2i.netlify.app/spotlights/public-narrative/) | Skip to main content | `#main-content` (present) | Skip to main content | Skip to main content | `main#main-content` | 1 / 3 / 2 / 1 |
| [Spotlight on Reassemble, Education, & Training Inc (R.E.T)](https://v3--i2i.netlify.app/spotlights/reassemble-education-and-training/) | Skip to main content | `#main-content` (present) | Skip to main content | Skip to main content | `main#main-content` | 1 / 3 / 2 / 1 |
| [Spotlight on True Believers Community Connections (TBCC)](https://v3--i2i.netlify.app/spotlights/true-believers-community-connections/) | Skip to main content | `#main-content` (present) | Skip to main content | Skip to main content | `main#main-content` | 1 / 3 / 2 / 1 |
| [Spotlight on The Urban Male Network](https://v3--i2i.netlify.app/spotlights/urban-male-network/) | Skip to main content | `#main-content` (present) | Skip to main content | Skip to main content | `main#main-content` | 1 / 3 / 2 / 1 |
| [Spotlight on Vision of Restoration](https://v3--i2i.netlify.app/spotlights/vision-of-restoration/) | Skip to main content | `#main-content` (present) | Skip to main content | Skip to main content | `main#main-content` | 1 / 3 / 2 / 1 |
| [Training & Technical Assistance](https://v3--i2i.netlify.app/training-and-technical-assistance/) | Skip to main content | `#main-content` (present) | Skip to main content | Skip to main content | `main#main-content` | 1 / 3 / 1 / 1 |

Every page has exactly one `<main>` landmark, a page language of English, a single H1, and the same header, footer and navigation landmarks. (A second `<header>` on the detail pages is the article's own title block, inside the main content, which is correct HTML.)

---

## 12. Pictures and their alt text

**Before the audit (September 22, 2026).** The inventory found 164 `<img>` pictures across the 35 pages (many are the same picture repeated, such as the two logos in the header and footer). Every one carried an alt attribute — none was missing — but the *words* were the site's own guesses: a person's name for a headshot, "<organisation> logo", "Photo Gallery: photo 3 of 7" for the 32 gallery photographs, "Contact Us" for a stock photo of wooden blocks. The content system's picture library held 96 images and **not one had alternative text filled in**. The 86 inline icons (arrows, card icons, gallery scroll buttons) are all marked decorative, and the gallery buttons that contain them have their own spoken labels.

**What was done on September 22, 2026.** Every one of the 96 images in the library was looked at and given a written description in its *alternative text* field in the content system (the full list is in section 13). The site was then changed so that it *reads that field* wherever it shows a picture — headshots, logos, splash pictures, resource cards, the Contact hero, the gallery thumbnails and full-size views, and pictures inside CMS-written text — and falls back to its old guess only for a file that has none. The rebuilt site was then scanned: of the 96 library images, 57 appear on the site, and all 57 of them now carry their written description in the page source. The other 39 are in the library but not placed on any page (old splash graphics, stock photos, duplicate logos, screenshots of the previous site); they have descriptions too, ready for whenever they are used.

**How the words were written.** Photographs describe what is in them ("Thirteen graduates and staff standing in a line, each holding a glass award…"). Headshots are "Headshot of <name>". Logos are "<organisation> logo". Stock and decorative pictures say what they show, plainly. Names are used only where the person could be identified with certainty; i2i staff can add names where they know them. In a gallery the position is appended so that a listener keeps their place: "… (Graduation 2023 Gallery, photo 4 of 9)".

| Page | Pictures | With alt | Icons (all decorative) | Notes |
|---|---|---|---|---|
| [Institute 2 Innovate (i2i) \| Illinois Capacity Building](https://v3--i2i.netlify.app/) | 3 | 3 | 6 | The large splash logo is deliberately blank alt: it sits beside the words "Institute to Innovate" (changed to "i2i logo" the same afternoon, section 14) |
| [Announcements](https://v3--i2i.netlify.app/announcements/) | 2 | 2 | 2 | — |
| [i2i Team Growth](https://v3--i2i.netlify.app/announcements/i2i-team-growth/) | 3 | 3 | 2 | — |
| [Meet the Team](https://v3--i2i.netlify.app/biographies/) | 13 | 13 | 2 | Andrea Gatewood has no photograph in the content system; the placeholder silhouette now says so |
| [Aaliyah Gaston](https://v3--i2i.netlify.app/biographies/aaliyah-gaston/) | 3 | 3 | 2 | — |
| [Andrea Gatewood](https://v3--i2i.netlify.app/biographies/andrea-gatewood/) | 3 | 3 | 2 | Andrea Gatewood has no photograph in the content system; the placeholder silhouette now says so |
| [Dr. Michelle Martinez](https://v3--i2i.netlify.app/biographies/biography/) | 3 | 3 | 2 | — |
| [Brandon Hilton](https://v3--i2i.netlify.app/biographies/brandon-hilton/) | 3 | 3 | 2 | — |
| [Chandrea Chaiyarat](https://v3--i2i.netlify.app/biographies/chandrea-chaiyarat/) | 3 | 3 | 2 | — |
| [Clair Daney](https://v3--i2i.netlify.app/biographies/clair-daney/) | 3 | 3 | 2 | — |
| [Dr. Cornelius Davis Sr.](https://v3--i2i.netlify.app/biographies/cornelius-davis/) | 3 | 3 | 2 | — |
| [Courtney Wade](https://v3--i2i.netlify.app/biographies/courtney-wade/) | 3 | 3 | 2 | — |
| [Demetri Alexakos](https://v3--i2i.netlify.app/biographies/demetri-alexakos/) | 3 | 3 | 2 | — |
| [Dr. Tasha Williams](https://v3--i2i.netlify.app/biographies/dr-tasha-williams/) | 3 | 3 | 2 | — |
| [Katherine L. Staten](https://v3--i2i.netlify.app/biographies/katherine-l-staten/) | 3 | 3 | 2 | — |
| [The i2i Cohorts](https://v3--i2i.netlify.app/cohorts/) | 11 | 11 | 2 | — |
| [Contact i2i](https://v3--i2i.netlify.app/contact/) | 3 | 3 | 2 | Hero now described from the library ("Three wooden blocks printed with a telephone, an envelope and an @ sign…"); it used to repeat the heading |
| [Cohort Graduations](https://v3--i2i.netlify.app/graduations/) | 3 | 3 | 2 | — |
| [2023 Graduation](https://v3--i2i.netlify.app/graduations/2023-i2i-graduation/) | 12 | 12 | 4 | Gallery photographs now described individually (section 13) |
| [State of Illinois Privacy Policy](https://v3--i2i.netlify.app/privacy/) | 2 | 2 | 2 | — |
| [The PARLOR Process](https://v3--i2i.netlify.app/program-approach/) | 2 | 2 | 2 | — |
| [i2i Overview](https://v3--i2i.netlify.app/program-overview/) | 3 | 3 | 2 | — |
| [Resources](https://v3--i2i.netlify.app/resources/) | 6 | 6 | 2 | — |
| [Search i2i](https://v3--i2i.netlify.app/search/) | 2 | 2 | 2 | — |
| [Community Spotlight Submission](https://v3--i2i.netlify.app/spotlight-submission/) | 2 | 2 | 2 | — |
| [Cohort Spotlights](https://v3--i2i.netlify.app/spotlights/) | 10 | 10 | 2 | — |
| [Spotlight on CHM Bible Theatre Productions (CHMBT)](https://v3--i2i.netlify.app/spotlights/chm-bible-theatre-productions/) | 11 | 11 | 4 | Gallery photographs now described individually (section 13) |
| [Spotlight on Equiticity](https://v3--i2i.netlify.app/spotlights/equiticity/) | 6 | 6 | 4 | Gallery photographs now described individually (section 13) |
| [Spotlight on Metro East Organizing Coalition (MEOC)](https://v3--i2i.netlify.app/spotlights/metro-east-organizing-coalition/) | 7 | 7 | 4 | Gallery photographs now described individually (section 13) |
| [Spotlight on Public Narrative](https://v3--i2i.netlify.app/spotlights/public-narrative/) | 3 | 3 | 2 | — |
| [Spotlight on Reassemble, Education, & Training Inc (R.E.T)](https://v3--i2i.netlify.app/spotlights/reassemble-education-and-training/) | 7 | 7 | 4 | Gallery photographs now described individually (section 13) |
| [Spotlight on True Believers Community Connections (TBCC)](https://v3--i2i.netlify.app/spotlights/true-believers-community-connections/) | 12 | 12 | 4 | Gallery photographs now described individually (section 13) |
| [Spotlight on The Urban Male Network](https://v3--i2i.netlify.app/spotlights/urban-male-network/) | 3 | 3 | 2 | — |
| [Spotlight on Vision of Restoration](https://v3--i2i.netlify.app/spotlights/vision-of-restoration/) | 3 | 3 | 2 | — |
| [Training & Technical Assistance](https://v3--i2i.netlify.app/training-and-technical-assistance/) | 2 | 2 | 2 | — |

---

## 13. Every picture in the content system, its alt text, and where it shows

All 96 images in the Strapi media library, with the alternative text written on September 22, 2026 and read back from the content system, the pages the rebuilt site places each on, and whether the built page source carries that text. "Verified" means the `alt` attribute of the `<img>` in the built HTML is the library text (a gallery photograph additionally carries its position, e.g. "… (Photo Gallery, photo 2 of 7)").

| # | File in the library | Alternative text (in the CMS) | Placed on | Verified in source |
|---|---|---|---|---|
| 1 | 20230520_equticity_bike_ride_1871.jpg (id 65, 2500x1786) | A smiling young man in a red T-shirt leaning over his bicycle handlebars during a community ride, with other riders behind him | [/spotlights/equiticity/](https://v3--i2i.netlify.app/spotlights/equiticity/) | **Yes** |
| 2 | 20230520_equticity_bike_ride_2962.jpg (id 64, 2500x1786) | A girl in a pink fleece jacket smiling from the back of a bicycle decorated with red, yellow and green balloons during a community bike ride | [/spotlights/equiticity/](https://v3--i2i.netlify.app/spotlights/equiticity/) | **Yes** |
| 3 | Aaliyah Gaston.jpg (id 99, 2684x2303) | Headshot of Aaliyah Gaston | [/biographies/aaliyah-gaston/](https://v3--i2i.netlify.app/biographies/aaliyah-gaston/), [/biographies/](https://v3--i2i.netlify.app/biographies/) | **Yes** |
| 4 | brandon.JPG (id 97, 1962x1906) | Headshot of Brandon Hilton | [/biographies/brandon-hilton/](https://v3--i2i.netlify.app/biographies/brandon-hilton/), [/biographies/](https://v3--i2i.netlify.app/biographies/) | **Yes** |
| 5 | Chandrea Chaiyarat Headshot.jpeg (id 67, 1186x2208) | Headshot of Chandrea Chaiyarat | [/biographies/chandrea-chaiyarat/](https://v3--i2i.netlify.app/biographies/chandrea-chaiyarat/), [/biographies/](https://v3--i2i.netlify.app/biographies/) | **Yes** |
| 6 | chm-IMG_0432.jpg (id 62, 3024x4032) | Two inflatable bounce houses with slides and ball pits set up on the lawn beside a stone church | [/spotlights/chm-bible-theatre-productions/](https://v3--i2i.netlify.app/spotlights/chm-bible-theatre-productions/) | **Yes** |
| 7 | chm-IMG_0440.jpg (id 61, 3024x4032) | A smiling boy in a gold paper crown and blue striped outfit holding a gold scepter, seated near a bounce house | [/spotlights/chm-bible-theatre-productions/](https://v3--i2i.netlify.app/spotlights/chm-bible-theatre-productions/) | **Yes** |
| 8 | chm-IMG_0442.jpg (id 56, 3024x4032) | A child in a light blue T-shirt wearing a large plush dog mascot head, standing in front of the bounce houses | [/spotlights/chm-bible-theatre-productions/](https://v3--i2i.netlify.app/spotlights/chm-bible-theatre-productions/) | **Yes** |
| 9 | chm-IMG_0450.jpg (id 58, 3024x4032) | Three children in costume on a small outdoor stage: a gold crown, a captain's hat with sunglasses, and a gold Roman helmet with a toy sword | [/spotlights/chm-bible-theatre-productions/](https://v3--i2i.netlify.app/spotlights/chm-bible-theatre-productions/) | **Yes** |
| 10 | chm-IMG_0463.jpg (id 59, 4032x3024) | Adults and children standing together on the lawn in front of a small stage with shade sails | [/spotlights/chm-bible-theatre-productions/](https://v3--i2i.netlify.app/spotlights/chm-bible-theatre-productions/) | **Yes** |
| 11 | chm-IMG_9263.jpg (id 57, 600x800) | Two women in navy dresses holding glass awards, with a man in a white shirt and tie between them, in front of the 'Cohort Graduation 2023' screen | [/spotlights/chm-bible-theatre-productions/](https://v3--i2i.netlify.app/spotlights/chm-bible-theatre-productions/) | **Yes** |
| 12 | chm-logo-image-7.png (id 46, 720x620) | CHM Bible Theatre Productions (CHMBT) logo | [/spotlights/chm-bible-theatre-productions/](https://v3--i2i.netlify.app/spotlights/chm-bible-theatre-productions/), [/spotlights/](https://v3--i2i.netlify.app/spotlights/) | **Yes** |
| 13 | chm-The Christmas Gala 2023.png (id 60, 1294x2000) | Flyer for CHM Bible Theatre's 'The Christmas Story' Christmas Gala on December 16, 2023, at the iHotel Conference Center in Urbana | [/spotlights/chm-bible-theatre-productions/](https://v3--i2i.netlify.app/spotlights/chm-bible-theatre-productions/) | **Yes** |
| 14 | Clair Headshot.jpg (id 11, 1697x2546) | Headshot of Clair Daney | [/biographies/clair-daney/](https://v3--i2i.netlify.app/biographies/clair-daney/), [/biographies/](https://v3--i2i.netlify.app/biographies/) | **Yes** |
| 15 | contact-cropped.jpg (id 16, 5692x2312) | Graduates and staff holding glass awards in front of the 'Cohort Graduation 2023' screen (wide crop) | Not placed on any page (library only) | n/a |
| 16 | Cornelius Davis Updated Head Shot.jpg (id 98, 530x512) | Headshot of Dr. Cornelius Davis Sr. | [/biographies/cornelius-davis/](https://v3--i2i.netlify.app/biographies/cornelius-davis/), [/biographies/](https://v3--i2i.netlify.app/biographies/) | **Yes** |
| 17 | Cornelius Headshot.jpeg (id 13, 321x254) | Headshot of Dr. Cornelius Davis Sr. (earlier photo) | Not placed on any page (library only) | n/a |
| 18 | Courtney's Headshot .JPG (id 12, 1290x1510) | Headshot of Courtney Wade | [/biographies/courtney-wade/](https://v3--i2i.netlify.app/biographies/courtney-wade/), [/biographies/](https://v3--i2i.netlify.app/biographies/) | **Yes** |
| 19 | Demetri_Alexakos__Headshot.jpg (id 114, 620x620) | Headshot of Demetri Alexakos | [/biographies/demetri-alexakos/](https://v3--i2i.netlify.app/biographies/demetri-alexakos/), [/biographies/](https://v3--i2i.netlify.app/biographies/) | **Yes** |
| 20 | directory-screenshot-contact-11-28-at-11-min.png (id 33, 1386x698) | Four white dice printed with contact icons: a telephone, an @ sign, an envelope and a mobile phone | Not placed on any page (library only) | n/a |
| 21 | directory-screenshot-orgs-11-28-at-11-min.png (id 31, 1022x758) | Illustration of colored groups of figures connected in a network | Not placed on any page (library only) | n/a |
| 22 | directory-screenshot-overview-11-28-at-11-min.png (id 32, 697x498) | The word 'Overview' handwritten in white on a chalkboard and underlined | Not placed on any page (library only) | n/a |
| 23 | directory-screenshot-resources-11-28-at-11-min.png (id 34, 939x591) | The word 'Resource' highlighted in green in a dictionary definition | Not placed on any page (library only) | n/a |
| 24 | Dr Tasha Bio Photo.jpg (id 115, 1920x1941) | Headshot of Dr. Tasha Williams | [/biographies/dr-tasha-williams/](https://v3--i2i.netlify.app/biographies/dr-tasha-williams/), [/biographies/](https://v3--i2i.netlify.app/biographies/) | **Yes** |
| 25 | graduation-.jpeg (id 37, 1809x1357) | A presenter gesturing at the lectern beside a slide titled 'CHM Bible Theater Productions, Inc.', with the Illinois flag at right | [/graduations/2023-i2i-graduation/](https://v3--i2i.netlify.app/graduations/2023-i2i-graduation/) | **Yes** |
| 26 | graduation-thumbnail5.jpeg (id 35, 453x340) | A speaker in an orange suit at the lectern beside a slide listing the Cohort 1 graduates | [/graduations/2023-i2i-graduation/](https://v3--i2i.netlify.app/graduations/2023-i2i-graduation/) | **Yes** |
| 27 | graduation-thumbnail6.jpeg (id 39, 1065x1420) | Six people standing together for a photo at the 2023 i2i graduation, one holding a glass award, with the U.S. flag at right | [/graduations/2023-i2i-graduation/](https://v3--i2i.netlify.app/graduations/2023-i2i-graduation/) | **Yes** |
| 28 | graduation-thumbnail9.jpeg (id 36, 453x340) | A speaker at the lectern beside a screen reading 'Welcome!!!!' and the day's program, at the 2023 i2i graduation | [/graduations/2023-i2i-graduation/](https://v3--i2i.netlify.app/graduations/2023-i2i-graduation/) | **Yes** |
| 29 | graduation-Unknown.jpeg (id 43, 1809x1357) | A wide view of the seated audience at the 2023 i2i graduation, with windows along the left wall | [/graduations/2023-i2i-graduation/](https://v3--i2i.netlify.app/graduations/2023-i2i-graduation/) | **Yes** |
| 30 | graduation-Unknown1.jpeg (id 45, 1809x1357) | Guests seated in rows in a bright meeting room, smiling toward the front, at the 2023 i2i graduation | [/graduations/2023-i2i-graduation/](https://v3--i2i.netlify.app/graduations/2023-i2i-graduation/) | **Yes** |
| 31 | graduation-Unknown4.jpeg (id 44, 1809x1357) | The audience listening during the 2023 i2i graduation ceremony, some holding printed programs | [/graduations/2023-i2i-graduation/](https://v3--i2i.netlify.app/graduations/2023-i2i-graduation/) | **Yes** |
| 32 | graduation-Unknown7.jpeg (id 41, 1809x1357) | The audience on its feet applauding at the 2023 i2i graduation, a woman with long braids in the foreground with her hands raised | [/graduations/2023-i2i-graduation/](https://v3--i2i.netlify.app/graduations/2023-i2i-graduation/) | **Yes** |
| 33 | graduation-Unknown8.jpeg (id 42, 1809x1357) | Thirteen graduates and staff standing in a line, each holding a glass award, in front of a screen reading 'Cohort Graduation 2023' with the ICJIA and i2i logos | [/graduations/2023-i2i-graduation/](https://v3--i2i.netlify.app/graduations/2023-i2i-graduation/), [/graduations/](https://v3--i2i.netlify.app/graduations/) | **Yes** |
| 34 | headshot.png (id 68, 664x830) | Placeholder silhouette shown when no photograph has been supplied | Not placed on any page (library only) | n/a |
| 35 | home-splash-01-min.jpg (id 7, 2915x1943) | Cardboard jigsaw puzzle pieces scattered on a gray surface | Not placed on any page (library only) | n/a |
| 36 | i2i Team Growth.jpg (id 94, 3021x2228) | Twelve members of the i2i team, standing and seated together in front of wood-panelled office doors | [/announcements/i2i-team-growth/](https://v3--i2i.netlify.app/announcements/i2i-team-growth/) | **Yes** |
| 37 | i2i-logo-notext-full.png (id 4, 1308x1344) | i2i logo: a blue circle with 'i2i' in white and orange | Not placed on any page (library only) | n/a |
| 38 | i2i-logo-text-small.png (id 3, 857x938) | Institute 2 Innovate (i2i) logo with the words 'Institute 2 Innovate' | Not placed on any page (library only) | n/a |
| 39 | i2i-small-transparent-removebg-preview.png (id 1, 391x400) | i2i logo (small) | Not placed on any page (library only) | n/a |
| 40 | i2i-small-transparent.png (id 2, 391x400) | i2i logo (small) | Not placed on any page (library only) | n/a |
| 41 | i2iSmall.png (id 6, 1352x1380) | i2i logo | Not placed on any page (library only) | n/a |
| 42 | icjia-logo.png (id 5, 250x175) | Illinois Criminal Justice Information Authority (ICJIA) logo | Not placed on any page (library only) | n/a |
| 43 | image-6.png (id 69, 235x214) | True Believers Community Connections (TBCC) logo on a black background | Not placed on any page (library only) | n/a |
| 44 | image.jpg (id 63, 700x170) | Equiticity logo | [/spotlights/equiticity/](https://v3--i2i.netlify.app/spotlights/equiticity/), [/spotlights/](https://v3--i2i.netlify.app/spotlights/) | **Yes** |
| 45 | IMG_7822.jpeg (id 116, 480x640) | Headshot of Dr. Michelle Martinez | [/biographies/biography/](https://v3--i2i.netlify.app/biographies/biography/), [/biographies/](https://v3--i2i.netlify.app/biographies/) | **Yes** |
| 46 | iStock-1048839226.jpg (id 101, 1030x808) | Four wooden blocks stacked vertically, printed with a telephone, an envelope, a tablet and an @ sign | Not placed on any page (library only) | n/a |
| 47 | iStock-1403897238.jpg (id 104, 894x1173) | Colleagues reviewing documents and a tablet around a wooden meeting table | Not placed on any page (library only) | n/a |
| 48 | iStock-1403897238.jpg (id 108, 894x1173) | Colleagues reviewing documents and a tablet around a wooden meeting table | Not placed on any page (library only) | n/a |
| 49 | iStock-1447429801.jpg (id 103, 777x1037) | A pair of glasses resting on a tablet on top of a stack of books | Not placed on any page (library only) | n/a |
| 50 | iStock-1503273500.jpg (id 102, 836x1254) | Two people shaking hands across a meeting table | Not placed on any page (library only) | n/a |
| 51 | iStock-480089578.jpg (id 106, 838x1251) | The U.S., Illinois and Chicago flags flying from a stone building | Not placed on any page (library only) | n/a |
| 52 | iStock-547428764.jpg (id 105, 683x822) | The Illinois State Capitol dome behind an orange autumn tree | Not placed on any page (library only) | n/a |
| 53 | istockphoto-1442306672-2048x2048.jpg (id 109, 1202x432) | Three wooden blocks printed with a telephone, an envelope and an @ sign, standing on a table | [/contact/](https://v3--i2i.netlify.app/contact/) | **Yes** |
| 54 | Jim Blissitt .jpg (id 113, 500x500) | Headshot of Jim Blissitt | Not placed on any page (library only) | n/a |
| 55 | julian-hochgesang-psGV5KhidlY-unsplash.jpg (id 107, 5740x3827) | An open laptop on an office desk beside a desk phone | Not placed on any page (library only) | n/a |
| 56 | Katherine Headshot.jpg (id 14, 1363x2048) | Headshot of Katherine L. Staten | [/biographies/](https://v3--i2i.netlify.app/biographies/), [/biographies/katherine-l-staten/](https://v3--i2i.netlify.app/biographies/katherine-l-staten/) | **Yes** |
| 57 | Kennedy Headshot.jpg (id 15, 1200x1492) | Headshot of Kennedy | Not placed on any page (library only) | n/a |
| 58 | logo-image-2-centered.jpg (id 96, 314x226) | Metro East Organizing Coalition (MEOC) logo | [/spotlights/](https://v3--i2i.netlify.app/spotlights/), [/spotlights/metro-east-organizing-coalition/](https://v3--i2i.netlify.app/spotlights/metro-east-organizing-coalition/) | **Yes** |
| 59 | logo-image-2.png (id 80, 225x225) | Public Narrative logo | [/spotlights/](https://v3--i2i.netlify.app/spotlights/), [/spotlights/public-narrative/](https://v3--i2i.netlify.app/spotlights/public-narrative/) | **Yes** |
| 60 | logo-image-3.jpg (id 79, 200x200) | National Youth Art Movement Against Gun Violence logo | Not placed on any page (library only) | n/a |
| 61 | logo-image-3.png (id 85, 560x178) | Reassemble Education & Training Inc. (RET Inc) logo | [/spotlights/](https://v3--i2i.netlify.app/spotlights/), [/spotlights/reassemble-education-and-training/](https://v3--i2i.netlify.app/spotlights/reassemble-education-and-training/) | **Yes** |
| 62 | logo-image-5.png (id 82, 355x142) | The Urban Male Network logo | [/spotlights/](https://v3--i2i.netlify.app/spotlights/), [/spotlights/urban-male-network/](https://v3--i2i.netlify.app/spotlights/urban-male-network/) | **Yes** |
| 63 | logo-image-6.png (id 83, 1765x1540) | True Believers Community Connections (TBCC) logo | Not placed on any page (library only) | n/a |
| 64 | logo-image-7.png (id 86, 720x620) | CHM Bible Theatre Productions (CHMBT) logo | Not placed on any page (library only) | n/a |
| 65 | logo-image.jpg (id 78, 700x170) | Equiticity logo | Not placed on any page (library only) | n/a |
| 66 | logo-image.png (id 81, 350x68) | Vision of Restoration, Inc. logo | [/spotlights/](https://v3--i2i.netlify.app/spotlights/), [/spotlights/vision-of-restoration/](https://v3--i2i.netlify.app/spotlights/vision-of-restoration/) | **Yes** |
| 67 | max-bender-pMWK9FxVriE-unsplash.jpeg (id 110, 3268x4896) | A crowd of demonstrators filling a city street at dusk, with a person at the front holding up a phone | Not placed on any page (library only) | n/a |
| 68 | MEOC1.jpeg (id 92, 2048x1365) | Black-and-white photo of marchers on a downtown street holding hand-lettered signs demanding economic justice and justice in health and wellness | [/spotlights/metro-east-organizing-coalition/](https://v3--i2i.netlify.app/spotlights/metro-east-organizing-coalition/) | **Yes** |
| 69 | MEOC2.jpeg (id 93, 2048x1365) | Marchers on a sunny street holding signs reading 'Everybody's got a right to live' and 'Systemic racism is immoral', led by a woman in an orange MEOC shirt | [/spotlights/metro-east-organizing-coalition/](https://v3--i2i.netlify.app/spotlights/metro-east-organizing-coalition/) | **Yes** |
| 70 | MEOC3.jpg (id 91, 1440x1920) | Two smiling women in matching gray MEOC T-shirts, photographed close up indoors | [/spotlights/metro-east-organizing-coalition/](https://v3--i2i.netlify.app/spotlights/metro-east-organizing-coalition/) | **Yes** |
| 71 | overview-Screenshot 2023-11-01 at 10.18.36 PM.png (id 24, 882x588) | Four people talking in a bright office lounge, two seated on stools | Not placed on any page (library only) | n/a |
| 72 | overview-Screenshot 2023-11-01 at 10.18.36 PM.png (id 26, 845x554) | Four people talking in a bright office lounge, two seated on stools | Not placed on any page (library only) | n/a |
| 73 | overview-Screenshot 2023-11-01 at 10.18.59 PM.png (id 25, 789x549) | Five women sitting together on an orange sofa, talking and smiling | Not placed on any page (library only) | n/a |
| 74 | resources-Grants.png (id 28, 496x510) | A binder labelled 'Grants' on a desk with a chart and a cup of coffee | [/resources/](https://v3--i2i.netlify.app/resources/) | **Yes** |
| 75 | resources-i2i Graduation.png (id 19, 516x516) | A graduation cap with a tassel beside a rolled diploma | [/resources/](https://v3--i2i.netlify.app/resources/) | **Yes** |
| 76 | resources-Meet the Team .jpg (id 17, 1000x600) | Cartoon figures holding up colorful blocks that spell 'TEAM' | [/resources/](https://v3--i2i.netlify.app/resources/) | **Yes** |
| 77 | resources-Special Announcements.png (id 20, 512x510) | A smiling man in a denim shirt shouting into a megaphone | [/resources/](https://v3--i2i.netlify.app/resources/) | **Yes** |
| 78 | resources-Spotlight.png (id 18, 530x526) | Three stage spotlights shining on wooden floorboards | Not placed on any page (library only) | n/a |
| 79 | resources-Spotlight.png (id 27, 496x500) | Three stage spotlights shining on wooden floorboards | Not placed on any page (library only) | n/a |
| 80 | resources-Training Opportunities.png (id 22, 514x516) | Hands typing on a laptop keyboard beside a potted plant | [/resources/](https://v3--i2i.netlify.app/resources/) | **Yes** |
| 81 | REST1.webp (id 87, 971x649) | Two men talking across a round table in a meeting room, with a Recovery Month Celebration poster on the wall | [/spotlights/reassemble-education-and-training/](https://v3--i2i.netlify.app/spotlights/reassemble-education-and-training/) | **Yes** |
| 82 | REST2.webp (id 89, 971x649) | A man and a woman in matching white RET Inc T-shirts seated outdoors in front of a banner advertising free employment training | [/spotlights/reassemble-education-and-training/](https://v3--i2i.netlify.app/spotlights/reassemble-education-and-training/) | **Yes** |
| 83 | REST4.webp (id 88, 884x591) | Adults in face masks seated at folding tables in a classroom, listening to an instructor in a white 'REST' T-shirt | [/spotlights/reassemble-education-and-training/](https://v3--i2i.netlify.app/spotlights/reassemble-education-and-training/) | **Yes** |
| 84 | splash-min.png (id 9, 1366x768) | i2i splash graphic: the i2i logo with the words Capacity, Equity, Grassroots and Community in orange and blue circles | Not placed on any page (library only) | n/a |
| 85 | splash-revised_compressed.svg (id 112, 1366x768) | i2i splash graphic: the i2i logo with the words Capacity, Equity, Grassroots and Community in orange and blue circles over a faded photograph | Not placed on any page (library only) | n/a |
| 86 | splash-revised.svg (id 111, 1366x768) | i2i splash graphic: the i2i logo with the words Capacity, Equity, Grassroots and Community in orange and blue circles over a faded photograph | Not placed on any page (library only) | n/a |
| 87 | splash.png (id 10, 1366x768) | i2i splash graphic: the i2i logo with the words Capacity, Equity, Grassroots and Community in orange and blue circles | Not placed on any page (library only) | n/a |
| 88 | TBCC LOGO  white 2.jpg (id 100, 1765x1540) | True Believers Community Connections (TBCC) logo | [/spotlights/](https://v3--i2i.netlify.app/spotlights/), [/spotlights/true-believers-community-connections/](https://v3--i2i.netlify.app/spotlights/true-believers-community-connections/) | **Yes** |
| 89 | TBCC1.jpg (id 70, 828x1026) | Photo collage: two women in black blazers stacking boxes of Cuties diapers in a warehouse | [/spotlights/true-believers-community-connections/](https://v3--i2i.netlify.app/spotlights/true-believers-community-connections/) | **Yes** |
| 90 | TBCC2.jpg (id 72, 828x1029) | Photo collage from a Network 11 Schools event, including a 'SY23 Community Partner Award' slide and a group receiving the award | [/spotlights/true-believers-community-connections/](https://v3--i2i.netlify.app/spotlights/true-believers-community-connections/) | **Yes** |
| 91 | TBCC3.jpg (id 73, 828x1033) | Photo collage from an outdoor community event: people posing with police officers, tents on a lawn, and volunteers at tables | [/spotlights/true-believers-community-connections/](https://v3--i2i.netlify.app/spotlights/true-believers-community-connections/) | **Yes** |
| 92 | TBCC4.jpg (id 71, 760x1024) | A woman in a sparkling orange dress and a man in a blue suit smiling together at a formal event | [/spotlights/true-believers-community-connections/](https://v3--i2i.netlify.app/spotlights/true-believers-community-connections/) | **Yes** |
| 93 | TBCCIMG_1751.jpg (id 77, 3024x4032) | A folded white napkin on a gold charger plate holding a '10 Year Anniversary — True Believers Community Connections' card | [/spotlights/true-believers-community-connections/](https://v3--i2i.netlify.app/spotlights/true-believers-community-connections/) | **Yes** |
| 94 | TBCCIMG_1752.jpg (id 76, 4032x3024) | Guests seated at gold-sequin tables in a banquet room, with the 'STAY LIT' stage and a table of awards and gift bags | [/spotlights/true-believers-community-connections/](https://v3--i2i.netlify.app/spotlights/true-believers-community-connections/) | **Yes** |
| 95 | TBCCIMG_1753.jpg (id 74, 4032x3024) | A woman in a light green gown speaking at the microphone on a stage decorated with balloons and gold stars in front of large 'STAY LIT' letters | [/spotlights/true-believers-community-connections/](https://v3--i2i.netlify.app/spotlights/true-believers-community-connections/) | **Yes** |
| 96 | TBCCIMG_1772.jpg (id 75, 3024x4032) | A woman in a pale green gown and a man in a gray suit posing together on the decorated stage beneath a gold star balloon | [/spotlights/true-believers-community-connections/](https://v3--i2i.netlify.app/spotlights/true-believers-community-connections/) | **Yes** |

**Summary: 96 library images, 96 with alternative text; 57 placed on the site; 57 of 57 verified in the built source.**

**Pictures that are not in the content system** (they are part of the site's own code) and their alt text as built:

| Picture | Alt text | Where |
|---|---|---|
| i2i-logo | i2i Logo / (blank — decorative at the time of the audit; "i2i logo" since the same afternoon, section 14) | 37 pages |
| icjia-logo | Illinois Criminal Justice Information Authority logo | 37 pages |
| headshot | No photograph yet of Andrea Gatewood | 2 pages: [/biographies/andrea-gatewood/](https://v3--i2i.netlify.app/biographies/andrea-gatewood/), [/biographies/](https://v3--i2i.netlify.app/biographies/) |
| image-chmbt | CHM Bible Theatre Productions, Inc. logo | 1 page: [/cohorts/](https://v3--i2i.netlify.app/cohorts/) |
| image-equiticity | Equiticity logo | 1 page: [/cohorts/](https://v3--i2i.netlify.app/cohorts/) |
| image-meoc2 | Metro East Organizing Coalition (MEOC) logo | 1 page: [/cohorts/](https://v3--i2i.netlify.app/cohorts/) |
| image-nation-youth-art-movement | National Youth Art Movement logo | 1 page: [/cohorts/](https://v3--i2i.netlify.app/cohorts/) |
| image-public-narrative | Public Narrative logo | 1 page: [/cohorts/](https://v3--i2i.netlify.app/cohorts/) |
| image-ret-in-k | Reassemble Education & Training Inc (RETINC) logo | 1 page: [/cohorts/](https://v3--i2i.netlify.app/cohorts/) |
| image-TBCC2 | True Believers logo | 1 page: [/cohorts/](https://v3--i2i.netlify.app/cohorts/) |
| image-urban-male-network | Urban Male Network logo | 1 page: [/cohorts/](https://v3--i2i.netlify.app/cohorts/) |
| image-vision-of-restoration | Vision of Restoration logo | 1 page: [/cohorts/](https://v3--i2i.netlify.app/cohorts/) |
| director-delrice-adams | Delrice Adams | 1 page: [/program-overview/](https://v3--i2i.netlify.app/program-overview/) |

---

## 14. What was fixed and built on September 22, 2026

All changes are in the site's code on the `v3` branch, or in the content system. Code changes reach the draft address with the next publish of that branch; the audit numbers in sections 4 to 11 were taken **before** these changes, on the draft as it stood.

| What | What was done | Evidence |
|---|---|---|
| **A link told apart by colour alone.** On the [i2i Overview](https://v3--i2i.netlify.app/program-overview/) page the "Next: The PARLOR Process" link was navy in a near-black sentence, 1.7:1 apart, with no underline (WCAG 1.4.1, Level A). | The link is now underlined. | Re-checked with axe-core on the rebuilt site, desktop and mobile: the link-in-text-block flag is gone and there are still 0 violations. |
| **Gallery photographs sent at full camera size.** The large photograph shown in each gallery was the original upload — one on the [CHM Bible Theatre Productions](https://v3--i2i.netlify.app/spotlights/chm-bible-theatre-productions/) spotlight was 3024 × 4032 pixels and 2.6 MB, on a phone screen 412 pixels wide. | Every gallery photograph is now capped at 1,280 pixels wide, and the browser is told the true size so nothing shifts while it loads. | Lighthouse on the rebuilt site: that page's avoidable download fell from 2,581 KiB to 545 KiB, and the page's total download from 2,790 KiB to 759 KiB. |
| **Alt text for every picture in the content system.** 96 images, none described. | Every image was looked at and given alternative text in Strapi; the site was changed to read that field everywhere it shows a picture (the new `mediaAlt` module and the content queries), with the site's own wording only as a fallback. | Section 11: 57 of 57 placed pictures verified in the built source; the library read back with 96 of 96 described. |
| **The Contact page hero's description repeated its heading, "Contact Us".** | It now carries the library's description of the picture ("Three wooden blocks printed with a telephone, an envelope and an @ sign, standing on a table"). | Verified in the rebuilt page. |
| **A placeholder silhouette described as a person.** Andrea Gatewood has no photograph in the content system, so the site shows a grey silhouette; its alt text was her name. | It now says "No photograph yet of Andrea Gatewood". | Verified in the rebuilt page. |
| **The search form had no submit button** (HTML_CodeSniffer H32.2, WCAG 3.2.2; found by Pa11y, section 8). Results render as you type and Enter was made harmless in Week 3, but a form with no submit control leaves a keyboard or switch user with no guaranteed way to trigger it. | A "Search" submit button was added; it re-runs the search in place. | Pa11y on the rebuilt page: 0 errors; on the deployed page after the fix, 0 errors in all four modes, and pa11y-ci over the whole site map after the fix: 37 of 37 pages pass. A browser test now asserts the button exists and keeps the results. |
| **Stray spaces in names.** Several organisation and staff names in the content system end with a space or two, and those spaces flowed into browser tab titles, alt text and gallery labels. | Names are trimmed as they are read from the content system. | Verified in the rebuilt pages. |
| **Grant Opportunities was missing from the site map.** v3 had merged it into Training & Technical Assistance and redirected the old address; a manager checking the site map found it gone. | The page builds again from its content-system entry at /grant-opportunities/, the forced redirect is removed, its card is back on the Resources page, and it is in the site map and the search index. The merged copy on Training & Technical Assistance stays. | Local build: in the site map; axe-core 0 violations; Lighthouse on mobile 100 / 100 / 100 / 100. The tests that asserted the page was gone now assert it is back. |
| **An "archived" switch for every kind of content** (requested by i2i). | Every content type gains an `isArchived` toggle, default off. Switched on, from the next site build, an entry's old address and its card in any list show "This content is archived" with a link, and the entry is listed in full — chip, title, pictures, text, gallery — on a new [Archive](https://v3--i2i.netlify.app/archive/) page with a Contents list of every archived title, so nothing becomes unreachable. Placeholders are kept out of search engines; search on the site opens the archive entry directly; the footer links to the archive. **Changed on September 24, 2026** (below): archived material is now asked for by email, and the Archive page is not linked, not in the site map, not indexed and not in site search. | The site side is built and tested (a preview switch archived three entries: placeholders, list cards, the archive page with contents and dividers, the search index and the site map all behaved; axe-core 0 violations on the archive page and a placeholder, desktop and mobile). **The content system itself still needs the field** — see section 15. |
| **These reports, in editions an assistant can check.** | Each report is now published as a web page, a Word document, its Markdown source, and a plain-text "LLM-ready" edition; the audit also as JSON, with a screenshot gallery kept separate so the report stays small. Both web pages are wider on large screens. | `llms.txt` on the reports site indexes all of it. |
| **Every warning from the second engine** — 2,884 of them (section 8). Not failures: the engine asking a person to look at what it cannot compute. But they came from ten repeated patterns in the site's code. | Each pattern was changed so the engine can measure instead of ask: colours set in stylesheet rules instead of inline styles; menu items with their own background; the biography name as the visible heading and a visible search label; groups of links as lists; decorative gradients on their own layer behind the content; a sticky header instead of a fixed one; bold lead-in lines by rule, not `<strong>`; a notice title that is not a heading; a named splash logo. Nothing looks different. | Re-run on the deployed site: **0 warnings and 0 errors on all 37 pages** (section 8); axe-core still 0 violations (section 7). Every changed page was captured at mobile and desktop width and compared screenshot by screenshot with the morning's captures. |
| **The `isArchived` field, in the content system.** The archive built in the morning was inert until the field existed. | Added to all seven collection types through Strapi's Content-Type Builder (the instance runs in development mode, so each change applied and restarted it within seconds); every existing entry, drafts included — 56 in all — was then set to an explicit `false`. | Read back through the builder and through GraphQL: the field is on every type with default false, and no entry is null. The site's next build queried it on every type and archived nothing, as expected. |
| **A caption under every picture** (requested by i2i, then switched off the same day at i2i's request). | Every picture placed from the content system — the gallery photo (not the thumbnails), headshots, logos, card pictures, the Contact photo and pictures inside articles — is a `<figure>` with a `<figcaption>` under it, left-aligned to the picture's edge. The words are the media library's *caption* field when one is written, otherwise the alt text. When the caption is the alt text word for word it is marked `aria-hidden`, so the page carries the description once, in the alt; a caption that differs is kept as well. | Built and verified (52 captions on the rebuilt site; Pa11y and axe-core re-run locally on every page: 0 errors, 0 warnings, 0 violations), then hidden by a single site-wide setting (`SHOW_CAPTIONS`) when i2i asked for the captions to come off for now. Nothing in the content system changed; every alt attribute is exactly as verified in sections 14 and 15. |
| **Siteimprove measured the footer links at 1.51:1.** Its engine rejects any style block containing a CSS `@property` rule and lost the rule that makes the links white (section 10). | The build gives the 37 `@property` registrations their own style block; browsers treat this identically, and the footer colour is also stated in plain global CSS. | Siteimprove's engine on all 37 pages: 148 contrast failures before, 0 after; every other engine unchanged. |
| **Bold-only labels in one spotlight.** The Urban Male Network body had three list items whose bold label was a paragraph on its own (HTML_CodeSniffer H42). | Each label was joined to its text in Strapi ("**Label:** text"); the entry stayed published. | The rebuilt page: 0 warnings. A copy of the previous text is kept with the evidence. |

After the changes the site's own automatic checks were run again in full: **202 unit checks pass**, and the browser suite passes (196 checks; 11 more test the reports website and only run against it). A full rebuild of all 39 pages succeeded.

**Final verification on the deployed site** (commit `c452360`): all 37 pages were opened once more. 169 pictures, none without an alt attribute and none blank. The skip link was reached with one Tab, appeared on screen, and moved focus to the main content on 36 of 37 pages — the exception is the Search page (section 11), where the search box takes focus first by design and the skip link is one Shift+Tab away. 37 of 37 pages have exactly one H1, one main landmark and a declared language. At 320 CSS pixels wide, no page need horizontal scrolling.

### September 23, 2026: four more fixes, found checking IDS's ADA classification workbook

IDS's *ICJIA ADA – New i2i Website Classification* workbook asks every unit to label each of its sites and pages Active, Archive or Remove ahead of the DOJ Title II deadline (April 26, 2027). Filling it in against the draft, page by page, turned up four things no automated rule reports. All four are fixed in the site's code (commit `8f5abf2`) and re-checked on the deployed draft.

- **The Resources menu's markup described it wrongly.** The desktop dropdown's list carried `role="menu"` and its links `role="menuitem"`, which promise the arrow-key behaviour of an application menu; nothing implemented it. So assistive technology would present an application menu, and its user would reach for arrow keys that did nothing (a WCAG 4.1.2 Name, Role, Value concern; axe-core, Lighthouse and Pa11y do not test a role's behaviour). The dropdown is now a plain list of links inside the native `<details>` disclosure, which is the pattern a site's navigation needs. Nothing looks different.
- **Notices meant for i2i would have reached the live site.** The red "content needed" panels — the stale-news panel on Announcements, the status panel and the Cohort III roster warning on The i2i Cohorts — and the dashed "Logo needed" squares are requests to i2i, shown on the draft. Nothing stopped them shipping to i2i.illinois.gov at launch. They now render on every build except the live one; there, an organisation without a logo gets a plain white square. The **Test mode** notice still shows everywhere, on purpose: a live form still wired to the test inbox is something a visitor must be told.
- **Archived content carried no date.** IDS's definition of ARCHIVE is "moved to an archive location and labeled with a dated 'archived content' banner". An archived item now says when it was archived — at its old address ("*Title* moved to the archive on *date*"), on its card in any list, and on the Archive page. The date is the item's last save in the content system, because switching it to archived is itself a save.
- **Nothing linked to the Archive page.** The footer now links to it once anything is archived, and the menu's "Cohort Graduations" opens the list of graduations rather than the 2023 page, so archiving that page leaves the menu working. *(Reversed on September 24, 2026, at i2i's request: the Archive page is deliberately unlinked, and archived pages are asked for by email; see below.)*

**Re-checked on the deployed draft** (commit `8f5abf2`, September 23, 2026): axe-core 4.13.0 from the npm registry, injected by Playwright into the installed Google Chrome, every page × mobile and desktop × light and dark — **148 runs, 0 violations**, and exactly the same "needs review" colour-contrast items as the September 22 re-audit, run for run (section 9 covers them). Lighthouse accessibility **100** on the home page (desktop and mobile), Cohort Graduations (desktop) and The i2i Cohorts (mobile). The site's own checks: 287 of 289 unit checks pass on a draft build — the other two apply only to the live build and to a build with archived content, and pass there — and 142 browser checks for the menus and every page. A preview build with the 2023 announcement and graduation switched to archived showed the dated notice, card and Archive entry and the footer link; a live-context build showed none of the draft notices.

**One page outside the site fails a check.** The **Newsletter** link — in the header and the footer, and on the Contact page as "Subscribe to the I2I Newsletter" — opens a sign-up page that Constant Contact hosts (`lp.constantcontactpages.com/su/XY9X6Rb`). **Correction, September 24, 2026:** the scan on September 23 did not reach the sign-up form. Constant Contact shows automated tools a Cloudflare bot check ("Just a moment…") in its place, and it is that check page that refreshes on a timer: the timed-refresh violation (WCAG 2.2.1) and the Lighthouse score of 93 reported here that day belong to it, not to the form. The form itself, checked in an ordinary browser, fails other rules; section 14 lists them. The page is Constant Contact's, run by ICJIA Communications; nothing in i2i's code can change it. Whether it falls within ICJIA's Title II scope — the rule covers web content a public entity provides or makes available "directly or through contractual, licensing, or other arrangements" (28 CFR 35.200(a)(1)) — is a question for IDS's Content Governance Meeting.

### September 23, 2026, later: the photo galleries rebuilt for the keyboard, and the two forms checked step by step

**The photo galleries.** Every gallery on the site is one component: the 2023 graduation, five Cohort Spotlights, and anything an announcement or the Archive shows. Driven from a keyboard in Chrome on the deployed draft, the 9-photo graduation gallery showed four problems no scanner reports:

- It took **12 Tab presses** to get past it: the strip itself, both scroll arrows and every thumbnail were separate stops.
- **The arrow keys ignored focus.** With focus on the 4th thumbnail, → showed the 2nd photo: it stepped from the photo on show, and focus stayed where it was, so the focus ring and the photo disagreed.
- **End** showed the last photo but left its thumbnail scrolled out of view, on a phone and on a desktop.
- In the accessibility tree, each thumbnail was a "toggle button, not pressed", and the live-region text on arrowing was only "Image 2 of 9", never what the photo shows. Nothing on the page said the arrow keys worked at all.

The gallery was rebuilt twice that day (commits on the `v3` branch, September 23, 2026). **The first rebuild** followed the WAI-ARIA tabs pattern, with the thumbnail strip as one Tab stop driven by the arrow keys, and a legend above it that began "Tab to the photos". **It failed in use.** IDS tried it and the keys did not do what the legend said. Traced in Chrome: the Tab key starts from wherever focus happens to be, and after scrolling down to a gallery with a mouse that is the top of the page, so the first Tab brought up the "Skip to main content" link and the page jumped back up; the thumbnails were the 10th Tab stop from there. Home and End, as the legend suggested, scrolled the whole page unless a thumbnail already had focus.

*(Superseded on September 24, 2026: the button design below still depended on Tab, which fails in the same way after scrolling with a mouse. The galleries now work with the left and right arrow keys; see below.)*

**The gallery now works like any other part of a web page.** Under the large photo are two ordinary buttons, **Previous photo** and **Next photo**, with "Photo 4 of 9" between them. Tab reaches them the way it reaches any button, and Enter moves to the next or previous photo, wrapping at the ends. Focus stays on the button, so Enter can be pressed again. A polite live region then carries "Photo 4 of 9:" and the photo's description. Pressing the buttons never scrolls the page; the thumbnail strip turns sideways to keep the chosen photo in view. A one-line guide under the buttons reads "**Keyboard:** Tab to Previous photo or Next photo and press Enter." The thumbnails remain for the mouse, and are still the tabs pattern for anyone who knows it: one Tab stop, the arrow keys, Home and End. The Tab order through a gallery is the same as its order on screen: thumbnails, large photo, Previous, Next.

**The same trace found a second, older fault.** On pages with a contents box (it sits at the top right on a desktop screen), the box came after the article and the gallery in the page's code, so the Tab key ran down the page and then jumped back up to it. The box now comes first in the code, before the article it lists, and the page looks exactly the same. This applies to every page type that can show one: pages, announcements, graduations and spotlights.

Checked on the built site before publishing: twelve browser tests, written first and watched failing (the Tab order through a gallery; Next and Previous, with what the live region says; wrapping; the page staying still while the strip turns; the arrow keys, Home and End on the thumbnails; the one-line guide; and the contents box coming before the article), all passing, with a build check that every gallery page ships the buttons, the announcement and the guide. axe-core 4.13.0 from the npm registry on the six gallery pages × mobile and desktop × light and dark: **24 runs, 0 violations**, and exactly the same 20 "needs review" items as before any of this work — none new. The arrows on the buttons are drawn as pictures rather than typed as characters, because a checker cannot measure a typed symbol's contrast.

**The two forms.** The Community Spotlight form and the Contact form share one component. On the deployed Spotlight form, axe-core found **0 violations** on desktop and mobile (WCAG AA plus best practices) and Lighthouse scored accessibility **100**. Checked step by step in Chrome, by script — with every request to the mail service and the content system blocked, so nothing was sent — the form does the essentials well: every field has a visible label tied to it; name, email and organisation declare their purpose for autofill (WCAG 1.3.5); "All fields are required" is stated up front and each field is marked required; the Tab order is logical; the spam trap is hidden from the keyboard and from screen readers; an empty submit sends nothing and moves focus to the first empty field; nothing scrolls sideways at 320 pixels; and the success and failure messages take focus. Four things in how it reported mistakes needed to change — all four were fixed the same day, below:

1. **The error banner points the wrong way and says the wrong thing.** It reads "The missing ones are marked below", but it sits below the fields, just above Submit — and it says "some are still empty" when the only problem is a mistyped email with every field filled (WCAG 1.3.3; an inaccurate description of the error).
2. **"Contact Email must be valid"** does not say what valid looks like. WCAG 3.3.3 (Level AA) asks for a suggestion when one is known — for example, saying that an email address needs an @ sign followed by a domain name.
3. **An empty submit raises six alerts at once** (one per field, plus the banner) while focus also moves; screen readers are known to read that many in a pile or drop some. One summary alert is the usual pattern, with each field's message read when that field is reached.
4. **Errors do not clear when fixed.** After the email is corrected, the field still reports "invalid, must be valid" until Submit is pressed again.

Also, the **Clear** button, next after Submit in the Tab order, erased the whole form with one press and no confirmation.

**Fixed the same day, on both forms** (IDS approved all four, and removing the Clear button). The summary now names the fields to check — "Nothing has been sent yet. Please check these 5 fields: Organization Name, Contact Name, Contact Email, What would you like featured?, Details." — and says nothing about where they are or that they are empty when they are not. A mistyped email now reads "Enter an email address in the correct format, like" followed by an example address. The summary is the one live alert: each field's message is tied to its field (`aria-describedby`), no longer a live alert of its own. A corrected field's message clears as soon as the value is right, and the summary once nothing is left to fix. The Clear button is gone. Tests were written first and watched failing: the forms' behaviour file gains two scenarios and three steps, and all 40 form tests pass (239 browser tests in all). axe-core 4.13.0 on both forms, desktop and mobile, as loaded and with the errors showing: **8 runs, 0 violations, 0 needs-review**, with every request to the mail service and the content system blocked and none attempted.

### September 24, 2026: every page checked again on the deployed draft, with all three engines

After the day's changes (below), all 37 pages were checked again on the deployed draft (commits `816afd1` and `ee97eca` on the `v3` branch), with the same engines as the first audit.

| Check | Runs | Result |
|---|---|---|
| axe-core 4.13.0 (Playwright, installed Google Chrome) | 176: all 37 pages and the 404 page, at desktop (1350 px) and phone (412 px) width, in light and dark mode, plus each gallery page again after an arrow-key press | **0 violations** |
| Pa11y (HTML_CodeSniffer), WCAG2AA, errors and warnings kept | 152: the same 38 pages, desktop and phone, light and dark | **0 errors, 0 warnings** |
| Google Lighthouse 13.4.0 (lightcap 0.2.0), accessibility | 74: all 37 pages, desktop and phone (the 404 page too, as /404.html) | **100 on every page** |
| Both forms, in every state | axe-core 24 runs and Pa11y 16 runs: empty, with every error showing, and after sending (each send answered inside the browser, so nothing was emailed) | **0 violations; 0 errors, 0 warnings** |
| Search, with results showing | axe-core 6 runs (desktop, phone and 320 px; light and dark) and Pa11y 8 runs, after the last change to the page | **0 violations; 0 errors, 0 warnings**; nothing wider than a 320 px screen |
| The "Archived" tooltip, open | axe-core 28 runs, with each tooltip on the archived pages open | **0 violations** |
| Pictures | 167 images on the 37 pages | every one has a text alternative; none is a file name or a single word |
| Headings | 37 pages | one h1 on each; no heading level skipped; none empty |
| Skip links | every page: the 37, each archived address and the 404 page | the first two Tab stops; shown when focused; each takes focus where it says |

**After the day's last changes** (the news notice, the "Archived" label's note and the CHM Bible Theatre link, below), the six pages they touch were checked again on the deployed draft: Announcements, i2i Team Growth, Cohort Graduations, the 2023 graduation, the Archive and CHM Bible Theatre Productions. axe-core: 32 runs (desktop and phone, light and dark, and each gallery again after an arrow-key press), **0 violations**. Pa11y: 24 runs, **0 errors and 0 warnings**. Lighthouse accessibility: **100** on each, desktop and phone (12 audits). The full browser test suite passed on the same code: 256 tests, 16 skipped (those run only against the live report site or a production build).

### September 24, 2026: what changed

- **Photo galleries: the left and right arrow keys, with no Tab needed.** Once a gallery's photo is on screen, the left and right arrow keys change it wherever focus happens to be (except in a text box, or in a control that has arrow keys of its own). The first press puts focus on the photo on show, so its focus ring marks which gallery the keys drive, and a Tab afterwards carries on from the gallery instead of from the top of the page. The gallery is one Tab stop, the thumbnail strip. Previous photo and Next photo stay, for the mouse and touch screens. The one-line guide names the two keys and nothing else.
- **Biographies.** Every biography page capped its card at 650 px and hid the rest, so on a phone most long biographies stopped mid-sentence; the cap is gone. The team page, Meet the Team, is now one column on a narrow screen and two on a wider one, in place of three narrow columns; and a divider line no longer cuts across each card under the name.
- **The archive.** As IDS's workbook proposed, the "i2i Team Growth" announcement and the 2023 graduation were switched to archived in the content system, and with them the Cohort Graduations page, which lists nothing else and comes back at the first site build after a new graduation is published. Each old address now says the page has been archived, since when, and that it is available on request: an email to i2i's published contact address (the one on the Contact page) that includes the page's address, which the email link fills in; an accessible format can be asked for. The "Archived" chip explains itself in a tooltip, built to WCAG 1.4.13 (it opens on hover, focus or tap; the pointer can move onto it; Escape closes it). The Archive page keeps everything in full for reference, but nothing links to it: it is out of the site map, marked noindex (plus a noindex header for everything under /archive/), and left out of site search with everything archived. The menu link and the Resources card that pointed at the graduations were retired with them.
- **Search.** The visible label and the result count in a status region were already in place. An automated check of the accessibility tree then found that each result link was named by its whole card, web address first; that the results were not a list; and that the results were a second live region, read again on every keystroke. Each title is now the link and a heading, the results are a list, only the count is in the status region, and each result names its kind in plain words. The page no longer moves the cursor into the search box, and a search typed before the index has downloaded is answered as soon as it arrives.
- **The 404 page.** Its heading says "Page not found", and it offers three ways on: Home, Search the site and Contact i2i.
- **A heading-order warning on the privacy page.** Pa11y reported that the page's first heading was the contents box's heading, not the page title (HTML_CodeSniffer G141, two warnings in each of the four modes). It was a side effect of the September 23 change that moved the contents box ahead of the article for the Tab order. The page title now comes first in the page code, the look is unchanged, and a build test checks that the first heading on every page is its h1.
- **Dr. Michelle Martinez's address.** Changed in the content system from `/biographies/biography/` to `/biographies/dr-michelle-martinez/`; the old address forwards to the new one (a permanent 301 redirect). The content system is shared, so the change reached the live site with its next build, the same morning, where the old address showed "page not found" for a few hours, until the same redirect was added there.
- **The "Archived" label's note.** It said an archived item was no longer on the site, which is not true on the Archive page, where the item is shown. It now says the item is no longer one of the site's current pages, and is still available on request.
- **The news notice (on the draft only).** It still counted and dated the one post after that post was archived. It now counts current posts only, and says there are none.
- **A dead link.** The CHM Bible Theatre Productions spotlight linked, in its text, to www.chmbt.org, which no longer answers. The text now links to the group's current website, www.chmbibletheatre.org, an edit in the content system, which the live site took up at its next build the same day. The page's button already went there.

### September 24, 2026: IDS's classification workbook, note by note

Every accessibility note IDS pre-filled in the *ICJIA ADA - New i2i Website Classification* workbook, and what the draft shows now. The checks behind each answer are in the table above.

| IDS's note (pages) | On the draft now |
|---|---|
| "pending IDS scan" (the home page, Announcements, Graduations, Grant Opportunities, Privacy, Program Approach, i2i Overview, Resources, Training & Technical Assistance) | Scanned: axe-core 0 violations and Pa11y 0 errors and 0 warnings, desktop and phone, light and dark; Lighthouse accessibility 100, desktop and phone. |
| "staff headshot alt text is the main risk" (Meet the Team and all eleven biographies) | Every headshot is described: "Headshot of" and the person's name, and "No photograph yet of Andrea Gatewood" for the one placeholder. Each biography's name is the page's one h1. |
| "partner logo alt text is the main risk" (Cohort Spotlights and the eight spotlights) | Every logo is described: the organization's name, then "logo". |
| "nine partner logos need alt text" (The i2i Cohorts) | Every logo is described the same way; an organization without a logo is named in text. The page lists all three cohorts, so it stays a current page; its menu link reads "The i2i Cohorts". |
| "team photo alt text is the main risk" (i2i Team Growth) | The photo is described ("Twelve members of the i2i team, standing and seated together in front of wood-panelled office doors"). The announcement is archived, with a dated banner. |
| "nine-photo gallery needs alt text and keyboard access" (2023 graduation) | All nine photos are described, and the gallery works with the arrow keys and puts each photo's number and description in a live region. The graduation is archived, with its gallery kept, and a dated banner. |
| "social links and email link need accessible names" (Contact) | The email link is named "Send an email to ICJIA"; the social links are named "Visit ICJIA on Facebook (opens in new window)", and the same for Instagram, LinkedIn and YouTube. |
| "search field label and results status message are the main risk"; "test search with a screen reader" (Search) | A visible label, "Search query"; the count in a status region (for example, "5 search results found"); results rebuilt as above, and checked by automated tests of the accessibility tree. No screen-reader test has been done yet. |
| "field labels, required-field error messaging, and submit confirmation are the main risk" (Community Spotlight form) | Every field has a visible label tied to it and is marked required. An empty or wrong submit shows a summary naming each field to fix, each field says what is wrong, focus moves to the first, and each error clears when fixed. After sending, a confirmation appears in an alert region (`role="alert"`) and takes focus. Checked empty, with errors showing and after sending. |
| "remediate images and headings during the rebuild" (most pages) | 167 of 167 images carry a text alternative; every page has one h1 and no skipped heading level. |
| "URL slug … decide whether to re-slug with a redirect" (Dr. Michelle Martinez) | Re-slugged, and the old address forwards (301) on the draft and, since September 24, on the live site too. |
| "not in the v3 sitemap" (Grant Opportunities) | Restored on September 22 as its own page, and in the site map. |
| "not linked from the main navigation" (Program Approach) | Linked from the Resources menu as "The PARLOR Process", and from the i2i Overview page. |
| "move to the archive location with a dated banner" (i2i Team Growth, Graduations, 2023 graduation) | Done, as above. |

### The Newsletter sign-up page (Constant Contact): not accessible, and not i2i's

The Newsletter link in the i2i menu opens a sign-up page hosted by Constant Contact, which ICJIA Communications runs; neither i2i nor the webmaster can change it. **Checked on September 24, 2026, in an ordinary browser, it is not accessible.** axe-core 4.13.0, run in Google Chrome on the page as a visitor receives it, finds:

- **Three fields with no programmatic label:** Email, First Name and Last Name (WCAG 1.3.1 and 4.1.2, Level A). The words are on the screen, but they are not tied to the boxes.
- **An invalid language code,** `lang="en_US"` (WCAG 3.1.1, Level A, and 3.1.2, AA). The valid form is `en-US`.
- **Low contrast:** the Sign Up button (white on light teal) and two links, at 2.19 to 1 where 4.5 to 1 is required (WCAG 1.4.3, AA).
- **Zoom limited on phones:** `maximum-scale=1` (WCAG 1.4.4, AA).

Pa11y (HTML_CodeSniffer, WCAG 2 AA) reports 36 errors on the same page: those, plus an image with no text alternative, a frame with no title, and presentational markup. Lighthouse cannot test the form: like any tool that loads the page itself, it is shown Constant Contact's Cloudflare bot check instead. **That is what went wrong on September 23:** the scan that day measured the bot-check page, which refreshes every 6 minutes, and reported that as the form's failure. It is corrected here and in IDS's workbook.

The fix belongs to ICJIA Communications, working with Constant Contact. In IDS's workbook the page is classified Active, because the i2i menu links to it, with its status Blocked.

### September 25, 2026: checked twice more, and Announcements taken out of view

All 37 pages were checked again on the deployed draft, twice: in the morning, on commit `8638e96`, and after the day's one change to the site, on commit `52bc60a`. axe-core and Pa11y ran at desktop (1350 × 940) and phone (390 × 844) width, Lighthouse with its own desktop and mobile settings.

| Check | Morning (`8638e96`) | After the change (`52bc60a`) |
|---|---|---|
| axe-core 4.13.0 (Playwright), every rule it runs by default | 74 runs, 08:28–08:30 CT: **0 violations** | 74 runs, 09:08–09:09 CT: **0 violations** |
| Pa11y 10.0.0 (HTML_CodeSniffer), WCAG2AA, errors and warnings kept | 74 runs, 08:29–08:30 CT: **0 errors, 0 warnings** | 74 runs, 09:08–09:09 CT: **0 errors, 0 warnings** |
| Google Lighthouse 13.4.0, accessibility, desktop and mobile | 74 audits, 08:28–08:29 CT: **100 on every page** | 74 audits, 09:08–09:09 CT: **100 on every page** |
| Both forms: as loaded, with every error showing, and after sending (each send answered inside the browser, so nothing was emailed) | axe-core 12 runs and Pa11y 12 runs, 08:30 CT: **0 violations; 0 errors, 0 warnings** | — |

**What changed: Announcements, out of view while it has no current post.** Its one post, from December 2023, was archived on September 24, so the page had nothing current to show. It is no longer in the Resources menu or on the Resources page, it is left out of the site map and site search, and it is marked noindex. The page itself still opens at its address, with the archived post's dated card, and it comes back by itself, into the menu and everywhere else, at the first site build after a new post is published (the webmaster starts each build); nothing links to it in the meantime. The search page's short guide and description now name only what search can find: announcements while that list has a current post, graduations while any graduation is not archived. In IDS's workbook, Announcements stays Active, because it is still published, with priority Low while it is out of view.

**Pictures.** In that day's build, 55 of the library's 96 pictures appear on the site, every one with its written description in the page source: two fewer than on September 22, because the pictures on the Resources cards for Cohort Graduations and Announcements left the site with their cards. The photographs of the archived items now appear on the Archive page.

**The Archive page's layout shift, measured again.** On September 22 the new Archive page, then empty, showed a small layout shift on the local build (section 16). On the deployed draft on September 25, 2026, with the archived items on it, Lighthouse 13.4.0 scored its performance 100 on a phone and on a desktop, with a cumulative layout shift of 0.003 and 0.005; 0.1 or less counts as good.

**The Community Spotlight form, checked again in detail.** Later the same morning (09:35 CT, on the deployed draft at commit `3f5b6e4`, whose site code differs from `52bc60a` only in code comments), the Community Spotlight form was checked on a phone (390 × 844) and a desktop (1350 × 940). Its 5 fields each have a visible label tied to the field and are marked required, and Tab reaches them in order, then Submit. Sending it empty from the keyboard names all 5 in an alert, marks each field invalid with its own message and moves focus to the first; each message goes as soon as its field is filled, and the summary once all are. A mistyped email address gets its own message. A test send (answered inside the browser, so nothing was emailed) shows "Your form was successfully submitted!" in an alert, with focus on it. Nothing scrolls sideways at 320 px. axe-core 6 runs and Pa11y 6 runs (as loaded, with errors showing and after sending, at both sizes): **0 violations; 0 errors, 0 warnings.**

**IDS's workbook, checked again.** Every claim in the workbook was checked once more against the deployed draft ahead of its return to IDS, and corrected where it had drifted. Two of the corrections were points this report shared, and it now matches: the Contact page's newsletter link reads "Subscribe to the I2I Newsletter", and the forms' confirmation after sending is an alert region, not a status region.

### December 2026: tested against WCAG 2.2 Level AA with closer tests, seven failures found and fixed

The scanners had found nothing since September. In December the draft went through tests that scanners do not run: moving through every page with the Tab key and measuring each focus outline, very narrow screens, 200% zoom, and wider text spacing. Two assessments, on December 9 and December 15, found six failures on local builds of the `v3` branch. A re-check of the deployed draft on December 16 found a seventh. Every one was fixed within a day of being found.

| Found | Failure | WCAG 2.2 | Where | What was changed |
|---|---|---|---|---|
| December 9 | At 320 px wide, the Search button was cut off and Clear was off the screen. | 1.4.10 Reflow (AA) | Search | The buttons drop below the search box when there is no room beside it. |
| December 9 | At 320 px wide, the gallery's "Next photo" button was cut off. | 1.4.10 Reflow (AA) | Archive and 5 spotlights | The two photo buttons stack when the gallery is narrow. |
| December 9 | The focus outline on heading links was orange on white, 1.98:1; 3:1 is required. | 1.4.11 Non-text Contrast (AA) | 8 spotlights (9 links) | The outline is navy, 15.3:1. |
| December 9 | The search box's border was light grey on white, 1.61:1; 3:1 is required. | 1.4.11 Non-text Contrast (AA) | Search | The border is a darker grey, 5.33:1. |
| December 15 | On a phone-sized screen, the menu stayed open when the keyboard moved past it, so the next item was hidden underneath. Escape did not close it. | 2.4.11 Focus Not Obscured (Minimum) (AA) | 12 pages | The menu closes when focus leaves it, and on Escape, which returns focus to the menu button. |
| December 15 | At 320 px wide with wider text spacing, a long web address was cut off. | 1.4.12 Text Spacing (AA) | Grant Opportunities | Long addresses wrap onto a second line. |
| December 16 | The focus outline on the organization's website button was orange on white, 1.98:1. The December 9 and 15 assessments had noted this outline as passing because of the background behind it; measured on the page, that background is white. | 1.4.11 Non-text Contrast (AA) | 8 spotlights | The outline is navy, 15.3:1. |

**One more finding, from Pa11y.** On October 6, 2026 the logos were changed, because an automated run of the NVDA screen reader in Chrome announced some of them as "Unlabeled graphic". In the footer, the name moved from the ICJIA logo to the link around it. Pa11y (HTML_CodeSniffer, H30.2) does not count a name given that way, and on December 16 it reported one error on every page. The link did have a name, so this was not judged a barrier. The name is now the logo's own alt text, and the error is gone.

**The same day's re-check, on the deployed draft at commit `217e51d`, after the last two fixes.** This is also the first full check since the site's building tools were updated that morning (Astro 7.5.2, Node 22.24.0).

| Check | Runs | Result |
|---|---|---|
| axe-core 4.14.1 (Playwright), WCAG 2.2 A and AA plus best-practice rules | 148: 37 pages, phone (390 × 844) and desktop (1366 × 900), light and dark, 09:46–09:48 CT | **0 violations** |
| Pa11y 10.0.0 (HTML_CodeSniffer), WCAG2AA, errors and warnings kept | 74: 37 pages, phone and desktop, 09:46–09:47 CT | **0 errors**; 94 warnings, all one question (below) |
| Google Lighthouse 13.8.0, accessibility, best practices and SEO | 74: 37 pages, mobile and desktop, 09:57–09:58 CT | **Accessibility 100 and best practices 100 on every page.** SEO 100 on 32 pages, and 69 on the 5 that are kept out of search engines on purpose (below) |
| Both forms: as loaded, with every error showing, and after sending (each send answered inside the browser, so nothing was emailed) | axe-core 12 and Pa11y 12, 09:57 CT | **0 violations; 0 errors**; 12 warnings, the same logo question |
| Keyboard: Tab through every page at 1366 px, 390 px and 640 px (200% zoom) | 1,573 stops, 09:46–09:50 CT | **Every stop can be seen, and none is hidden behind anything.** Every outline measures 3:1 or better; the two skip links are judged differently (below) |
| Phone menu: open it, Tab past it, and press Escape | 37 pages | **Closes both ways on every page**, and the next item is in view |
| 320 px wide, and again with WCAG text spacing applied | 37 pages, twice | **Nothing cut off, and no sideways scrolling** |
| Form-field borders | Every field on every page | **3:1 or better** |

**The closer tests were themselves tested.** The same scripts were run on the draft as it stood before December's fixes (commit `491f9a4`). They reported all seven failures, on the pages listed above, so a clean result on today's draft means something.

**The 94 Pa11y warnings.** All are one code, H67.2, which asks a person to confirm that a picture is meant to be ignored by screen readers. It is raised for the i2i logo in the header of every page (74), the i2i logo on the home page (2), and the nine partner logos on The i2i Cohorts (18). In each case the name is already there as text or as the link's name, so describing the logo as well would make a screen reader say it twice. This is why the September results below show 0 warnings and this one does not.

**The skip links.** Their white outline is not what shows that they are focused. They are off the screen until the Tab key reaches them, then appear as a solid block with white text. They were judged on that.

**The 5 pages scoring 69 for SEO** are Announcements, the archived announcement, Cohort Graduations, the archived 2023 graduation, and Archive. Each tells search engines not to list it, which is what was asked for, and Lighthouse marks any such page down.

**The "needs review" items.** axe-core left 164, the same number and the same kinds as in September (section 9). Text over gradients was measured again against the weakest pixel behind it: the lowest result is 7.5:1, where 4.5:1 is required.

**Still open, and not failures of Level AA:**

- At 320 px wide, the pictures on the Resources cards lose up to 26 px at the right edge. Text and links are not affected.
- The galleries' left and right arrow keys work from anywhere on the page while a gallery is on screen.
- Escape does not close the desktop menu's drop-downs.
- The Newsletter sign-up page, hosted by Constant Contact, was not checked again. It was not accessible in September.
- **A hands-on test with a screen reader is still to come.** Until then, the evidence supports Level AA for what tools and scripts can check, and no more than that.

---

## 15. What i2i still needs to do

| Ask | Why | How |
|---|---|---|
| **Carry the content-type change into the CMS project's source.** | The `isArchived` field was added on the running Strapi through its Content-Type Builder, which writes seven `schema.json` files on the server. If the CMS is deployed from a git repository, those files must be committed there, or the field disappears at the next deploy. | Whoever keeps the CMS commits the seven files; the exact attribute is in `docs/v3/CMS-ARCHIVE-FIELD.md`. |
| **A photograph of Andrea Gatewood.** | Her page shows a grey placeholder silhouette. | Upload one to the content system and attach it to her entry; the alt text can be written there at the same time. |
| **A proper address for Dr. Michelle Martinez's page.** | Done on September 24, 2026: the slug was changed to `dr-michelle-martinez` in the content system, and the old address, `/biographies/biography/`, now forwards to the new one (a permanent 301 redirect, on the draft and, since September 24, on the live site too). | Nothing more; the live site shows the new address too, and already forwards the old one. |
| **Review the alt text, and add names.** | The descriptions were written from the pictures alone; staff will recognise people the auditor could not name. | Edit the *alternative text* field of any image in the media library; the site picks up the change at its next build, which the webmaster starts. Section 11 lists every one. |
| **Optional: captions for the photographs (currently off).** | The site can show a caption under every picture; the display is switched off for now at i2i's request. | Say so, and one setting turns them on for every picture. A caption typed into a picture's *caption* field in the media library then replaces the written description under that photo from the next site build, and both are kept in the page. |

---

## 16. Other observations

None of these is an accessibility failure. They are recorded so nothing is hidden.

- **41 library images are not placed on any page** on September 25, 2026: the 39 of September 22 (old splash graphics, stock photographs, duplicate logos, screenshots of the previous site), and the pictures of the two Resources cards that left the site with their sections, Cohort Graduations and Announcements (section 14). They are harmless and described. The Announcements card's picture comes back with its card; the rest could be deleted from the library for tidiness.
- **Gallery photographs could be sent smaller still.** They are now capped at 1,280 pixels wide. Sending a 640-pixel version to phones as well would remove most of the remaining 545 KiB Lighthouse notes on the CHM Bible Theatre page.
- **A trace of unused dark-mode styling.** The stylesheet contains two dark-mode rules that no element on any page uses (they come from archived reference code that the styling tool scans). Harmless, roughly 100 bytes.
- **Two "Test mode" notices are expected.** The Contact and Community Spotlight forms show a red notice that submissions go to a test mailbox. That is correct for the draft and disappears when the forms are switched to live routes before launch.
- **Three gallery originals are small** (453 × 340 and similar) and cannot be shown larger without blurring. If larger copies exist, they can be swapped in through the content system.
- **The new Archive page, while empty, showed a small layout shift** in its local Lighthouse run (CLS 0.11). Measured on the deployed draft on September 25, 2026, with the archived items on it: performance 100 on a phone and a desktop, and a layout shift of 0.003 and 0.005, well inside the 0.1 that counts as good (section 14).
- **The site links to no PDF or Word files.** Every link on all 35 pages was checked for `.pdf`, `.doc`, `.docx`, `.xls` and `.ppt` addresses: none. The content system's library holds one PDF (a 2023 NOFO instructions document) and one Word file, neither placed on any page. This matters because documents are the part of a website that most often fails accessibility rules; there are none to remediate here. The two external grant links go to ordinary web pages on icjia.illinois.gov.
- **The contact form fields could declare their purpose.** HTML_CodeSniffer reminds (H98, WCAG 1.3.5) that fields collecting a person's name, email and phone can carry `autocomplete` attributes so browsers and assistive tools can fill them. A small improvement for the form pages; not a failure.
- **Lighthouse 13.5.0 is available** (13.4.0 was used). The difference is immaterial to these results.

---

## 17. How to get a second opinion

Nothing in this report depends on trusting the auditor. Every number came from an open-source tool that anyone can run again, and the pages, settings and times are all listed. The quickest way to a second opinion is to run the same tools; the next quickest is their everyday equivalents.

**With the same MCP servers (recommended).** Any AI assistant that can use MCP servers — Claude Code, Claude Desktop, and most other MCP-capable assistants — can be given the four ICJIA servers used here and asked to repeat the audit, page by page, in the same modes. They are published on npm under `@icjia/`, and each repository README has the one-line setup. A typical MCP configuration entry looks like this, one per server:

```json
{
  "mcpServers": {
    "lightcap":    { "command": "npx", "args": ["-y", "@icjia/lightcap"] },
    "axecap":      { "command": "npx", "args": ["-y", "@icjia/axecap"] },
    "contrastcap": { "command": "npx", "args": ["-y", "@icjia/contrastcap"] },
    "viewcap":     { "command": "npx", "args": ["-y", "@icjia/viewcap"] }
  }
}
```

Then ask the assistant, for example: *"Run a Lighthouse audit with lightcap on every page listed in section 3 of this report, mobile and desktop, and compare the scores with the report's."* The servers need only Node.js; they download a copy of Chrome the first time they run. Repositories: [lightcap-mcp](https://github.com/ICJIA/lightcap-mcp), [axecap-mcp](https://github.com/ICJIA/axecap-mcp), [contrastcap-mcp](https://github.com/ICJIA/contrastcap-mcp), [viewcap-mcp](https://github.com/ICJIA/viewcap-mcp).

**Without them.** Every check has an ordinary, free equivalent that needs no AI assistant at all:

| What this audit used | The everyday alternative | What to expect |
|---|---|---|
| lightcap (Lighthouse) | Open the page in Google Chrome, open DevTools (F12), choose the **Lighthouse** tab, tick the four categories, choose *Mobile* or *Desktop*, and click *Analyze page load*. Or paste the address into [PageSpeed Insights](https://pagespeed.web.dev/), which runs Lighthouse on Google's servers. | The same four scores. Small differences in the Performance score from run to run are normal; Accessibility, Best Practices and SEO should match exactly. |
| axecap (axe-core) | Install the free [axe DevTools](https://www.deque.com/axe/browser-extensions/) browser extension (Chrome, Edge or Firefox), open the page, open DevTools, choose the **axe DevTools** tab and click *Scan all of my page*. Tick *Best practices* to match the settings used here. For dark mode, first switch the device (or DevTools' *Rendering* panel) to prefer a dark colour scheme. | The same rule engine; 0 violations on every page, and the same "needs review" items listed in section 9. |
| Pa11y / HTML_CodeSniffer (the third engine) | `npx pa11y https://v3--i2i.netlify.app/ --standard WCAG2AA --reporter json` for one page (add `--include-warnings --include-notices` to see everything, not just errors). For the whole site from its site map: `npx pa11y-ci --sitemap https://v3--i2i.netlify.app/sitemap-0.xml --sitemap-find https://i2i.illinois.gov --sitemap-replace https://v3--i2i.netlify.app`. Both download Chrome the first time. | 0 errors on every page. Since the logo change of October 6, 2026, expect 1 to 10 warnings a page, all asking whether a logo is meant to be skipped (section 14, December 2026). In September: 0 errors and 0 warnings on every page (the one error it found, the search form, is fixed, and the ten kinds of warning are gone; pa11y-ci over the site map after the fixes: 37 of 37 pages pass). Since September 25, 2026 the site map lists 32 of the 37 pages: the Archive page, the three archived addresses and, while it has no current post, Announcements are left out on purpose, so check those five one by one with `npx pa11y`. It will still print about 60 to 100 notices per page: those are its checklist of things no program can decide — not findings — and the third-engine section says which check in this report covers each. |
| The light/dark matrix (axe-core in every mode) | The extension above, run four times per page: mobile-sized and desktop-sized window, light and dark. Or from the command line, `npx @axe-core/cli <address>` runs the same engine; the site's own repository also carries `pnpm audit:axe -- --all` and `pnpm audit:lh -- --all`, which walk every built page. | Identical results in every mode, because the site has no dark theme. |
| contrastcap (pixel-sampled contrast) | The axe DevTools extension reports contrast for plain backgrounds. For text over gradients and photographs, use Chrome DevTools: select the text, open the colour swatch in the *Styles* panel, and read the contrast ratio it shows; or measure two colours in the [WebAIM Contrast Checker](https://webaim.org/resources/contrastchecker/). [WAVE](https://wave.webaim.org/) also lists contrast errors page by page. | The ratios in section 10. The six PARLOR letters will read as white on navy, 15.3:1 — the one place the pixel sampler was fooled. |
| viewcap (full-page screenshots, reviewed one by one) | Any browser: Chrome DevTools > *Run command* > *Capture full size screenshot*, in a mobile-sized and a desktop-sized window; or simply read every page on a phone and a desktop. | The gallery that accompanies this report shows what to expect. |
| The Playwright checks (skip links, picture inventory, alt verification) | Skip links: open any page, press Tab once, confirm the "Skip to main content" label appears, press Enter, confirm focus lands in the content. Alt text: right-click a picture > *Inspect* and read its `alt` attribute, or run the axe scan above (the *image-alt* rule). The full list of expected alt text is in section 13. | Every page; every picture. |

---

## 18. Appendix: raw evidence, settings, and machine-readable editions

| Item | Detail |
|---|---|
| Lighthouse runs | 70 (35 mobile, 35 desktop), 09:20:31–09:46:57 CT. Full HTML report saved for every run. Mobile: Lighthouse mobile emulation (412 × 823, 1.75× pixel density, simulated slow 4G and 4× CPU slowdown). Desktop: 1350 × 940, no throttling. |
| axecap runs | 70 (35 desktop at 1350 × 940, 35 mobile at 375 × 812), 09:20:50–09:42:46 CT. axe-core 4.13.0; tags wcag2a, wcag2aa, wcag21a, wcag21aa, wcag22aa, best-practice; needs-review included. Full JSON saved for every run. |
| Light/dark matrix runs | 140 (35 pages × desktop/mobile × light/dark), 09:25:35–09:28:48 CT. axe-core 4.13.0 in Chrome 148.0.7778.96 via Playwright 1.60.0; same tags; `prefers-color-scheme` emulated per run; page background colour recorded per run. |
| Siteimprove (browser extension or platform) | Install the free Siteimprove Accessibility Checker extension and open any page; or run its open-source engine, Alfa, from the command line — the script `run-alfa-all.mjs` in the evidence folder audits every page in the site map. | 0 contrast failures on every page. Before the change described in the colour-contrast section, this engine alone reported the four footer links at 1.51:1 — a defect in how it reads a stylesheet that contains `@property`, not a colour on the page. |
| Pa11y / HTML_CodeSniffer | 140 runs (35 pages × desktop/mobile × light/dark), 11:59:32–12:01:37 CT, standard WCAG2AA, errors + warnings + notices kept; pa11y from registry.npmjs.org, run through puppeteer-core in the installed Google Chrome. Plus pa11y-ci against the site map (errors only, before and after the fix) and the reflow measurement at 320 px on all 35 pages. |
| contrastcap runs | 35 pages, 09:31:00–10:40:54 CT, WCAG AA, 957 text elements measured. contrastcap v0.1.7 (axe-core 4.11.2 + pixel sampling). |
| Light/dark pixel comparison | 70 pairs (35 pages × mobile 412 px / desktop 1072 px), full page, animations disabled, lazy images scrolled into view first; 70 identical. |
| viewcap captures | 70 full-page captures (mobile 412 px, desktop 1072 px, light), 10:27:12–10:49:52 CT, stitched from tiles; all in the [screenshot gallery](IDS-accessibility-assessment-i2i-v3draft-screens.html). |
| Skip-link test | Playwright: load page, press Tab, wait 600 ms for the reveal animation, record the focused element and its position; press Enter, record where focus lands. Desktop and mobile. |
| Picture inventory | Playwright: every `img`, `svg`, `role="img"`, `input type=image`, `video`, `object`, `iframe` and CSS background image on each page, with alt/label, natural and rendered size, and surrounding link, caption and heading. Alt verification: every `<img>` in the rebuilt site's HTML matched to its library file by file hash. |
| Content system | Strapi v4 REST and GraphQL at i2i.icjia-api.cloud. Library read before and after; 96 `POST /api/upload?id=…` updates of `alternativeText` only (names and captions untouched, verified). |
| Where the files are | `astro/reports/audit-2026-09-22/` in the project (kept out of version control because of size): 70 Lighthouse HTML reports, 70 axe JSON files, the matrix JSON, the inventory JSON, the media library before/after, the scripts, and the screenshots. |
| Machine-readable editions | [IDS-accessibility-assessment-i2i-v3draft.json](IDS-accessibility-assessment-i2i-v3draft.json) — every result in this report, per page, as data. [IDS-accessibility-assessment-i2i-v3draft.llm.md](IDS-accessibility-assessment-i2i-v3draft.llm.md) — this whole report as plain text, for pasting into an AI assistant to check. [IDS-accessibility-assessment-i2i-v3draft.md](IDS-accessibility-assessment-i2i-v3draft.md) — the Markdown source. `llms.txt` on the reports site indexes them. |
| Site version | `v3` branch, commit `cdfe9d6`, deployed at v3--i2i.netlify.app, for the audit of September 22. The changes in section 14 are the working changes on top of it; each re-check names its own commit, the latest `217e51d` (December 16, 2026). |
| December 2026 re-check | Scripts and raw results for every run on December 16, 2026, including the runs before the last two fixes and the control run on commit `491f9a4`: `astro/reports/audit-2026-12-16/` in the project, kept out of version control because of size. |

*This audit was produced with automated tools, plus individual checks of everything the tools could not decide. Automated tools catch roughly a third to a half of accessibility problems; the individual checks in sections 9 to 13 cover the areas — colour over images, link distinguishability, skip-link behaviour, and the meaning of alt text — that tools cannot judge.*
