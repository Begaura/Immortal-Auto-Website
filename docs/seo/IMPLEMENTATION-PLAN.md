# Implementation plan

**Status: awaiting approval.** No website changes have been made.

## Ground rules

- All work happens on a branch called `seo-improvements`, never directly on `main`. Pushing `main` deploys the live site.
- Each stage is its own set of commits, reviewed on a Netlify deploy preview before merging.
- Nothing merges to `main` (goes live) without the owner's approval.
- **No URL changes** without a 301 redirect. No pages or content are deleted without approval.
- No paid services or new accounts. New dependencies only where unavoidable, and named here first.
- Visual identity, the booking form (Netlify Forms, calendar, holidays) and GA4 stay as they are.
- Every change is recorded in [SEO-CHANGELOG.md](SEO-CHANGELOG.md) with its reason and expected benefit.

## Stages

Ordered by business impact. Stages 1–3 need no new content from the shop; stage 4 does.

### Stage 1: Make every page readable to search engines (Critical)

Fixes C1–C4, M2, M3, L1, L3. Details are in [TECHNICAL-SEO.md](TECHNICAL-SEO.md).

| Task | Files |
| --- | --- |
| Build-time pre-render of every route (server render with `react-dom/server`, hydrate in the browser) | `src/entry-server.jsx` (new), `src/main.jsx`, `scripts/prerender.mjs` (new), `package.json` |
| One title, description, canonical, Open Graph set and JSON-LD per page in the HTML | `index.html`, `src/components/Seo.jsx`, `JsonLd.jsx` |
| Real 404 page with status 404 | `src/pages/NotFound.jsx` (new), `src/App.jsx`, `netlify.toml` |
| Sitemap generated during the build, with `lastmod` | `scripts/prerender.mjs`; remove `public/sitemap.xml` |
| Long-term caching for hashed assets and images | `netlify.toml` |
| Single-hop `http://www` redirect | Netlify domain settings or `netlify.toml` |
| Remove the `meta keywords` tag | `index.html` |
| Hero text visible without waiting for animation | `src/pages/Home.jsx`, `Services.jsx`, `Contact.jsx` |

**New dependencies:** none expected.

**Done when:**

- every sitemap URL returns its own title, H1, single canonical and body text without JavaScript
- unknown URLs return 404
- the Lighthouse canonical audit passes
- a booking form test submission arrives in Netlify

### Stage 2: Track leads (High)

Fixes H2.

| Task | Files |
| --- | --- |
| `phone_click` event on every `tel:` link | shared call buttons, `Navbar.jsx`, `Footer.jsx`, pages |
| `generate_lead` event when the booking form submits successfully | `src/pages/Contact.jsx` |
| `book_click` event on Book and Schedule buttons | pages and components |

**Done when:** events appear in GA4 DebugView (owner or developer with GA4 access).

**Owner action:** mark `phone_click` and `generate_lead` as key events in GA4.

### Stage 3: On-page fixes (High)

Fixes C3 (wording), H4, H5, M1, M5, M6, M8, L2, L4, L5.

| Task | Files |
| --- | --- |
| Titles, descriptions and H1s from [KEYWORD-MAPPING.md](KEYWORD-MAPPING.md) | all pages |
| Link home tiles, footer service links and blog posts to service pages | `Home.jsx`, `Footer.jsx`, `data/blog.js`, `BlogPost.jsx` |
| Fuller AutoRepair schema; Service, BreadcrumbList and WebSite schema; Article dates | `App.jsx`, `ServiceDetail.jsx`, `BlogPost.jsx` |
| Visible breadcrumbs on service, brand and blog pages | detail pages |
| Postal code in the footer and on the Contact page | `Footer.jsx`, `Contact.jsx` |
| Fix the diagnostic price wording | `Services.jsx` |
| Contrast fixes on faint text | `index.css`, pages |
| 1200×630 JPG share image; apple-touch-icon | `public/`, `Seo.jsx` |
| Remove the old Vercel GitHub workflow | `.github/workflows/deploy.yml` |

**Needs from the owner:**

- the positioning decision (H1)
- the diagnostic policy (H5)
- the postal code
- profile links for the schema

### Stage 4: Content (High, ongoing)

Fixes H3, H6, H7, M4, M9. Details are in [CONTENT-STRATEGY.md](CONTENT-STRATEGY.md).

| Task | Notes |
| --- | --- |
| New pages: diesel truck repair hub, brake repair, oil change and maintenance | New URLs, added to the sitemap and linked from the home page, footer and Services page |
| Expand the six existing service pages to the template | Keep the current copy as the opening |
| Trust content: About page, warranty, credentials, review count | Only confirmed facts |
| Confirm or replace the home page stats | H6 |
| Brand pages: expand the top brands, merge the rest with 301 redirects | Needs the owner's list of brands installed most |
| Service Areas page improvements | Confirmed facts only |

**Process:**

1. I draft each page from the shop's answers.
2. The owner reviews the draft.
3. The page is published.

### Stage 5: Speed (Medium)

Fixes H8, M7. Details are in [TECHNICAL-SEO.md](TECHNICAL-SEO.md#5-performance).

| Task | Files |
| --- | --- |
| Split JavaScript by route (`React.lazy`) | `App.jsx` |
| Self-host fonts, preload the above-the-fold fonts | `index.html`, `public/fonts/`, `index.css` |
| Replace Unsplash images with local responsive images | `Contact.jsx`, `Services.jsx`, `public/` |

**Done when:**

- mobile LCP is under 2.5 s in Lighthouse on the home, Services and Contact pages (lab target)
- field data is checked in Search Console once available

## Testing after every stage

- Build succeeds; every route renders without console errors
- Every internal link resolves (no 404s; no links to redirects)
- Booking form: required fields, calendar (weekends and holidays blocked), successful submission arriving in Netlify
- Mobile and desktop layout checked by screenshot
- `curl` checks for title, canonical, H1 and status code on every sitemap URL
- Lighthouse before and after on the same pages, recorded in SEO-CHANGELOG.md

## Decisions needed before starting

1. Approve stages 1–3, which can start immediately.
2. Positioning: pickups and diesel, or include heavy-duty and fleet?
3. The answers in the "Facts to confirm" list (SEO-AUDIT.md §4 and CONTENT-STRATEGY.md), needed for stages 3–4.
