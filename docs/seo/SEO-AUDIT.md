# Immortal Auto: SEO audit

**Site:** https://immortalauto.com
**Business:** Immortal Automotive Performance Inc., 114 Sioux Rd, Sherwood Park, AB, 780-504-7505
**Audit date:** December 22, 2026
**Status:** Audit only. No website changes have been made. See [IMPLEMENTATION-PLAN.md](IMPLEMENTATION-PLAN.md) for the plan awaiting approval.

Related documents: [TECHNICAL-SEO.md](TECHNICAL-SEO.md) · [KEYWORD-MAPPING.md](KEYWORD-MAPPING.md) · [COMPETITOR-ANALYSIS.md](COMPETITOR-ANALYSIS.md) · [CONTENT-STRATEGY.md](CONTENT-STRATEGY.md) · [LOCAL-SEO.md](LOCAL-SEO.md) · [SEO-MONITORING.md](SEO-MONITORING.md) · [SEO-90-DAY-ROADMAP.md](SEO-90-DAY-ROADMAP.md) · [SEO-CHANGELOG.md](SEO-CHANGELOG.md)

---

## 1. Summary

The site has better content than most local competitors, but search engines and AI tools can barely read it.

Every address on immortalauto.com, including made-up ones, returns the same 22-word HTML file. That file's title and description are the home page's, and its canonical tag tells search engines the page is a copy of the home page. Each page's real content appears only after JavaScript runs. Google runs JavaScript, but later and less reliably. Bing is weaker at it, and AI crawlers (ChatGPT, Perplexity, Claude) generally don't run it at all.

The damage is already visible. A search result for the Services page shows the site-wide "heavy duty… fleet maintenance" description instead of the page's own. Lighthouse scores the site's SEO at 92–100 because it tests after JavaScript has run, so the score hides the problem.

**The three things that matter most:**

1. **Make every page readable without JavaScript.** Pre-render each page to its own HTML file at build time. The design doesn't change. (Issues C1–C4.)
2. **Decide on positioning.** The home page and the site-wide description target "heavy duty truck repair" and "fleet maintenance". The rest of the site serves pickups and diesel trucks. In Sherwood Park, Hart Transmission already owns the heavy-duty and fleet niche with certified technicians. (Issue H1.)
3. **Give each money-making service its own page, and measure leads.** Brakes and oil changes are priced but have no page, and phone taps and form submissions aren't tracked. (Issues H2, H3.)

### Assessment by area

These are qualitative ratings based on the evidence below. They are not Google metrics, and no numeric score is given because none could be measured honestly.

| Area | Rating | Basis |
| --- | --- | --- |
| Technical SEO | **Poor** | JavaScript-only content, wrong canonical, soft 404s, no asset caching (C1–C4, M3) |
| On-page SEO | Fair | Good per-page titles exist in code but aren't in the HTML crawlers receive; weak home H1; cannibalizing Services H1 |
| Content quality | Fair | Honest, specific tone; service pages are short (66–116 words); 5 solid blog posts (392–520 words); brand pages thin (21–28 words) |
| Keyword targeting | Fair | Local intent is right; "heavy duty" mismatch; no pages for brakes, oil changes or engine platforms |
| Local SEO | Unknown to fair | Address consistent on the site, but no postal code; Google Business Profile not reviewed (needs login) |
| E-commerce SEO | Not applicable | Nothing is sold online (see section 5) |
| Performance | Fair | Desktop good (84–94); mobile poor (45–54, LCP 5.2–5.8 s) |
| Structured data | Fair | Valid AutoRepair, FAQPage and Article schema, but only added by JavaScript and missing key fields |
| Competitive positioning | Fair | Strong reviews (5.0 from 49 on a directory) but no visible warranty, licences or years in business; competitors show all three |
| Backlinks | Unknown | Needs a paid tool (Ahrefs or Semrush) to verify |
| AI search visibility | **Poor** | AI crawlers that don't run JavaScript see an almost empty site |
| Conversion | Fair | Clear phone and booking prompts, working booking form; conflicting diagnostic price; unverified claims; no tracking |

---

## 2. What the business offers (from the site)

Taken only from the site's own content. Nothing here is assumed.

- **Specialty services with their own pages:** engine diagnostics and rebuilds; transmission repair and rebuilds; suspension and steering; electrical diagnostics; HVAC (AC and heat); performance upgrades (ECU tuning, exhaust, intake and intercooler, diesel fuel systems).
- **Priced standard services (no pages):** oil change (from $90), brake pads (from $150 per axle), tire rotation (from $55), AC recharge (from $189), check engine light scan (from $140), transmission service (from $220).
- **Listed on the home page only:** general repair, axle repair, coolant system repair, fleet maintenance.
- **Brands installed:** 15 brand pages, covering performance and diesel brands (BTR, Texas Speed, BD Diesel, Borla, Corsa, FlowPro, Speed Engineering, Circle D, AC Delco, Raybestos) and accessories (BAK, Truxedo, Husky Liners, WeatherTech).
- **Customers:** truck and diesel owners, daily drivers through performance builds. Performance work leans GM/LS-LT (FAQ).
- **Area:** Sherwood Park and the greater Edmonton area.
- **Booking:** phone or text, plus a web booking form (Netlify Forms) with vehicle details and a calendar.
- **Hours:** Monday–Friday, 9 AM to 5 PM.

---

## 3. Verified issues

Each issue below was confirmed on the live site or in the code on December 22, 2026.

### Critical

#### C1. Page content exists only after JavaScript runs

- **Evidence:** `curl https://immortalauto.com/services/hvac-repair` returns 3,239 bytes containing 22 words and no H1. Every route returns the identical file.
- **Affected:** all 33 URLs in the sitemap. Files: `vite.config.js`, `src/main.jsx`, `package.json`, `netlify.toml`.
- **Why it matters:** Bing and AI crawlers may index empty pages. Google queues JavaScript rendering, which delays indexing, and may never render low-priority pages.
- **Fix:** Pre-render every route to static HTML at build time and hydrate in the browser. See [TECHNICAL-SEO.md](TECHNICAL-SEO.md#1-pre-rendering).
- **SEO impact:** Very high. **Business impact:** Very high: the prerequisite for every other gain.
- **Difficulty:** Medium. **Priority:** Critical. **Dependencies:** none.

#### C2. Every page's canonical tag points to the home page

- **Evidence:** `index.html` hard-codes `<link rel="canonical" href="https://immortalauto.com/">`. After JavaScript runs, React Helmet adds a second, correct canonical. Lighthouse flags the Services and Contact pages with "Document does not have a valid rel=canonical".
- **Affected:** every page except the home page. Files: `index.html`, `src/components/Seo.jsx`.
- **Why it matters:** Google may treat every page as a duplicate of the home page and leave it out of results.
- **Fix:** Remove the hard-coded canonical; output exactly one correct canonical in each pre-rendered page.
- **SEO impact:** Very high. **Difficulty:** Low (with C1). **Priority:** Critical.

#### C3. The same generic title and description on every page

- **Evidence:** every page's raw HTML carries the title "Immortal Automotive Performance Inc. | Heavy Duty Truck Repair Edmonton" and the description "Heavy duty truck repair, diesel engine diagnostics, transmission rebuilds, and fleet maintenance…". A web search result for `immortalauto.com/services` showed this generic description.
- **Affected:** all pages. File: `index.html`.
- **Why it matters:** Duplicate snippets get fewer clicks, and they advertise positioning the business may not want.
- **Fix:** Pre-rendered per-page titles and descriptions (C1), using the wording in [KEYWORD-MAPPING.md](KEYWORD-MAPPING.md).
- **SEO impact:** High. **Difficulty:** Low (with C1). **Priority:** Critical.

#### C4. Missing pages return 200 OK (soft 404s)

- **Evidence:** `/this-page-does-not-exist` and `/services/fake-service` both return status 200. The app has no not-found route, so unknown service or brand slugs silently redirect in the browser.
- **Affected:** `src/App.jsx`, `netlify.toml` (the `/* → /index.html 200` rewrite).
- **Why it matters:** Mistyped or old URLs can be indexed as duplicates of real pages, and Google's Search Console reports soft-404 errors.
- **Fix:** A real 404 page, served with status 404 (see TECHNICAL-SEO.md).
- **SEO impact:** Medium. **Difficulty:** Low. **Priority:** Critical (part of the C1 change).

### High priority

#### H1. Unclear positioning: "heavy duty" versus pickups and diesel

- **Evidence:** The home page title says "Heavy Duty Truck & Diesel Repair". The site-wide description and meta keywords say "heavy duty truck repair… fleet maintenance". An earlier site update removed heavy-duty references elsewhere. The service pages describe pickup and diesel work.
- **Affected:** `src/pages/Home.jsx`, `index.html`.
- **Why it matters:** Pages rank for the terms they target. "Heavy duty truck repair" in Sherwood Park is targeted by Hart Transmission (certified heavy-duty technicians, CAA and AMA approved, 30 years), and in Edmonton by Steve's Diesel (Cummins-certified). Customers with semis who arrive and find a pickup shop leave.
- **Fix:** Decide the target customer. The recommendation is "truck & diesel repair" for pickups and light/medium diesel trucks. Update titles and copy to match.
- **SEO impact:** High. **Business impact:** High. **Difficulty:** Low. **Priority:** High. **Dependencies:** owner decision.

#### H2. No conversion tracking

- **Evidence:** GA4 (`G-P7JJ7DGW93`) is loaded once in `index.html`. No `gtag` events exist anywhere in `src/`.
- **Why it matters:** Without tracking phone taps, form submissions and Book clicks, there's no way to tell which pages, searches or changes bring customers.
- **Fix:** Add `phone_click`, `generate_lead` and `book_click` events; mark the first two as key events in GA4. See [SEO-MONITORING.md](SEO-MONITORING.md).
- **SEO impact:** None directly. **Business impact:** High. **Difficulty:** Low. **Priority:** High. **Dependencies:** GA4 admin access to mark key events.

#### H3. Services customers search for have no page

- **Evidence:** The home page lists 12 services and the price table lists 6; only 6 specialty services have pages. Brake repair, oil changes, axle repair, coolant system repair and fleet maintenance have no page. No page names an engine platform (Duramax, Power Stroke, Cummins), even though the FAQ says performance work leans GM/LS-LT.
- **Why it matters:** A search for "brake repair Sherwood Park" has no matching page on the site. Local competitors (Steve's Diesel, Park Muffler, Hart) all have separate service pages.
- **Fix:** New pages per [CONTENT-STRATEGY.md](CONTENT-STRATEGY.md).
- **SEO impact:** High. **Business impact:** High. **Difficulty:** Medium. **Priority:** High. **Dependencies:** facts from the shop.

#### H4. Weak internal linking to service pages

- **Evidence:** The 12 home-page service tiles aren't links. The footer's 8 service links all go to `/services`. The 5 blog posts contain no links to service pages. FAQ, Service Areas and Know Your Truck are linked only in the footer.
- **Affected:** `Home.jsx`, `Footer.jsx`, `Navbar.jsx`, `data/blog.js`, `BlogPost.jsx`.
- **Fix:** Link each tile and footer item to its service page, and add a "Related service" link to each blog post.
- **SEO impact:** Medium–high. **Difficulty:** Low. **Priority:** High.

#### H5. Conflicting diagnostic price

- **Evidence:** The Services page says "Free diagnostic estimate". The price table on the same page says "Check Engine Light Scan from $140".
- **Why it matters:** It looks like a bait offer, invites complaints and undermines trust signals.
- **Fix:** State the real policy, for example: "$140 scan, credited toward the repair if you go ahead."
- **Difficulty:** Low. **Priority:** High. **Dependencies:** owner confirmation.

#### H6. Claims that need proof

- **Evidence:** Home page stats "100% Satisfaction Guarantee", "300+ Trucks Serviced" and "24hr Avg. Turnaround", and the line "Sherwood Park's most trusted diesel and truck specialists".
- **Why it matters:** Claims the shop can't back up are a trust and advertising-standards risk. Google's quality guidelines also weigh trustworthiness.
- **Fix:** Confirm and explain them (what the guarantee covers), or replace them with checkable facts (Google rating and count, years in business, licence).
- **Difficulty:** Low. **Priority:** High. **Dependencies:** owner confirmation.

#### H7. Thin service pages

- **Evidence:** The six specialty pages have 66–116 words each (description plus bullet list). Competitors' equivalent pages: Park Muffler about 1,100 words, Hart about 900, Steve's about 600–700, Brad's about 650.
- **Fix:** Expand each to 600–1,000 useful words: symptoms, process, price, turnaround and FAQs. See CONTENT-STRATEGY.md.
- **SEO impact:** High. **Difficulty:** Medium. **Priority:** High. **Dependencies:** shop input.

#### H8. Slow on phones

- **Evidence:** Lighthouse 12 mobile: home 53, Services 45, Contact 54; LCP 5.2–5.8 s; blocking time 670–1,470 ms.
- **Fix:** See [TECHNICAL-SEO.md](TECHNICAL-SEO.md#5-performance).
- **SEO impact:** Medium. **Business impact:** Medium–high (mobile visitors leave slow pages). **Difficulty:** Medium. **Priority:** High.

### Medium priority

| ID | Issue | Evidence | Fix | Files |
| --- | --- | --- | --- | --- |
| M1 | Structured data incomplete and JavaScript-only | The AutoRepair schema lacks `postalCode`, `geo`, `logo`, `hasMap` and `sameAs`. No Service or BreadcrumbList schema. All schema is injected by JavaScript. | Fuller schema rendered into HTML; see TECHNICAL-SEO.md §4 | `App.jsx`, `ServiceDetail.jsx` |
| M2 | Sitemap maintained by hand | No `<lastmod>`; pages added later must be remembered by hand | Generate during the build from the route data | `public/sitemap.xml` |
| M3 | No browser caching | Hashed JS, CSS and images are sent with `Cache-Control: public,max-age=0,must-revalidate` | Mark `/assets/*` as immutable for 1 year; cache images for 30 days | `netlify.toml` |
| M4 | Thin brand pages | 15 pages with 21–28-word descriptions | Expand the brands you install most; merge the others into the Brands page (with redirects) | `data/brands.js` |
| M5 | Weak headings | Home H1 "Your Truck. Our Obsession." names no service or place; Services H1 "Truck Engine & Transmission Specialists" competes with those two service pages; service and brand detail pages have no H2 | Per KEYWORD-MAPPING.md | page files |
| M6 | Incomplete address details | No postal code anywhere on the site | Add to the footer, Contact page and schema | `Footer.jsx`, `Contact.jsx`, `App.jsx` |
| M7 | Third-party stock photos | Contact and Services load 1600 px Unsplash images from images.unsplash.com | Replace with the existing shop photos or new ones | `Contact.jsx`, `Services.jsx` |
| M8 | Low-contrast text | Lighthouse colour-contrast failures; accessibility scores 92–95 | Raise contrast on the faintest grey text | `index.css`, pages |
| M9 | Thin Service Areas page | Two short cards | Add genuinely useful facts (routes from Edmonton, drive times, pickup or towing if offered) | `ServiceAreas.jsx` |

### Low priority

| ID | Issue | Fix |
| --- | --- | --- |
| L1 | `http://www.immortalauto.com` redirects twice before reaching the bare domain | Redirect straight to `https://immortalauto.com` |
| L2 | The social share image is WebP, which some platforms don't preview | 1200×630 JPG |
| L3 | `meta keywords` tag is ignored by search engines | Remove |
| L4 | No apple-touch-icon | Add a 180×180 PNG |
| L5 | `.github/workflows/deploy.yml` still deploys to Vercel on every push | Remove |

---

## 4. Potential issues needing investigation

These can't be verified from the code or the live site. Each needs an account login or a paid tool.

| Item | Why it matters | What's needed |
| --- | --- | --- |
| Is Search Console verified, and how many pages are indexed? | Confirms how much C1–C3 is hurting right now | Google Search Console access |
| Google Business Profile categories, services, photos and review count | Likely the biggest single source of calls | Profile owner login |
| Map-pack ranking for "truck repair Sherwood Park" and related terms | The real local visibility | A search from Sherwood Park, or a rank tracker |
| Backlinks and referring domains | Authority compared with competitors | Ahrefs, Semrush or Moz (paid) |
| Real-visitor Core Web Vitals | Lab tests aren't field data; INP needs field data | Search Console Core Web Vitals report or PageSpeed Insights field data |
| Sherwood Park Echo listing | Search showed Immortal's name associated with a Park Mazda listing | Check the listing and request a correction |
| Licences and credentials (AMVIC, Red Seal, warranty terms) | Trust signals competitors display | Owner confirmation |

---

## 5. E-commerce SEO

**Not applicable.** The site sells nothing online: there's no cart, product catalogue, prices for parts or checkout. The brand pages describe parts the shop installs. Product schema, Merchant Center feeds and fitment data should not be added, because the site would be making product claims (price, availability) it doesn't support.

If online parts sales are ever planned, that's a separate project.

---

## 6. AI search visibility

- **Crawler access:** `robots.txt` allows all crawlers, which is fine. The blocker is C1: AI crawlers that don't run JavaScript receive 22 words.
- **Entity consistency:** The business name, address and phone are consistent across the site. "Immortal Automotive Performance Inc." should be used in the same form everywhere, including directories (see LOCAL-SEO.md).
- **Direct answers:** The FAQ and the Know Your Truck posts are well suited to AI answers once crawlable. Expanded service pages with a clear "how much / how long / what's included" structure help further.
- **Credibility:** AI summaries draw on reviews and third-party mentions. Directory consistency and review growth matter as much as on-site work.
- **Not recommended as a priority:** `llms.txt` files and other AI-specific tricks. They have no demonstrated effect; the established basics above do.

---

## 7. Conversion review

**What works:**

- the phone number is in the header and on every page
- a Book button appears on every service page
- the booking form is working, with vehicle fields, a calendar and holiday blocking
- the honest, plain-spoken tone
- real customer reviews in the reviews section

**What causes friction:**

- H5: the conflicting diagnostic price
- H6: unverified claims
- no warranty information anywhere on the site, while Hart and Brad's both state theirs
- no years in business, licences or team names on the About page
- the reviews section shows 5 written reviews and a 5.0 rating, but not the total review count, which is the strongest proof available
- slow mobile loading (H8)
