# i2i.illinois.gov — Website Health Check — LLM-ready edition

What the numbers say, and a practical plan to grow visits and engagement · Prepared by Chris Schweda, ICJIA Web Developer · September 2026 · updated from the July 2026 baseline

> **What this file is.** A plain-text copy of the health check at https://i2i-docs.netlify.app/i2i-website-health-check.html, prepared so that anyone can paste it into an AI assistant (Claude, ChatGPT, Gemini or any other) and ask it to check the report. Each chart is replaced by its written description in square brackets; nothing else is changed. Every number in it is also in the data file, https://i2i-docs.netlify.app/i2i-website-health-check.json.
>
> **How to use it.** Paste the whole file into the assistant, then ask, for example: "What changed since July?" "Which recommendations are done, and which are not?" "Is any claim here not supported by the numbers in the appendix?" "What should i2i do first?"
>
> **A note on the numbers.** Visitor figures come from Plausible Analytics, for the 12 months to September 23, 2026. From August 2026 they include some visits by people reviewing the draft site, as the report explains; the clean comparison it uses runs from May 24 to July 31.
---

## TL;DR

- **Technically, the site is still in excellent shape.** On the ten most-visited pages, desktop and phone, it scores 100 out of 100 for accessibility, best practices and search engines in every test, 99 or 100 for speed, and has zero accessibility violations.
- **Many more people are visiting:** about 1,700 in the past 12 months, **up 28%** on the year before. In July the rise was 9%.
- **Engagement has not improved over the year.** 58% of visitors still leave after one page, the same figure as in July. Visits are 9% shorter than a year ago (July: 25% shorter).
- **The content refresh has not reached the live site yet.** The only announcement is still from December 2023, and the grant and training pages still end in bare web addresses. The visual refresh and clearer next steps are built on the new draft site and go live when it launches.
- **New this time:** people reviewing the draft site were being counted as live-site visitors, because the draft carried the same analytics tag. That was fixed on September 23, 2026: only the live site is counted from then on.

> **The short version.** Since July, more people are arriving than a year ago, and the site remains fast, secure and fully accessible. What has not changed is what they find when they arrive: the same content July flagged as stale, so the same share of them leave after one page. The recommended fix is under way, but not yet visible: the visual refresh and clearer next steps are built on the draft site, waiting on content only i2i can supply. **The plan from July stands. Refresh the content, then launch the new design, then measure again.**

## In this report

- [What changed since July](#what-changed-since-july) — the numbers side by side, and what happened to the site
- [The headline](#the-headline-many-more-visitors-engagement-still-to-fix) — what is up, and what is still slipping
- [A note on the numbers](#a-note-on-the-numbers) — what the data can and cannot tell us this time
- [What these words mean](#what-these-words-mean) — plain-language definitions
- [The good news](#the-good-news-people-are-finding-the-site) — how people find the site
- [The concern](#the-concern-they-still-leave-quickly) — why they leave so quickly
- [Accessibility & legal compliance](#accessibility-legal-compliance) — the audits, the rulebooks, and website versus file accessibility
- [How the site is built & maintained](#how-the-site-is-built-and-maintained) — one developer, and the Strapi content system
- [Building on Sou Lynn's review](#building-on-sou-lynns-content-review) — the best ideas already on the table, and where each stands
- [The recommendation](#the-recommendation-the-phased-plan-with-progress) — the phased plan, with progress marked
- [Appendix](#appendix-the-detailed-numbers) — the detailed numbers, for anyone who wants them

# What changed since July

The July 2026 edition of this report set a baseline. This edition measures the same things again, the same way, on September 23, 2026.

| What we measure | July 2026 report | September 2026 | What it means |
|----|----|----|----|
| **Visitors** (12 months) | ≈ 1,500 (▲ 9%) | ≈ 1,700 (▲ 28%) | Many more people are arriving |
| **Bounce rate** (12 months) | 58% (▲ 4 pts) | 58% (▲ 4 pts) | Unchanged: still too many leave at once |
| **Pages per visit** | 2.5 | 2.6 | Flat, and still low |
| **Time on site** | 2m 00s (▼ 25%) | 2m 13s (▼ 9%) | Better than July, still below a year ago |
| **Arriving from search engines** | about 4 in 10 | about 4 in 10 | Unchanged |
| **Visitors on a phone** | 34% | 34% | Unchanged |
| **Google Lighthouse** | 100 in all four categories | 100 for accessibility, best practices and SEO; 99–100 for speed | Still excellent, now tested on ten pages |
| **axe-core accessibility audit** | 0 violations (3 pages) | 0 violations (10 pages, desktop and phone) | Still clean |

**What happened to the live site since July.** One update went live, on August 12, 2026: a speed improvement, so phones show each page sooner. After this check, on September 24, 2026, two small fixes followed: Dr. Michelle Martinez's biography moved to a new address when it was renamed in the content system, and its old address now forwards there; and a dead link on the CHM Bible Theatre Productions spotlight now goes to the group's current website. The content July flagged reads as it did then. The Announcements page still holds a single post, from December 11, 2023. The Grant Opportunities and Training & Technical Assistance pages still end in bare web addresses rather than buttons. And the page that explains the PARLOR Process exists, but nothing in the menu leads to it.

**What happened on the draft site.** Since August, the rebuild this report recommends has been built at its own address, [v3--i2i.netlify.app](https://v3--i2i.netlify.app): the visual refresh, buttons for the next steps, the PARLOR Process diagram in the menu, and a section for each cohort. It passed a full accessibility audit on September 22, 2026 with no failures. After this check, on September 24, 2026, the draft archived the December 2023 announcement and the 2023 graduation, and on September 25 it took the Announcements section, left with no current post, out of the menu, the site map and site search until a new post is published and the site is rebuilt. It replaces the live site once i2i supplies the content it still needs, listed in section 6 of the [progress report](https://i2i-docs.netlify.app/i2i-v3-progress-report-v1.1.html).

# The headline: many more visitors, engagement still to fix

[Chart: Four summary tiles for the past 12 months: Visitors about 1,700, up 28 percent (good); Bounce rate 58 percent, up 4 points (bad); Pages per visit 2.6, about flat; Time on site 2 minutes 13 seconds, down 9 percent against a year ago (July: down 25 percent).]

*More people are arriving than a year ago, but once they arrive they behave much as they did a year ago, a little worse: more leave at once, and visits are a little shorter.*

The **6-month** and **12-month** views differ this time, and the difference is worth knowing:

| What we measure | Last 6 months | Last 12 months | Direction |
|----|----|----|----|
| **Visitors** (people) | ≈ 1,000 (▲ 47%) | ≈ 1,700 (▲ 28%) | Growing strongly — good |
| **Bounce rate** (leave right away) | 57% (▼ 1 pt) | 58% (▲ 4 pts) | Worse over the year, level lately |
| **Pages per visit** | 2.7 | 2.6 | Flat (and low) |
| **Time on site** | 2m 24s (▲ 24%) | 2m 13s (▼ 9%) | Better lately |

*Reading it in plain terms: the last six months look better than the year as a whole. Part of that is real, but part is people reviewing the draft site, who read many pages and stay a long time. The next section explains why that matters, and why the 12-month figures are the safer guide.*

# A note on the numbers

Two things about this edition's data are new, and a reader deserves to know them.

> **Some visits since August are people reviewing the draft.** Until September 23, 2026, the draft site carried the same analytics tag as the live one, so when someone opened the draft, the visit was counted as a visit to i2i.illinois.gov. Automated tests are ignored by the tool, but people are not. The data available for this report cannot separate the two sites. The signs are clear, though. Visits in the weeks of August 10 and September 21 averaged four to five pages each, against about 2.3 normally. Someone visited a page that exists only on the draft. And 59 page views arrived from the password-protected site where these reports live. **So the August and September figures are too flattering**, and the charts mark those months with stripes. It was fixed on September 23, 2026 (see *Immediate*, in the recommendation).

> **The growth is real anyway.** The draft site did not exist until August. In the new site's first ten weeks — May 24 to July 31, 2026 — visitors were **up 25%** on the same weeks of 2025. That window is free of reviewers, and it is used below wherever a clean comparison matters.

*A smaller point: since May 2026 every address on the site ends in a slash (/program-overview/ rather than /program-overview), so each page appears twice in the 12-month figures, once under each form. The tables here add the two together.*

# What these words mean

*A few terms come up throughout this report. Here they are in everyday language.*

> **Bounce rate.** The share of visitors who look at just **one page and then leave**, without clicking anything else. Picture someone opening the front door of a shop, glancing around from the doorway, and walking straight back out. A little bouncing is normal — but a *high* bounce rate means many people aren’t finding a reason to stay.

> **Stale content.** Information that **hasn’t been updated in a long time** — old dates, finished events, past grant deadlines, a news post from three years ago. Stale pages quietly erode trust (*“is this program even still running?”*), and Google tends to rank fresh, current pages **above** ones that look abandoned.

> **Organic search / SEO.** The visitors who arrive by **typing something into Google or Bing and clicking a result** — for free, no advertising. “SEO” is the work of helping search engines understand and recommend your pages. Search engines strongly favor content that is **current, clear, and useful**.

> **Engagement.** How much visitors actually **do** once they arrive — how many pages they read, how long they stay, whether they take a next step. Higher engagement is the goal: it’s what turns a visit into a grant application or a new cohort member.

> **The draft site.** The rebuilt website, working at its own address (**v3--i2i.netlify.app**) while it is finished and checked. The public only reaches it with the link. When it launches, it replaces what visitors see at i2i.illinois.gov.

# The good news: people are finding the site

[Chart: Bar chart of visitors per month from October 2025 to September 2026: about 103 to 135 a month until May, then 159 in June, 196 in July, 237 in August and 165 in September to the 23rd. August and September are striped because they include some visits by people reviewing the draft site.]

*Traffic has climbed steadily since the spring: June and July, before the draft existed, were already the busiest months of the year. August and September look higher still, but they include reviewers of the draft site, so read them as an upper limit.*

[Chart: Horizontal bar chart of how people find the site over 12 months: Direct 946, Search engines 803, Links from other websites 69, Social media 23, AI assistants 15.]

*About **4 in 10 visitors still arrive from search engines** (Google, Bing and others) — a channel that runs entirely on content quality. “Direct” is mostly bookmarks, typed addresses and email links. Social media sends very few visitors. AI assistants are a new, small source: ChatGPT sent 14 visitors (9 in July) and Copilot 1.*

> **Why this points to content.** The site’s technical SEO still scores a perfect 100/100 — the on-page technical work is done. So the main remaining lever for growing search traffic is fresher, deeper content (alongside the usual outreach and links). That is where the largest, most reliable gains are likely to come from.

# The concern: they still leave quickly

[Chart: Bar chart of bounce rate each month from October 2025 to September 2026, mostly between 51 and 65 percent, with 68 percent in June, 62 percent in July, 49 percent in August and 59 percent in September. A green dashed line marks a healthy 50 percent. August and September are striped because they include visits by reviewers of the draft site.]

*The green line marks a healthy 50%. Only one month dipped below it — August, the month reviewers of the draft arrived. Reviewers read many pages, which lowers the rate, so August is not a sign that visitors’ behavior changed. June and July, the last clean months, were among the worst of the year.*

[Chart: Horizontal bar chart of bounce rate by page over 12 months, with July's figure marked on each bar: Cohorts 76 percent (July 60, worse), Biographies 69 (July 66), Program overview 68 (July 65), Contact 68 (July 81, better), Resources 68 (July 42, worse), Announcements 65 (July 50, worse), Grant opportunities 63 (July 81, better), Training and technical assistance 62 (July 93, better), Home 45 (July 44).]

*Grant Opportunities loses far fewer visitors than in July (81% → 63%), and the clean comparison below confirms it. Training & Technical Assistance looks better too (93% → 62%), but that comes from August and September, when reviewers were counted: in the clean comparison it did not change. The pages that got worse are the ones whose content is thinnest or oldest — Cohorts, Announcements and Resources.*

*A note on scale: i2i is a modest-traffic site (about 140 visitors a month), so these page-level percentages are directional signals rather than precise figures — the pattern across pages matters more than any single number.*

*\* Contact pages naturally bounce high — people grab a phone number or email and go — so its 68% is less of a concern than the others.*

**What the May rebuild changed, measured cleanly.** The site moved to its new technology on May 24, 2026, keeping its content. Comparing its first ten weeks with the same weeks a year earlier, on the old site (and before any reviewers):

| May 24 – July 31 | 2025 (old site) | 2026 (new site) | Change |
|----|----|----|----|
| Visitors | 314 | 394 | ▲ 25% — more people arrived |
| Bounce rate | 54% | 64% | ▲ 10 pts — more left at once |
| Pages per visit | 2.7 | 2.5 | Slightly fewer |
| Visit length | 3m 08s | 2m 31s | Shorter |
| Grant Opportunities, bounce | 80% | 58% | ▼ 22 pts — a real improvement |
| Training & Technical Assistance, bounce | 67% | 69% | No real change |

*After the rebuild the site was far faster and more people arrived, but they did not stay longer — what they came to read was the same. That is the strongest evidence yet that **content**, not technology, is what holds engagement back. (The two pages in the last rows had only a few dozen visits each in these weeks, so read them as signals.)*

[Chart: Horizontal bar chart comparing desktop at 66 percent of visitors (56 percent leave right away) with mobile phone at 34 percent (62 percent leave right away).]

*A **third of visitors are on a phone**, and they give up faster than desktop visitors (62% vs. 56%). The gap has narrowed since July (65% vs. 55%), but whatever we refresh still needs to look and read well on a small screen first.*

# Accessibility & legal compliance

**What “accessibility” means.** Building the website so **everyone** can use it — including people with disabilities: visitors who are blind or have low vision (and use screen-reader software or magnify the screen), who are deaf or hard of hearing (and need captions), who can’t use a mouse (and navigate by keyboard), or who have cognitive differences. An accessible site is also easier for *everyone*, works better on phones, and tends to rank higher on Google. For a government website, it is **also the law**.

## First — an important distinction: websites vs. files

“Accessibility” actually covers **two separate things:** the **website itself** (its pages, menus, colors, headings and links) and the **files people download from it** (Word, PDF, PowerPoint, Excel). They are checked with **different tools**, and a site can ace one while failing the other. **The scores in this report are about the website.** The files are covered separately — see *The other half: accessible files*, at the end of this section.

**The good news: the *website* still passes every automated accessibility check.**

[Chart: Google Lighthouse audit results showing four score rings: Performance 99 to 100 (100 in 18 of 20 runs), Accessibility 100, Best practices 100 and SEO 100 in all 20 runs, with a banner noting axe-core found 0 accessibility violations across the 10 most-visited pages, desktop and phone.]

*Verified on September 23, 2026 with the two industry-standard tools auditors use — Google Lighthouse and axe-core — on the ten most-visited pages, each on desktop and on a phone. Accessibility, best practices and SEO scored 100 in all 20 Lighthouse tests. Speed scored 100 in 18 and 99 in the other two, the Contact and Resources pages on a phone, where the main picture takes about two seconds to appear. axe-core found **zero** accessibility violations in all 20 of its tests.*

## The guidelines — a federal foundation, with Illinois additions

Two **federal** rulebooks set the bar — and, importantly, they apply to **both websites and the files posted on them.** The **Illinois** rulebook then adds a little more on top.

> **ADA Title II — Digital Accessibility (federal — the starting point).** The Americans with Disabilities Act is the federal civil-rights law for people with disabilities. **Title II covers state and local governments — which includes this website.** In April 2024 the U.S. Department of Justice issued its **Digital Accessibility rule**, setting one official technical standard for government **websites *and* electronic files** alike: **WCAG 2.1 Level AA** (see below). The compliance date for a state as large as Illinois is **April 26, 2027**: the rule first set April 24, 2026, and the Department of Justice moved it on April 20, 2026. **This site already meets the standard.**

> **WCAG 2.1+ (the international rulebook).** The Web Content Accessibility Guidelines spell out exactly what an accessible website must do. They’re built on four ideas — content must be **Perceivable, Operable, Understandable, and Robust** — and come in three levels: **A** (basic), **AA** (the standard the law points to), and **AAA** (gold-standard extras). The newest version, **WCAG 2.2** (2023), adds even more checks, such as larger tap targets and clearer keyboard focus. This site meets **2.1 AA** and goes **beyond** the minimum in places — for example, paragraph line-spacing meets the stricter **AAA** guideline, and color contrast exceeds the AA minimum.

> **IITAA 2.1 (Illinois law).** The **Illinois Information Technology Accessibility Act** requires Illinois state agencies and universities to make their websites and technology accessible. Crucially, IITAA **largely mirrors the federal guidelines**: it takes the federal standard (**WCAG 2.1 AA**) as its **starting point**, then adds **a few Illinois-specific requirements** on top. Because this is an Illinois state-government site, IITAA applies — and meeting WCAG 2.1 AA means the site meets **IITAA 2.1** as well.

## How this site measures up

| Rulebook | Who it applies to | The bar it sets | This site |
|----|----|----|----|
| **ADA Title II** (federal) | Gov websites **and files** | WCAG 2.1 AA (deadline April 2027) | Website: **Meets** — 100/100 accessibility, 0 violations |
| **WCAG 2.1 / 2.2** (international) | All websites | Level AA | **Meets AA, and exceeds it** in places (AAA line-spacing, stronger contrast) |
| **IITAA 2.1** (Illinois) | Illinois agencies & universities | Federal standard **+ Illinois additions** | **Meets** |

*These results are for the **website**. The accessibility of downloadable **files** is a separate matter — handled by the tool described next.*

> **One honest note, so the claim is bullet-proof.** A perfect automated score is the **strongest possible signal at this level**, and it’s the same first-pass audit a compliance reviewer would run. Automated tools can’t judge every human factor (like whether alt-text is *meaningful*), so the site pairs these perfect scores with accessible-by-design development — the reason it passes so cleanly. **Bottom line: the foundation is not the problem, and any future redesign must be re-tested so it stays this way.** The draft site has been: its full audit on September 22, 2026 found no failures, and it is written up in the [IDS Accessibility Assessment](https://i2i-docs.netlify.app/IDS-accessibility-assessment-i2i-v3draft.html).

## The other half: accessible files (Word, PDF, PowerPoint, Excel)

Everything above is about the **website itself.** But there is a **second, separate kind of accessibility** these scores do **not** touch: the **files** people download — **Word documents, PDFs, PowerPoint decks, and Excel spreadsheets.**

> **Why files are their own problem.** A perfectly accessible website can still host a **badly inaccessible file** — for example, a PDF that is really just a *scanned picture* of a page, from which a blind visitor’s screen reader cannot read a single word. Websites and files are checked with **different tools** and must be handled **separately** — and ADA Title II covers **both.**

**So none of the perfect scores in this report say anything about the files posted on the site.** ICJIA handles that second half with a dedicated tool of its own.

**The ICJIA Accessibility Checker — [audit.icjia.app](https://audit.icjia.app).** Built in coordination with **Carolyn Tierney**, the accessibility coordinator in ICJIA’s **Research & Analysis (R&A)** unit, it lets **any content author check a file before publishing it** — no special expertise required. An author uploads a **PDF, Word, PowerPoint, or Excel** document and gets back an **instant accessibility score** — measured across the **WCAG 2.2 (and 2.1) Level AA, ADA Title II, and Illinois IITAA** categories — plus **detailed findings and plain-language guidance for fixing each issue.**

It was upgraded with **VeraPDF** — a rigorous, industry-standard PDF validator — to add **PDF/UA** checks (**PDF/UA** is the specialized standard that makes a PDF readable by screen readers). The checker is **used every day at ICJIA**, has proven very successful in helping authors, and is **continuously checked, updated, and refined** for accuracy.

*The two halves together cover the whole picture: this report verifies the **website** is accessible, and the ICJIA Accessibility Checker keeps the **files** that go on it accessible, too.*

# How the site is built and maintained

**One developer builds, maintains, and accessibility-checks the entire site.** The perfect scores in this report aren’t a one-time result from an outside consultant — they are maintained continuously by a single in-house developer, **Chris Schweda (ICJIA Web Developer)**, who re-runs the accessibility, performance, and compliance checks as part of normal upkeep. One person is accountable for keeping the site fast, accessible, and legally compliant — and a modern setup is what makes that possible.

## It’s its own site — built in a modern, “static” way

**This is a fully self-contained website, not a page buried inside a larger system.** It has its own address (**i2i.illinois.gov**), its own design, and its own separate machinery. It is *not* part of a big, monolithic ICJIA website — which means it can be updated, secured, and improved on its own, without waiting on anything else.

Here is how a page actually reaches a visitor — three steps, each running on a **different cloud service**:

[Chart: A three-step diagram. Step 1 WRITE: staff add text and photos in the Strapi dashboard, hosted on DigitalOcean. Step 2 BUILD: Astro pre-assembles every page into ready-made files. Step 3 PUBLISH: Netlify delivers the finished pages worldwide.]

1.  **Write.** Staff add and edit content — text and photos — in the **Strapi** dashboard (more on this below). Strapi runs on a cloud server at **DigitalOcean**.
2.  **Build.** The site is then **“statically generated”** — a tool called **Astro** takes that content and **pre-assembles every page into a finished, ready-made file, ahead of time.** Think of it like **printing a magazine once**, rather than re-typing each page for every reader who picks it up.
3.  **Publish.** Those finished pages are handed to **Netlify** — a *second* cloud service — which stores copies around the world and delivers them to visitors **instantly**.

**Why this modern setup matters, in plain terms:**

- **It’s fast.** Because pages are pre-built, a visitor’s device just downloads a finished page — nothing has to be assembled on the spot. This is a big reason the site scores **99–100 for speed**.
- **It’s secure.** The public site is just static files. There is **no live database sitting on the open internet** for anyone to attack — the content system is kept safely separate.
- **It’s resilient.** The content system (on DigitalOcean) and the public website (on Netlify) are **separate**. Even if the editing dashboard were briefly offline, the live public site keeps serving normally.
- **It’s independent.** As its own encapsulated site spread across these services, it can be maintained and upgraded on its own schedule.

## What a content management system is

So how can one developer support a whole program’s worth of content? Through a **content management system.**

> **Content management system (CMS).** The friendly, behind-the-scenes **dashboard where authorized staff add and edit the website’s words and photos themselves** — like editing a document — with **no coding.** Their changes appear on the live site the next time it is rebuilt, which the webmaster starts. Most people have heard of **WordPress**, but WordPress is just the best-known of *dozens* of CMS platforms. This site uses a different, more modern one: **Strapi** (version 4).

Strapi is a **free, open-source** content management system, and it is **“headless”** — meaning the content lives in Strapi’s dashboard and is then fed into the pre-built pages described above. That separation is exactly why the site can be **both easy to edit and extremely fast**. Everything below is done in Strapi’s dashboard by authorized staff, **with no code:**

- **Content Manager** — create and edit entries such as **biographies, announcements, spotlights, and grant listings**, organized into simple lists.
- **Media Library** — **upload and manage photos** and files by drag-and-drop, kept in tidy folders.
- **Draft & Publish** — work on a **private draft, preview it, then publish** when it’s ready.
- **Roles & permissions** — built-in roles (**Author, Editor, Super Admin**) control who can edit and who can publish, so access stays safe and appropriate.

## Who does what

| Authorized staff can do in Strapi — no code | The developer (Chris Schweda) does |
|----|----|
| Edit the text on existing pages | Builds and maintains the whole site |
| Add and replace photos (Media Library) | Builds **custom pages & components** beyond standard content |
| Post announcements, spotlights, biographies | Sets up new content types in Strapi |
| Draft, preview, and publish content | **Runs the accessibility, performance, SEO & compliance checks** |

**The one exception — and what it means for this report.** A few pages fall outside standard content and need a **custom page or component built first, in code, by the developer.** Once that page exists, staff can manage its content in Strapi like any other. The practical upshot: **most of the content refresh recommended below is a staff task, not a development project.** Updating stale dates, refreshing bios and photos, posting current announcements, and trimming expired grants can be done **at any time, in Strapi, by the people closest to the program** — with the developer available for the handful of custom builds. That makes the plan fast and inexpensive.

# Building on Sou Lynn’s content review

A **page-by-page review of the website by Sou Lynn** gave the July report a valuable head start — and **Sou Lynn’s** hands-on observations lined up almost exactly with what the analytics showed. Here is where each idea stands in September 2026.

| What Sou Lynn noticed | What the data says now | Where it stands |
|----|----|----|
| A news post marked *“last updated 3 years ago”*; bios and team info need refreshing | Announcements now lose 65% of visitors (July 50%); Biographies 69% | **Not yet.** The only announcement is still from December 11, 2023, and at least one biography has no photograph. Both are staff tasks in Strapi |
| Large blocks of text are hard to digest | Program Overview still loses 68% | **Built on the draft:** pages set out in headed sections and cards |
| Grants/training are shown as bare links | Grants 63% (July 81%), a real improvement; Training’s 62% (July 93%) is flattered by reviewers | **Partly built on the draft:** the Training page has “Register” and “Apply” buttons. The Grants page’s link comes from Strapi and still needs a staff edit |
| Add an **impact section** — quick stats + partner testimonials | Visitors still read only about 2.6 pages | **Waiting on content:** quotes and success stories from past cohorts (progress report, section 6) |
| Give each **cohort** its own page/subpage | Cohorts now loses 76% (July 60%) | **Built on the draft:** a section per cohort, waiting on write-ups and logos for its 43 organizations |
| Name and illustrate the **“PARLOR Process”** | The page exists, but nothing in the live site’s menu leads to it | **Built on the draft:** a diagram, and a place in the menu |

**Two of Sou Lynn’s ideas were made stronger, as July suggested:**

- **Sou Lynn’s refreshed-look idea.** The draft’s cleaner layout, colored section headers and card-based directory are **anchored to i2i’s established brand colors** (the blues, navy and orange/gold), so the refresh stays consistent and keeps its strong, compliant contrast — confirmed by the draft’s audit.

- **Sou Lynn’s “reveal-more” idea.** The draft’s expanding cohort sections open by **tap and by keyboard**, not by hovering, so they work for the **third of visitors on phones** and keep the site’s perfect accessibility score.

*In short: Sou Lynn’s review remains a genuinely useful roadmap. Most of the design half is now built; the content half is waiting on material only i2i has.*

# The recommendation: the phased plan, with progress

First, a note on spirit: none of this is a criticism of anyone’s work. Keeping a living program’s content current is a shared, ongoing job — and the site is built so staff can do most of it directly in Strapi, with no coding; each change goes live at the site’s next rebuild. The foundation is excellent, so the work ahead isn’t a rebuild; it’s a content refresh, with the visual polish already built and waiting. Here is July’s plan, with where each step stands.

[Chart: A three-phase roadmap with progress marked. Immediate, next few weeks: fix the three worst pages (built on the draft), no expired grants listed (done), keep the perfect scores (done), count only the live site (new, done). Interim, one to three months: refresh every key page (not started), clear next steps with buttons (built on the draft), start a review calendar (not started). Long-term, three to twelve months: visual refresh then re-test (built on the draft), grow content for search (not started), re-measure each quarter (done — this report).]

## Immediate — next few weeks (quick, high-impact, low-risk)

- **New — done: count only the live site.** Since September 23, 2026 the draft no longer carries the analytics tag, so people reviewing it are no longer counted as visitors to i2i.illinois.gov. The live site keeps its tag, and gets it back unchanged when the draft launches.
- **Update what’s visibly out of date.** Still the fastest way to rebuild trust: a current announcement (the only one is from December 2023), a photograph for every biography, and any finished events or past dates. **All editable directly in Strapi, with no coding; each change goes live at the site’s next rebuild.** One more, found after this check: the Privacy page still says the site uses Google Analytics, which sets cookies. The site uses Plausible, which ICJIA moved to from Google Analytics for privacy reasons. The policy text is in Strapi too, but changing it is a legal check.
- **The three worst pages.** Grant Opportunities improved after the May rebuild (81% → 63%, confirmed by the clean comparison). Training & Technical Assistance’s better figure (62%) comes from months that include reviewers, and the clean comparison shows no real change; on the draft it now has clear **“Register”** and **“Apply”** buttons. Program Overview has not improved (68%), and its fuller layout is on the draft.
- **Expired grant opportunities: done.** None are listed — the Grant Opportunities page describes ICJIA funding in general and links to ICJIA’s own funding page.
- **Guardrail: done.** The accessibility and performance checks were re-run for this report, and the scores held.

## Interim — 1 to 3 months (a systematic content refresh)

- **Make dense pages scannable** — short sections, bullet points, **bold** key takeaways. The draft’s layout is ready for this; the words are a staff task.
- **Add an impact section** — a few headline outcomes and short testimonials from partner organizations. Waiting on quotes and success stories from i2i.
- **Refresh the biographies** with current photos and roles (Sou Lynn’s “Meet the Team” idea).
- **Clarify the grant journey** — the draft gives Training & Technical Assistance its own clear next steps and restores Grant Opportunities as its own page.
- **Start a simple content calendar** so Announcements stay current — even four posts a year prevents the “abandoned” feeling. **Not started**, and now the single most visible gap: the newest post is nearly three years old.

## Long-term — 3 to 12 months (growth, then the visual refresh)

- **Launch the visual refresh — then re-test.** Built on the draft and audited on September 22, 2026 with no failures. It goes live once i2i supplies the content listed in section 6 of the [progress report](https://i2i-docs.netlify.app/i2i-v3-progress-report-v1.1.html), and is re-tested at launch.
- **Build out the cohorts** — a write-up for each of the 43 partner organizations, with mission, impact and a link. More quality pages give search engines more ways to find the program. (Technical SEO is already 100/100 — growth now comes from content depth.)
- **Expand “Cohort Graduations”** to every cohort; there is still one graduation page, from 2023.
- **Re-measure each quarter** against the **July 2026 baseline** and this September update (bounce rate, pages per visit, time on site). **The next one is due 6 to 8 weeks after the draft launches**, to show what the new site and fresh content do.

> **In one sentence.** The site still wins on speed, accessibility, and technical SEO, and more people are arriving than a year ago, so the surest next gain is still putting current, useful, well-structured content in front of them.

# Appendix: the detailed numbers

*Source: Plausible Analytics (a privacy-friendly, cookie-free measurement tool), for the 12 months to September 23, 2026 — exact counts from its data export, percentage changes from Plausible itself. Automated audits on September 23, 2026: Google Lighthouse 13.4.0 and axe-core 4.13.0. Every figure here is also in this report’s data file, `i2i-website-health-check.json`.*

## Overview — two time windows

*(Change shown is versus the previous, equal-length period. “pp” = percentage points. July’s figures in brackets.)*

| Metric              | Last 6 months | Last 12 months |
|---------------------|---------------|----------------|
| Unique visitors     | ≈ 1,000 (▲ 47%) [770, ▲ 13%] | ≈ 1,700 (▲ 28%) [≈ 1,500, ▲ 9%] |
| Visits / sessions   | 1,306 (▲ 55%) [956] | 2,153 (▲ 22%) [≈ 1,800] |
| Total pageviews     | 3,466 (▲ 64%) [≈ 2,400] | 5,582 (▲ 20%) [≈ 4,700] |
| Pages per visit     | 2.7 (▲ 0.1) [2.5] | 2.6 (▼ 0.1) [2.5] |
| Bounce rate         | 57% (▼ 1 pp) [61%] | 58% (▲ 4 pp) [58%] |
| Avg. visit duration | 2m 24s (▲ 24%) [2m 03s] | 2m 13s (▼ 9%) [2m 00s] |

## Visitors & engagement by month

| Month    | Visitors | Pageviews | Bounce | Avg. time |
|----------|----------|-----------|--------|-----------|
| Oct 2025 | 123      | 357       | 65%    | 1m 06s    |
| Nov 2025 | 103      | 354       | 58%    | 2m 17s    |
| Dec 2025 | 111      | 383       | 51%    | 2m 05s    |
| Jan 2026 | 135      | 490       | 52%    | 3m 10s    |
| Feb 2026 | 107      | 248       | 63%    | 1m 26s    |
| Mar 2026 | 109      | 284       | 61%    | 1m 04s    |
| Apr 2026 | 130      | 503       | 52%    | 2m 26s    |
| May 2026 | 120      | 524       | 56%    | 3m 26s    |
| Jun 2026 | 159      | 470       | 68%    | 2m 10s    |
| Jul 2026 | 196      | 501       | 62%    | 1m 52s    |
| Aug 2026 † | 237    | 923       | 49%    | 2m 50s    |
| Sep 2026 † (to the 23rd) | 165 | 545 | 59% | 1m 50s |

*† Includes some visits by people reviewing the draft site. July’s report showed July 2026 as 146 visitors; that was the month to date.*

## Top pages (12 months)

*Both forms of each address added together; bounce is for visits that began on the page.*

| Page                               | Visitors | Pageviews | Bounce | Time on page |
|------------------------------------|----------|-----------|--------|--------------|
| / (Home)                           | 987      | 1,778     | 45%    | 2m 23s       |
| /program-overview/                 | 385      | 641       | 68%    | 2m 22s       |
| /grant-opportunities/              | 363      | 505       | 63%    | 2m 43s       |
| /biographies/                      | 354      | 519       | 69%    | 1m 34s       |
| /cohorts/                          | 183      | 255       | 76%    | 1m 29s       |
| /training-and-technical-assistance/ | 166     | 241       | 62%    | 2m 22s       |
| /contact/                          | 136      | 202       | 68%    | 1m 37s       |
| /announcements/                    | 123      | 174       | 65%    | 0m 22s       |
| /resources/                        | 108      | 192       | 68%    | 0m 07s       |
| /graduations/2023-i2i-graduation/  | 85       | 117       | 81%    | 1m 54s       |

## How people find the site (traffic sources, 12 months)

| Source                       | Visitors | Bounce | Avg. time |
|------------------------------|----------|--------|-----------|
| Direct / typed / email links | 946      | 63%    | 2m 29s    |
| Google                       | 591      | 53%    | 1m 56s    |
| Bing                         | 152      | 52%    | 1m 31s    |
| Yahoo!                       | 35       | 47%    | 1m 27s    |
| DuckDuckGo                   | 24       | 50%    | 0m 58s    |
| icjia.illinois.gov           | 23       | 30%    | 3m 22s    |
| Facebook                     | 16       | 76%    | 0m 27s    |
| ChatGPT                      | 14       | 57%    | 2m 34s    |
| ltgov.illinois.gov           | 10       | 30%    | 4m 06s    |

*Note: search engines (Google, Bing, Yahoo, DuckDuckGo and Ecosia) together account for 803 visitors — a content-driven channel. AI assistants (ChatGPT 14, Copilot 1) are a small but growing source.*

## Visitors by device (12 months)

| Device           | Visitors | Bounce | Avg. time |
|------------------|----------|--------|-----------|
| Desktop / laptop | 1,111    | 56%    | 2m 24s    |
| Mobile phone     | 573      | 62%    | 1m 50s    |
| Tablet           | 4        | 75%    | 0m 20s    |

## Accessibility & performance audits (September 23, 2026)

| Audit | Result |
|----|----|
| Pages tested | The ten most-visited: Home, Program overview, Biographies, Grant opportunities, Training & technical assistance, Cohorts, Contact, Announcements, Resources, 2023 graduation |
| Lighthouse — desktop | Performance **100** · Accessibility **100** · Best practices **100** · SEO **100**, on all ten pages |
| Lighthouse — mobile | Accessibility **100** · Best practices **100** · SEO **100** on all ten; Performance **100** on eight, **99** on Contact and Resources (main image 2.0–2.1s; home page 1.7s) |
| axe-core (WCAG 2.1 AA) | **0 violations** — all ten pages, desktop and phone |
| Tools | Google Lighthouse 13.4.0 · axe-core 4.13.0 |

*Automated testing catches a large share of accessibility issues and is the standard first-pass audit; it is complemented by accessible-by-design development for the checks that require human judgment.*

## About this site’s technology

This is a **fully self-contained website** — its own domain, codebase, content system and hosting — **not part of a larger, monolithic ICJIA site.** It is **statically generated** with **Astro** (every page pre-built into ready-made files) from content authored in **Strapi 4** (a headless CMS running on **DigitalOcean**), and deployed on **Netlify’s** global network, with images optimized through the Netlify Image CDN. It moved to this technology on May 24, 2026. It is developed, maintained, and accessibility-tested by **Chris Schweda, ICJIA Web Developer.**
