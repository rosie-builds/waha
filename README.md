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

## Verified

- 24 page loads checked (12 routes × 2 viewports × 2 languages): no horizontal overflow at 1440 or 390, no console errors, no failed requests, every image loaded.
- Flow checked in Arabic: filter developments → open a development → read the payment-plan table → submit the enquiry form and get a reference.
- 404, offline page, service worker and manifest all served correctly.
