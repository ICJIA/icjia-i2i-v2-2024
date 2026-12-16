# The New i2i Website — Progress Report — LLM-ready edition

Version 1.1 · December 2026

> **What this file is.** A plain-text copy of the report at https://i2i-docs.netlify.app/i2i-v3-progress-report-v1.1.html, prepared so that anyone — a manager, an accessibility advocate, an auditor — can paste it into an AI assistant (Claude, ChatGPT, Gemini or any other) and ask it to check the document. Pictures are replaced with their written descriptions in square brackets; nothing else is changed. The Markdown source and, for the audit, the raw results as JSON are published beside it.
>
> **How to use it.** Paste the whole file into the assistant, then ask, for example: "Summarise what was checked and what was found." "List every claim in this document that could be verified against the live site, and say how." "Is anything here internally inconsistent?" "What would a screen-reader user still struggle with?" "Re-run the checks: which free tools were used, on which pages, and with what settings?"
>
> **A note on scale.** Numbers in the document are exact counts from the tools named beside them; times are Central Time on the date given. Where a tool could not decide something, the document says so and records the check that settled it.
>
> The companion IDS Accessibility Assessment, in the same plain-text form, is at https://i2i-docs.netlify.app/IDS-accessibility-assessment-i2i-v3draft.llm.md and its raw data at https://i2i-docs.netlify.app/IDS-accessibility-assessment-i2i-v3draft.json.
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
> **We rebuilt the i2i website.** We used your notes in the
> **[i2i Website Annotations](https://i2i-docs.netlify.app/i2i-v3-website-annotations.docx)** document — click that to open your copy
> again.
>
> **The website people use today looks the same.** The new one sits at its own
> address. Nothing links to it, so only people with the link find it. Three small fixes have reached
> the live site. In Week 8, a renamed page's old address was forwarded and a
> dead link was mended. In Week 16, the logo at the top was given a clearer
> name for screen readers.
>
> **We did not change your words.** Not one. We only changed how things look and
> how they work.
>
> **The new site is ready for you to look at.** Click the red picture below.
>
> **In Week 8 we ran a full accessibility audit of the draft: every page, on a
> phone and on a desktop, in light mode and in dark mode.** No failures. We
> then wrote a description of every picture in the content system, all 96, and
> made the site read them. Two small faults were fixed the same day. Three
> things you asked for were built: Grant Opportunities is back in the site map,
> content can now be marked "archived", and both reports come in an edition an
> AI assistant can check. The exact details are in a new report linked from
> the work diary.
>
>
> **In Weeks 19 and 20 we tested the draft again, against the newest
> accessibility rules.** Closer tests, on very narrow screens and with only a
> keyboard, found seven faults the scanning tools miss. One tool also
> questioned the logo at the foot of every page. All eight are fixed.
>
> **IDS's ADA workbook is filled in against the draft.** IDS asked every unit to
> label each of its web pages Active, Archive or Remove ahead of the April 2027
> federal accessibility deadline. Checking the draft page by page turned up four
> more fixes, all made and re-checked, and one question for IDS: the newsletter
> sign-up page. Constant Contact hosts it for ICJIA Communications. It is not
> accessible, and only Communications, working with Constant Contact, can fix
> it. Every note IDS wrote in the workbook now has an answer, and three 2023
> pages are archived.
>
> **Everything i2i needs to do is on one page now, soonest first:
> [What i2i Needs to Do](https://i2i-docs.netlify.app/i2i-content-checklist.html).** Two answers are needed this week: is everyone on Meet the Team still with i2i, and two phone numbers.
>
> **We need writing from you — that is the whole ask.** New announcements (the
> last one is nearly 3 years old, and the Announcements section is out of view
> until there is a new one). Graduation photos and write-ups from past
> cohorts. A few sentences about each of the 43 partner organisations. Section
> 6 marks which items move Google and which are only cosmetic.
>
> **Everything in this report is presentation — and presentation is now done.**
> Google's tool scores the site 100 out of 100 for search. **Careful with that
> number:** it only checks that nothing is blocking Google — a title, a
> description, working links. It never looks at whether there is anything on
> the page worth finding. Perfect sign over the door; the shelves are a
> separate question.
>
> **Only new writing will move the numbers now.** Over the last year more
> people arrived at i2i.illinois.gov, read no more pages than before, and left
> sooner. That is a content problem, and no redesign fixes it. Section 8 shows
> the figures.
>
> **That is the whole report in 30 seconds.** The rest is detail, if you want it.

## What actually brings people to the site

[Picture: What actually brings people to the site. Logos, colours, layout and code now score 100 out of 100 — Google's own score, and the top of the scale. That work is finished and nothing is left to win there; a new logo or a new colour will not bring one extra visitor. It was worth doing because it is the law and it works on a phone, but it does not bring visitors. What the site says: one news post from 2023, and not a single write-up of who any of the 43 cohort partners are. That work is not started and nobody is assigned to it. It is the only thing left that moves search results, and it is the hard half — slower than code, it cannot be automated, and only i2i can write it. The question is not what the site should look like. It is who writes the words, and when they start.] (the picture links to #why-only-new-content-will-move-the-numbers-with-your-visitor-figures)

**Click the picture** for the visitor numbers behind it, in section 8.

---

## Before anything else: there are two websites

Right now there are **two** i2i websites. **Click either one to open it.**

| The one people see now | The one we are working on |
|:---:|:---:|
| [Picture: The live website, i2i.illinois.gov. This is what the public sees today. It looks the same: only three small fixes have reached it. Click to open it in a new tab.] (the picture links to https://i2i.illinois.gov) | [Picture: The draft, v3--i2i.netlify.app. This is the one this report is about. Only people with the link can see it. Click to open it in a new tab.] (the picture links to https://v3--i2i.netlify.app) |

**The live i2i website looks the same.** Only three small fixes have reached it, two in
Week 8 and one in Week 16, and it will not be replaced until you say so. The new one sits at its own address. Nothing links to it, so only people with
the link find it.

Think of it as a **draft**, like a draft of a letter: you read it, you tell us
what is wrong, and we fix it — and nobody else sees any of that.

When you are happy with it, we make it the live website, in a single step at the
end, and only when you say the word.

> **Every link in this report opens the draft, not the live site.** Each one has
> a small red **draft** tag so you can tell at a glance. To see the live site,
> use the left-hand picture above, or go to
> [i2i.illinois.gov](https://i2i.illinois.gov).

> **The most important thing to know about this report.**
> We did not change any of your content. Every word, every heading, every list
> is exactly what the annotations asked for. Where we adjusted something, it
> was **never** a decision about what the website should say. It was always to
> meet a rule the website has to meet — accessibility law, working properly on
> a phone, or Google's quality standards. Section 4 explains each one.

[Picture: Open the draft website at https://v3--i2i.netlify.app. Click this picture to open it. This is the draft, not the live site — i2i.illinois.gov looks the same and the public still sees the old site.] (the picture links to https://v3--i2i.netlify.app)

> **Lost your copy of the annotations?**
> [Download the i2i Website Annotations document](https://i2i-docs.netlify.app/i2i-v3-website-annotations.docx).
> It is the document this whole rebuild was built from, and every "the
> annotations asked for…" in this report points back to it.

**Or type it in yourself:** `https://v3--i2i.netlify.app` — note the **two**
dashes between "v3" and "i2i". This same box appears throughout the report, so
you never have to hunt back for the address.

---

## Contents

**You do not have to read all of this.** Here is what each part is for.

| Start here | Section | What it is | How long |
|---|---|---|---|
| ⭐ | [**What actually brings people to the site**](#what-actually-brings-people-to-the-site) | The one thing to take away. | **30 seconds** |
| ⭐ | [**Why only new content will move the numbers**](#why-only-new-content-will-move-the-numbers-with-your-visitor-figures) | The same thing, with your visitor figures behind it. | **5 minutes** |
| ⭐ | [**What we still need from you**](#what-we-still-need-from-you) | The list of things only i2i can supply. | **3 minutes** |
| | [Where to look at the draft](#where-to-look-at-the-draft) | The address, and what is safe to click. | 1 minute |
| | [Work diary](#work-diary-newest-first) | Everything we did, week by week. **The record — skim it or skip it.** | long |
| | [What we built](#what-we-built-the-full-picture) | Page by page, what is on each one. | reference |
| | [Small changes, and why](#small-changes-we-made-and-why) | Where we did not follow the drawings exactly, and why. | reference |
| | [Why the drawings had to be rebuilt](#why-the-design-drawings-had-to-be-rebuilt-rather-than-used) | One technical story worth knowing for next time. | reference |
| | [How we checked everything](#how-we-made-sure-everything-works) | The test results. | 1 minute |

**The three starred sections are the whole report.** Under ten minutes. Everything
else is there so nothing is hidden, not because you have to read it.

---

## 1. Where to look at the draft

[Picture: Open the draft website at https://v3--i2i.netlify.app. Click this picture to open it. This is the draft, not the live site — i2i.illinois.gov looks the same and the public still sees the old site.] (the picture links to https://v3--i2i.netlify.app)

> ### [https://v3--i2i.netlify.app](https://v3--i2i.netlify.app)
>
> Click either the picture or the address above to open the **draft**. (If you
> are typing it by hand instead, note the **two** dashes between "v3" and
> "i2i".) This is not i2i.illinois.gov, which is unchanged.

Click around it exactly as you would the real site — follow links, try the
search, open the menus. **Nothing you do there can affect the live website**,
so there is nothing you can break.

You are welcome to try the contact form. **While this is still a draft, form
messages go to a test mailbox instead of to i2i staff**, so nobody gets
bothered by test messages. There is a note above each form reminding you of
this. We switch it over to real staff when the site goes live.

---

## 2. Work diary — newest first

**Read this report before? Start here.** Each block covers one week. The newest
week is at the top. So you can see what is new since last time.

Nothing below changed your words. See section 4.

**Page names in this report are links.** They open that page on the draft.

[Picture: The draft website is at https://v3--i2i.netlify.app — click to open it. This is the draft, not the live i2i site.] (the picture links to https://v3--i2i.netlify.app)

### Week 20 · December 13–19, 2026

**Two more accessibility checks of the draft: four faults found, and all four fixed. The tools that build the draft were brought up to date, and a safety notice about one of them was dealt with on both sites.**

#### Checked

| What we checked | What we found |
|---|---|
| **The draft against the newest accessibility rules (WCAG 2.2, level AA), a second time** | **The four fixes from Week 19 hold. Two new faults turned up, and both are fixed below.** This round added keyboard tests at phone size and with the page zoomed to twice its size. The scanning tool, axe-core, was run 148 times on all 37 pages and found 0 violations. |
| **The whole draft again, after its tools were updated** | **Two more faults, both fixed below.** Then every check was run once more, on all 37 pages. axe-core found 0 violations in 148 runs. Pa11y found 0 errors in 74. Lighthouse scored every page 100 for accessibility. Wherever the keyboard stops, you can see where you are. Pa11y still asks whether the logos are meant to be skipped by screen readers. They are, because the name is already there. |
| **Our own tests** | **They work.** We ran them on the draft as it was before December, and they found every fault we already knew about. |

#### Refined

| What we did | Why it matters | Where that leaves it |
|---|---|---|
| **The software that builds the draft was updated.** The main tool is called Astro. It moved up one full version, from 6 to 7. Node, the program it runs on, was updated with it. | Old tools stop getting safety fixes. Doing this now, on the draft, means launch day does not have to carry it. | Done. All 38 pages of the draft were built the old way and the new way and compared. The words and the layout match. Only some spaces between words differ. |
| **The list of approved scripts was renewed.** Scripts are the small pieces of code that run the menu, the photo gallery and the forms. The site only runs scripts on its approved list. | The new tool writes those scripts a little differently. With the old list, the pages would have loaded, but the menu and the forms would have stopped working properly. | Done. 34 pages were opened in a browser on a test copy of the draft, and no script was blocked. |

#### Fixed

| What was wrong | What we did | Where that leaves it |
|---|---|---|
| **On a phone, the menu stayed open when you moved past it with a keyboard.** On 12 pages, the next thing you reached was hidden under the menu. The Escape key did not close it. | The menu now closes when you move past it, or when you press Escape. | Checked on all 37 pages. Tapping the menu works as it did before. |
| **A long web address was cut off on [Grant Opportunities](https://v3--i2i.netlify.app/grant-opportunities/).** It happened on a narrow screen, for readers who set wider spacing between letters. | Long addresses now wrap onto a second line. | The whole address can be read. |
| **The website button on the eight spotlight pages had an outline too pale to see.** It shows when you reach the button with a keyboard. We had passed it by mistake in the first two tests. | The outline is now navy, like the one on the heading links. | Easy to see. |
| **One tool said the logo at the foot of every page had no description.** The link around it did have a name, so a screen reader could still read it. | The name is now on the logo itself. | The tool no longer reports it. |
| **A serious safety notice was published for Vite,** one of the tools used to build both sites. It affects the computer a developer works on, not the website visitors see. | Updated Vite on the draft and on the live site. | Both sites now use a safe version. Nothing changed for visitors. |

---

### Week 19 · December 6–12, 2026

**The draft was tested against the newest accessibility rules. Four faults that scanning tools miss were found, and all four are fixed.**

#### Checked

| What we checked | What we found |
|---|---|
| **All 37 pages of the draft against the newest accessibility rules (WCAG 2.2, level AA)** | **The scanning tool found nothing. Closer tests found four faults, all fixed below.** axe-core was run 148 times, on phone and desktop, in light and dark mode: 0 violations. We then ran tests that scanners do not. We moved through every page with the Tab key, 629 stops in all. We also tried very narrow screens, pages zoomed to twice their size, and wider text spacing. |
| **The same tests after the fixes** | **All four pass.** axe-core found 0 violations in 64 runs on the pages that changed. All 316 unit checks pass. |

#### Refined

| What we did | Why it matters | Where that leaves it |
|---|---|---|
| **The steps under Application Process, on [Program Overview](https://v3--i2i.netlify.app/program-overview/), now have numbers in orange circles.** The Program Structure card has a softer colour along its edge. | The steps are easier to follow at a glance. | Done. The words are the same. |

#### Fixed

| What was wrong | What we did | Where that leaves it |
|---|---|---|
| **On a very narrow screen, the [search page](https://v3--i2i.netlify.app/search/) buttons ran off the edge.** Search was cut off and Clear could not be seen. | The buttons now drop below the search box when there is no room beside it. | Both buttons can be seen and used. |
| **On a very narrow screen, the "Next photo" button was cut off** on the Archive page and five spotlight pages. | The two photo buttons now sit one above the other when space is tight. | Both buttons can be seen in full. |
| **Some links did not show clearly when reached with a keyboard.** An orange outline marks the link you are on. On white it was too pale to see well. This affected nine links on eight spotlight pages. | The outline is now navy. | Easy to see. |
| **The edge of the search box was too pale.** | It is now a darker grey, the same as the boxes on the forms. | Easy to see. |

#### Small things still to improve

None of these breaks the rules we test against.

- On a very narrow screen, the pictures on the Resources cards lose a sliver at
  the right edge. The words and links are not affected.
- The left and right arrow keys change the gallery photo from anywhere on the
  page while a gallery is in view.
- On a desktop, the Escape key does not close the menu's drop-down lists.

*Weeks 17 and 18: no changes were made to the draft.*

---

### Week 16 · November 15–21, 2026

**One small fix from the draft was made on the live site too.**

#### Fixed

| What was wrong | What we did | Where that leaves it |
|---|---|---|
| **On the live site, a screen reader could call the logo at the top "Unlabeled graphic".** It happened on every page. | The link around the logo now says where it goes: "Institute 2 Innovate, home page". | Fixed on the live site. It looks the same. |

*Weeks 11 to 15: no changes were made to the draft.*

---

### Week 10 · October 4–10, 2026

**The way a screen reader announces the logos was put right.**

#### Fixed

| What was wrong | What we did | Where that leaves it |
|---|---|---|
| **A screen reader called some logos "Unlabeled graphic".** A screen reader is a program that reads a page aloud for people who cannot see it. The logos did have descriptions. But the Chrome browser ignores very short words and the word "logo", so "i2i Logo" counted as no description at all. An automatic run of one screen reader, NVDA, found it. | The link around a logo now says where it goes, such as "Institute 2 Innovate, home page". Where the name is already printed beside a logo, the logo is skipped, so the name is not read twice. The director's portrait is now described as "Portrait of Delrice Adams". | Done on the draft. The top logo was fixed on the live site in Week 16. A person has not yet tested the site with a screen reader. That is still to come. |

*Week 9: no changes were made to the draft.*

---

### Week 8 · September 20–26, 2026

**A full accessibility audit of the draft: every page, on phone and desktop, in light and dark mode. No failures. A description written for every picture. Two faults fixed, every question a second checking engine raised answered in the site's code, and three requests from i2i built the same day, the content-system switch included. Then IDS's ADA classification workbook, checked against the draft page by page: four more fixes, and one question for IDS about the newsletter sign-up page. Then every note IDS wrote in the workbook answered, three 2023 pages archived, and a last check of all 37 pages with all three tools: no failures. Last, the empty Announcements section taken out of view until there is news to post, and the workbook checked once more before it went back.**

#### Checked

| What we checked | What we found |
|---|---|
| **Accessibility, with two independent tools, on all 35 pages** | **No failures.** Google's Lighthouse scored every page 100 out of 100 for accessibility, on a phone and on a desktop. The industry-standard accessibility engine, axe-core, was run 210 times — every page, phone and desktop, light mode and dark mode — and found 0 violations. Where a tool could not decide on its own (mostly text over a coloured background), we checked each one individually. One of those checks found a real problem. It is fixed below. |
| **The same checks again with the official tools, not ours** | **Same answer.** Our checking tools are our own, so we also ran the two industry tools underneath them — Google's Lighthouse and Deque's axe-core — directly: downloaded fresh from their public registry, run in the copy of Chrome on the audit computer, with no tool of ours in between. Every page, phone and desktop, light and dark. axe-core: 140 runs, 0 violations, identical to ours in every run. Lighthouse: 140 runs; accessibility, best practice and findability scored 100 in every one; 129 runs matched our scores exactly, and 11 differed only in the speed score, by 1 or 2 points, which is normal movement for a timing measurement. The audit report shows the two side by side, page by page, and explains how anyone can repeat either without our tools. |
| **A second accessibility engine, made by different people** | **One fault found, and fixed.** Both of the tools above rest on the same accessibility engine, axe-core, so we also ran a second engine that shares no code with it: HTML_CodeSniffer, through Pa11y. Every page, phone and desktop, light and dark: 140 runs. It found one error, on one page, that axe-core has no rule for: the search box had no Search button, which leaves a keyboard user with no sure way to run a search. Fixed below. It also raised 2,884 warnings and 10,220 notices. Neither is a failure. A warning is the engine saying "a person should look at this", because it cannot decide by machine, and it says it again on every page the same pattern appears on. A notice is a reminder that a rule applies, raised on every page whatever is on it. We traced all 2,884 warnings to ten patterns in the site's code and changed every one, with no change to how any page looks. Run again on the live draft after the changes: 0 errors and 0 warnings on all 37 pages. The notices remain, as they do on any site: for scale, the same engine run on the W3C's own accessibility page prints 116 of them and 16 warnings, and on the page of the company that makes axe-core, 261 and 28. The assessment lists which of our other checks covers each. |
| **Colour contrast, four ways** | **No text is hard to read anywhere.** Two rule engines in all four modes, a pixel-sampling checker on every page (957 pieces of text measured), and 70 full-page screenshots — every page, phone and desktop — reviewed one by one. The one thing a tool flagged, the white letters in the PARLOR circles, was the tool misreading the page background; the letters are white on navy. |
| **Every picture on the site** | **All 164 pictures on the site have a text description for screen readers.** None is blank: the home-page logo used to be, because the site's name sits right beside it, and now says "i2i logo". But the *words* were the site's own guesses, and the content system's picture library — 96 images — had no descriptions at all. That is fixed below. |
| **Skip links** | **Present and working on every page.** A skip link is the first thing a keyboard user reaches. It jumps past the menu to the content. Every page has one, it appears when reached, and it works. |
| **Dark mode** | **Turning dark mode on changes nothing.** The draft has no dark colour scheme, on purpose, so it looks the same either way. Every page was captured in both modes and compared picture to picture: identical, all 70 pairs. |
| **Speed, best practice and findability** | **100 out of 100** for best practice and findability on every page, phone and desktop. Speed is 100 on every desktop page and 97–100 on every phone page. |
| **All the automatic checks, again** | **All passing.** After the last of the changes below, the checks were run again in full: 316 unit checks and 256 browser checks pass. (16 more test the two documentation websites and only run when pointed at them.) |
| **IDS's ADA website-classification workbook** | **Filled in against the draft.** IDS asked every unit to label each of its web pages Active (stays, and must meet the accessibility rules), Archive (kept for the record, marked as archived) or Remove, ahead of the April 2027 federal deadline. The draft's 37 pages were checked one by one: 34 stay as they are, and 3 from 2023 were proposed for the archive; they were archived later in the week. The live site is marked as replaced by the draft at launch. Four more things turned up, none of which a checking tool reports; all four are fixed below. |
| **The two forms, checked step by step** | **They pass every checking tool, and most of the step-by-step checks.** Every box has a label. Tab moves through them in order. Sending an empty form sends nothing and moves you to the first empty box. We found four things to improve in how the forms report mistakes. One was a message that pointed the wrong way. Another said an email was wrong without saying why. All four are fixed below. |
| **The newsletter sign-up page** | **Not accessible, and it is not ours to fix.** The Newsletter link opens a sign-up page that Constant Contact hosts. Our first check reached the wrong page. Constant Contact shows checking tools a "Just a moment" security page instead of the form, and it was that page that refreshes on a timer. Checked again in an ordinary browser, the form fails on its own. Its three boxes have no labels a screen reader can use. Its language code is wrong. Its Sign Up button is hard to read, and it limits zoom on phones. ICJIA Communications runs the page, so only Communications, working with Constant Contact, can fix it. Whether it counts under the federal rule is a question for IDS's Content Governance Meeting. |
| **Every page again, with all three tools** | **No failures.** Late in the week, all 37 pages were checked again, on a phone and a desktop, in light and dark mode. axe-core found no problems in 176 runs. Pa11y found no errors or warnings in 152. Lighthouse scored every page 100 for accessibility. All 167 pictures have a description, and every page's skip links work. The six pages we changed after that were checked again with all three tools: no failures. |
| **IDS's workbook, read the way a hard critic would** | **Every rule met, and our own notes tightened.** We read the whole workbook again, looking for mistakes the way a strict reviewer would, and checked each claim on the draft. Every cell follows IDS's rules. Some of our notes said too much or were out of date, so we fixed them. IDS's own notes now stay word for word, with our answer under each one. |
| **IDS's workbook, checked once more before it went back** | **Seven small slips found and corrected.** Every claim in the workbook was checked again, from scratch, against the draft: every page with all three accessibility tools, on a phone and a desktop, before and after Announcements was taken out of view (no failures), every date and visitor figure, the newsletter page and the live site. Seven details were off, such as a date one day early and a link's wording, and all seven are corrected. The visitor figures now say plainly that they come from the live site, since the draft is not live yet. |

#### Fixed

| What was wrong | How we fixed it | Where that leaves it |
|---|---|---|
| **Every picture in the content system was undescribed.** The library holds 96 images. Not one had its "alternative text" filled in — the words a screen reader speaks in place of the picture. So the site made them up: a name for a headshot, "photo 3 of 7" for a gallery photograph. | We looked at all 96 and wrote a description for each, into the content system, where it belongs. Then we changed the site to *read* that field everywhere it shows a picture, and checked every page: the 57 library pictures in use all carry their description. | One place to write a description, and every page uses it. Staff can improve any of them in the content system; the site picks up the change on its next build. The audit report lists all 96, word for word. |
| **The search box had no Search button.** Results appear as you type, so nobody had noticed, but a form with no button leaves a keyboard or switch user with no sure way to run a search. | A Search button was added. It runs the same search and stays on the page. | The second engine now reports no errors on any page. |
| **A manager's checker said the footer links were unreadable.** The Siteimprove browser extension reported the four links in the footer — Illinois Criminal Justice Information Authority, Privacy, Contact, Newsletter — at a contrast of 1.51 to 1, as if they were the browser's standard blue on dark blue. In every browser they are white on dark blue, 14 to 1, and every other checker agreed. | We ran Siteimprove's own engine ourselves, page by page, and traced it: that engine throws away a whole block of styling if it contains one modern CSS rule the site's styling toolkit uses, and then guesses the standard blue. We changed the build so that rule sits in a block of its own, which browsers treat exactly the same. The footer colour is also now stated in the plainest possible CSS. | Siteimprove's engine now reports 0 contrast failures on every page. Nothing on the site looks different. This is written up in the assessment so a manager running that checker knows what happened. |
| **The second engine had 2,884 questions.** Not failures, but each one a place where it could not measure by machine and had to ask a person: colours written inside the page markup, menu items sitting in a floating panel, hidden headings, groups of links not marked as lists, text over decorative gradients, a header pinned to the screen, bold lines that looked like headings, a notice above the page title, a blank picture description. | We changed the ten patterns behind them, so the engine can measure instead of ask. Nothing on any page looks different; every changed page was captured on phone and desktop and compared with the morning's pictures. | Run again on the live draft: 0 errors and 0 warnings on all 37 pages. The industry engine, axe-core, still finds 0 failures. Every change is listed in the assessment, with the reason axe-core had never raised it. |
| **One link could only be told apart by its colour.** On the [Overview](https://v3--i2i.netlify.app/program-overview/) page, the "Next: The PARLOR Process" link was dark blue in a near-black sentence, with no underline. Someone who cannot see that colour difference had no way to know it was a link. The tools flagged it as "needs review". Measuring the two colours from the page's own values confirmed it. | The link is underlined. | It meets the rule, and the tools no longer flag it. |
| **Gallery photographs were sent at full camera size.** The large photograph in each gallery was the original upload. One, on the [CHM Bible Theatre Productions](https://v3--i2i.netlify.app/spotlights/chm-bible-theatre-productions/) spotlight, was 2.6 MB, on a phone screen a tenth of its width. It did not hurt the scores, because it loads after the page, but it costs every phone visitor data and time. | Every gallery photograph is now capped at a size that looks identical on any screen the site serves. | That page downloads about a quarter of what it did. |
| **The Contact page said "Contact Us" twice.** The decorative photograph at the top of the [Contact](https://v3--i2i.netlify.app/contact/) page was described as "Contact Us", and the heading under it says the same. | The photograph now carries its own description from the content system: three wooden blocks printed with a phone, an envelope and an @ sign. | One heading, and a picture with its own description. |
| **A grey silhouette was described as a person.** Andrea Gatewood has no photograph in the content system, so her page shows a placeholder. It was described as her name. | It now says there is no photograph yet. | An honest description. A photograph is on the list in section 6. |
| **Stray spaces in names.** A few organisation and staff names in the content system end with a space, and it leaked into browser tab titles and picture descriptions. | Names are tidied as they come in. | Clean titles and descriptions. |
| **The draft was counted as the live site.** Both carried the same visitor counter, so every visit to the draft — ours, and yours while reviewing it — was added to i2i.illinois.gov's numbers. The new health check found it. | The draft no longer loads the counter. Only the live site does, and the finished site will too. | The live site's numbers are its own again from Week 8 on. The health check marks the two months it affected. |
| **The Resources menu's code called it a different kind of menu.** It was marked up as the kind of menu you work with the arrow keys, but the arrow keys did nothing. Checking tools do not test for this; the workbook review did. | It is now a plain list of links, which is what a website's menu is. | Nothing looks different. The code now says what the menu really is. |
| **Notices meant for you would have gone live.** The red "content needed" panels and the "Logo needed" squares on the Cohorts page are requests to i2i, shown on the draft. Nothing stopped them reaching the live site at launch — including the one on Announcements that argues about search rankings. | They now appear on the draft only. On the live site, an organisation without a logo gets a plain white square. | You still see every request on the draft. The public will not. |
| **Archived items did not say when they were archived.** IDS's own definition of an archive asks for a dated notice. | Every archived item now shows the date it was archived: at its old address, on its card in any list, and on the Archive page. | In use: three 2023 items were archived later in the week. |
| **The photo galleries were hard to use with a keyboard.** It took 12 presses of the Tab key to get past the graduation photos. The arrow keys changed the photo but left the keyboard focus behind. Our first fix leaned on the arrow keys and a short key guide. It did not work in use: the Tab key starts from wherever you are, often the top of the page. | Each gallery first got **Previous photo** and **Next photo** buttons. Those still needed the Tab key. So now the left and right arrow keys change the photo as soon as a gallery is on the screen, with no Tab needed. The buttons stay, for a mouse or a finger. The page's code says which photo is showing and what it shows, for screen readers. On those pages, the Tab key reaches the contents box first. | One Tab stop per gallery, and the skip links still come first. It looks almost the same for mouse users. |
| **The forms were unclear about mistakes.** A message said the missing boxes were "below" when they were above it. A mistyped email was called "empty". The form raised seven warnings at once. A fixed box still said it was wrong. A Clear button could wipe the whole form with one press. | The message now names each box to check. A wrong email says what a right one looks like. It now raises one short summary. A box stops saying it is wrong as soon as it is right. The Clear button is gone. | Both forms. Every checking tool still finds no failures. |
| **Nothing linked to the Archive page.** | The footer linked to it as soon as anything was archived, and the menu's "Cohort Graduations" opened the list of graduations rather than the 2023 page, so archiving that page would leave the menu working. | Changed later in the week: the Archive page is not linked at all now, and archived pages are offered by email instead (see below). The Cohort Graduations link is gone until a new graduation is published. |
| **Long biographies were cut off on phones.** The box that held each biography had a fixed height, so the end of eight of the eleven did not show. | The box no longer has a fixed height. | Every biography shows in full, on any screen. |
| **Meet the Team was squeezed into three narrow columns.** | One column on a narrow screen, two on a wider one. | Easy to read on a phone and a desktop. |
| **Search results were poorly built in the code.** They were not a list, each one was named by its whole card, and every key press repeated them. | Results are now a list. Each result is named by its title, and only the number of results goes in the status message. The search box no longer takes the keyboard when the page opens, so the skip links come first there too. A search typed before the page is ready is still answered. | Checked by automated tests. No screen-reader test has been done yet. |
| **The "page not found" page was a dead end.** | It now offers three ways on: Home, Search and Contact. | No one is left stuck. |
| **The Privacy page's first heading was not its title.** A checking tool flagged it. | The title now comes first. | The tool no longer flags it. |
| **An old address broke on the live site.** Dr. Michelle Martinez's page was renamed in the content system, which the live site shares. Her old address then showed "page not found" there for a few hours. | Her old address now forwards to the new one, on the live site and the draft. | No saved link to her page breaks. |
| **A dead link on the CHM Bible Theatre spotlight.** It went to the group's old website, which no longer exists. | It now goes to the group's current website. | The live site has the fix too. |
| **The news notice counted an archived post.** | It now says the section has no current posts. | The notice shows on the draft only. |
| **The menu pointed at an empty news section.** The only post on [Announcements](https://v3--i2i.netlify.app/announcements/), from December 2023, was archived, yet the menu and the Resources page still sent visitors there. | Announcements is out of the Resources menu and off the Resources page, and it is left out of the site map, search engines and site search. The page itself still opens at its address. The search page no longer offers announcements or graduations, which it cannot find now. | It comes back, into the menu and everywhere else, at the next site build after a new post is published. No change to the site's code is needed. |

#### Built at your request

| What you asked for | What we did | Where that leaves it |
|---|---|---|
| **Grant Opportunities back in the site map.** A manager checked the site map and found the page missing. It was: the rebuild had folded it into Training & Technical Assistance and forwarded the old address there. | The page is back at its old address, built from its entry in the content system. The forwarding is removed, its card is back on the Resources page, and it is in the site map and in site search. The combined copy on Training & Technical Assistance stays as it was. | In the site map. Both pages carry the same grant text, which is how the live site has it today. |
| **An "archived" switch for every kind of content.** | Every kind of content — pages, announcements, spotlights, graduations, team members, cohorts — gets an *archived* switch, off by default. Switched on, the item's old address and its card in any list show "This content is archived" with a link, and the item appears in full on a new Archive page: an "Archived" tag, the title, the pictures and text, a divider, and a contents list of every archived title so a reader can still find it by name. Search results for an archived item opened the archive, the footer linked to it once anything was archived, and every archived item shows the date it was archived. | **Live, end to end.** The switch was added to the content system the same afternoon, to every kind of content, and every existing item was set to "not archived". One small job for whoever keeps the content system is in section 6. Changed later in the week: archived pages are now offered by email, and the Archive page is left out of links, the site map and search (below). |
| **A caption under every photo — built, then switched off at your request.** Every picture on the site can carry its description underneath, in words: the gallery photo (not the thumbnails), the headshots, the logos, the card pictures, the Contact photo and pictures inside articles. The words come from the content system's *caption* field when someone has written one, otherwise the picture's alt text. | Built and checked on every page, then hidden the same afternoon when you asked for the captions to come off for now. Nothing in the content system was removed: the caption field and every alt text are exactly as they were. | Off. One setting in the site's code turns the captions back on for every picture; the alt text, which is what screen readers use, is unaffected either way. |
| **Reports an AI assistant can check.** | Both reports now come as plain-text editions that anyone can paste into Claude, ChatGPT or any other assistant and ask it to check the claims. The audit also comes as data. The web pages are wider on large screens. | Linked below and from every report. |
| **Three 2023 pages archived.** IDS's workbook proposed it. | The "i2i Team Growth" post, the 2023 graduation and the list of graduations are archived. Each old address now says so, with the date. It says how to ask for the page by email, in an accessible format if needed. The Archive page is not linked, and it is left out of the site map, search engines and site search. | Done, and checked on the draft. |
| **An "Archived" label that explains itself.** | Point to it, tap it or move to it with the Tab key, and a short note says what archived means and how to ask for the page. | It opens with a mouse, a keyboard or a finger. In the code, the note is tied to the label for screen readers. No screen-reader test has been done yet. |

#### Also new

| What | What we did | Where that leaves it |
|---|---|---|
| **One place to read all three reports, with no password.** | A documentation portal on the draft site, at [v3--i2i.netlify.app/docs/v3](https://v3--i2i.netlify.app/docs/v3/): this progress report, the accessibility assessment and the July health check as cards, each opening on a dark, easy-to-scan page with big section tiles, and the Word version and the AI-ready edition one click away. It is public, asks search engines not to list it, and can never appear on the live site. | Open it any time. It now holds five documents, the two checklists and the September health check included. Each card shows when its document was last updated. |
| **An accessibility assessment that is quicker to read.** | Every results table now opens with a Result column: a green ✅ Pass wherever a page scored 100 or had no violations, and the exact shortfall where it did not. "Phone" became "Mobile", Lighthouse's own word, and a note at the top names the three industry-standard tools used and says why testing by hand is still recommended. On the web pages, pointing at an icon shows what it means, and a count that fell to zero shows "→ ✅ 0" in green. Words like "today" now give the date. | The findings are unchanged; only how they read. |
| **This report's own address now opens all the reports.** | [i2i-docs.netlify.app](https://i2i-docs.netlify.app) used to open on this report. It now opens the portal above: all the reports, still behind its password. Links saved before still work: each one lands on the same page inside the portal. | Nothing to change. Old links and emails keep working. |

#### New report

| What | Where |
|---|---|
| **What i2i needs to do, on one page.** Every decision, word and picture only i2i can supply, soonest first: the answers IDS's workbook still needs, what the launch needs, and what will bring people to the site. | [What i2i Needs to Do](https://i2i-docs.netlify.app/i2i-content-checklist.html), also as a [Word document](https://i2i-docs.netlify.app/i2i-content-checklist.docx) and a [plain-text edition for an AI assistant](https://i2i-docs.netlify.app/i2i-content-checklist.llm.md). |
| **Every step to launch, on one page.** What must happen when the draft becomes the live site, in order, from switching the forms to i2i staff to the last check. | [Merge Checklist](https://i2i-docs.netlify.app/MERGE-CHECKLIST.html), also as a [Word document](https://i2i-docs.netlify.app/MERGE-CHECKLIST.docx) and a [plain-text edition for an AI assistant](https://i2i-docs.netlify.app/MERGE-CHECKLIST.llm.md). |
| **The full audit, page by page.** Every score, every run and the time of each. What each tool is, in plain English. Colour contrast on every page in every mode. The skip-link check. Every picture in the content system with its description and proof it shows on the page. How to get a second opinion. | [The IDS Accessibility Assessment](https://i2i-docs.netlify.app/IDS-accessibility-assessment-i2i-v3draft.html), also as a [Word document](https://i2i-docs.netlify.app/IDS-accessibility-assessment-i2i-v3draft.docx), a [plain-text edition for an AI assistant](https://i2i-docs.netlify.app/IDS-accessibility-assessment-i2i-v3draft.llm.md), and a [screenshot gallery](https://i2i-docs.netlify.app/IDS-accessibility-assessment-i2i-v3draft-screens.html). This report's own plain-text edition is [here](https://i2i-docs.netlify.app/i2i-v3-progress-report-v1.1.llm.md). |
| **A new health check of the live site.** The July numbers measured again: how many people visit, how many leave at once, which pages lose them, speed and accessibility. What changed since July. Where each step of July's plan stands. | [The Website Health Check](https://i2i-docs.netlify.app/i2i-website-health-check.html), also as a [Word document](https://i2i-docs.netlify.app/i2i-website-health-check.docx), a [plain-text edition for an AI assistant](https://i2i-docs.netlify.app/i2i-website-health-check.llm.md) and [the numbers](https://i2i-docs.netlify.app/i2i-website-health-check.json). |

*Weeks 4 to 7: no changes were made to the draft.*

---

### Week 3 · August 16–22, 2026

**A full check of the draft before it goes to you, a second safety review, and one fault found and fixed.**

#### Checked

| What we checked | What we found |
|---|---|
| **Everything, again, from the top** | **All passing.** Every automatic check was run again: **399** in all, covering every page, both forms, the search, and the report site itself. The accessibility scan of all 35 pages found no problems. Text spacing passes on all 35. Google's Lighthouse scores, taken on the draft itself, are 100 for accessibility, best practice and findability on every page we tried, and 99–100 for speed. |
| **Every address on the live site, opened on the draft** | **Nothing breaks.** We took the full list of pages on i2i.illinois.gov and opened each one on the draft. All 35 open. The one retired page, Grant Opportunities, forwards to its new home as intended. So no link anyone has saved or shared will stop working when the draft goes live. |
| **A second safety review, by a fresh pair of eyes** | **Nothing to fix in the new work.** A second reviewer went over everything again, without being told what the first one found. Every part that handles what a visitor types — both forms and the search — and every part that keeps private things private. We also checked the live systems directly. The store of form messages cannot be read by the public. The report site turns away anyone without the password. And the draft on the web is exactly what the code produces, byte for byte. One precaution was added to the forms, and two earlier notes were corrected — both under "Fixed" below. The verdict is unchanged. |
| **The draft's two forms, under real conditions** | **Working.** On the draft itself, not a test copy: an empty form is refused with the red notice, every missing box is named, and nothing is sent. The form's code runs under the site's own safety rules. |
| **The software building blocks the site is made from** | **22 security notices, none of which affect visitors.** Like any software, the libraries a site is built from get security notices from time to time. We read the full list. Every one concerns code that runs while the site is being built or tested — never in a visitor's browser, because the finished site is plain pages with no program running behind them. Two of the main blocks, and a few smaller ones, are still due an update before launch. That is routine, and it is now on our list of jobs. It should not wait. |
| **Every link on the site** | **One partner's website has gone.** Every link between our own pages works. Of the links out to other websites, one no longer answers: www.chmbt.org, the old website of CHM Bible Theatre Productions, linked from the text of its spotlight page. (The page's button goes to the group's newer website.) The address has lapsed; our link is not at fault. It was fixed in Week 8. |
| **The content system's picture library** | **All public, all already on the site.** The library of pictures behind the site can be listed by anyone, which is normal for this kind of system. We checked all 98 files in it. Every one is either a picture already on the site or a public document. Worth knowing for the future: anything uploaded there is public from the moment it is uploaded, published or not. |

#### Fixed

| What was wrong | How we fixed it | Where that leaves it |
|---|---|---|
| **Pressing Enter in the search box wiped the results.** Type a word, watch the results appear, press Enter — and the page reloaded with an empty box. **This is how the live site behaves today.** The fault came across to the draft unchanged. | **A safety rule was doing its job, on the wrong target.** The site tells the browser to run only code it has approved. The one line that told the search box to ignore Enter was written in an older style that rule does not approve, so the browser ignored the line instead. Our test copy does not apply the rule, which is why every test passed while the real site was broken. The line now lives with the approved code. | Enter leaves the results where they are. Two new checks stop it coming back. One refuses to build the site if a line of that older style appears anywhere. The other presses Enter under the real safety rule. We confirmed that second check fails on the old page. |
| **The forms had no safety net if their code ever failed to run.** If a browser had ever refused the form's code, it would have fallen back to the browser's own way of sending a form. That way would have put the typed details — name, phone number and message included — into the web address itself. Nothing had gone wrong. The gap was found by the safety review. | One word added to each form, so the fallback sends nothing anywhere. | The forms work exactly as before, and the fallback can no longer expose anything. |
| **Three short descriptions were treated as code, not words.** The short summary on each team member's card and page, and on each announcement card, was handed to the browser as formatting rather than as plain text. Harmless with the summaries as written, and the first safety review judged it safe. The second review showed a summary *could* be written to misbehave, so that first call was wrong. | They are now shown as plain words, which is all they ever were. | One fewer place where writing from the content system is treated as anything but writing. |

#### Refined

| What changed | Why |
|---|---|
| **A second layer of protection, even though nothing was wrong** | **Good safety does not rest on one guard alone.** The site already refuses to run any code it has not approved. That is the main guard, and it was working. We added a second guard behind it. The site's pages are built partly from writing kept in a separate store that staff can edit. Before that writing appears on a page, it is now cleaned of anything that could misbehave. So even if the first guard were ever weakened, this one still stands. It is a backup layer, nothing more. |
| **Every week label in this report now shows its dates** | **So you can tell how fresh the report is at a glance.** Each block of the diary covers one week of work. The label now shows the dates that week covers. Work is still listed by the week, never by the day. |
| **The list of jobs before launch, corrected** | One job on that list — removing the developer's temporary copy of test emails — was already done, and the list still showed it. Section 6 now shows the two that remain, plus the building-block update above. |
---

### Week 2 · August 9–15, 2026

**The menu, the forms, and the information search engines read.**

#### Built

| What changed | Why |
|---|---|
| **[The PARLOR Process](https://v3--i2i.netlify.app/program-approach/) added to the Resources menu** | **Nothing on the site linked to it.** The page was finished. The only way to reach it was to already know its web address. It now appears in the Resources menu on a computer and in the menu on a phone. |
| **Every form field now shows a red star, and a line at the top says "All fields are required."** | Both forms already refused to send until everything was filled in, but nothing on screen said so. Now it does. |
| **A written record of every message sent** | **So we can prove a message left the visitor's computer.** Someone tells us "I filled in the form and never heard back." Until now we had no way to check whether the message ever left their computer. Every submission now writes a short note in the browser's own log saying whether it went, where it went, and how long it took. It is invisible to visitors and appears on both the draft and the finished site. |
| **This report now has its own web address**, updated automatically | **One link that is always the current copy.** Rather than us emailing you a new file each time, the report lives at **[i2i-docs.netlify.app](https://i2i-docs.netlify.app)** and refreshes itself whenever we finish a piece of work. There is only ever one copy. That address always shows it. So a link you save or send on cannot go out of date. And nobody has to ask which version they are holding. It is kept separate from the i2i site itself, so nothing internal can appear on the public website by accident. |

#### Refined

| What changed | Why |
|---|---|
| **The PARLOR numbered circles now sit centred on their orange line** | They were about a finger's width to the left of the line running through them. |
| **The blocked-form message now explains itself** | **It used to read like a real failure.** Press Submit with a box still empty, and you used to get the same message as a real failure. "Your message could not be submitted, try again in a few minutes." That sends people away, when the fix is right there on the screen. Now it says the form has not been sent yet. And it points at the boxes that still need an answer. |
| **Six pages given proper descriptions** | **They just repeated the page's own name.** The short grey line under a page's name in a Google result is called the description. Six of ours simply repeated the page's name — the [Resources](https://v3--i2i.netlify.app/resources/) page was described as "i2i Resources", which tells a searcher nothing. All six now describe what is actually on the page. |
| **Every page name in Google results now ends in "i2i"** | So a result is recognisably yours without the reader having to study the web address. |
| **Names in site search now match the pages they open** | Searching the site returned a result called "Special Announcements" that opened a page titled "Announcements". Five entries had drifted out of step like this. |
| **The Executive Director's quotation now carries her photograph, and takes up a quarter of the space** | **A stock photo of a building said nothing about i2i.** It said nothing about her either. It is now her own photograph, taken from the ICJIA Violence Prevention site so it is consistent with how she appears elsewhere. The old arrangement also stretched a tall picture down one side. That forced two lines of quotation to fill the height of a full page of text. The photograph now sits within the quotation and the words wrap around it, as they do on that other ICJIA site. |
| **A red notice on the [Announcements](https://v3--i2i.netlify.app/announcements/) page asks for new posts** | **Stale news drags down every page on the site.** This one is about search ranking, not looks. The newest post there is **2 years and 8 months old**, and it is the only post on the page. Search engines watch a news page closely. A news page that has not changed in years reads to them as a site nobody is looking after — and they lower **every** page on the site for it, not just that one. The notice states the real age, worked out fresh each time the site is built. So it cannot go out of date, and it goes away at the next site build after anything new is posted. Short posts count: a cohort milestone, a training date, a graduation. **You asked for "over 3 years" — the true figure is 2 years and 8 months, so that is what it says.** A number anyone can check has to be right, on a notice whose whole point is that search engines are watching. |
| **The two website pictures are now buttons — click either one** | **They were pictures you could not click.** The picture showing the live site next to the draft was only a picture. You still had to find the address yourself. Click the left one to open the live i2i website. Click the right one to open the draft. Both open in a new tab, so this report stays put. |
| **The whole report was rewritten in plainer English** | **A sentence read twice is a sentence not read.** The writing had grown dense, with long sentences joined by dashes and semicolons that had to be read twice — and for a reader who says they have no time, a sentence read twice is a sentence not read at all. It is now written in plain, connected sentences, with nothing left out: the same facts are there, in clearer words. There is also a new **30-second summary** at the very top, six short lines covering the whole report for anyone who reads no further. A check keeps every rebuild readable, and stops it publishing if the writing gets dense again. |
| **The report now says, up front and in a picture, that these links go to a draft — not the live i2i website** | **The draft looks finished, so people took it for the live site.** Every link in this report opens the work-in-progress site. Someone clicking one had no way to tell they were not on the real i2i website. They might fairly have concluded the live site had already changed. A picture at the very top now shows the two websites side by side and says which is which. Every link in the report carries a small red **draft** tag. And the pictures of the address are labelled **DRAFT — NOT LIVE**. The report also says plainly what happens next. Nothing you do in the draft touches the live site. When you say the draft is right, it becomes the live site. |
| **All the red notices now run the full width of the screen, edge to edge** | **Boxed in, they read as ordinary panels.** Held in a box the width of the text, they still looked like an ordinary panel. Anything that looks like part of the page gets skimmed past. They now stretch corner to corner in red, which nothing else on the site does. The words inside stay the same width as the rest of the page. So a line of text never runs the whole way across a wide monitor. There is one exception. The note inside the Cohort III panel stays in its box. A stripe bursting out of a panel looks like a fault, not like emphasis. |
| **The warning on the [Contact](https://v3--i2i.netlify.app/contact/) page moved above the photograph** | **It sat a full screen down, on a phone.** It sat below the large picture at the top of that page. On a phone that put it more than a full screen down. And the form it warns about is the very last thing on the page. Someone could read the entire page and never learn that messages were not reaching staff. It is now the first thing under the menu: 90 pixels from the top instead of 1,009. Measured, not estimated. |
| **The dark line dividing the two halves of the [home page](https://v3--i2i.netlify.app) is now a hairline** | **It read as a black bar cutting the page in two.** It was a solid two-pixel navy rule. Now one pixel, and a much lighter tint of the same navy. The two sections are already different colours, so the line only needs to whisper. |
| **The "test mode" warning on both forms is now the same red notice, at the top of the page** | **Amber looked like the design, not like a warning.** Both the [Contact](https://v3--i2i.netlify.app/contact/) and [Community Spotlight](https://v3--i2i.netlify.app/spotlight-submission/) forms send to a test mailbox while this is a draft. Both said so. But they said it in a soft amber panel, in the site’s own colours, just above the form. It looked like part of the form. It is now the same red notice used on the Cohorts page. So all these warnings look alike, and none of them look like the finished site. On the Contact page it also moved to the very top. The form is the last thing on a long page. Someone who never scrolls that far is exactly the person who needs to know. |
| **The most important behaviours are now written down in plain English, and checked automatically** | **Plain-English statements, each with a test behind it.** Three things the site must always do are now written as short, plain statements. One set is for site search. "Look up a person's name, find their page." One is for the two email forms. "A message that got through is never called a failure." One is for how this report is published. Each statement has an automatic check behind it. One more check watches the rest. If somebody writes a new statement and forgets the test, the build stops. So the statements cannot quietly go out of date. The publishing checks run on the real report site, not a copy. Here is why. The problem that prompted them was a missing safety setting on the front page. It only showed up once the page was live. Before that, it looked fine. The statement that matters most is that the internal working notes kept alongside this report, which include two staff email addresses, are never published. That is now checked after every deployment instead of by remembering to look. |
| **The email forms in particular are now described in the same plain English, and one of those descriptions is designed to fail** | **Sixteen statements. One is built to fail at launch.** They cover both forms — [Contact](https://v3--i2i.netlify.app/contact/) and [Community Spotlight](https://v3--i2i.netlify.app/spotlight-submission/). A finished message reaches staff and is filed. A half-filled one is never sent, and the form says which boxes are empty. If a message reaches staff but the filing fails, we do not call it a failure. And if a send does fail, your words stay on the screen. One statement is built to **fail the day the site goes live**. Right now, messages go to a test mailbox, not to staff. The check says so. When we flip the switch for launch, that check breaks. Someone has to fix it. So the site cannot go live with messages still going to a test inbox. |
| **The search engine was updated, and two ways a password could have leaked were closed** | **Four versions behind, and two ways a key could leak.** The part that powers site search was four versions out of date. It is now on the current release. That release fixes how matches are highlighted. We chose **not** to take the newest version. It is a test version. Its one new feature is something this site does not use. A test version is not worth the risk on a state website. We also found a gap in how the site's private keys are kept secret. The rule that hid that file only matched one exact file name. So an ordinary backup copy of it could have been made public by mistake. The rule now covers every version of that name. Nothing ever leaked — we checked the whole history of the project to be sure. |
| **The "content still needed" notices are now red, and sit at the very top of the section they refer to** | **They looked like part of the finished page.** On the [Cohorts](https://v3--i2i.netlify.app/cohorts/) page we show a panel listing what is still missing — logos, website links, an unconfirmed roster. It was styled like the rest of the site, in the same navy and orange, sitting below the introduction. That made it look like a permanent part of the page, not a note about work still to do. It was easy to scroll straight past. Both notices are now red. Nothing else on the site is red. And each one comes **before** the thing it warns about. A warning that a list may be wrong is no use after you have read the list. They are only ever visible while the content is missing, and each goes away at the next site build after the content arrives. |
| **Those notices now say plainly that it is content that is needed, not building work** | **"Not finished" blamed the wrong people.** They used to be headed "this section is not finished", which was misleading. **The pages are built and working.** What is missing is material only i2i can provide. Logos. A confirmed roster. Website addresses. No amount of work on our side produces those. Each notice is now headed "Content needed", and names i2i as the source. So nobody reads a missing logo as a job we left half done. One notice really *is* ours to clear — the "test mode" warning on the forms. That one is still labelled a site build item. So the difference shows at a glance. |

#### One thing worth flagging

We were checking whether the Community Spotlight email address had been
switched on. We sent a test message to the address itself, instead of to the
test mailbox. **Andrea Gatewood and Webster Vital each got one stray email** in Week 2. The
subject was "i2i Community Spotlight Submission". It held one line of technical
text. It is not a real submission and
needs no reply — our apologies for the confusion if it caused any. The check
did confirm the address is working correctly, which was the one remaining
unknown before the site can go live.

#### Fixed

| What was wrong | How we fixed it | Where that leaves it |
|---|---|---|
| **The home page's name in a Google result was the single word "Home."** The most valuable line of text on the whole site named neither i2i nor what it does. | **The most valuable line of text on the site.** Replaced with "Institute 2 Innovate (i2i) — Illinois Capacity Building", which is short enough that Google will not cut it off. | Anyone finding i2i through a search now sees what the site is before they click. |
| **Site search was only reading a hand-typed list of keywords for eleven pages, not the pages themselves.** You spotted this: searching for "Delrice" did not find the Executive Director's quotation on the [Overview](https://v3--i2i.netlify.app/program-overview/) page. | **All 43 cohort organisations were unfindable by name.** Search worked from a short description and a few keywords, typed in by hand for each page. So it could only find a page by words somebody had remembered to add. **None of the 43 cohort organisations were findable by name.** Neither was the list of capacity-building services. The site now reads the finished pages themselves and indexes every word on them, automatically, each time it is built. | Searching "Bella Ease", "Kidz Express", "Delrice" or anything else written on any page now finds it, and nobody has to maintain a keyword list again. The red "content needed" notices are left out on purpose. They cannot turn up as search results. And they cannot skew what a page looks to be about. |
| **A stray piece of formatting code was being shown to Google.** | **Asterisks were showing in her Google description.** Found while cleaning up the search index. Dr. Tasha Williams's biography begins with her name marked up for bold — written as `**Dr. Tasha Williams**`. That marking should turn into bold text before anyone sees it. In three places it did not. On the [Meet the Team](https://v3--i2i.netlify.app/biographies/) card. On her own page. And — the one that matters — in the short line Google and Facebook show when her page is shared. Anyone searching for her saw the stars. | We fixed it for every biography, announcement, cohort and spotlight at once. Not just this one entry. The same thing would happen to any future summary written that way. A check now fails the build if formatting code ever reaches one of those descriptions again. |
| **Search was returning pages that did not contain the word you searched for.** You spotted this one as well — two of the three results for "Delrice" showed no sign of her name. | **Two odd results — only one was a real fault.** Two different things, and only one was a fault. One result really did have her name in it, deep in the page. The card just never showed that part. Cards always showed a fixed one-line description instead of the words that matched. It was a correct result that looked like a mistake. The third result was a real fault. The search tool had been set to accept very loose matches. That was harmless when it only read short descriptions. It is far too loose now that it reads whole pages. Searching "graduation" was returning 31 of the site's 35 pages. | Result cards now show the sentence the word was found in, with the word highlighted, so you can always see why a result is there. And the matching was tightened: "graduation" now returns 5 pages, all of which genuinely mention it. We kept the allowance for typing mistakes. "Graduaton" and "parlour" still find the right page. There are now tests for each of those. So nobody can tighten it further and quietly lose that. |
| **Even where the words were in the search index, search could not reach them.** | **It gave up about 500 letters into a page.** The search tool only looked near the start of each page. So anything further down was invisible, even a perfect match. This setting came over from the old site. | Corrected, so where a word sits on a page no longer decides whether the page can be found. A hit in a page's title still ranks above one buried in the text, which is the behaviour that setting was meant to give. |
| **The PARLOR page could not be found by searching the site.** Typing "PARLOR" into the site's own search returned nothing at all — on a website with a page entirely about PARLOR. | **On a site with a page all about PARLOR.** Site search works from a list of pages that has to be kept up to date by hand. When the PARLOR content was moved onto its own page, nobody added it to that list. We added it, along with two other pages in the same position. | Searching "PARLOR" now finds it. An automatic check now fails if any page is left off that list again. |
| **"Grant Opportunities" still turned up in site search**, even though that page was merged into Training & Technical Assistance and no longer exists. | **Clicking it sent people somewhere else.** That is confusing, right after you picked that result on purpose. We removed it from the search list. | The old page still forwards correctly for anyone with a bookmark; it just no longer advertises itself as a destination. |
| **The guide we publish for AI assistants pointed at a page that does not exist.** | **It listed a page this site never had.** Search engines and AI tools read a plain-text file listing the site's main pages. Ours still listed an old "Email i2i" page from the previous version of the site, and used names for four other pages that had since changed. | Rewritten to match the site as it now stands, including Training & Technical Assistance, which had been missing from it entirely. A check now confirms every address in that file leads to a real page. |
| **A security setting would have silently switched both forms off** the moment anyone edited the code behind them. | **Both forms dead, with the page looking perfect.** The site tells the browser exactly which pieces of code it is allowed to run, identified by a kind of fingerprint. Editing that code changes the fingerprint, the browser refuses to run it, and both forms stop working — while the page still looks perfectly normal. It happened during Week 2's work. | Fingerprint updated, and a check now compares it against the real code on every run, so this can never reach the public site unnoticed. |
| **The accessibility checker was reporting a clean bill of health without checking anything.** | **It checked nothing, then printed a perfect score.** This is the worrying one. The tool that scans every page for problems was not running at all. But it did not say so. It finished by printing "0 total violations." That reads exactly like a perfect score. It had been broken by a single wrong setting in how it saves its findings. | Repaired, and it now audits all 35 pages for real: **0 problems found**. We also changed it so a page it cannot check counts as a failure, not a pass. Counting it as a pass is what let this hide. |
| **Photographs of one organisation had extra blank spaces in its name**, which pushed its Google result past the length Google displays and got it cut off mid-word. | Extra spaces at the end of a name are invisible to whoever typed them. The site now trims them automatically. | Nobody has to notice them again. |
| **A second check turned out to be measuring nothing** — the same fault as the accessibility checker above, found by looking for it. | **It measured an empty folder and passed every time.** A check guards against the site's styling file growing bloated over time. Months ago we changed where that file is kept, for speed. The check was still looking in the old place. It found an empty folder. It reported a size of zero. Zero is under the limit, so it passed every time. | It now measures the real figure: 66 KB against an 80 KB limit. That is healthy. But it is a good deal closer than the "58 KB" the check had been claiming. It has also been changed so that measuring nothing counts as a failure, not a pass. |

---

### Week 1 · August 2–8, 2026

**The new look, every page rebuilt, and both forms working.**

#### Built

| What changed | Why |
|---|---|
| **The whole new look** | The three colours from the annotations, the dark blue banners, and the white boxes that break up long text. |
| **Home page rebuilt** | New opening panel and the four-box Directory. |
| **Overview page rebuilt** | Split into "Behind the Founding of i2i" and "i2i Overview", with everything in readable boxes. |
| **The PARLOR Process given its own page** | Renamed from "Program Approach" as requested. |
| **Grant Opportunities merged into Training & Technical Assistance** | As the annotations suggested. Old links forward automatically, so nothing anyone has bookmarked breaks. |
| **The i2i Cohorts rebuilt as drop-down panels** | Four panels as described. Where a logo is missing, the space says so plainly. |
| **Spotlight, Announcement and Graduation pages restyled** | These were still in the old design. They now match the rest of the site. |
| **Two working forms added** | Contact, and Community Spotlight. Messages are both saved and emailed, so nothing is lost. |
| **Menu wording updated** | "Special Announcements" to Announcements, and the two cohort items renamed. |

#### Refined

| What changed | Why |
|---|---|
| **Training & Technical Assistance reworked to match the drawing properly** | The first version had the right words but the wrong shape. It is now the two mirrored boxes the annotations show, with the large buttons and their web addresses printed underneath. |
| **Home page separation improved** | **The two halves ran together.** The top panel and the Directory below it were nearly the same shade, so a thick line was doing all the work of separating them. They are now different enough that the line could be made thin and subtle. |
| **Logo sharpened** | The logo was being enlarged past its natural size and looked ragged. Replaced with a much larger, cleaner version. |
| **Search results improved** | Results now appear as neat boxes, and your search words are highlighted in yellow within each result. |
| **Breadcrumb trail and "Page last updated" removed** | Both at your request. The date read as neglect on pages that were simply current. |
| **Design drawings saved into the project** | The annotation drawings are now stored alongside the website files so they cannot be lost. |

#### Fixed

Each of these was already broken before we started. The middle column says what
we actually did about it, in plain terms.

| What was wrong | How we fixed it | Where that leaves it |
|---|---|---|
| **Text sat on top of other text on spotlight pages.** Any organisation with a long name had its motto printed across its own title, making both unreadable. | **Long names collided with their own motto.** The old design pulled the motto upwards by a fixed amount, measured for a short name. We removed that fixed nudge and let the page space things out on its own, so it works for a name of any length. | Fixed for every organisation, short name or long. We added an automatic check so it cannot come back unnoticed. |
| **Staff photographs looked blurry.** | **The site was stretching a thumbnail.** The website was picking the smallest saved copy of each photo. That copy is about the size of a postage stamp. It was then stretched to fill a much bigger space. We told it to pick a larger saved copy instead. | Faces are now sharp. This affected the current live website too, so it is an improvement on both. |
| **Some staff photographs did not appear at all on the draft.** | **A safety rule blocked the placeholder image.** When a staff member has no photo, the site shows a generic placeholder. That placeholder was being fetched from the live website's address. The draft site is not allowed to do that, for safety reasons. We pointed it at its own copy instead. | Placeholders appear correctly. A check now scans every page for this kind of mistake before anything is published. |
| **Search results had no styling at all** — just plain text on a white page. | **Designed, but never applied.** Results are drawn as you type, and the styling was never getting to them. We changed how the styling is applied so that it does. | Results now appear as proper boxes, with your search words highlighted. |
| **Photo galleries made pages slow.** The Graduation page took about a second and a half longer than it needed to. | **Every photo loaded at once, at full size.** The large gallery photograph was being downloaded before anything else, even though it sits near the bottom where nobody sees it straight away. We told the page to fetch it only when the reader scrolls near it. | That page now loads in the normal amount of time, and its Google speed score went from 95 to a perfect 100. |
| **Three pages had no main heading behind the scenes.** Visitors could see a title, but the page did not declare one in the way screen readers and Google expect. | We gave each page a properly declared main heading. | The heading is now declared the way screen readers and Google expect. A check now confirms every page has exactly one. |
| **The automatic checking system had stopped working entirely**, so nothing had been tested for some time. | It was still calling for a tool the project stopped using a while ago. We pointed it at the current one. | Checks run again — and they are what caught several of the problems above. |

---

## 3. What we built (the full picture)

### The new look

The annotations asked us to swap the bright orange background for a softer one,
with coloured headings and boxes, and to break up the long walls of text. That
is what we have done.

Every page now starts with a **dark blue banner** carrying the page title, with
an orange line beneath it. Underneath, the content sits in **white boxes** on a
soft cream background, instead of running on as one long block of writing. It
is much easier to read, and much easier to skim.

We used exactly the three colours the annotations asked for: the orange, the
dark blue, and the pale yellow.

**One thing worth knowing about the orange.** It looks wonderful as a
background. But orange writing on a white page is too pale for many people to read. That
includes anyone with low vision, and anyone reading outdoors on a phone. So we use orange for backgrounds, lines and borders, and
dark blue for the actual words. We also built in a safety net. If anyone tries to put orange writing on white
in future, the site will refuse to publish until it is fixed.

### What changed on each page

**[Home page](https://v3--i2i.netlify.app/).** A new opening panel with the i2i logo, "INSTITUTE to INNOVATE",
and the "Capacity. Equity. Grassroots. Community." line. Below it is the
**Directory** — four boxes leading to Overview & History, The i2i Cohorts,
Resources, and Contact Us, each with a small picture and its own button.

**[Overview](https://v3--i2i.netlify.app/program-overview/).** Broken into readable boxes and split into two clearly named
parts. "Program History" is now **"Behind the Founding of i2i"** and "Program
Overview" is now **"i2i Overview"**, both as requested. The page now includes
the "What exactly is capacity building?" panel. The quotation from Director
Adams. The two-phase programme. The "How do I know if I qualify?" checklist.
And the five steps to apply.

**[The PARLOR Process](https://v3--i2i.netlify.app/program-approach/).** Now has a page of its own, renamed from "Program
Approach" as requested. The six steps run down an orange line, one under the
other, matching the version in the annotations.

**[Training & Technical Assistance](https://v3--i2i.netlify.app/training-and-technical-assistance/).** Combined with Grant Opportunities into a
single page, as suggested. It is laid out to match the drawing in the
annotations: two boxes that mirror each other, each with a large button and its
web address printed underneath. Since Week 8,
[Grant Opportunities](https://v3--i2i.netlify.app/grant-opportunities/) has its
own page again, at its old address, because a manager asked for it to stay in
the site map; the combined copy here stays as it was.

**[The i2i Cohorts](https://v3--i2i.netlify.app/cohorts/).** Rebuilt as the four drop-down panels the annotations
describe — Cohort I (Inaugural), Cohort II, Cohort III, and Cohort IV (Coming
Soon). Click a panel and it opens. Cohort I shows all nine organisations with
their logos. **Cohorts II and III list every organisation by name, but where we
do not have a logo yet, the space says "Logo needed" in plain sight.** There is
also a summary at the top of the page counting exactly what is missing. More on
this in section 6.

**[Spotlights](https://v3--i2i.netlify.app/spotlights/), [Announcements](https://v3--i2i.netlify.app/announcements/) and
[Graduations](https://v3--i2i.netlify.app/graduations/).** These now match the rest of the site, with
the same dark blue banner and white boxes. Spotlight pages show the
organisation's logo in a white circle and a clear button through to their own
website. Since Week 8 the 2023 graduation and the list of graduations are
archived, and Announcements is out of view until there is a new post.

**[Search](https://v3--i2i.netlify.app/search/).** Results now appear as neat boxes, and **the words you searched for
are highlighted in yellow** so you can spot them at a glance.

**Menu wording.** Updated as you asked. "Special Announcements" is now
**Announcements**. "2023 Inaugural Cohort" is now **The i2i Cohorts**. "2023
i2i Graduation" is now **Cohort Graduations**. The web addresses all stay the
same. So nothing anyone has saved or linked to will break. Two of those links
are out of the menu for now: Cohort Graduations, because the only graduation
is archived, and Announcements, because its only post is. Each comes back, with
no change to the site's code, at the next site build after something new is
published.

### Two new forms

Until now the website had no contact form at all — just an email address to
click. It now has two working forms:

- A **[contact form](https://v3--i2i.netlify.app/contact/)** on the Contact page.
- A **[Community Spotlight form](https://v3--i2i.netlify.app/spotlight-submission/)**, so cohort partners can ask to be featured —
  exactly as the annotations suggested.

When somebody fills one in, two things happen. The message is **saved into the
system staff use to manage the site**. And it is **emailed to i2i staff** (on the draft, to a test mailbox until
launch). So there are two copies, and nothing is lost if an email goes astray.

### Problems we found and fixed along the way

While rebuilding, we came across a number of faults that were already there.
All are now fixed:

- **Overlapping text on spotlight pages.** Any organisation with a long name
  had its tagline printed on top of its title.
- **Blurry staff photographs.** The site had been using the smallest stored copy
  of each photo and stretching it to fit. It now uses a larger copy, so faces
  look sharp.
- **Search results had no styling.** The neat boxes had been designed, but a
  technical mix-up meant they never actually appeared.
- **Photo galleries made pages slow.** The large gallery photo was loading
  before anything else, making the Graduation page take about a second and a
  half longer than it needed to.
- **Three pages had no proper title behind the scenes**, which makes life harder
  for people using screen readers and for Google.
- **The automatic checking system had stopped working entirely**, so nothing had
  been tested for some time.
- **Pressing Enter in the search box wiped the results.** A one-line instruction
  was written in a style the site's own safety rule refuses, so the browser
  ignored it. Still the case on the live site today; fixed on the draft.

---

## 4. Small changes we made, and why

**None of these change your content.** Not one word of the website's wording
was altered by us. Every item below changes *how something looks*, never what it says. Each one
was needed because the design as drawn would have broken one of three rules
the site must follow:

| The rule | What it means | Why it is not optional |
|---|---|---|
| **Accessibility (WCAG AA)** | The website must be usable by people with visual, motor or cognitive disabilities. | Illinois state websites are legally required to meet this standard. |
| **Works on any screen** | The site must work on a phone, a tablet and a desktop. | More than half of visitors arrive on a phone. A design that only works on a big screen fails most of your audience. |
| **Google quality scores** | Google scores every site. It looks at speed, at ease of use, and at how well the site is built. | Poor scores push a site down in search results, so fewer people find it. See section 6. |

Here is each change, and which rule caused it. **We can reverse any of them if
you would rather — just say the word.**

### 1. The opening panel uses colour instead of the faded photograph

**Why:** the artwork in the [annotations](https://i2i-docs.netlify.app/i2i-v3-website-annotations.docx) exists only as one flattened picture
with the words baked into it. There is no separate copy of the photograph we
could use, and enlarging the flattened one would have made it blurry. We
recreated the warm background using colour instead.

**Effect on content:** none. It looks very close and loads faster. *If the
original photograph turns up, we can drop it in quickly.*

### 2. Words are real writing, not part of a picture

**Why:** in the drawings, the wording on the opening panel is part of an image.
Words trapped inside a picture cannot be read aloud to a blind visitor. Google
cannot find them. They cannot be translated. And they go blurry when the
picture shrinks on a phone. **This breaks all three rules at once.**

**Effect on content:** none — the words are identical. They are simply real
text now, so all four of those things work properly.

### 3. We used the straight version of the PARLOR diagram

**Why:** the [annotations](https://i2i-docs.netlify.app/i2i-v3-website-annotations.docx) offered two designs — a flowing S-shaped curve and a
straight stacked list. The curved one is drawn at a fixed shape. It **cannot shrink to fit a phone
screen**. Below about tablet width it either gets too small to read, or runs
off the side. The straight
version resizes cleanly.

**Effect on content:** none. All six PARLOR steps and their descriptions are
word for word as drawn.

### 4. The Grant Opportunities paragraphs stay left-aligned

**Why:** the drawing pushes that whole box to the right. We did that for the
heading, as drawn, but kept the paragraphs starting at the left. Right-aligned
text leaves a ragged edge down the left. The eye then loses its place at the
start of each line. That is a known reading problem, and a particular
barrier for readers with dyslexia.

**Effect on content:** none.

### 5. Missing cohort logos are shown as obvious gaps

**Why:** the drawing shows Cohorts II and III as empty white boxes. On a real
website that looks like a finished design rather than missing content, and a
visitor would simply think those organisations have no logo. So on the draft,
each one is marked clearly as "Logo needed", as a request to i2i. Since Week 8
the marks show on the draft only: on the live site, from launch, a missing logo
is a plain white square, as drawn.

**Effect on content:** none — every organisation name is exactly as listed. The
marks go away at the next site build after each logo arrives.

### 6. We removed the trail of links at the top of each page, and the "Page last updated" note

**Why:** both at your request.

**Effect on content:** the date stamp was doing harm. It said things like "3
years ago" on pages that were perfectly current. They simply had not needed
changing.

### 7. One wording difference we left for you to decide

The drawing lists the last capacity-building service as **"Strategic
Management"**. The current website says **"Strategic relationships"**. We kept
the current wording, because changing the published list of services i2i offers
is a decision for i2i, not for us. **This is the only wording difference
anywhere, and we did not resolve it on purpose.**

---

## 5. Why the design drawings had to be rebuilt rather than used

This one is worth explaining. It is a common mix-up, and an expensive one.
Knowing about it will save time on every future project.

### What we were given

Three design drawings arrived as **SVG files**. That was exactly the right
instinct: SVG is normally the best possible format to hand a developer.

### What an SVG is supposed to be

Think of an ordinary photograph as a **mosaic** — millions of tiny coloured
tiles. Blow it up and you see the tiles. It goes fuzzy.

An SVG is not a mosaic. It is a **list of instructions**. *"Draw a blue circle
here."* *"Put the words INSTITUTE TO INNOVATE across it, in this typeface."*
Because it is instructions and not tiles, the computer redraws it cleanly at
any
size — on a watch or on a billboard — and it never goes fuzzy. Better still,
the words inside stay **real words**, so a blind visitor's screen reader can
read them aloud, Google can find them, and they can be translated.

### What these particular files actually contained

When we opened them, the words had been **turned into shapes**. The letter "i"
was no longer the letter "i" — it was a drawing of the shape of an "i". To a
person looking at the screen it appears identical. To a computer it is
meaningless decoration.

We counted: across all three files there were **zero actual letters** and
several thousand individual shapes. The photographs inside had also been
embedded whole, mosaic and all — so the files carried the disadvantages of both
formats at once.

This is what design software does when someone chooses "convert text to
outlines" or "flatten" before exporting. It is a completely normal setting, and
it makes the file look right everywhere — which is exactly why nobody notices
it is a problem.

### Why that made them unusable as-is

| The problem | What it would have meant for i2i |
|---|---|
| The words are shapes, not words | Blind and low-vision visitors would hear nothing. This is the accessibility standard the state requires. |
| Google cannot read shapes | None of the wording on the home page would appear in search results. |
| Shapes cannot be translated | Anyone using a browser's translate feature would see nothing change. |
| The layout is fixed | The drawing is a fixed rectangle. It cannot rearrange itself for a phone screen, so it would either shrink to unreadable or run off the edge. |
| Enormous files | The three drawings together were **15 MB** — larger than the entire rest of the website. On a phone that is a slow, expensive download. |

### How we retooled them

We used the drawings the way an architect uses a sketch — **as a picture of the
intended result, not as the building material.**

For each one we read off the colours, the spacing, the type sizes and the
layout. Then we **rebuilt the page properly**, with real headings, real
paragraphs and real buttons. The result looks like the drawing. But every word is real text. The layout
rearranges itself for phones. And the whole page weighs a fraction of what the
drawing alone did.

We also converted the three drawings to ordinary picture files and stored them
with the project for reference. Here is the telling part. **The new pictures came out about a third the size
of the "vector" ones.** That proves these were never really working as vector
drawings.

### The lesson for next time

If you commission artwork again, two requests will save a great deal of work:

1. **"Please send the editable original, with the text still live."** Not
   flattened, not outlined.
2. **"Please treat the drawing as a description of the design, not as the final
   artwork."** Colours, sizes, spacing and arrangement are what a developer
   needs. The picture itself is almost never what ends up on the website.

Nothing was lost here — the designs were followed faithfully. It simply took
rebuilding rather than dropping the files straight in.

---

## 6. What we still need from you

This is the part that decides how quickly the rest can be finished. Everything
left is **content** — words and photographs that only i2i has.

**The same list, sorted by when each thing is needed, is its own page:
[What i2i Needs to Do](https://i2i-docs.netlify.app/i2i-content-checklist.html).**

**The graphical redesign is done.** It will not bring one more visitor. What is
below is the work that will. Each row is marked:

| Mark | Meaning |
|---|---|
| 🔍 **MOVES GOOGLE** | New words on the site. This is what search engines find and rank. |
| 🖼️ *looks only* | Makes a page look finished. **No effect on search whatsoever.** |

Most of what follows is easier to judge with the draft open beside you:

[Picture: The draft website is at https://v3--i2i.netlify.app — click to open it. This is the draft, not the live i2i site.] (the picture links to https://v3--i2i.netlify.app)

### The big one: who the 43 cohort partners actually are

**🔍 MOVES GOOGLE.** This is the single biggest opportunity on the site.

| What | How many | Does it move search? |
|---|---|---|
| Organisations listed across all cohorts | **43** | |
| **Short write-ups we have** | **0** | 🔍 **MOVES GOOGLE** |
| Logos we have | **9** — Cohort I only | 🖼️ *looks only* |
| Logos we still need | **34** | 🖼️ *looks only* |
| Website addresses we still need | **35** | 🖼️ *looks only* |

**Three or four sentences about each organisation** is what search engines can
use: who they are, where they work, what they do, why they joined i2i. That is
43 new ways for somebody to find i2i by searching an organisation's name.

The logos matter too — a page of blank squares looks unfinished to a human. But
a logo is a picture, and **a picture contains no words**. Google cannot read it
and will not send anybody to the page because of it.

Some organisations appear in more than one cohort. We only count them once, so
sending us one logo can fill two gaps.

The Cohorts page on the draft lists every single organisation by name
with its gap marked, so **you can use that page itself as the shopping list**.

> **One thing to check.** The Cohort III list in the [annotations](https://i2i-docs.netlify.app/i2i-v3-website-annotations.docx) runs
> alphabetically and stops at "One for One" — there is nothing from P to Z. That
> looks like the drawing was simply cut short, rather than the cohort really
> ending in the middle of the alphabet. **Could someone confirm the full Cohort
> III list against i2i's own records?** There is a note on the page flagging
> this.

### Everything else we are waiting on

| What | Does it move search? | What we need |
|---|---|---|
| **New announcements — the big one** | 🔍 **MOVES GOOGLE** | **The only post, from December 2023, has been archived, so there is no current news at all.** A news page that has not changed in years tells search engines nobody is looking after the site, and they mark **every** page down for it — not just that one. Short posts count. A cohort milestone, a training date, a graduation, a partner's good news. **Four a year would be enough to change this.** Until then the Announcements section is out of view; the first new post brings it back at the next site build. |
| **Graduation photographs and write-ups** | 🔍 **MOVES GOOGLE** | Cohorts 2 and 3: who graduated, what they did, what changed for them. Photographs and any video from the ceremonies. Each graduation is a page people can find by searching a cohort or an organisation's name. The one graduation page, from 2023, has been archived. |
| **Who the 43 cohort partners are** | 🔍 **MOVES GOOGLE** | Three or four sentences each. See above. |
| **Impact section** | 🔍 **MOVES GOOGLE** | Quotes and success stories from past cohort members, ideally with a sense of what they could do before i2i and after. Also any findings from the UIC Evaluation. The annotations put this well: *"Demonstrating impact matters in attracting future cohort members!!"* |
| **FAQ section** | 🔍 **MOVES GOOGLE** | The existing i2i FAQ sheet, plus updated figures for Cohorts 2 and 3. **Probably the quickest win — the document already exists.** Questions and answers are exactly what people type into a search box. |
| **2026 NOFO announcement** | 🔍 **MOVES GOOGLE** | The announcement itself and its timeline. |
| **Partner Spotlights** | 🔍 **MOVES GOOGLE** | The Free Lunch Academy Detention event, items from TA98's newsletter, and the Roseland Ceasefire Project event. |
| **Captions for the photographs (optional, currently off)** | 🔍 **MOVES GOOGLE** | The site can show a caption under every picture; the display is switched off for now at your request. If you want them, say so and they come back with one change. A caption typed into a picture's caption field in the content system will then replace the written description under that photo. |
| **Keep the "archived" switch in the content system's source code** | — | The switch was added on the running content system in Week 8. If that system is ever rebuilt from its source code, the change must be in there too, or the switch vanishes. A one-page note (`docs/v3/CMS-ARCHIVE-FIELD.md`) gives whoever keeps the system the exact lines. |
| **A photograph of Andrea Gatewood** | 🖼️ *looks only* | Her page shows a grey placeholder. Upload a photograph to the content system and attach it to her entry. |
| **Meet the Team** | 🔍 **MOVES GOOGLE** | Updated biographies, and a way to contact each team member. Individual staff pages already bring people to the site — three of them brought 105 visitors last year — so a fuller biography is a bigger door. Better photographs are 🖼️ *looks only*. |
| **A larger photograph of the Executive Director** | 🖼️ *looks only* | **The only copy anywhere is postage-stamp sized.** It sits beside her quotation on the [Overview](https://v3--i2i.netlify.app/program-overview/) page and looks perfectly sharp at that size, but cannot be made bigger without going blurry. If the original exists somewhere, we can show it larger. |
| **34 cohort logos** | 🖼️ *looks only* | Makes the Cohorts page look finished. No effect on search. |

### Four questions for you

1. **Who should receive Community Spotlight requests?** At the moment they go to
   the same people as general contact messages. If somebody else looks after
   that section, let us know and we will point them there.

2. **Should each cohort organisation get its own page?** The annotations offered
   a simpler option — just a link out to the organisation's own website — and
   that is what we built. Giving all 43 their own page would mean writing a
   mission, vision and impact summary for every one of them.

3. **Do the eight Cohort I spotlights stay, or go to the archive?** The 2023
   "i2i Team Growth" announcement and the 2023 graduation are archived now,
   with the Graduations page that lists it. The spotlights are still up. An
   archived page is offered by email on request; archiving is one switch per
   item in the content system.

4. **Is everyone on Meet the Team still with i2i?** IDS's workbook needs each
   biography confirmed as current. Anyone who has moved on can be archived or
   removed.

### Three small jobs before it goes live

These are ours, not yours. They are written down so nothing is forgotten:

1. Switch the forms from the test mailbox over to real i2i staff.
2. Delete the test messages created while checking the forms.
3. Update the software building blocks that have security notices against
   them (see the Week 3 diary). Routine, and none affects visitors, but a state
   website should not launch with notices outstanding.

*(Two other jobs are **done**. The email address behind the Community Spotlight
form is live and working. The developer's temporary copy of test emails has
been removed.)*

---

## 7. How we made sure everything works

We did not simply assume the new site was fine — every change was checked, and
the results are below.

| What we checked | Result |
|---|---|
| Automatic checks that catch broken pages | **318 unit checks: all passing,** run again in Week 20 after the last change. **Browser checks: 247 of 248 passed in Week 20.** The other one, about the photo gallery, passes only some of the time. It did the same before the Week 20 update |
| Accessibility rules for state websites | **No problems found** — all 35 pages, phone and desktop, light and dark mode, with two tools: 210 scans in Week 8; all 37 pages again late in Week 8: axe-core 176 scans, 0 violations, and Pa11y 152 scans, 0 errors and 0 warnings; and twice more at the end of Week 8, before and after Announcements was taken out of view: 74 axe-core scans, 74 Pa11y scans and 74 Lighthouse audits each time, with no failures. **Weeks 19 and 20:** closer tests against the newest rules, WCAG 2.2, found seven faults the scanners miss, and Pa11y found one more. All eight are fixed. After the last fix, axe-core found 0 violations in 148 runs, and Pa11y found 0 errors in 74 |
| Google Lighthouse — Accessibility | **100 out of 100** |
| Google Lighthouse — Speed on a phone | **97–100 out of 100** — all 35 pages, Week 8 |
| Google Lighthouse — Best practice | **100 out of 100** |
| Google Lighthouse — Findability (SEO) | **100 out of 100** |
| Links that lead nowhere | **None.** The one lapsed link, to a partner's old website, was mended in Week 8 |
| Every address from the live site, opened on the draft | **All 35 open.** Dr. Michelle Martinez's old address, from before her page was renamed in Week 8, forwards to the new one |
| Text spacing for readability | **Passing on all 35 pages** |
| Every picture has a text description | **All 166 on the site, and all 96 in the content system's library** — written and checked in Week 8 |
| Colour contrast | **No text hard to read** — measured four ways on all 35 pages in Week 8 |
| Skip links for keyboard users | **Present and working on all 37 pages** — checked again late in Week 8 |
| Testing with screen readers (JAWS, VoiceOver) | **Not done yet.** Every result in this table comes from automated tools. A hands-on test with screen readers is still to come. |
| Outside safety review of the new work | **Done twice, by independent reviewers. Nothing to fix in the new work.** |

**The full audit is its own document:** [The IDS Accessibility Assessment](https://i2i-docs.netlify.app/IDS-accessibility-assessment-i2i-v3draft.html), every page and every run, with the time of each — and a [plain-text edition](https://i2i-docs.netlify.app/IDS-accessibility-assessment-i2i-v3draft.llm.md) you can paste into an AI assistant to check.

**The site is also lighter than before.** The home page used to download a large
picture plus four photographs from elsewhere before it could finish loading. It
now downloads roughly **one seventieth** of that, and fetches nothing from
anywhere else. On a phone, on a slow connection, that is the difference people
actually feel.

---

## 8. **Why only new content will move the numbers** — with your visitor figures

**Lighthouse is Google's official website health check.** It is built into the
Chrome browser, it is free, and anyone can run it on any website in about
thirty seconds. It gives four scores out of 100:

| Score | What it measures |
|---|---|
| **Performance** | How quickly the page becomes usable, especially on a phone on a slow connection. |
| **Accessibility** | Whether people with disabilities can actually use the page. |
| **Best Practices** | Whether the site is built safely and correctly. |
| **SEO** | How easily Google can understand and list the page in search results. |

**Why this is not optional.** Google uses these same measurements to decide
where a site appears in search results, so a slow or inaccessible site is pushed
down the list and fewer people find i2i at all. For a state website there is a
second reason: the Accessibility score covers much the same ground as the rules
Illinois public bodies must follow, so a poor score is not just a marketing
problem.

It is also completely public: anyone — a journalist, an advocacy group, a
member of the public — can run Lighthouse on [i2i.illinois.gov](https://i2i.illinois.gov) and see the
scores. That is why we treat 100 as the target rather than a nice-to-have, and
every change in section 4 was made to protect these scores, not to change how
the site reads.

**The new site scores 97–100 across all four categories on a phone.**

### What your own visitor numbers say

This is not a theory. Here is what i2i.illinois.gov did over the twelve months
to August 2026, from the site's own visitor counter:

| Measure | Last 12 months |
|---|---|
| People who visited | **1,500** — up 10% |
| Pages they looked at | **4,900** — **almost no change** |
| Visits that ended after one page | **58%** — up 4 points |
| How long a visit lasted | **2m 11s** — **down 18%** |

Read those four lines together. **More people are arriving, and fewer of them
are staying.** They look at almost as many pages as last year despite there
being more of them, they leave sooner, and more of them leave without clicking
anything at all.

That is what a content problem looks like in numbers. Speed and code are not the cause. When the site moved to its new technology in May 2026 it became far faster, and visitors still did not stay longer. The one thing that stayed the same is that there was nothing new to read. The [September health check](https://i2i-docs.netlify.app/i2i-website-health-check.html) measures this cleanly.

**Some pages are worse than others.** "Leave rate" below means the share of
people who looked at that one page and then left the site entirely:

| Page | Leave rate | Visit length |
|---|---|---|
| Training & Technical Assistance | **92%** | 6 seconds |
| Grant Opportunities | **81%** | 1m 27s |
| Contact | **81%** | 27 seconds |
| Meet the Team | **73%** | 33 seconds |
| Program Overview | **66%** | 43 seconds |
| Resources | 45% | **5 seconds** |

Training & Technical Assistance loses **nine visitors in ten**, after six
seconds. They arrive, see how little is there, and go. Resources holds people
for five seconds. None of this is a design fault — those pages look fine. They
are simply thin.

### Where the visitors actually come from

If content did not matter, this next number would not look like this.

| How people found i2i last year | Visitors |
|---|---|
| **Google** | **532** |
| **Bing, Yahoo, DuckDuckGo** | **165** |
| Typed the address, or a saved link | 825 |
| Facebook | **17** |
| ChatGPT | 12 |

**Nearly half of all visitors arrived through a search engine** — about 700 of
1,500. That is the front door.

And here is the part that matters: **a search engine can only send somebody to a
page that exists.** It cannot send them to a page i2i has not written.

**Every page is a door.** Look at where people land:

| Page they arrived on | Visitors |
|---|---|
| Home page | 830 |
| Meet the Team | 149 |
| **Cornelius Davis's own page** | **41** |
| **Jim Blissitt III's own page** | **33** |
| **Dr Tasha Williams's own page** | **31** |

People search a person's name and land straight on that person's page. Those
three pages alone brought in 105 visitors who never went near the home page.
They existed, so Google could send people to them. (Jim Blissitt III's page has
since been taken off the site.)

**The 43 cohort organisations have no pages.** That is 43 doors that were never
built. Nobody can search "Bella Ease i2i" and arrive, because there is nothing
to arrive at.

### One thing about logos

Logos are frosting. A logo is a picture, and **a picture contains no words**.
Google cannot read it, cannot search it, and will not send anybody to a page
because of it. A page of 43 logos and nothing else ranks for nothing.

We ask for the logos because the page looks unfinished without them, and that
matters to a human visitor. **It does no work for search at all.**

What does work is a **paragraph about each organisation** — who they are, where
they are, what they do, why they joined i2i. Three or four sentences each. That
is a page Google can send somebody to when they search that organisation's name,
and it is 43 new doors instead of 43 pictures.

So the ask has two halves, and they are not the same size:

| The ask | What it does |
|---|---|
| **34 logos** | Makes the page look finished. **No effect on search.** |
| **43 short write-ups** | 43 new ways for people to find i2i. **This is the SEO.** |


Facebook, by comparison, sent **17 visitors in a year**, and 78% of them left
straight away. Social posts are not the lever. Pages are.

### The one page that proves the point

Now the number that matters most.

**Announcements — one post, from 2023 — holds visitors longer than any other
page on the site.** Visits that include it run about **4 minutes 27 seconds**.
The home page manages 3 minutes 7 seconds. Everything else is under two.

People want news from i2i. They read it when it is there. There is simply
almost none of it — one post, nearly three years old. On the draft, that post
is now archived, and Announcements is out of view until there is a new one.

That is the whole argument in one line. **The single most engaging thing on this
website is the thing that stopped being written almost 3 years ago.**

### "We score 100 for SEO. Doesn't that mean we are fine?"

No. And this is the single easiest thing to get wrong in this whole report, so
it is worth one minute.

**Think of a shop.** Lighthouse checks the shop's *sign*. Is there a name over
the door? Is the address listed correctly? Do the doors open? Are the lights on?
We scored 100, so yes — the sign is perfect. Anyone looking for the shop can
find it.

**Lighthouse never looks at the shelves.** It does not check whether there is
anything inside to buy, and it cannot tell a full shop from an empty one as long
as the sign is right.

Google's search ranking is almost entirely about the shelves.

| What Lighthouse SEO checks | What it never checks |
|---|---|
| Does the page have a title? | Is there much on the page? |
| Does it have a description? | Is any of it recent? |
| Can Google read the text? | Does it answer what people typed? |
| Do the links work? | Does anyone else link to it? |
| Is there a sitemap? | Is there a reason to come back? |

Everything in the left column is a **yes or no** that we can fix in code, and we
have fixed all of it. Everything in the right column is **words**, and no code
fixes any of it.

So the score means exactly this: **nothing is standing in Google's way any
more.** That is worth having. It is not the same as having something for Google
to send people to.

### What the SEO score does not measure — and why that matters most

Read that SEO score carefully, because it is the most useful number in this
report and the easiest one to misread.

**The site scores 100 out of 100 for SEO.** That sounds like the job is done. It
is not. Lighthouse's SEO score only checks whether Google *can read* the page:
does it have a title, a description, readable text, working links, a sitemap.
It is a check on plumbing.

**It says nothing about whether anyone will find the site.** Lighthouse does not
look at how much content there is, how fresh it is, whether it answers what
people are searching for, or whether other websites link to it. Those are the
things that decide where i2i actually appears in search results.

So the score has two meanings at once:

- **The technical side is finished.** 100 is the top. There is no more ranking
  to be gained from faster pages, cleaner code, better markup or a nicer design.
  We have taken that as far as it goes.
- **Everything left is content.** New pages. New posts. More words on the pages
  that are thin. That is the only lever still to pull, and it is not one we can
  pull for you.

This is worth saying plainly because it is easy to believe the opposite. A
redesign feels like progress, and it looks like progress. But **no amount of
design work will move i2i up in search results.** A single new announcement will
do more for findability than any visual change in this entire report.

### Who is going to write it

Everything in this report so far is presentation work — layout, colour, type,
code. It was necessary: the site had to meet accessibility law, work on a phone,
and stop losing marks with Google. It is done, and it is worth having.

**But it will not bring one extra visitor.** We have now taken the technical
side to 100 out of 100. There is nothing left to win there.

Writing is the harder half of this job, and the half nobody is assigned to. It
is slower than code, it cannot be automated, and it is the only work left that
changes the numbers above. A new colour on the home page costs a day and moves
nothing. Four short announcements a year would move all four of those measures.

So the real question is not what the site should look like. It is **who owns
the writing, and when do they start.** That is not a decision we can make for
i2i, and it is the one decision that determines whether any of this work pays
off.

That is why the red notices ask for content and not for approval of a layout.
The [Announcements](https://v3--i2i.netlify.app/announcements/) page has no
current post: its only one, nearly three years old, is archived, and the section
is out of view until there is news. The
[Cohorts](https://v3--i2i.netlify.app/cohorts/) page names 43 partner
organisations and says nothing about any of them. Each of those is a real, measurable loss of search traffic, and
each is fixed only by i2i supplying the material.


---

## Have a look for yourself

That is the end of the report. The best thing you can do next is open the draft and click around it. If
anything looks wrong, say so. It is far easier to change now than after the
site goes live.

[Picture: Open the draft website at https://v3--i2i.netlify.app. Click this picture to open it. This is the draft, not the live site — i2i.illinois.gov looks the same and the public still sees the old site.] (the picture links to https://v3--i2i.netlify.app)

---

## Change log

**Week 20 · December 13–19, 2026.** Tested the draft a second time against the
newest accessibility rules, then a third time after its tools were updated.
Found four faults and fixed all four: a phone menu that stayed open over the
page, a long web address that was cut off, a button outline too pale to see,
and a logo one tool could not read. Updated the software that builds the
draft, and renewed the list of scripts the site is allowed to run. Compared
all 38 pages before and after: the words and the layout match. Updated one
building tool, Vite, on both sites after a safety notice. Nothing changed for
visitors.

**Week 19 · December 6–12, 2026.** Tested all 37 pages against the newest
accessibility rules, with tests that scanning tools do not run. Found four
faults and fixed all four: buttons cut off on very narrow screens in two
places, an outline too pale to see, and a search box edge too pale to see.
Numbered the steps under Application Process.

**Week 16 · November 15–21, 2026.** Gave the logo at the top of the live site
a clear name for screen readers.

**Week 10 · October 4–10, 2026.** Changed how logos and the director's portrait
are announced, so a screen reader no longer says "Unlabeled graphic".

**Week 8 · September 20–26, 2026.** Ran a full accessibility audit of the
draft: every page, on a phone and on a desktop, in light and dark mode, with
two independent tools. No failures. Ran the same checks again with the official
tools and no tool of ours in between: same answer. Ran a second accessibility
engine made by different people: one fault found, the missing Search button,
fixed. Measured colour contrast four ways on every page. Every page has a working skip link. Wrote a description for all 96
pictures in the content system and made the site read them. Found and fixed
one link that could only be told apart by colour. Made the gallery photographs
a fraction of their size on phones. Stopped the Contact page saying "Contact
Us" twice. Tidied stray spaces in names. Put Grant
Opportunities back in the site map. Built an "archived" switch for every kind
of content, with an Archive page, and added the switch to the content system.
Traced every one of the second engine's 2,884 warnings to ten patterns in the
code and removed them all; run again, 0 errors and 0 warnings on every page.
Built a caption under every photo on the site, from the content system's
caption field or the picture's description, then switched the display off
at i2i's request; alt text unchanged.
Traced a Siteimprove contrast report on the footer links to a defect in that
checker's engine and changed the build so it reads the site's styling correctly.
Published the full audit as its own report, with a screenshot gallery, and
both reports in plain-text editions an AI assistant can check. Ran all the
automatic checks again. Added three items to section 6. Filled in IDS's ADA
workbook, answered every note in it, and read it again the way a hard critic
would. Archived three 2023 items, each old address offering the page by email.
Made the galleries work with the arrow keys alone. Showed long biographies in
full on phones, and put Meet the Team in one or two columns. Rebuilt the search
results as a proper list. Gave the "page not found" page
three ways on. Forwarded Dr. Michelle Martinez's old address on the live site.
Mended a dead link. Found that our first check of the newsletter page had
reached a security page, not the form, and checked the form again. Checked all
37 pages again with all three tools: no failures. Checked IDS's workbook once
more before it went back, and corrected seven small slips. Took the empty
Announcements section out of view until there is news, and checked all 37
pages with all three tools before and after that change: no failures.

**Week 3 · August 16–22, 2026.** Checked the whole draft again from the top
before it goes to you. All 399 automatic checks. The accessibility scan of all
35 pages. Google's scores, taken on the draft. Every link. And every address
from the live site, opened on the draft. Had the new work checked for safety problems
a second time, by a fresh reviewer: nothing to fix in the new work, and two
earlier notes corrected. Found and fixed one fault the live site has today:
pressing Enter in the search box wiped the results. Added a safety net to the
forms, and stopped three short descriptions being treated as code. Added a
second layer of protection that cleans the writing from our content store
before it appears on a page. Read the 22 security notices against the site's
building blocks: none affects visitors; the updates are on our list of jobs
before launch. Found one partner website that no longer exists. Every week
label in this report now shows the dates that week covers.

**Week 2 · August 9–15, 2026.** Added the PARLOR page to the menu and to
site search. Marked every form box as required. Added a written record of each
message sent. Fixed the home page's name in search results. Rewrote six page
descriptions. Repaired the guide we publish for AI assistants. Repaired the accessibility checker. It had been
reporting a clean result without checking anything. Then found a second check
with the same fault, and repaired that too. Made the "content still needed" notices red
and moved them to the top of their sections, including the "test mode" warning on both forms.
Replaced the stock building
photograph beside the Executive Director's quotation with her own photograph,
and made that block a quarter of its former height. Gave this report its own
self-updating web address, and added the draft's address as a picture you can
click, repeated throughout. Rebuilt site search. It now reads the pages themselves, instead of a hand-
typed keyword list. Results show the sentence that matched. And it no longer
returns pages that do not contain the word. Removed a stray piece of formatting code that was being shown to
Google in place of a biography's description. Updated the search component and
closed a gap that could have published a private key by accident. Wrote the
site's key behaviours as plain-English statements, each backed by an automatic
check, including sixteen covering the two email forms. Made every red notice
run edge to edge and moved the Contact warning above the photograph. Made
clear throughout that this report links to a draft, not the live i2i website,
and made both website pictures clickable. Added a red notice to the
Announcements page asking for new posts, because stale news costs search
ranking. Rewrote the whole report in plainer English and added a
30-second summary. Automatic checks grew from 164 to 397. Confirmed
the Community Spotlight email address is live, which removes one of the four
jobs outstanding before launch.

**Week 1 · August 2–8, 2026.** First report. Covers the new look, all the
rebuilt pages, both forms, the cohorts section, and the search and photograph
improvements.

*This report is updated in place as work is finished, with a new week added to
the top of the work diary. **There is no newer copy to go and find.** The
address above always shows the current one. A link to it never goes stale. And
there is never a question of which version you are holding.*
