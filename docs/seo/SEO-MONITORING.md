# SEO monitoring

How to measure whether the SEO work brings customers, not only traffic.

## Current setup

| Tool | Status | Access needed |
| --- | --- | --- |
| Google Analytics 4 | Installed once (`G-P7JJ7DGW93`); page views only | GA4 admin, to mark key events |
| Google Tag Manager | Not installed. Not needed; add it only if marketing tags multiply | n/a |
| Google Search Console | Unknown: no verification tag in the code; may be verified through DNS | Google account with access to the domain's DNS or to Search Console |
| Bing Webmaster Tools | Unknown | Microsoft account; can import from Search Console |
| Google Business Profile | Exists (rating shown on the site); insights not reviewed | Profile owner login |
| Netlify Forms | Working; every booking is stored in the Netlify dashboard | Netlify login |
| Merchant Center | Not applicable (nothing sold online) | n/a |

## Setup tasks (need the owner's accounts)

1. **Search Console.** Add a Domain property for `immortalauto.com`, verified with a DNS TXT record at the domain registrar. Submit `https://immortalauto.com/sitemap.xml`. Link it to GA4 (GA4 Admin → Product links).
2. **Bing Webmaster Tools.** Sign in, choose "Import from Google Search Console", and confirm the sitemap.
3. **GA4 key events** (after stage 2 is live): Admin → Events → mark `phone_click` and `generate_lead` as key events.
4. **Google Business Profile:** check Performance monthly (calls, direction requests, website clicks, searches).

## Events added by the website (stage 2)

| Event | When it fires | Parameters |
| --- | --- | --- |
| `phone_click` | Tap or click on any 780-504-7505 link | `link_location` (header, footer, page section) |
| `generate_lead` | Booking form submitted successfully | `service` (the service type chosen) |
| `book_click` | Click on any Book or Schedule button | `link_location` |

No personal information (name, email, phone, VIN) is sent to GA4.

## Key performance indicators

| KPI | Source | Starting point | Direction |
| --- | --- | --- | --- |
| Pages indexed | Search Console → Pages | To record (likely low; see C1) | Up to all sitemap pages |
| Organic impressions | Search Console → Performance | To record | Up |
| Organic clicks | Search Console → Performance | To record | Up |
| Click-through rate by page | Search Console → Performance | To record | Up; rewrite titles on high-impression, low-CTR pages |
| Average position for the 10 main terms | Search Console (by query); monthly manual check from Sherwood Park | To record | Up |
| Map-pack visibility | Manual monthly check from Sherwood Park, or BrightLocal (paid, optional) | To record | Up |
| Booking form leads | Netlify Forms count; GA4 `generate_lead` | Netlify count since mid-December 2026 | Up |
| Phone taps from the website | GA4 `phone_click` | Starts after stage 2 | Up |
| Calls from the profile | Google Business Profile → Performance | To record | Up |
| Google reviews | Google Business Profile | To record (directory shows 49) | Steady monthly growth |
| Organic leads per month | GA4: key events where session source = organic | Starts after stage 2 | Up |
| Revenue from organic search | Shop records: ask new customers how they found the shop and note it on the work order | Not tracked today | Tracked |

Revenue attribution needs the shop's help: GA4 can't see invoices. The simplest reliable method is a "How did you hear about us?" field on the work order (Google search, Google Maps, referral, repeat, other). Compare it monthly with organic leads.

## Monthly review (30 minutes)

1. **Search Console:**
   - clicks, impressions and CTR against last month
   - the Pages report: any new errors or "Crawled – not indexed"
   - the top 20 queries: any new terms worth a page or FAQ?
2. **GA4:** key events by landing page and source.
3. **Netlify:** form submissions count.
4. **Business Profile:** calls, directions and new reviews.
5. **Manual check:** search the 10 main terms (KEYWORD-MAPPING.md) from a private window with the location set to Sherwood Park; note positions.
6. Record the results in a simple monthly table, and note in SEO-CHANGELOG.md any changes made that month.

## Alerts worth setting up

- Search Console emails for indexing errors (on by default once verified)
- Netlify form notification to info@immortalauto.com (already set up)
