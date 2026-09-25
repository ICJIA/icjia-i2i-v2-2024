# What i2i Needs to Do — LLM-ready edition

The decisions and material only i2i can supply · September 2026

> **What this file is.** A plain-text copy of the report at https://i2i-docs.netlify.app/i2i-content-checklist.html, prepared so that anyone — a manager, an accessibility advocate, an auditor — can paste it into an AI assistant (Claude, ChatGPT, Gemini or any other) and ask it to check the document. Pictures are replaced with their written descriptions in square brackets; nothing else is changed. The Markdown source and, for the audit, the raw results as JSON are published beside it.
>
> **How to use it.** Paste the whole file into the assistant, then ask, for example: "Summarise what was checked and what was found." "List every claim in this document that could be verified against the live site, and say how." "Is anything here internally inconsistent?" "What would a screen-reader user still struggle with?" "Re-run the checks: which free tools were used, on which pages, and with what settings?"
>
> **A note on scale.** Numbers in the document are exact counts from the tools named beside them; times are Central Time on the date given. Where a tool could not decide something, the document says so and records the check that settled it.
>
> The companion Progress Report, in the same plain-text form, is at https://i2i-docs.netlify.app/i2i-v3-progress-report-v1.1.llm.md.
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
> **The new i2i website is built, and it passes every accessibility check we can run.** What is left is **content**: decisions, words and pictures that only i2i can give. This page lists all of it, soonest first.
>
> **Who:** Chandrea Chaiyarat, i2i's web contact, with Webster Vital approving. Two questions are for Juan Lyle and Webster Vital (section 4).
>
> **How:** send answers and material to Chris Schweda, the webmaster. Chris Schweda puts them on the site and in IDS's workbook.
>
> **First: two answers by Friday, September 25, 2026,** for IDS's accessibility workbook (section 1).

## Contents

1. [Needed by Friday, September 25](#needed-by-friday-september-25)
2. [Needed before the new site goes live](#needed-before-the-new-site-goes-live)
3. [Writing and pictures that bring people to the site](#writing-and-pictures-that-bring-people-to-the-site)
4. [Two questions for Juan Lyle and Webster Vital](#two-questions-for-juan-lyle-and-webster-vital)
5. [What happens next](#what-happens-next)

## 1. Needed by Friday, September 25

IDS asked every unit to sort its web pages into three groups before the federal accessibility deadline in April 2027: **Active** (stays up), **Archive** (kept for the record and marked as archived) or **Remove**. The i2i workbook is filled in. Two answers are still needed, and the archive question is settled.

| # | What we need | Where to look |
|---|---|---|
| 1 | **Done: which 2023 items go to the archive.** The "i2i Team Growth" announcement and the 2023 graduation were archived on September 24, 2026, and with them the Cohort Graduations list, which held only that graduation; it comes back the next time the site is rebuilt after a new graduation is published. Each old address says the page is archived and can be asked for by email. | [i2i Team Growth](https://v3--i2i.netlify.app/announcements/i2i-team-growth/) · [2023 Graduation](https://v3--i2i.netlify.app/graduations/2023-i2i-graduation/) |
| 2 | **Is everyone on Meet the Team still with i2i?** Eleven people are listed. A page for anyone who has left can be archived or removed. | [Meet the Team](https://v3--i2i.netlify.app/biographies/) |
| 3 | **Two phone numbers** for the workbook's contact section: Chandrea Chaiyarat's and Aaliyah Gaston's. | The workbook |

## 2. Needed before the new site goes live

| What we need | Why it matters | Where to look |
|---|---|---|
| **Who should receive Community Spotlight requests?** | At launch they would go to the same people as general messages. | [Spotlight form](https://v3--i2i.netlify.app/spotlight-submission/) |
| **The full Cohort III list.** The list we have stops at "One for One". | The page warns that the list may be incomplete until i2i checks it. | [The i2i Cohorts](https://v3--i2i.netlify.app/cohorts/) |
| **Keep the eight Cohort I spotlights, or archive them?** They were written in January 2024. | A page that stays up should be current. A page that is history can go to the archive. | [Cohort Spotlights](https://v3--i2i.netlify.app/spotlights/) |
| **Done: the news section is out of view until there is news.** Its only post, from December 2023, has been archived, so it had no current posts. Announcements is out of the menu and the Resources page, and out of the site map and site search; the page itself still opens at its address. | Decided on September 25, 2026. It comes back, with no change to the site's code, the next time the site is rebuilt after a new post is published. | [Announcements](https://v3--i2i.netlify.app/announcements/) |
| **Done: a working web address for CHM Bible Theatre Productions.** The dead link to its old website, www.chmbt.org, now goes to its current one, www.chmbibletheatre.org. | Fixed on September 24, 2026. The page's button already went there. | [CHM Bible Theatre](https://v3--i2i.netlify.app/spotlights/chm-bible-theatre-productions/) |
| **A photo of Andrea Gatewood.** | The page shows a grey placeholder. | [Andrea Gatewood](https://v3--i2i.netlify.app/biographies/andrea-gatewood/) |
| **No longer needed: the coaches' names in the "i2i Team Growth" photo.** | The post was archived on September 24, 2026, and archived pages are kept as they were. | [i2i Team Growth](https://v3--i2i.netlify.app/announcements/i2i-team-growth/) |
| **A check of the picture descriptions.** Every picture has a short written description for people who cannot see it. We wrote them from the pictures alone. | Staff know the names and places a description should include. | Any page with pictures |
| **Is the privacy policy still current?** It was last changed in December 2022. This is a legal check. It still says the site uses Google Analytics, which sets cookies; the site uses Plausible, which sets none. | It is the State of Illinois policy the site shows. | [Privacy](https://v3--i2i.netlify.app/privacy/) |
| **Is the Grant Opportunities text still current?** | It is one of the most-visited pages. | [Grant Opportunities](https://v3--i2i.netlify.app/grant-opportunities/) |

## 3. Writing and pictures that bring people to the site

None of these hold up the launch. They are what will bring more people to i2i. The Progress Report explains why, in its section 6.

- **New announcements.** Four a year would be enough. Short posts count: a training date, a graduation, a partner's good news. The first new post brings the Announcements section back into the menu, the next time the site is rebuilt.
- **Graduation photos and write-ups** for Cohorts 2 and 3.
- **Three or four sentences about each of the 43 partner organizations.**
- **Organization logos.** We have 9 of the 43.
- **An impact section:** quotes and stories from past cohort members, and any findings from the UIC Evaluation.
- **The i2i FAQ,** brought up to date for Cohorts 2 and 3.
- **The 2026 NOFO announcement** and its timeline.
- **Partner Spotlights:** the Free Lunch Academy Detention event, news from TA98, and the Roseland Ceasefire Project event.
- **Updated biographies,** and a larger photo of the Executive Director, if one exists.

## 4. Two questions for Juan Lyle and Webster Vital

1. **The Newsletter sign-up page.** The Newsletter link opens a sign-up page on Constant Contact, which ICJIA Communications runs. It is not accessible. Its three boxes have no labels tied to them in the page's code, its language code is wrong, its Sign Up button is hard to read, and it limits zoom on phones. Only Communications, working with Constant Contact, can fix it; i2i cannot. The workbook lists it as Active, because the i2i menu links to it, with its status Blocked. (An earlier check said the page reloads itself every six minutes. That check had reached a security page Constant Contact shows to checking tools, not the form.) Is it part of ICJIA's duty under the federal rule?
2. **The current live website.** The workbook marks it as replaced by the new website at launch, at the same web addresses. Please confirm that this is right.

## 5. What happens next

- Chris Schweda puts each answer into IDS's workbook and onto the draft site.
- Every change shows on the draft at [v3--i2i.netlify.app](https://v3--i2i.netlify.app) before it goes live.
- Nothing saved in the content system appears on either site by itself. It appears the next time that site is rebuilt, and Chris Schweda starts each rebuild.
- At launch, the two forms switch from the test inbox to i2i staff, and the test messages are deleted. The Merge Checklist, next in this documentation, lists every launch step.
- The Progress Report's work diary records each change, week by week.
