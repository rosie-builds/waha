# Waha Developments — واحة للتطوير العقاري

A premium property-developer website for a fictional Egyptian developer building gated communities and residential towers in New Cairo and Sheikh Zayed. Arabic-first with a full English version and true RTL, built with Next.js App Router as a static export and deployed to GitHub Pages.

**Live:** https://rosie-builds.github.io/waha/

> Demo build. The company, its developments, prices, delivery dates, testimonials and leadership are invented sample data, and every image is AI-generated. Nothing here is an offer to sell.

## What's inside

- **Arabic-first bilingual site** — `/ar/` and `/en/` routes, `lang` and `dir` set per locale at build time, logical CSS properties throughout, self-hosted Arabic and Latin typefaces (Amiri + Almarai for Arabic, Fraunces + Manrope for Latin).
- **Pages** — home (full-bleed hero, featured developments, why-buy-here, master-plan teaser, amenities, payment plans, testimonials, CTA), developments index with working filters (city, type, delivery year, price range), development detail (gallery, unit types with areas and starting prices, payment-plan table, indicative location block, amenities, brochure placeholder, enquiry form), units & prices comparison table across all developments, about (story, numbers, milestones, leadership), book a visit (day + time slot picker), contact, plus a bilingual 404 and an offline page.
- **Forms** — enquiry and visit forms validate in the browser and return a demo reference (`WH-261211-XXXX` / `WV-...`). There is no backend and nothing is sent.
- **PWA** — web manifest, generated icons (including a maskable one), a service worker with an offline fallback page.
- **Motion** — framer-motion reveals, staggered cards, counters and hero parallax, all gated on `prefers-reduced-motion`; content is server-rendered visible so nothing depends on JS to appear.
- **No real data** — invented development names, unit types, m² areas, EGP starting prices, delivery years and payment plans; no real projects, no certifications, no client logos.

## Stack

Next.js 15 (App Router, `output: 'export'`), React 18, framer-motion 11, hand-written CSS with design tokens, self-hosted fonts (Fraunces, Manrope, Amiri, Almarai).

## Run locally

```bash
npm install
npm run dev      # http://localhost:3000/waha/ar
npm run build    # static export into out/ (plus a custom 404.html)
```

The site is served under the `/waha` base path, so a local static preview needs that prefix:

```bash
mkdir -p /tmp/serve && ln -s "$PWD/out" /tmp/serve/waha
cd /tmp/serve && python3 -m http.server 8099
# open http://localhost:8099/waha/ar/
```

## Screenshots

All captured from the live site (https://rosie-builds.github.io/waha/) at 1440×900 desktop and 390×844 mobile, in Arabic and English.

**Home, Arabic (RTL) — desktop**

![Arabic home page at 1440px](screenshots/01-ar-home-desktop.png)

*Full-bleed hero with the community render, Arabic display type, the stat strip (18 years, 11 communities, 2,400 homes, 94% on-time) and the transparent header over the image.*

**Home, English — desktop**

![English home page at 1440px](screenshots/02-en-home-desktop.png)

*The same page in English: mirrored navigation, Latin typeface, identical structure and content.*

**Developments index with filters, Arabic — desktop**

![Filtered developments index](screenshots/03-ar-developments-filtered.png)

*Filtered to Sheikh Zayed: the result count updates to "2 مشروع من 5" and the grid drops to the two West Cairo developments.*

**Development detail — payment plans, Arabic — desktop**

![Payment plan table](screenshots/04-ar-payment-plans.png)

*The payment-plan table for Waha Gardens: down payment, years, estimated monthly installment, discount and the total after discount on the starting price.*

**Enquiry form returning a demo reference, Arabic — desktop**

![Enquiry form confirmation](screenshots/05-ar-enquiry-reference.png)

*The enquiry form submits in the browser and returns a reference (WH-261211-EUIP) with the next-step copy and the demo notice.*

**Units and prices comparison, Arabic — desktop**

![Units comparison table](screenshots/06-ar-units-comparison.png)

*Every unit type across the five developments in one table, sorted by starting price, each row linking to its development.*

**Development detail, English — desktop**

![English development page](screenshots/07-en-development-desktop.png)

*Waha Heights in English: hero facts, gallery, unit types with m² areas and starting prices.*

**About the developer, Arabic — desktop**

![About page](screenshots/08-ar-about.png)

*Story, the numbers band, milestones from 2008 and the leadership team.*

**Home, Arabic — mobile (390px)**

![Arabic home on mobile](screenshots/09-ar-home-mobile.png)

*Mobile layout: collapsed navigation behind the burger, stacked hero, stats in a two-column grid, no horizontal overflow.*

**Home, English — mobile (390px)**

![English home on mobile](screenshots/10-en-home-mobile.png)

*The English home at 390px, same structure mirrored to LTR.*

**Development detail — mobile (390px)**

![Mobile development page](screenshots/11-ar-development-mobile.png)

*Saraya Waha on mobile: the payment table scrolls inside its own container so the page itself never overflows.*

**404 page**

![Custom 404 page](screenshots/12-404.png)

*The bilingual 404 served by GitHub Pages for any unknown path under /waha/.*

## Verified

- 24 page loads checked (12 routes × 2 viewports × 2 languages): no horizontal overflow at 1440 or 390, no console errors, no failed requests, every image loaded.
- Flow checked in Arabic: filter developments → open a development → read the payment-plan table → submit the enquiry form and get a reference.
- 404, offline page, service worker and manifest all served correctly.
