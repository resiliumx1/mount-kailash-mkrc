# Select Start Gaming

Antigua's Ultimate Gaming & Tech Destination – 3-page website with Home, Shop, and Tournaments.

## Stack

- **Next.js 16** (App Router), TypeScript, Tailwind CSS v4
- **Design system:** Rajdhani (headings), Inter (body), Space Mono (prices); dual currency USD/XCD
- **Pages:** Home (hero, trust bar, services, featured products, tournament teaser, why choose, reviews, newsletter), Shop (filters, product grid, quick view, bundles), Tournaments (spotlight, format/rules tabs, bracket, schedule, leaderboard, past results, registration, community)

## Getting Started

**From this repo root** (e.g. `c:\Users\yannick\cursor proj`):

```bash
cd select-start-gaming
npm install
npm run dev
```

**Or from the workspace root** (if you have the root `package.json`):

```bash
npm run install:all
npm run dev
```

Then open in your browser: **http://localhost:3000**

- Home: http://localhost:3000  
- Shop: http://localhost:3000/shop  
- Tournaments: http://localhost:3000/tournaments  

The dev server must be running for these URLs to work.

## Build

```bash
npm run build
npm start
```

## Project structure

- `src/app/` – App Router: `layout.tsx`, `page.tsx` (home), `shop/`, `tournaments/`, `not-found.tsx`, `sitemap.ts`, `robots.ts`
- `src/components/` – `ui/` (Button, ProductCard, ServiceCard, QuickViewModal), `layout/` (Header, Footer, MobileBottomNav), `home/`, `shop/`, `tournaments/`, `seo/JsonLd`
- `src/context/CurrencyContext.tsx` – USD/XCD toggle (localStorage)
- `src/lib/` – `currency.ts`, `mock-products.ts`, `mock-tournaments.ts`

## Environment

- `NEXT_PUBLIC_SITE_URL` (optional) – Used for sitemap and JSON-LD (default: `https://selectstartgaming.com`)

## Next steps (per plan)

- Connect ecommerce backend (Shopify Storefront API or custom + Stripe)
- Connect tournament backend (Challonge or custom) for live brackets and registration
- Add product detail page `/shop/[slug]` if needed
- Wire newsletter and registration to Mailchimp/Klaviyo and email API
