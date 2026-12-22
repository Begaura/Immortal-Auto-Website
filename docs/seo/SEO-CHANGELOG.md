# SEO changelog

Every significant SEO change is recorded here: what changed, why, the expected benefit and how it was verified. Newest first.

| Date | Change | Reason | Expected benefit | Verified by | Commit |
| --- | --- | --- | --- | --- | --- |
| 2026-12-22 | SEO audit completed; documents in `docs/seo/` created. **No website changes.** | Starting point before optimization | n/a | n/a | not committed |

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
