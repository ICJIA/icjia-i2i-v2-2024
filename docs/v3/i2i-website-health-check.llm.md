# i2i.illinois.gov — Website Health Check — LLM-ready edition

July 2026

> **What this file is.** A plain-text copy of the health check at https://v3--i2i.netlify.app/docs/v3/i2i-website-health-check.html, prepared so that anyone — a manager, an accessibility advocate, an auditor — can paste it into an AI assistant (Claude, ChatGPT, Gemini or any other) and ask it questions. Charts are replaced with their written descriptions in square brackets; nothing else is changed.
>
> **How to use it.** Paste the whole file into the assistant, then ask, for example: "Summarise the health of this website in five bullet points." "Which recommendations could staff do this month, without a developer?" "What changed compared with a year earlier, and why does the report think so?" "Is anything here internally inconsistent?"
>
> **What it covers.** The live i2i.illinois.gov as it was in July 2026, before the rebuild. Visitor and engagement figures come from Plausible Analytics, a privacy-friendly, cookie-free measurement tool; the audit scores from Google Lighthouse and axe-core, on desktop and phone. The rebuilt draft is covered by the separate IDS Accessibility Assessment, at https://v3--i2i.netlify.app/docs/v3/IDS-accessibility-assessment-i2i-v3draft.llm.md.

---

*What the numbers say, and a practical plan to grow visits and engagement*

Prepared by Chris Schweda, ICJIA Web Developer · July 2026


## TL;DR

- **Technically, the site is in great shape** — fast, secure, and fully accessible (perfect 100/100 audit scores), maintained by a single in-house developer.
- **More people are visiting** than a year ago (up about 9%).
- **But engagement has slipped** — bounce is up and visits are a little shorter; the most likely reason is that some content has gone stale.
- **The highest-value fix is content, not a rebuild** — and most of it can be updated by staff directly in the site’s content system, with no developer needed.
- **Suggested path:** refresh the content first, in three manageable phases (immediate / interim / long-term), then a visual refresh — keeping the perfect scores intact.

> **The short version.** The website is in excellent technical shape — fast, secure, and fully accessible, with perfect audit scores on desktop and phone, all maintained and accessibility-checked by a single in-house developer. More people are visiting than a year ago. The concern is what happens *after* they arrive: visitors leave a little faster and read fewer pages than they used to. The most likely driver is that much of the content has gone stale — so the highest-value next step is to **refresh the content first, then apply a visual refresh.** A recent page-by-page review by Sou Lynn points to the same fixes.

## In this report

- **The headline** — what’s up, and what’s slipping
- **What the words mean** — plain-language definitions
- **The good news** — how people find the site
- **The concern** — why they leave so quickly
- **Accessibility & legal compliance** — the audits, the rulebooks, and website-vs-file accessibility
- **How the site is built & maintained** — one developer, and the Strapi content system
- **Building on Sou Lynn’s review** — the best ideas already on the table
- **The recommendation** — a phased plan: immediate, interim, long-term
- **Appendix** — the detailed numbers, for anyone who wants them

# The headline: more visitors, less engagement

[Chart: Four summary tiles for the past 12 months: Visitors about 1,500, up 9 percent (good); Bounce rate 58 percent, up 4 points (bad); Pages per visit 2.5, lower (bad); Time on site 2 minutes, down 25 percent (bad).\]

*More people are arriving, but they engage a little less once they do: bounce is up, and visits are shorter than a year ago. Pages per visit is essentially flat.*

Both the **6-month** and the **12-month** view tell the same story, which is what makes it trustworthy rather than a one-month blip:

| What we measure | Last 6 months | Last 12 months | Direction |
|----|----|----|----|
| **Visitors** (people) | 770 (▲ 13%) | ≈ 1,500 (▲ 9%) | Growing — good |
| **Bounce rate** (leave right away) | 61% (▲ 6 pts) | 58% (▲ 4 pts) | Getting worse |
| **Pages per visit** | 2.5 | 2.5 | Flat (and low) |
| **Time on site** | 2m 03s (▲ 7%) | 2m 00s (▼ 25%) | Down over the year |

*Reading it in plain terms: the site is doing a good job of getting people to the door, and a worsening job of inviting them in. Time-on-site ticked up slightly in the last six months, but is still down about a quarter from a year ago.*

# What these words mean

*A few terms come up throughout this report. Here they are in everyday language.*

> **Bounce rate.** The share of visitors who look at just **one page and then leave**, without clicking anything else. Picture someone opening the front door of a shop, glancing around from the doorway, and walking straight back out. A little bouncing is normal — but a *rising* bounce rate means more people aren’t finding a reason to stay.

> **Stale content.** Information that **hasn’t been updated in a long time** — old dates, finished events, past grant deadlines, a news post from three years ago. Stale pages quietly erode trust (*“is this program even still running?”*), and Google tends to rank fresh, current pages **above** ones that look abandoned.

> **Organic search / SEO.** The visitors who arrive by **typing something into Google or Bing and clicking a result** — for free, no advertising. “SEO” is the work of helping search engines understand and recommend your pages. Search engines strongly favor content that is **current, clear, and useful**.

> **Engagement.** How much visitors actually **do** once they arrive — how many pages they read, how long they stay, whether they take a next step. Higher engagement is the goal: it’s what turns a visit into a grant application or a new cohort member.

# The good news: people are finding the site

[Chart: Bar chart of visitors per month from August 2025 to July 2026, ranging from about 103 to 159, with the two most recent months the highest.\]

*Traffic is healthy and gently growing. The two most recent months are the busiest of the year. Getting people to the site is **not** the problem.*

[Chart: Horizontal bar chart of how people find the site over 12 months: Direct 805, Search engines 689, Links from other websites 70, Social media 18.\]

*About **4 in 10 visitors arrive from search engines** (Google, Bing and others) — a channel that runs entirely on content quality. “Direct” is mostly bookmarks, typed addresses and email links. Social media sends very few visitors, and they leave almost immediately.*

> **Why this points to content.** In the accessibility audit later in this report, the site’s technical SEO already scores a perfect 100/100 — the on-page technical work is essentially done. So the main remaining lever for growing search traffic is fresher, deeper content (alongside the usual outreach and links). That is where the largest, most reliable gains are likely to come from.

# The concern: they leave quickly

[Chart: Bar chart of bounce rate each month from August 2025 to July 2026, rising from the high 40s and low 50s toward the mid and high 60s, with a green dashed line marking a healthy 50 percent.\]

*The green line marks a healthy 50%. A year ago the site sat near it; the most recent months (68% in June, 64% in July) are among the worst all year. More and more visitors are leaving after a single page.*

[Chart: Horizontal bar chart of bounce rate by page: Training and technical assistance 93 percent, Grant opportunities 81 percent, Contact 81 percent, Biographies 66 percent, Program overview 65 percent, Cohorts 60 percent, Announcements 50 percent, Home 44 percent, Resources 42 percent.\]

*The home page works well (44%). The pages that **lose** visitors are the high-value, high-intent ones — where someone is actively looking for grants or training. “Training & technical assistance” loses 93% of visitors in about **5 seconds** — often a sign of a thin or out-of-date page.*

*A note on scale: i2i is a modest-traffic site (about 125 visitors a month), so these page-level percentages are directional signals rather than precise figures — the pattern across pages matters more than any single number.*

*\* Contact pages naturally bounce high — people grab a phone number or email and go — so its 81% is less of a concern than the grant and training pages.*

[Chart: Horizontal bar chart comparing desktop at 66 percent of visitors (55 percent leave right away) with mobile at 34 percent (65 percent leave right away).\]

*A **third of visitors are on a phone**, and they give up faster than desktop visitors (65% vs. 55%). Whatever we refresh needs to look and read well on a small screen first.*

# Accessibility & legal compliance

**What “accessibility” means.** Building the website so **everyone** can use it — including people with disabilities: visitors who are blind or have low vision (and use screen-reader software or magnify the screen), who are deaf or hard of hearing (and need captions), who can’t use a mouse (and navigate by keyboard), or who have cognitive differences. An accessible site is also easier for *everyone*, works better on phones, and tends to rank higher on Google. For a government website, it is **also the law**.

## First — an important distinction: websites vs. files

“Accessibility” actually covers **two separate things:** the **website itself** (its pages, menus, colors, headings and links) and the **files people download from it** (Word, PDF, PowerPoint, Excel). They are checked with **different tools**, and a site can ace one while failing the other. **The scores in this report are about the website.** The files are covered separately — see *The other half: accessible files*, at the end of this section.

**The good news: the *website* passes every automated check — a perfect result.**

[Chart: Google Lighthouse audit results showing four score rings all at 100 out of 100 — Performance, Accessibility, Best practices, and SEO — with a banner noting axe-core found 0 accessibility violations across the Home, Grant opportunities, and Biographies pages.\]

*Verified in July 2026 with the two industry-standard tools auditors use — Google Lighthouse and axe-core — on both desktop and phone. Perfect 100s across the board, and **zero** accessibility violations on every page tested.*

## The guidelines — a federal foundation, with Illinois additions

Two **federal** rulebooks set the bar — and, importantly, they apply to **both websites and the files posted on them.** The **Illinois** rulebook then adds a little more on top.

> **ADA Title II — Digital Accessibility (federal — the starting point).** The Americans with Disabilities Act is the federal civil-rights law for people with disabilities. **Title II covers state and local governments — which includes this website.** In April 2024 the U.S. Department of Justice issued its **Digital Accessibility rule**, setting one official technical standard for government **websites *and* electronic files** alike: **WCAG 2.1 Level AA** (see below). The compliance deadline for a state as large as Illinois was **April 24, 2026** — which has now arrived, and **this site already meets it**.

> **WCAG 2.1+ (the international rulebook).** The Web Content Accessibility Guidelines spell out exactly what an accessible website must do. They’re built on four ideas — content must be **Perceivable, Operable, Understandable, and Robust** — and come in three levels: **A** (basic), **AA** (the standard the law points to), and **AAA** (gold-standard extras). The newest version, **WCAG 2.2** (2023), adds even more checks, such as larger tap targets and clearer keyboard focus. This site meets **2.1 AA** and goes **beyond** the minimum in places — for example, paragraph line-spacing meets the stricter **AAA** guideline, and color contrast exceeds the AA minimum.

> **IITAA 2.1 (Illinois law).** The **Illinois Information Technology Accessibility Act** requires Illinois state agencies and universities to make their websites and technology accessible. Crucially, IITAA **largely mirrors the federal guidelines**: it takes the federal standard (**WCAG 2.1 AA**) as its **starting point**, then adds **a few Illinois-specific requirements** on top. Because this is an Illinois state-government site, IITAA applies — and meeting WCAG 2.1 AA means the site meets **IITAA 2.1** as well.

## How this site measures up

| Rulebook | Who it applies to | The bar it sets | This site |
|----|----|----|----|
| **ADA Title II** (federal) | Gov websites **and files** | WCAG 2.1 AA (deadline April 2026) | Website: **Meets** — 100/100, 0 violations |
| **WCAG 2.1 / 2.2** (international) | All websites | Level AA | **Meets AA, and exceeds it** in places (AAA line-spacing, stronger contrast) |
| **IITAA 2.1** (Illinois) | Illinois agencies & universities | Federal standard **+ Illinois additions** | **Meets** |

*These results are for the **website**. The accessibility of downloadable **files** is a separate matter — handled by the tool described next.*

> **One honest note, so the claim is bullet-proof.** A perfect automated score is the **strongest possible signal at this level**, and it’s the same first-pass audit a compliance reviewer would run. Automated tools can’t judge every human factor (like whether alt-text is *meaningful*), so the site pairs these perfect scores with accessible-by-design development — the reason it passes so cleanly. **Bottom line: the foundation is not the problem, and any future redesign must be re-tested so it stays this way.**

## The other half: accessible files (Word, PDF, PowerPoint, Excel)

Everything above is about the **website itself.** But there is a **second, separate kind of accessibility** these scores do **not** touch: the **files** people download — **Word documents, PDFs, PowerPoint decks, and Excel spreadsheets.**

> **Why files are their own problem.** A perfectly accessible website can still host a **badly inaccessible file** — for example, a PDF that is really just a *scanned picture* of a page, from which a blind visitor’s screen reader cannot read a single word. Websites and files are checked with **different tools** and must be handled **separately** — and ADA Title II covers **both.**

**So none of the perfect scores in this report say anything about the files posted on the site.** ICJIA handles that second half with a dedicated tool of its own.

**The ICJIA Accessibility Checker — [audit.icjia.app](https://audit.icjia.app).** Built in coordination with **Carolyn Tierney**, the accessibility coordinator in ICJIA’s **Research & Analysis (R&A)** unit, it lets **any content author check a file before publishing it** — no special expertise required. An author uploads a **PDF, Word, PowerPoint, or Excel** document and gets back an **instant accessibility score** — measured across the **WCAG 2.2 (and 2.1) Level AA, ADA Title II, and Illinois IITAA** categories — plus **detailed findings and plain-language guidance for fixing each issue.**

It was recently upgraded with **VeraPDF** — a rigorous, industry-standard PDF validator — to add **PDF/UA** checks (**PDF/UA** is the specialized standard that makes a PDF readable by screen readers). The checker is **used every day at ICJIA**, has proven very successful in helping authors, and is **continuously checked, updated, and refined** for accuracy.

*The two halves together cover the whole picture: this report verifies the **website** is accessible, and the ICJIA Accessibility Checker keeps the **files** that go on it accessible, too.*

# How the site is built and maintained

**One developer builds, maintains, and accessibility-checks the entire site.** The perfect scores on the previous page aren’t a one-time result from an outside consultant — they are maintained continuously by a single in-house developer, **Chris Schweda (ICJIA Web Developer)**, who re-runs the accessibility, performance, and compliance checks as part of normal upkeep. One person is accountable for keeping the site fast, accessible, and legally compliant — and a modern setup is what makes that possible.

## It’s its own site — built in a modern, “static” way

**This is a fully self-contained website, not a page buried inside a larger system.** It has its own address (**i2i.illinois.gov**), its own design, and its own separate machinery. It is *not* part of a big, monolithic ICJIA website — which means it can be updated, secured, and improved on its own, without waiting on anything else.

Here is how a page actually reaches a visitor — three steps, each running on a **different cloud service**:

[Chart: A three-step diagram. Step 1 WRITE: staff add text and photos in the Strapi dashboard, hosted on DigitalOcean. Step 2 BUILD: Astro pre-assembles every page into ready-made files. Step 3 PUBLISH: Netlify delivers the finished pages worldwide.\]

1.  **Write.** Staff add and edit content — text and photos — in the **Strapi** dashboard (more on this below). Strapi runs on a cloud server at **DigitalOcean**.
2.  **Build.** The site is then **“statically generated”** — a tool called **Astro** takes that content and **pre-assembles every page into a finished, ready-made file, ahead of time.** Think of it like **printing a magazine once**, rather than re-typing each page for every reader who picks it up.
3.  **Publish.** Those finished pages are handed to **Netlify** — a *second* cloud service — which stores copies around the world and delivers them to visitors **instantly**.

**Why this modern setup matters, in plain terms:**

- **It’s fast.** Because pages are pre-built, a visitor’s device just downloads a finished page — nothing has to be assembled on the spot. This is a big reason the site scores **100/100 for performance**.
- **It’s secure.** The public site is just static files. There is **no live database sitting on the open internet** for anyone to attack — the content system is kept safely separate.
- **It’s resilient.** The content system (on DigitalOcean) and the public website (on Netlify) are **separate**. Even if the editing dashboard were briefly offline, the live public site keeps serving normally.
- **It’s independent.** As its own encapsulated site spread across these services, it can be maintained and upgraded on its own schedule.

## What a content management system is

So how can one developer support a whole program’s worth of content? Through a **content management system.**

> **Content management system (CMS).** The friendly, behind-the-scenes **dashboard where authorized staff add and edit the website’s words and photos themselves** — like editing a document — and publish those changes to the live site, with **no coding and no waiting on a developer.** Most people have heard of **WordPress**, but WordPress is just the best-known of *dozens* of CMS platforms. This site uses a different, more modern one: **Strapi** (version 4).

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

**The one exception — and what it means for this report.** A few pages fall outside standard content and need a **custom page or component built first, in code, by the developer.** Once that page exists, staff can manage its content in Strapi like any other. The practical upshot: **most of the content refresh recommended below is a staff task, not a development project.** Updating stale dates, refreshing bios and photos, posting current announcements, and trimming expired grants can be done **today, in Strapi, by the people closest to the program** — with the developer available for the handful of custom builds. That makes the plan fast and inexpensive.

# Building on Sou Lynn’s content review

A recent **page-by-page review of the website by Sou Lynn** is a valuable head start — and, encouragingly, **Sou Lynn’s** hands-on observations line up almost exactly with what the analytics show. When a careful human read-through and the traffic data point to the *same* pages, we can act with confidence. **Sou Lynn’s review is especially strong on content**, which is precisely where the data says the opportunity is.

| What Sou Lynn noticed | The data agrees | The opportunity |
|----|----|----|
| A news post marked *“last updated 3 years ago”*; bios and team info need refreshing | Announcements & biographies are among the higher-bounce, stale-feeling pages | Update dates, names, photos and quotes — a fast credibility win |
| Large blocks of text are hard to digest | Content pages bounce high (Overview 65%, Grants 81%) | Break text into short sections, bullets and **bold** takeaways |
| Grants/training are shown as bare links | “Training” loses 93% of visitors in ~5s; “Grants” 81% | Turn links into clear **“Apply” / “Register”** buttons with a next step |
| Add an **impact section** — quick stats + partner testimonials | Visitors read only 2.5 pages and that’s falling | Social proof invites people to read on and stay longer |
| Give each **cohort** its own page/subpage | The site is thin; few pages carry traffic | More quality pages = more ways for search to find you |
| Name and illustrate the **“PARLOR Process”** | Program pages are abstract and bounce | A named, visual framework is memorable and shareable |

**Two of Sou Lynn’s ideas can be made even stronger:**

- **Sou Lynn’s refreshed-look idea.** The instinct here — a cleaner, white-background layout with colored section headers and a card-based directory — is well-aligned with readability and accessibility. To make it bullet-proof, **anchor the new palette to i2i’s established brand colors** (the blues, navy and orange/gold already built into the site) so the refresh stays consistent and keeps its strong, compliant contrast.

- **Sou Lynn’s “reveal-more” idea.** Letting visitors click to expand extra detail is a great way to make dense pages approachable. Building these as **tap- and keyboard-friendly expand/collapse sections** (rather than hover-only) ensures they work for the **third of visitors on phones** — where there is no mouse to hover — and keeps the site’s perfect accessibility score.

*In short: Sou Lynn’s review is a genuinely useful roadmap. The plan below simply sequences those ideas by impact and effort, and pairs each with the data that backs it up.*

# The recommendation: a phased plan

First, a note on spirit: none of this is a criticism of anyone’s work. Keeping a living program’s content current is a shared, ongoing job — and, as the last section showed, the site is built so staff can do most of it directly in Strapi, without waiting on a developer. The foundation is already excellent, so the work ahead isn’t a rebuild; it’s a content refresh, with a visual polish to follow. Here it is, sequenced from quick wins to long-term growth.

[Chart: A three-phase roadmap ribbon. Immediate, next few weeks: fix the three worst pages, remove expired grants, keep the perfect scores. Interim, one to three months: refresh every key page, add clear next steps, start a review calendar. Long-term, three to twelve months: visual refresh then re-test, grow content for search, re-measure each quarter.\]

## Immediate — next few weeks (quick, high-impact, low-risk)

- **Update what’s visibly out of date.** Start with the items Sou Lynn flagged — the news post marked *“updated 3 years ago,”* staff photos and bios, and any finished events or past dates. **These are all editable directly in Strapi, no developer needed** — the fastest way to rebuild trust.
- **Fix the three worst-performing pages** the data identifies: **Training & Technical Assistance** (93% leave in ~5s), **Grant Opportunities** (81%), and **Program Overview**. Make sure each has current information and one clear next step.
- **Turn bare links into buttons.** Add obvious **“Register for the grant course”** and **“Apply for funding”** buttons (the ICJIA GATA links) instead of plain URLs, so high-intent visitors have somewhere to go.
- **Remove or clearly label any expired grant opportunities.**
- **Guardrail:** the developer re-runs the free accessibility and performance checks after edits (a few minutes) so the perfect scores stay perfect.

## Interim — 1 to 3 months (a systematic content refresh)

- **Make dense pages scannable** — short sections, bullet points, **bold** key takeaways and simple diagrams, exactly as Sou Lynn recommends for the Overview.
- **Add an impact section** — a few headline outcomes and short testimonials from partner organizations. This gives visitors a reason to keep reading.
- **Refresh the biographies** with current photos, roles and an optional contact or LinkedIn link (Sou Lynn’s “Meet the Team” idea).
- **Name and picture the process** — Sou Lynn’s **“PARLOR Process”** (Planning, Administration, Resources, Learning, Optimization, Relationships) turns an abstract approach into something memorable.
- **Clarify the grant journey** — combine or clearly cross-link “Training & Technical Assistance” and “Grant Opportunities” so people seeking funding follow one obvious path.
- **Start a simple content calendar** so Announcements stay current — even a quarterly update prevents the “abandoned” feeling.
- Build any **“reveal-more” interactions as tap/keyboard-friendly** sections, so they work on phones and preserve accessibility.

## Long-term — 3 to 12 months (growth, then the visual refresh)

- **Build out the cohorts** — a page (or subpage) per cohort and per partner organization, with mission, impact and a link, as Sou Lynn suggests. More quality pages give search engines more ways to find you and visitors more to explore. (Remember: technical SEO is already 100/100 — growth now comes from content depth.)
- **Expand “Cohort Graduations”** to cover every cohort, with a rotating photo gallery and any available video.
- **Then do the visual refresh** Sou Lynn sketched — the cleaner splash, the card-based directory with clear calls to action, colored section headers — **anchored to i2i’s established brand colors.** This is genuinely worth doing; it’s simply the highest-value step *after* the content is current.
- **Re-test after any redesign** — accessibility, performance and SEO — so the site keeps its perfect scores.
- **Re-measure each quarter** against today’s baseline (bounce rate, pages per visit, time on site) to confirm the content work is paying off.

> **In one sentence.** The site already wins on speed, accessibility, and technical SEO, so the surest next gain is putting current, useful, well-structured content in front of the people who are already showing up.

# Appendix: the detailed numbers

*Source: Plausible Analytics (a privacy-friendly, cookie-free measurement tool), for the 12 months ending July 2026. Automated audits: Google Lighthouse 13.4.0 and axe-core 4.12.1.*

## Overview — two time windows

*(Change shown is versus the previous, equal-length period. “pp” = percentage points.)*

| Metric              | Last 6 months | Last 12 months |
|---------------------|---------------|----------------|
| Unique visitors     | 770 (▲ 13%)   | ≈ 1,500 (▲ 9%) |
| Visits / sessions   | 956 (▲ 11%)   | ≈ 1,800 (▲ 1%) |
| Total pageviews     | 2,400 (▲ 5%)  | 4,700 (▼ 3%)   |
| Pages per visit     | 2.5 (▼ 0.1)   | 2.5 (▼ 0.1)    |
| Bounce rate         | 61% (▲ 6 pp)  | 58% (▲ 4 pp)   |
| Avg. visit duration | 2m 03s (▲ 7%) | 2m 00s (▼ 25%) |

## Visitors & engagement by month

| Month    | Visitors | Pageviews | Bounce | Avg. time |
|----------|----------|-----------|--------|-----------|
| Aug 2025 | 103      | 347       | 48%    | 1m 14s    |
| Sep 2025 | 121      | 390       | 55%    | 1m 41s    |
| Oct 2025 | 123      | 357       | 65%    | 1m 06s    |
| Nov 2025 | 103      | 354       | 58%    | 2m 17s    |
| Dec 2025 | 111      | 383       | 51%    | 2m 05s    |
| Jan 2026 | 135      | 490       | 52%    | 3m 10s    |
| Feb 2026 | 107      | 248       | 63%    | 1m 26s    |
| Mar 2026 | 109      | 284       | 61%    | 1m 04s    |
| Apr 2026 | 130      | 503       | 52%    | 2m 26s    |
| May 2026 | 120      | 524       | 56%    | 3m 26s    |
| Jun 2026 | 159      | 470       | 68%    | 2m 10s    |
| Jul 2026 | 146      | 330       | 64%    | 1m 31s    |

## Top pages (12 months)

| Page                               | Visitors | Pageviews | Bounce | Avg. time |
|------------------------------------|----------|-----------|--------|-----------|
| / (Home)                           | 891      | 1,600     | 44%    | 2m 47s    |
| /program-overview                  | 266      | 377       | 65%    | 0m 46s    |
| /biographies                       | 251      | 389       | 66%    | 1m 26s    |
| /grant-opportunities               | 236      | 286       | 81%    | 1m 20s    |
| /cohorts                           | 134      | 175       | 60%    | 1m 10s    |
| /resources                         | 99       | 199       | 42%    | 1m 11s    |
| /training-and-technical-assistance | 80       | 115       | 93%    | 0m 05s    |
| /announcements                     | 75       | 109       | 50%    | 4m 27s    |
| /contact                           | 71       | 95        | 81%    | 0m 27s    |
| /graduations/2023-i2i-graduation   | 53       | 69        | 67%    | 1m 26s    |

## How people find the site (traffic sources, 12 months)

| Source                       | Visitors | Bounce | Avg. time |
|------------------------------|----------|--------|-----------|
| Direct / typed / email links | 805      | 61%    | 2m 19s    |
| Google                       | 533      | 55%    | 1m 43s    |
| Bing                         | 119      | 60%    | 1m 46s    |
| Yahoo!                       | 21       | 58%    | 1m 27s    |
| Facebook                     | 18       | 74%    | 0m 25s    |
| icjia.illinois.gov           | 16       | 31%    | 2m 45s    |
| DuckDuckGo                   | 16       | 50%    | 0m 53s    |
| ChatGPT                      | 9        | 67%    | 1m 41s    |

*Note: search engines (Google + Bing + Yahoo + DuckDuckGo) together account for roughly 690 visitors — a content-driven channel. “ChatGPT” appearing at all is a sign that AI assistants are beginning to surface the site’s content, too.*

## Visitors by device (12 months)

| Device           | Visitors | Bounce | Avg. time |
|------------------|----------|--------|-----------|
| Desktop / laptop | 962      | 55%    | 2m 08s    |
| Mobile phone     | 497      | 65%    | 1m 46s    |
| Tablet           | 4        | 75%    | 0m 20s    |

## Accessibility & performance audits (July 2026)

| Audit | Result |
|----|----|
| Lighthouse — desktop | Performance **100** · Accessibility **100** · Best practices **100** · SEO **100** |
| Lighthouse — mobile | Performance **100** · Accessibility **100** · Best practices **100** · SEO **100** (first paint 1.2s, main content 1.7s) |
| axe-core (WCAG 2.1 AA) | **0 violations** — Home, Grant opportunities, Biographies |
| Tools | Google Lighthouse 13.4.0 · axe-core 4.12.1 (current versions) |

*Automated testing catches a large share of accessibility issues and is the standard first-pass audit; it is complemented by accessible-by-design development for the checks that require human judgment.*

## About this site’s technology

This is a **fully self-contained website** — its own domain, codebase, content system and hosting — **not part of a larger, monolithic ICJIA site.** It is **statically generated** with **Astro** (every page pre-built into ready-made files) from content authored in **Strapi 4** (a headless CMS running on **DigitalOcean**), and deployed on **Netlify’s** global network, with images optimized through the Netlify Image CDN. It is developed, maintained, and accessibility-tested by **Chris Schweda, ICJIA Web Developer.**
