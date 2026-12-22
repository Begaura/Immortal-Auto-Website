# SEO changelog

Every significant SEO change is recorded here: what changed, why, the expected benefit and how it was verified. Newest first.

| Date | Change | Reason | Expected benefit | Verified by | Commit |
| --- | --- | --- | --- | --- | --- |
| 2026-12-22 | Postal code T8A 3X5 added to the visible address and business schema; "Free diagnostic estimate" removed (the $140 scan is the real price); buttons, top bar and other white-on-orange areas use a deeper orange (#C2410C) | Owner confirmed postal code and pricing; white on #F97316 was 2.8:1, below the 4.5:1 accessibility minimum | Consistent name/address/phone for local search; no conflicting price claims; readable buttons (5.2:1) | Local build; schema shows postalCode; screenshots of home and Services reviewed | see git log |
| 2026-12-22 | **Stage 3:** unique titles and descriptions; one real H1 on home, Services and service pages (visual design unchanged); shared AutoRepair schema with `@id`, WebSite, Service, BreadcrumbList and fuller Article schema; visible breadcrumbs on service, brand and blog pages; home tiles, footer services and blog posts link to service pages; 1200×630 share image and apple-touch-icon; contact page contrast fixes; stale Vercel workflow removed | C3, H4, M-series schema and linking items in SEO-AUDIT.md | Each page can rank for its own terms; Google understands the business, services and page hierarchy; link value flows to service pages; better-looking shares | Local build: 72 JSON-LD blocks, all valid; titles/H1s checked on every route; no hydration errors on 11 routes; desktop and mobile screenshots reviewed | fdcb2f9 |
| 2026-12-22 | **Stage 2:** GA4 events `phone_click` (with header/footer/page location), `book_click` and `generate_lead` (after a successful booking) | H2: leads were not measured | See which pages and sources produce calls and bookings | Browser test recorded `phone_click` and `book_click`; `generate_lead` still needs one real submission | 546402b |
| 2026-12-22 | **Stage 1:** every page pre-rendered to its own static HTML at build time (33 pages), with its own title, canonical and content; real 404 page (noindex) and 404 status; sitemap generated at build with `lastmod`; long-term caching for `/assets/*` and images; hero text shown immediately | C1, C2, C4, H8 | Bing, AI tools and Google see full content on first fetch; no more pages canonicalised to the home page; no soft 404s; faster repeat visits and earlier LCP | Local build: each page has one correct canonical, one H1, its own content; 404 has noindex; sitemap has 33 URLs; hidden Netlify form still present | 6ceaba4 |
| 2026-12-22 | SEO audit completed; documents in `docs/seo/` created. **No website changes.** | Starting point before optimization | n/a | n/a | 55df3a3 |

## Starting measurements (before any SEO changes)

Recorded December 22, 2026.

**Lighthouse 12 (lab):**

| Page | Mobile perf | Mobile LCP | Desktop perf | Desktop LCP | SEO score (mobile) |
| --- | --- | --- | --- | --- | --- |
| Home | 53 | 5.8 s | 94 | 1.3 s | 100 |
| Services | 45 | 5.2 s | 84 | 1.3 s | 92 |
| Contact | 54 | 5.4 s | 88 | 1.9 s | 92 |

**Raw HTML (what non-JavaScript crawlers receive):** 3,239 bytes and 22 words on every URL. Title "Immortal Automotive Performance Inc. | Heavy Duty Truck Repair Edmonton". Canonical `https://immortalauto.com/` on every URL.

**Status codes:** unknown URLs return 200 (soft 404).

**To record once access is available:** Search Console indexed pages, impressions, clicks and CTR (last 3 months); Google Business Profile calls and direction requests; Google review count; GA4 sessions from organic search.

## Related site changes before the audit

These were made in December 2026 and affect lead tracking:

- Contact form moved from an unconfigured Resend function to Netlify Forms
- Vehicle fields, a VIN field and a booking calendar (blocking weekends and Alberta holidays) added
