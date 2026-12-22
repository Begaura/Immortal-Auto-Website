# Content strategy

The goal is fewer, deeper pages that answer what a truck owner needs to know before booking. Every page must be built from facts the shop confirms. Nothing in a draft goes live as fact until the owner approves it.

## Current content inventory

| Type | Count | Length | Assessment |
| --- | --- | --- | --- |
| Specialty service pages | 6 | 66–116 words | Good voice, too short to rank against 600–1,100-word competitor pages |
| Brand pages | 15 | 21–28-word description each | Thin |
| Blog posts (Know Your Truck) | 5 | 392–520 words | Useful and accurate; need links to service pages, dates and photos |
| FAQ | 6 questions | Short answers | Good; extend with price, warranty and engine questions |
| About | 1 | Story and values | Missing people, years, licences and warranty |
| Service Areas | 1 | Two short cards | Thin |

## Recommended site structure

```
/                                  Home (truck & diesel repair, Sherwood Park)
/services                          All services + starting prices
  /services/diesel-truck-repair    NEW hub: Duramax · Power Stroke · Cummins sections
  /services/engine-diagnostics-rebuild
  /services/transmission-repair-rebuild
  /services/brake-repair           NEW
  /services/oil-change-maintenance NEW
  /services/suspension-steering
  /services/electrical-diagnostics
  /services/hvac-repair
  /services/performance-upgrades
/brands                            Brands we install (consolidated)
  /brands/[top brands]             Keep and expand only those installed often
/know-your-truck                   Articles, each linked to a service
/faq
/about
/service-areas
/contact
```

**Not recommended:**

- **Separate city pages** (for example "/truck-repair-edmonton"). The shop has one location, so these would be near-duplicate doorway pages. The Service Areas page covers the area honestly.
- **Product, category or comparison pages.** Nothing is sold online.
- **DPF or EGR delete pages.** Competitors advertise them, but removing emissions equipment carries legal and warranty risk.
- **Separate pages per engine (Duramax, Power Stroke, Cummins) at first.** Start with one diesel hub with a section per engine. Split an engine into its own page only once the shop has enough engine-specific content (common failures, jobs done, photos) to make it substantially different.

## Template for service pages

Each service page, new or expanded, follows this structure. The target length is 600–1,000 words; length follows usefulness, not a word count.

1. **H1:** service + "Sherwood Park" (see KEYWORD-MAPPING.md).
2. **Opening (2–3 sentences):** who it's for, and the honest promise (diagnose first, approve the price first).
3. **H2 "Signs you need…":** symptoms in the customer's words.
4. **H2 "What we check and do":** the shop's actual process.
5. **H2 "Pricing":** the starting price where the site already shows one, what changes it, and the diagnostic policy (H5).
6. **H2 "How long it takes":** a realistic turnaround (the shop to confirm).
7. **H2 "Trucks we work on":** makes, engines and platforms (the shop to confirm).
8. **H2 "Questions":** 3–5 real customer questions with direct answers.
9. **Photos:** real work from the shop, with descriptive alt text.
10. **Links:** related services, a related blog post, and the booking CTA.

## New pages

### 1. Diesel truck repair (hub)

- **Why:** No Sherwood Park competitor names diesel pickup engines. Edmonton competitors do.
- **Needs from the shop:**
  - which engines (Duramax LB7–L5P, Power Stroke 6.0/6.4/6.7, Cummins 5.9/6.7, EcoDiesel, LWN)
  - the common jobs on each (injectors, turbos, EGR coolers, DPF and DEF faults, fuel systems)
  - real job examples and photos
- **Draft H2s:**
  - Duramax repair
  - Power Stroke repair
  - Cummins repair
  - Emissions system diagnosis (DPF, EGR, DEF)
  - Cold-weather diesel problems
  - Pricing and diagnostics
  - Questions

### 2. Brake repair

- **Why:** Priced on the site (from $150 per axle) and on the booking form; a frequent search.
- **Needs:** what the price includes; when rotors and calipers are needed; heavier trucks and towing setups; brake fluid service; brands used (Raybestos is on the brand list).

### 3. Oil change and maintenance

- **Why:** Priced (from $90); the most common first visit for a new customer.
- **Needs:** diesel vs. gas oil change price; what the safety check covers; recommended intervals for Alberta driving; synthetic oil options.

### 4. Optional (owner decides)

- **Fleet maintenance:** only if the shop wants fleet work (positioning decision H1). Otherwise remove "Fleet Maintenance" from the home page.
- **Axle and differential repair, and cooling system repair:** listed on the home page with no detail. Either add short pages, or fold them into the engine and drivetrain pages.

## Expanding the existing pages

Rewrite each of the six specialty pages to the template, keeping the current copy as the opening. The longDesc text in `src/data/services.js` is strong and should stay.

## Brand pages

Keep and expand the brands the shop installs most. For each, cover:

- what the shop installs from that brand (specific product lines)
- which trucks it suits
- typical install time
- a photo of a real install

Merge the rest into the `/brands` overview page, and 301-redirect the removed URLs to `/brands`. Don't copy manufacturer descriptions.

## Trust content (About page)

Add only what's true:

- the owner or lead technician's name, background and years of experience
- licences (AMVIC licence number, Red Seal, if held)
- the year the shop opened
- warranty terms
- photos of the team and shop
- the Google rating with the review count, linked to the profile

## Blog plan (Know Your Truck)

Existing posts:

- add a "Related service" link to each
- add `datePublished` to each
- add a real photo to each

New topics, aimed at the season ahead:

| Month to publish | Topic | Links to |
| --- | --- | --- |
| January | Diesel won't start in the cold: what to check | Diesel hub |
| February | DEF problems in winter: frozen tanks and heater faults | Diesel hub |
| March | Post-winter suspension check for trucks | Suspension |
| April | Setting a truck up to tow this summer | Suspension, brakes |
| May | Truck AC blowing warm: common causes | HVAC |
| September | Pre-winter truck checklist (update the existing post) | Diesel hub, electrical |

Each post should answer one question directly in its first paragraph. Use the shop's own experience: what it sees in customer trucks, with photos. Add price ranges only where the shop is comfortable publishing them.

## Writing rules

- Specific facts over adjectives ("we scan, check fuel pressure and compression" rather than "state-of-the-art diagnostics").
- No claims the shop can't back up ("best", "most trusted", "100%").
- Plain language, the shop's existing voice.
- No keyword stuffing: say "Sherwood Park" where it's natural (H1, opening, contact section), not in every paragraph.
