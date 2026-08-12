---
title: "The New i2i Website — Progress Report"
subtitle: "Version 1.1 · August 2026"
---

We have rebuilt the i2i website based on the suggestions in the **i2i Website
Annotations** document. This report explains what has been done, what we
adjusted along the way and why, and what we still need from you.

## Before anything else: there are two websites

![There are two websites right now. The live website at i2i.illinois.gov is what the public sees today, and we have not touched it — it is unchanged. The draft at v3--i2i.netlify.app is the one this report is about; only people with the link can see it, and every link in this report goes there. Nothing you do in the draft can change the live website. When you tell us the draft is right, it becomes the live website.](assets/report/preview-vs-live.png){width=100%}

**The live i2i website has not changed and is not going to change until you say
so.** What we have built sits at a separate address, and only people we give the
link to can see it. It is a **draft** in the ordinary sense of the word: you read
it, you tell us what is wrong, we fix it, and nobody outside sees any of that
happening.

When you are happy with the draft, we make it the live website. That is a single
step at the end, and it does not happen without your say-so.

> **Every link in this report opens the draft, not the live site.** They are
> marked **draft** so you always know which one you are looking at. If you ever
> want to compare, the live site is at
> [i2i.illinois.gov](https://i2i.illinois.gov) — exactly as it has always been.

> **The most important thing to know about this report.**
> We did not change any of your content. Every word, every heading, every list
> is exactly what the annotations asked for. Where we adjusted something, it
> was **never** a decision about what the website should say. It was always to
> meet a rule the website has to meet — accessibility law, working properly on
> a phone, or Google's quality standards. Section 4 explains each one.

[![Open the draft website at https://v3--i2i.netlify.app. Click this picture to open it. This is the draft, not the live site — i2i.illinois.gov is untouched and the public still sees the old site.](assets/report/preview-banner.png){width=100%}](https://v3--i2i.netlify.app)

**Or type it in yourself:** `https://v3--i2i.netlify.app` — note the **two**
dashes between "v3" and "i2i". This same box appears throughout the report, so
you never have to hunt back for the address.

---

## Contents

1. Where to look at the draft
2. **Work diary — newest first** ← *start here if you have read this before*
3. What we built (the full picture)
4. Small changes we made, and why
5. Why the design drawings had to be rebuilt rather than used
6. What we still need from you
7. How we made sure everything works
8. A short word about Lighthouse

---

## 1. Where to look at the draft

[![Open the draft website at https://v3--i2i.netlify.app. Click this picture to open it. This is the draft, not the live site — i2i.illinois.gov is untouched and the public still sees the old site.](assets/report/preview-banner.png){width=100%}](https://v3--i2i.netlify.app)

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

**If you have read this report before, start here.** Each entry covers a week
of work, most recent at the top, so you can see what has changed since you last
looked. Nothing below changed any of your wording — see section 4.
**Page names throughout this report are clickable** — they open the relevant
page on the draft site.

[![The draft website is at https://v3--i2i.netlify.app — click to open it. This is the draft, not the live i2i site.](assets/report/preview-strip.png){width=100%}](https://v3--i2i.netlify.app)

### Week 2 · August 2026

**The menu, the forms, and the information search engines read.**

#### Built

| What changed | Why |
|---|---|
| **[The PARLOR Process](https://v3--i2i.netlify.app/program-approach/) added to the Resources menu** | The page was finished, but nothing anywhere on the site linked to it. The only way to reach it was to already know its web address. It now appears in the Resources menu on a computer and in the menu on a phone. |
| **Every form field now shows a red star, and a line at the top says "All fields are required."** | Both forms already refused to send until everything was filled in, but nothing on screen said so. Now it does. |
| **A written record of every message sent** | When someone tells us "I filled in the form and never heard back", we previously had no way to check whether the message ever left their computer. Every submission now writes a short note in the browser's own log saying whether it went, where it went, and how long it took. It is invisible to visitors and appears on both the draft and the finished site. |
| **This report now has its own web address**, updated automatically | Rather than us emailing you a new file each time, the report lives at **[i2i-docs.netlify.app](https://i2i-docs.netlify.app)** and refreshes itself whenever we finish a piece of work. There is only ever one copy and that address always shows it, so a link you save or forward cannot go out of date and there is never a question of who is looking at which version. It is kept separate from the i2i site itself, so nothing internal can appear on the public website by accident. |

#### Refined

| What changed | Why |
|---|---|
| **The PARLOR numbered circles now sit centred on their orange line** | They were about a finger's width to the left of the line running through them. |
| **The blocked-form message now explains itself** | Pressing Submit with an empty box used to show the same message as a genuine failure — "your message could not be submitted, try again in a few minutes" — which sends people away when the fix is on the screen in front of them. It now says the form has not been sent yet and points at the boxes that still need an answer. |
| **Six pages given proper descriptions** | The short grey line under a page's name in a Google result is called the description. Six of ours simply repeated the page's name — the [Resources](https://v3--i2i.netlify.app/resources/) page was described as "i2i Resources", which tells a searcher nothing. All six now describe what is actually on the page. |
| **Every page name in Google results now ends in "i2i"** | So a result is recognisably yours without the reader having to study the web address. |
| **Names in site search now match the pages they open** | Searching the site returned a result called "Special Announcements" that opened a page titled "Announcements". Five entries had drifted out of step like this. |
| **The Executive Director's quotation now carries her photograph, and takes up a quarter of the space** | The quotation sat beside a stock photograph of an office building with flags outside it, which said nothing about i2i and nothing about her. It is now her own photograph, taken from the ICJIA Violence Prevention site so it is consistent with how she appears elsewhere. The old arrangement also stretched a tall picture down one side, which forced two lines of quotation to occupy the height of a full page of text. The photograph now sits within the quotation and the words wrap around it, as they do on that other ICJIA site. |
| **The report now says, up front and in a picture, that these links go to a draft — not the live i2i website** | Every link in this report opens the work-in-progress site, and that site looks finished. Someone clicking one had no way to tell they were not on the real i2i website, and might reasonably have concluded the live site had already been changed. | A picture at the very top now shows the two websites side by side and says which is which. Every link in the report carries a small red **draft** tag. And the pictures of the address are labelled **DRAFT — NOT LIVE**. The report also says plainly what happens next: nothing you do in the draft touches the live site, and when you say the draft is right, it becomes the live site. |
| **All the red notices now run the full width of the screen, edge to edge** | Contained in a box the width of the text, they still looked like an ordinary panel — and anything that looks like part of the page gets skimmed past. They now stretch corner to corner in red, which nothing else on the site does. The words inside stay on the same measure as the rest of the page, so a full-width line of text never becomes unreadable on a wide monitor. | The one exception is the note tucked inside the Cohort III panel, which stays in its box — a stripe bursting out of a panel reads as a fault rather than as emphasis. |
| **The warning on the [Contact](https://v3--i2i.netlify.app/contact/) page moved above the photograph** | It sat below the large picture at the top of that page, which put it more than a full screen down on a phone — and the form it warns about is the very last thing on the page. Someone could read the entire page and never learn that messages were not reaching staff. | It is now the first thing under the menu: 90 pixels from the top instead of 1,009. Measured, not estimated. |
| **The dark line dividing the two halves of the [home page](https://v3--i2i.netlify.app) is now a hairline** | It was a solid two-pixel navy rule, which read as a hard black bar cutting the page in two. | Now one pixel, and a much lighter tint of the same navy. The two sections are already different colours, so the line only needs to whisper. |
| **The "test mode" warning on both forms is now the same red notice, at the top of the page** | Both the [Contact](https://v3--i2i.netlify.app/contact/) and [Community Spotlight](https://v3--i2i.netlify.app/spotlight-submission/) forms send to a test mailbox while this is still a draft, and both said so — in a soft amber panel, in the site’s own colours, sitting just above the form. It read as part of the form’s design. It is now the same red notice as the one on the Cohorts page, so all of these warnings look alike and none of them look like the finished site. On the Contact page it has also moved to the very top: the form is the last thing on a long page, and someone who never scrolls that far is exactly the person who needs to know messages are not reaching staff yet. |
| **The most important behaviours are now written down in plain English, and checked automatically** | Three things the site must always do are now described as short, readable statements: one set for site search ("searching for a person's name finds the page their name is on"), one for the two email forms ("a message that reached staff is never reported as failed"), and one for how this report is published. Each statement has an automatic check behind it, and a further check fails the build if anybody adds a statement without a test, so the descriptions cannot quietly drift out of date and become fiction. | The publishing statements run against the live report site rather than a copy, because the one problem they were written after — a missing security setting on the report's front page — existed only once published and looked perfectly fine beforehand. The statement that matters most is that the internal working notes kept alongside this report, which include two staff email addresses, are n
| **The email forms in particular are now described in the same plain English, and one of those descriptions is designed to fail** | Sixteen statements cover both the [Contact](https://v3--i2i.netlify.app/contact/) and [Community Spotlight](https://v3--i2i.netlify.app/spotlight-submission/) forms: that a completed message reaches staff and is filed, that an incomplete one is never sent and says which answers are missing, that a message which reached staff is never reported as a failure merely because filing it failed, and that a failed send leaves your answers on the screen rather than losing them. | One statement is deliberately written so that it **stops passing the moment the site goes live**: while this is still a draft, messages go to a test mailbox instead of to staff, and the check says so. When that switch is thrown for launch, the check fails and has to be updated — which means the site cannot go live with messages still quietly going to a test inbox. |ever published. That is now checked after every deployment instead of by remembering to look. |
| **The search engine was updated, and two ways a password could have leaked were closed** | The component that powers site search was four versions out of date; it is now on the current release, which includes fixes to how matches are highlighted. We deliberately did **not** take the newest release available, because it is a test version and its one new feature is something this site does not use — a test version is not worth the risk on a state website. Separately, the file holding the site's private keys was protected by a rule that only covered one exact filename, so an ordinary backup copy of it could have been published to the public code repository by accident. The rule now covers every variation. Nothing was ever exposed — we checked the entire history of the project to be sure. |
| **The "content still needed" notices are now red, and sit at the very top of the section they refer to** | On the [Cohorts](https://v3--i2i.netlify.app/cohorts/) page we show a panel listing what is still missing — logos, website links, an unconfirmed roster. It was styled like the rest of the site, in the same navy and orange, sitting below the introduction. That made it look like a permanent part of the page rather than a note about work still to do, and it was easy to scroll straight past. Both notices are now in a red that appears nowhere else on the site, and each one comes **before** the thing it is warning you about — a caution that a list may be wrong is worth nothing once you have already read the list. They are only ever visible while the content is missing, and each disappears by itself the moment it arrives. |
| **Those notices now say plainly that it is content that is needed, not building work** | They used to be headed "this section is not finished", which was misleading. **The pages are built and working.** What is outstanding is material that only i2i can provide — logos, a confirmed roster, website addresses — and no amount of work on our side produces it. Each notice is now headed "Content needed" and names i2i as the source, so nobody reads a missing logo as a job we have left half done. The one notice that genuinely *is* ours to clear, the "test mode" warning on the forms, is still labelled as a site build item, so the difference is visible at a glance. |

#### One thing worth flagging

While checking whether the Community Spotlight email address had been switched
on, we sent a test message to the address itself rather than to the test
mailbox. **Andrea Gatewood and Webster Vital each received one stray email**
this week, titled "i2i Community Spotlight Submission" and containing a single
line of technical text. It is not a real submission and
needs no reply — our apologies for the confusion if it caused any. The check
did confirm the address is working correctly, which was the one remaining
unknown before the site can go live.

#### Fixed

| What was wrong | How we fixed it | Where that leaves it |
|---|---|---|
| **The home page's name in a Google result was the single word "Home."** The most valuable line of text on the whole site named neither the organisation nor what it does. | Replaced with "Institute 2 Innovate (i2i) — Illinois Capacity Building", which is short enough that Google will not cut it off. | Anyone finding i2i through a search now sees what the site is before they click. |
| **Site search was only reading a hand-typed list of keywords for eleven pages, not the pages themselves.** You spotted this: searching for "Delrice" did not find the Executive Director's quotation on the [Overview](https://v3--i2i.netlify.app/program-overview/) page. | Search worked from a short description and a few keywords typed in by hand for each of those pages — so it could only find a page by words somebody had remembered to add. **None of the 43 cohort organisations were findable by name.** Neither was the list of capacity-building services. The site now reads the finished pages themselves and indexes every word on them, automatically, each time it is built. | Searching "Bella Ease", "Kidz Express", "Delrice" or anything else written on any page now finds it, and nobody has to maintain a keyword list again. The red "content needed" notices are deliberately left out, so they cannot turn up as search results and cannot skew what a page appears to be about. |
| **A stray piece of formatting code was being shown to Google.** | Found while cleaning up the search index. Dr. Tasha Williams's biography begins with her name marked up for bold — written as `**Dr. Tasha Williams**`. That marking is meant to be turned into bold text before anyone sees it, but in three places it was not: on the [Meet the Team](https://v3--i2i.netlify.app/biographies/) card, on her own page, and — the one that matters — in the short description Google and Facebook show when her page is shared or found. Anyone searching for her saw the asterisks. | Fixed for every biography, announcement, cohort and spotlight at once, rather than for this one entry, since the same thing would happen to any future summary written with any formatting in it. A check now fails the build if formatting code ever reaches one of those descriptions again. |
| **Search was returning pages that did not contain the word you searched for.** You spotted this one as well — two of the three results for "Delrice" showed no sign of her name. | Two different things, and only one was a fault. One result really did contain her name, deep in the page — the result card just never showed that part, because cards always displayed a fixed one-line description of the page rather than the passage that matched. It was a correct result that looked like a mistake. The third result was a genuine fault: the search tool had been set to accept very loose approximate matches, which was harmless when it only searched short descriptions and far too loose now that it reads whole pages. Searching "graduation" was returning 31 of the site's 35 pages. | Result cards now show the sentence the word was found in, with the word highlighted, so you can always see why a result is there. And the matching was tightened: "graduation" now returns 5 pages, all of which genuinely mention it. Allowance for typing mistakes is deliberately kept — "graduaton" and "parlour" still find the right page — and there are now tests for each of those, so tightening it further can never quietly remove that. |
| **Even where the words were in the search index, search could not reach them.** | The search tool had been set up to look mainly at the beginning of a page and to give up roughly 500 characters in, so anything further down was effectively invisible however exactly it matched. This came across from the previous version of the site. | Corrected, so where a word sits on a page no longer decides whether the page can be found. A hit in a page's title still ranks above one buried in the text, which is the behaviour that setting was meant to give. |
| **The PARLOR page could not be found by searching the site.** Typing "PARLOR" into the site's own search returned nothing at all — on a website with a page entirely about PARLOR. | Site search works from a list of pages that has to be kept up to date by hand. When the PARLOR content was moved onto its own page, nobody added it to that list. We added it, along with two other pages in the same position. | Searching "PARLOR" now finds it. An automatic check now fails if any page is left off that list again. |
| **"Grant Opportunities" still turned up in site search**, even though that page was merged into Training & Technical Assistance and no longer exists. | Anyone clicking it was quietly redirected somewhere else, which is a confusing thing to happen after clicking a result you chose deliberately. We removed it from the search list. | The old page still forwards correctly for anyone with a bookmark; it just no longer advertises itself as a destination. |
| **The guide we publish for AI assistants pointed at a page that does not exist.** | Search engines and AI tools read a plain-text file listing the site's main pages. Ours still listed an old "Email i2i" page from the previous version of the site, and used names for four other pages that had since changed. | Rewritten to match the site as it now stands, including Training & Technical Assistance, which had been missing from it entirely. A check now confirms every address in that file leads to a real page. |
| **A security setting would have silently switched both forms off** the moment anyone edited the code behind them. | The site tells the browser exactly which pieces of code it is allowed to run, identified by a kind of fingerprint. Editing that code changes the fingerprint, the browser refuses to run it, and both forms stop working — while the page still looks perfectly normal. It happened during this week's work. | Fingerprint updated, and a check now compares it against the real code on every run, so this can never reach the public site unnoticed. |
| **The accessibility checker was reporting a clean bill of health without checking anything.** | This is the worrying one. The tool that scans every page for accessibility problems was failing to run at all — but instead of saying so, it finished by printing "0 total violations", which reads exactly like a perfect result. It had been broken by a single wrong setting in how it saves its findings. | Repaired, and it now audits all 35 pages for real: **0 problems found**. It has also been changed so that a page it could not check counts as a failure rather than a pass, which is what let this hide in the first place. |
| **Photographs of one organisation had extra blank spaces in its name**, which pushed its Google result past the length Google displays and got it cut off mid-word. | Extra spaces at the end of a name are invisible to whoever typed them. The site now trims them automatically. | Nobody has to notice them again. |
| **A second check turned out to be measuring nothing** — the same fault as the accessibility checker above, found by looking for it. | A check guards against the site's styling file growing bloated over time. Months ago we changed where that file is kept, for speed. The check was still looking in the old place, finding an empty folder, and reporting a size of zero — which is comfortably under the limit, so it passed every single time. | Now measures the real figure, which is 66 KB against an 80 KB limit — healthy, but a good deal closer than the "58 KB" the check had been claiming. It has also been changed so that measuring nothing counts as a failure, not a pass. |

---

### Week 1 · August 2026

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
| **Home page separation improved** | The top panel and the Directory below it were nearly the same shade, so a thick line was doing all the work of separating them. They are now different enough that the line could be made thin and subtle. |
| **Logo sharpened** | The logo was being enlarged past its natural size and looked ragged. Replaced with a much larger, cleaner version. |
| **Search results improved** | Results now appear as neat boxes, and your search words are highlighted in yellow within each result. |
| **Breadcrumb trail and "Page last updated" removed** | Both at your request. The date read as neglect on pages that were simply current. |
| **Design drawings saved into the project** | The annotation drawings are now stored alongside the website files so they cannot be lost. |

#### Fixed

Each of these was already broken before we started. The middle column says what
we actually did about it, in plain terms.

| What was wrong | How we fixed it | Where that leaves it |
|---|---|---|
| **Text sat on top of other text on spotlight pages.** Any organisation with a long name had its motto printed across its own title, making both unreadable. | The old design pulled the motto upwards by a fixed amount, measured for a short name. We removed that fixed nudge and let the page space things out on its own, so it works for a name of any length. | Fixed for every organisation, short name or long. We added an automatic check so it cannot come back unnoticed. |
| **Staff photographs looked blurry.** | The website was picking the smallest saved copy of each photo — roughly the size of a postage stamp — and stretching it to fill a bigger space. We told it to pick a larger saved copy instead. | Faces are now sharp. This affected the current live website too, so it is an improvement on both. |
| **Some staff photographs did not appear at all on the draft.** | When a staff member has no photo, the site shows a generic placeholder. That placeholder was being fetched from the live website's address, which the draft site is not allowed to do for security reasons. We pointed it at its own copy instead. | Placeholders appear correctly. A check now scans every page for this kind of mistake before anything is published. |
| **Search results had no styling at all** — just plain text on a white page. | The neat boxes had been designed, but because results are drawn on the fly as you type, the styling was never reaching them. We changed how the styling is applied so that it does. | Results now appear as proper boxes, with your search words highlighted. |
| **Photo galleries made pages slow.** The Graduation page took about a second and a half longer than it needed to. | The large gallery photograph was being downloaded before anything else, even though it sits near the bottom where nobody sees it straight away. We told the page to fetch it only when the reader scrolls near it. | That page now loads in the normal amount of time, and its Google speed score went from 95 to a perfect 100. |
| **Three pages had no main heading behind the scenes.** Visitors could see a title, but the page did not declare one in the way screen readers and Google expect. | We gave each page a properly declared main heading. | Screen readers announce the page correctly and Google can index it properly. A check now confirms every page has exactly one. |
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
background, but orange writing on a white page is too pale for many people to
read comfortably — including anyone with low vision, and anyone reading
outdoors on a phone. So we use orange for backgrounds, lines and borders, and
dark blue for the actual words. We also built in an automatic safety net: if
anyone ever tries to create orange writing in future, the website will refuse
to publish until it is corrected.

### What changed on each page

**[Home page](https://v3--i2i.netlify.app/).** A new opening panel with the i2i logo, "INSTITUTE to INNOVATE",
and the "Capacity. Equity. Grassroots. Community." line. Below it is the
**Directory** — four boxes leading to Overview & History, The i2i Cohorts,
Resources, and Contact Us, each with a small picture and its own button.

**[Overview](https://v3--i2i.netlify.app/program-overview/).** Broken into readable boxes and split into two clearly named
parts. "Program History" is now **"Behind the Founding of i2i"** and "Program
Overview" is now **"i2i Overview"**, both as requested. The page now includes
the "What exactly is capacity building?" panel, the quotation from Director
Adams, the two-phase programme structure, the "How do I know if I qualify?"
checklist, and the five steps of the application process.

**[The PARLOR Process](https://v3--i2i.netlify.app/program-approach/).** Now has a page of its own, renamed from "Program
Approach" as requested. The six steps run down an orange line, one under the
other, matching the version in the annotations.

**[Training & Technical Assistance](https://v3--i2i.netlify.app/training-and-technical-assistance/).** Combined with Grant Opportunities into a
single page, as suggested. It is laid out to match the drawing in the
annotations: two boxes that mirror each other, each with a large button and its
web address printed underneath. Anyone who has bookmarked the old Grant
Opportunities page is sent to the new combined page automatically, so no old
links break.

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
website.

**[Search](https://v3--i2i.netlify.app/search/).** Results now appear as neat boxes, and **the words you searched for
are highlighted in yellow** so you can spot them at a glance.

**Menu wording.** Updated as requested: "Special Announcements" is now
**Announcements**, "2023 Inaugural Cohort" is now **The i2i Cohorts**, and
"2023 i2i Graduation" is now **Cohort Graduations**. All the web addresses stay
the same, so nothing anyone has bookmarked or linked to will break.

### Two new forms

Until now the website had no contact form at all — just an email address to
click. It now has two working forms:

- A **[contact form](https://v3--i2i.netlify.app/contact/)** on the Contact page.
- A **[Community Spotlight form](https://v3--i2i.netlify.app/spotlight-submission/)**, so cohort partners can ask to be featured —
  exactly as the annotations suggested.

When somebody fills one in, the message is **saved into the system where staff
manage the website's content**, and **emailed to i2i staff** at the same time.
So there are two copies, and nothing is lost if an email goes astray.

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

---

## 4. Small changes we made, and why

**None of these change your content.** Not one word of the website's wording
was altered by us. Every item below is a change to *how something is presented*,
made because the design as drawn would have broken one of three rules the
website has to follow:

| The rule | What it means | Why it is not optional |
|---|---|---|
| **Accessibility (WCAG AA)** | The website must be usable by people with visual, motor or cognitive disabilities. | Illinois state websites are legally required to meet this standard. |
| **Works on any screen** | The site must work on a phone, a tablet and a desktop. | More than half of visitors arrive on a phone. A design that only works on a big screen fails most of your audience. |
| **Google quality scores** | Google measures every site's speed, accessibility and technical quality. | Poor scores push a site down in search results, so fewer people find it. See section 6. |

Here is each change, and which rule caused it. **We can reverse any of them if
you would rather — just say the word.**

### 1. The opening panel uses colour instead of the faded photograph

**Why:** the artwork in the annotations exists only as one flattened picture
with the words baked into it. There is no separate copy of the photograph we
could use, and enlarging the flattened one would have made it blurry. We
recreated the warm background using colour instead.

**Effect on content:** none. It looks very close and loads faster. *If the
original photograph turns up, we can drop it in quickly.*

### 2. Words are real writing, not part of a picture

**Why:** in the drawings, the wording on the opening panel is part of an image.
Words trapped inside a picture cannot be read aloud to blind visitors, cannot
be found by Google, cannot be translated into another language, and go blurry
when the picture shrinks on a phone. **This breaks all three rules at once.**

**Effect on content:** none — the words are identical. They are simply real
text now, so all four of those things work properly.

### 3. We used the straight version of the PARLOR diagram

**Why:** the annotations offered two designs — a flowing S-shaped curve and a
straight stacked list. The curved one is drawn at a fixed shape and **cannot
shrink to fit a phone screen**; below about the width of a tablet it either
becomes too small to read or runs off the side of the screen. The straight
version resizes cleanly.

**Effect on content:** none. All six PARLOR steps and their descriptions are
word for word as drawn.

### 4. The Grant Opportunities paragraphs stay left-aligned

**Why:** the drawing pushes that whole box to the right. We did that for the
heading, as drawn, but kept the paragraphs starting at the left. Right-aligned
paragraphs give the reader a ragged left edge, and the eye loses its place at
the start of each line — a recognised readability problem, and a particular
barrier for readers with dyslexia.

**Effect on content:** none.

### 5. Missing cohort logos are shown as obvious gaps

**Why:** the drawing shows Cohorts II and III as empty white boxes. On a real
website that looks like a finished design rather than missing content, and a
visitor would simply think those organisations have no logo. We marked each one
clearly as "Logo needed" instead.

**Effect on content:** none — every organisation name is exactly as listed. The
markers disappear on their own as logos arrive.

### 6. We removed the trail of links at the top of each page, and the "Page last updated" note

**Why:** both at your request.

**Effect on content:** the date stamp was doing harm — it said things like
"3 years ago" on pages that were perfectly current and simply had not needed
changing.

### 7. One wording difference we left for you to decide

The drawing lists the last capacity-building service as **"Strategic
Management"**. The current website says **"Strategic relationships"**. We kept
the current wording, because changing the published list of services i2i offers
is a decision for i2i, not for us. **This is the only wording difference
anywhere, and we did not resolve it on purpose.**

---

## 5. Why the design drawings had to be rebuilt rather than used

This one is worth explaining, because it is a common and expensive
misunderstanding — and knowing about it will save time on every future project.

### What we were given

Three design drawings arrived as **SVG files**. That was exactly the right
instinct: SVG is normally the best possible format to hand a developer.

### What an SVG is supposed to be

Think of an ordinary photograph as a **mosaic** — millions of tiny coloured
tiles. Blow it up and you see the tiles. It goes fuzzy.

An SVG is not a mosaic. It is a **set of instructions**: *"draw a blue circle
here, put the words INSTITUTE TO INNOVATE across it in this typeface."* Because
it is instructions rather than tiles, the computer redraws it perfectly at any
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
arrangement, and then **rebuilt the page properly**, with real headings, real
paragraphs and real buttons. The result looks like the drawing, but every word
is genuine text, the layout rearranges itself for phones, and the whole page
weighs a fraction of what the drawing alone did.

We also converted the three drawings to ordinary picture files and stored them
with the project for reference. Revealingly, **the converted pictures came out
about a third of the size of the "vector" originals** — proof that these were
never really behaving as vector drawings in the first place.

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

This is the part that decides how quickly the rest can be finished. Almost
everything left is **content** — words, photographs and logos that have to come
from i2i.

Most of what follows is easier to judge with the draft open beside you:

[![The draft website is at https://v3--i2i.netlify.app — click to open it. This is the draft, not the live i2i site.](assets/report/preview-strip.png){width=100%}](https://v3--i2i.netlify.app)

### The big one: cohort organisation logos

| | |
|---|---|
| Organisations listed across all cohorts | **43** |
| Logos we have | **9** — Cohort I only |
| **Logos we still need** | **34** |
| Website addresses we still need | **35** |

Some organisations appear in more than one cohort. We only count them once, so
sending us one logo can fill two gaps.

The Cohorts page on the draft lists every single organisation by name
with its gap marked, so **you can use that page itself as the shopping list**.

> **One thing to check.** The Cohort III list in the annotations runs
> alphabetically and stops at "One for One" — there is nothing from P to Z. That
> looks like the drawing was simply cut short, rather than the cohort really
> ending in the middle of the alphabet. **Could someone confirm the full Cohort
> III list against i2i's own records?** There is a note on the page flagging
> this.

### Everything else we are waiting on

| What | What we need |
|---|---|
| **Impact section** | Quotes and success stories from past cohort members, ideally with a sense of what they could do before i2i and after. Also any findings from the UIC Evaluation. The annotations put this well: *"Demonstrating impact matters in attracting future cohort members!!"* |
| **2026 NOFO announcement** | The announcement itself and its timeline. |
| **Partner Spotlights** | The Free Lunch Academy Detention event, items from TA98's newsletter, and the Roseland Ceasefire Project event. |
| **FAQ section** | The existing i2i FAQ sheet, plus updated figures for Cohorts 2 and 3. **This is probably the quickest win — the document already exists.** |
| **Meet the Team** | Better photographs, updated biographies, and a way to contact each team member. |
| **Cohort Graduations** | Information about Cohorts 2 and 3, plus photographs and any video from the ceremonies. |
| **"i2i Team Growth" announcement** | The names of the Capacity Building Coaches, to make it feel more personal as the annotations suggested. |
| **A larger photograph of the Executive Director** | We have put her photograph beside her quotation on the [Overview](https://v3--i2i.netlify.app/program-overview/) page. The only copy published anywhere is a small one — about the size of a postage stamp on screen — so it is shown at that size. It looks perfectly sharp, but it cannot be made bigger without going blurry. If the original photograph exists somewhere, we can show it larger. |

### Two questions for you

1. **Who should receive Community Spotlight requests?** At the moment they go to
   the same people as general contact messages. If somebody else looks after
   that section, let us know and we will point them there.

2. **Should each cohort organisation get its own page?** The annotations offered
   a simpler option — just a link out to the organisation's own website — and
   that is what we built. Giving all 43 their own page would mean writing a
   mission, vision and impact summary for every one of them.

### Three small jobs before it goes live

These are ours, not yours. They are written down so nothing is forgotten:

1. Switch the forms from the test mailbox over to real i2i staff.
2. Remove the developer's temporary copy of test emails.
3. Delete the test messages created while checking the forms.

*(A fourth job — switching on the email address behind the Community Spotlight
form — is now **done**. It is live and working.)*

---

## 7. How we made sure everything works

We did not simply assume the new site was fine — every change was checked, and
the results are below.

| What we checked | Result |
|---|---|
| Automatic checks that catch broken pages | **386 checks, all passing** |
| Accessibility rules for state websites | **No problems found** — all 35 pages checked |
| Google Lighthouse — Accessibility | **100 out of 100** |
| Google Lighthouse — Speed on a phone | **99–100 out of 100** |
| Google Lighthouse — Best practice | **100 out of 100** |
| Google Lighthouse — Findability (SEO) | **100 out of 100** |
| Links that lead nowhere | **None** |
| Text spacing for readability | **Passing on all 35 pages** |

**The site is also lighter than before.** The home page used to download a large
picture plus four photographs from elsewhere before it could finish loading. It
now downloads roughly **one seventieth** of that, and fetches nothing from
anywhere else. On a phone, on a slow connection, that is the difference people
actually feel.

---

## 8. A short word about Lighthouse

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
where a site appears in search results. A slow or inaccessible site is pushed
down the list, so fewer people find i2i at all. For a state website there is a
second reason: the Accessibility score overlaps directly with the accessibility
standards Illinois public bodies are required to meet, so a poor score is not
merely a marketing problem.

It is also completely public. Anyone — a journalist, an advocacy group, a
member of the public — can run Lighthouse on [i2i.illinois.gov](https://i2i.illinois.gov) and see the
scores. That is precisely why we treat 100 as the target rather than a
nice-to-have, and why every change in section 4 was made to protect these
scores rather than to change how the site reads.

**The new site scores 99–100 across all four categories on a phone.**

---

## Have a look for yourself

That is the end of the report. The best thing you can do next is open the
draft and click around it — and if anything looks wrong to you, it is far
easier to change now than after the site goes live.

[![Open the draft website at https://v3--i2i.netlify.app. Click this picture to open it. This is the draft, not the live site — i2i.illinois.gov is untouched and the public still sees the old site.](assets/report/preview-banner.png){width=100%}](https://v3--i2i.netlify.app)

---

## Change log

**Week 2 · August 2026.** Added the PARLOR page to the menu and
to site search; made every form field visibly required and added a written
record of each message sent; corrected the home page's name in search results,
rewrote six page descriptions, and repaired the guide published for AI
assistants. Repaired the accessibility checker, which had been reporting a
clean result without actually checking anything, then found and repaired a
second check with the same fault. Made the "content still needed" notices red
and moved them to the top of their sections, including the "test mode" warning on both forms.
Replaced the stock building
photograph beside the Executive Director's quotation with her own photograph,
and made that block a quarter of its former height. Gave this report its own
self-updating web address, and added the draft's address as a picture you can
click, repeated throughout. Rebuilt site search so it reads the pages
themselves rather than a hand-typed keyword list, made results show the
sentence that matched, and stopped it returning pages that do not contain the
search term. Removed a stray piece of formatting code that was being shown to
Google in place of a biography's description. Updated the search component and
closed a gap that could have published a private key by accident. Wrote the
site's key behaviours as plain-English statements, each backed by an automatic
check, including sixteen covering the two email forms. Made every red notice
run edge to edge and moved the Contact warning above the photograph. Made
clear throughout that this report links to a draft, not the live i2i website.
Automatic checks grew from 164 to 386. Confirmed
the Community Spotlight email address is live, which removes one of the four
jobs outstanding before launch.

**Week 1 · August 2026.** First report. Covers the new look, all the
rebuilt pages, both forms, the cohorts section, and the search and photograph
improvements.

*This report is updated in place as work is finished, with a new week added to
the top of the work diary. **There is no newer copy to go and find** — the
address above always shows the current one, so a link to it never goes stale
and there is never a question of which version you are holding.*
