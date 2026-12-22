# Technical SEO

Measured December 22, 2026 against https://immortalauto.com. Lab measurements are labelled as such. No real-visitor (field) data was available.

## Current setup

| Item | Finding |
| --- | --- |
| Stack | React 18 single-page app, Vite 5 build, React Router 6, react-helmet-async for meta tags |
| Hosting | Netlify (auto-deploys from GitHub `main`) |
| Rendering | Client-side only. `dist/index.html` is served for every route via the `/* → /index.html 200` rewrite in `netlify.toml` |
| HTTPS | Valid, HSTS enabled (`max-age=31536000`) |
| Redirects | `www` → bare domain (301, forced); `http` → `https` (301); `/blog/*` → `/know-your-truck/*` (301) |
| robots.txt | Allows everything; points to the sitemap |
| Sitemap | 33 URLs, hand-written, no `lastmod` |
| Server response (TTFB) | 0.28–0.49 s from five requests in a row (measured from outside Alberta; Netlify edge, `Cache-Status: Netlify Edge`) |
| Compression | Brotli on JS and CSS |

## 1. Pre-rendering

**Problem (C1–C3):** every URL returns the same HTML shell: 22 words, the home page's title and description, and a canonical tag pointing to the home page. Real content and per-page tags only exist after JavaScript runs.

**Recommended approach: a build-time pre-render script with no new framework.**

1. Add `src/entry-server.jsx`, which renders `<App>` for a given URL using `StaticRouter` and `react-dom/server` (already installed with React) inside `HelmetProvider`.
2. In `src/main.jsx`, switch `createRoot().render()` to `hydrateRoot()` when the page already has pre-rendered content.
3. Add `scripts/prerender.mjs`, which:
   - builds the route list from the same data files the app uses (`data/services.js`, `data/brands.js`, `data/blog.js`) plus the fixed pages
   - renders each route and writes `dist/<route>/index.html` with that page's title, description, canonical, Open Graph tags and JSON-LD in the `<head>`
   - writes `dist/404.html`
   - writes `dist/sitemap.xml` from the same route list (fixes M2)
4. Change the build command to `vite build && vite build --ssr src/entry-server.jsx && node scripts/prerender.mjs`.
5. In `netlify.toml`, remove the `/* → /index.html 200` catch-all. Netlify then serves each pre-rendered file directly, and unknown paths get `404.html` with a real 404 status (fixes C4). Keep the `www` and `/blog` redirects.
6. Remove the hard-coded title, description, keywords, canonical and Open Graph tags from `index.html` (each page now has its own).

**Things to handle:**

- **Fade-in animations.** Framer Motion's `initial={{ opacity: 0 }}` would be rendered into the HTML, so pre-rendered text is invisible until JavaScript loads. Crawlers still read the text. For visitors, render the above-the-fold hero visible from the start (this also helps LCP).
- **Browser-only code.** `window` and `document` access must stay inside `useEffect` (it already does in `ScrollToTop`, `DatePicker` and the reviews section). Check the Google Maps iframe and the reviews marquee in the server render.
- **Netlify Forms.** The hidden `contact` form must stay in the HTML template so Netlify keeps detecting it.

**Alternatives considered:** `vite-react-ssg` or `vite-plugin-prerender` add dependencies and constraints. A full framework move (Next.js, Astro) is more change than needed. The custom script uses only what's already installed.

**How to verify:** `curl` every sitemap URL and check each returns its own `<title>`, `<h1>`, one canonical and its body text. Unknown URLs must return 404. Lighthouse's canonical audit must pass. Use Search Console URL Inspection after deploying.

## 2. Indexing directives and duplicates

- Exactly one `<link rel="canonical">` per page, pointing to itself (`https://immortalauto.com/path`, no trailing slash, matching the sitemap).
- Add `<meta name="robots" content="noindex">` to the 404 page only.
- If brand pages are merged (M4), 301-redirect each removed brand URL to `/brands` and remove it from the sitemap.

## 3. Redirects

| From | Today | Recommended |
| --- | --- | --- |
| `http://www.immortalauto.com/` | 301 → `https://www.immortalauto.com/` → 301 → `https://immortalauto.com/` (2 hops) | One hop: check the Netlify primary domain setting; the `netlify.toml` rule already forces www → bare |
| `http://immortalauto.com/` | 301 → https (1 hop) | No change |
| `/blog`, `/blog/*` | 301 → `/know-your-truck` | Keep |

## 4. Structured data

Current schema is valid JSON-LD but only added by JavaScript (it moves into the HTML with pre-rendering):

| Schema | Where | Gaps |
| --- | --- | --- |
| `AutoRepair` | Every page (`App.jsx`) | Missing `postalCode`, `geo` (latitude/longitude), `logo`, `hasMap`, `sameAs` (Google profile, Facebook, Instagram), `@id` |
| `FAQPage` | `/faq` | Fine. Google now shows FAQ rich results mainly for government and health sites, so expect no rich snippet; the markup still helps machines understand the page. |
| `Article` | Blog posts | Add `datePublished`, `dateModified` and `image` |

**Add:**

- `Service` on each service page: `serviceType`, a `provider` reference to the business `@id`, and `areaServed`. Add `offers` with a price only where the site displays that same price.
- `BreadcrumbList` on service, brand and blog pages, matching visible breadcrumbs (add visible breadcrumbs too).
- `WebSite` on the home page, with `name` and `url`.

**Do not add:**

- `aggregateRating` or `Review`. Google ignores ratings a business publishes about itself, and copying Google reviews into markup breaks its guidelines.
- `Product` or `Offer` for brand pages, because nothing is sold online.

**How to verify:** Google Rich Results Test and the Schema.org validator on the pre-rendered pages.

## 5. Performance

Lighthouse 12 lab results, December 22, 2026 (mobile = simulated mid-range phone on slow 4G):

| Page | Device | Score | LCP | TBT | CLS | FCP |
| --- | --- | --- | --- | --- | --- | --- |
| Home | Mobile | 53 | 5.8 s | 670 ms | 0 | 3.3 s |
| Home | Desktop | 94 | 1.3 s | 10 ms | 0.042 | 1.1 s |
| Services | Mobile | 45 | 5.2 s | 1,470 ms | 0.012 | 3.4 s |
| Services | Desktop | 84 | 1.3 s | 240 ms | 0.016 | 1.0 s |
| Contact | Mobile | 54 | 5.4 s | 800 ms | 0 | 2.9 s |
| Contact | Desktop | 88 | 1.9 s | 50 ms | 0.001 | 1.1 s |

Targets ("good" by Google's thresholds): LCP ≤ 2.5 s, INP ≤ 200 ms, CLS ≤ 0.1. INP can only be measured from real visitors. Check Search Console's Core Web Vitals report once enough traffic exists; TBT is the lab stand-in.

**Causes and fixes, in order of expected gain:**

1. **JavaScript (418 KB, 127 KB compressed, in one file loaded on every page; about 130 KB unused per page).** Split by route with `React.lazy`. Pre-rendering means content no longer waits for the script.
2. **Render-blocking Google Fonts (0.6–1.1 s on mobile).** Self-host the Bebas Neue and Inter WOFF2 files in `public/fonts`, preload the two used above the fold, and use `font-display: swap`. No new dependency is needed.
3. **Hero animations.** The home page's LCP element is the hero headline, which fades in by design. Render it visible from the start.
4. **Unsplash images** (1600 px from a third-party server) on Services and Contact. Replace them with local responsive WebP files, like the shop photos already in `public/`.
5. **Caching (M3).** Today everything is sent with `max-age=0, must-revalidate`, so returning visitors re-check every file. Add to `netlify.toml`:

   ```toml
   [[headers]]
     for = "/assets/*"
     [headers.values]
       Cache-Control = "public, max-age=31536000, immutable"
   [[headers]]
     for = "/*.webp"
     [headers.values]
       Cache-Control = "public, max-age=2592000"
   ```

6. **Third-party scripts.** Only GA4 (`gtag.js`, loaded `async`). That's acceptable; don't add Tag Manager unless it's needed.

**Already fine:**

- the shop photos are compressed WebP files (77–166 KB) with mobile versions (`-sm.webp`)
- images below the fold load lazily
- the hero images are marked as high priority
- layout shift is near zero

## 6. Accessibility

Lighthouse accessibility scores are 92–95. The failing check is colour contrast: some low-opacity white text (for example `text-white/25` and `text-white/30`) sits on dark backgrounds. Raise those to at least `text-white/60`, or check them with a contrast tool. Form labels exist. The booking calendar has ARIA labels and keyboard-reachable buttons.

## 7. Crawlability checklist (after stage 1)

- [ ] Every sitemap URL returns 200 with its own title, H1, description and single canonical
- [ ] Unknown URLs return 404 with the 404 page
- [ ] `robots.txt` still allows everything and lists the sitemap
- [ ] Sitemap contains only 200, canonical URLs, with `lastmod`
- [ ] No internal links point to redirects
- [ ] JSON-LD passes the Rich Results Test
- [ ] Netlify still detects the `contact` form (Forms dashboard), and a test submission arrives
