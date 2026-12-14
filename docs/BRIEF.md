# Build brief: Mount Kailash, four full-site directions

The client (yannick) asked for the whole public website of mountkailashslu.com rebuilt four times, once per design direction already shown to him, plus the Mount Kailash school built two different ways inside each direction. His words: completely redesigned, not a refresh. It should feel alive, immersive, like an experience. Products must look great. New card styles, new layouts. High taste.

Admin is out of scope. The Supabase backend stays exactly as it is.

## The four directions

Each one has an approved mockup in `docs/mockups/` (`.dc.html` design files: plain HTML with inline styles plus a small script block; read the markup for layout, type, colour, motion and copy). Match the mockup's look exactly where it exists, then extend that language to every other page.

| App folder | Direction | Mockups | Essence |
|---|---|---|---|
| `apps/a-fire-forest` | A, Fire and forest | A-FireAndForest (home), A2-Product, A3-Retreats (retreats + consultations), A4-Story | Night forest, wood fire, ember glow. Near-black green `#0d120e`, cream `#F4EFEA`, ember `#E8A36B`. Jost. Ken Burns photos, rising embers, word-by-word reveals, marquee, hover rows. The story, retreats and consultations lead. |
| `apps/b-apothecary` | B, Colour-coded apothecary | B-LabelApothecary (home), B2-Shop, B3-Product, B4-Cart | Bright, clean shop. Paper `#FBF9F6`, deep green `#193325`, leaf `#3D715D`, each formula has its own label colour (see `labelFor()` in shared/lib/site.ts) washing its card/page. Jost. Cards pop and lift, bottles tilt on hover, "shop by need" tiles, toasts. The shop leads. |
| `apps/c-gathering` | C, The gathering | C-TheGathering (home) | Community, events, people. Deep green `#193325`, gold `#E9C27A`, cream. Instrument Serif (italic display) + Jost. Big editorial photography of people (symposium, kitchen, garden tours), scroll-driven reveals, horizontal snap strips, pulsing "next date" dots. Symposium / retreats / school lead. |
| `apps/d-herbarium` | D, Living herbarium | D-LivingHerbarium (home) | Field herbarium from the ridge. Ash paper `#E9E6DF`/`#F1EEE7`, ink `#1d2a22`, canopy green `#1F3A2B`, sulfur `#E3D34A`, Kailash red `#A8262B` only for stamps. Gloock display + Instrument Sans + IBM Plex Mono for catalogue numbers. SVG botanical line drawings that draw themselves, stamps, specimen-label product cards (tinted plate per formula, catalogue No.), flip cards, swaying specimens. |

Brand book: deep green `#193325`, leaf `#3D715D`, cream `#F4EFEA`, mist `#C8C9D1`. Logo: `media/logo-cream.svg` (dark grounds) and `media/logo-green.svg` (light grounds). Tagline "Nature's answers for optimum health and wellbeing".

## Every page to build (all public routes)

`/` home · `/shop` · `/shop/:slug` product · `/cart` · `/checkout` · `/order-confirmation/:orderNumber` · `/compare` · `/wholesale` · `/retreats` · `/retreats/book/:slug` · `/the-answer` · `/webinars` · `/consultations` · `/consultations/manage/:token` · `/school` (school landing that presents both variants) · `/school/herbal-physician` (school variant A) · `/school/variant-b` (school variant B) · `/learn` · `/learn/:slug` · `/gate` · `/goddess` · `/account` · `/account/orders` · `/account/orders/:orderNumber` · `/login` · `/privacy-policy` · `/terms-and-conditions` · `/pay/:planId` · 404. Plus the global header (nav, search, currency switch USD/XCD, cart with count), footer, cookie banner, chat/WhatsApp entry point, FDA disclaimer where the current site shows it.

The real content for each page is in `docs/content/pages/<page>.md` (verbatim copy, sections in order, data, behaviour), `docs/content/global.md` (header, footer, contacts, SEO), `docs/content/web/*` (rendered live pages, `school.md` full school brief with conflicts). Use the real copy. Do not invent facts, prices, testimonials, review counts, stats or credentials. Where the current site has fake things (hashed review counts, "recent sales" popups, Unsplash portraits, seeded health-claim testimonials) leave them out or replace with honest design (for example real review data from the DB only). Where facts conflict (school dates/prices, phone numbers, address), use the value in `shared/lib/site.ts`, or for the school use the main site's facts and keep it vague where sources disagree (for example "Next cohort: dates on enquiry" rather than picking one).

### The school, two ways (in every direction)
`docs/content/web/school.md` + `docs/content/pages/school-herbal-physician.md` hold the content (Level 1 Herbal Physician Certification, HSEK, Priest Kailash and Goddess Itopia, blended online + in-person in St Lucia, curriculum, tuition and payment plans, enrolment link `https://herbalphysicianschoolmountkailash.netlify.app/mount-kailash-enrollment`). Build two genuinely different takes in your direction's language, for example: one a long-form immersive story (journey through the curriculum as an ascent, base camps, the land, the teachers), the other a structured prospectus / admissions page (modules, schedule, tuition table, plans, FAQ, apply). `/school` introduces both side by side so the client can compare. Header nav "School" goes to `/school`.

## Data and code you must use

- `shared/lib/data.ts`: hooks for products, categories, conditions, reviews, related products, testimonials, retreats (types, dates, solo tiers, gallery, videos), consultation services, webinars, articles, shipping/delivery reference data. They render a snapshot instantly and refresh from live Supabase. Do not query Supabase another way.
- `shared/lib/store.tsx`: `useStore()` for currency, price formatting, cart lines, add/remove/qty, `addedTick` for cart animations. Already wrapped around `<App/>` in `src/main.tsx`.
- `shared/lib/site.ts`: contacts, WhatsApp link builder, FDA text, `labelFor(slug)` formula colours, `media` (our own photos, each has a `-sm` 900px variant via `sm()`), `liveAssets` (images from the current site build, hotlinked).
- Types in `shared/lib/types.ts`. Raw snapshots in `shared/data/*.json` if you need a field the hooks don't expose (import JSON directly, read-only).
- Product images are Supabase storage URLs in `image_url` / `additional_images` / `label_image_url`. They are real product photos (amber bottles, pouches, boxes) and must look great: give them generous space, consistent aspect ratios, `object-fit: contain` on a tinted plate where the photo has a white background, lazy loading.
- Webinars: YouTube ids; thumbnails at `https://i.ytimg.com/vi/<id>/hqdefault.jpg`; open videos on YouTube or in a lightweight embed modal.

**Do not edit anything in `shared/`, the root `package.json`, or another app's folder.** Four builders work in parallel. If you need a helper, put it in your own `src/`. If something in shared is truly broken, note it in your final report instead.

## Preview mode (important)

These previews must never write to production. Checkout, retreat booking, consultation booking, payment plans, wholesale enquiry, reviews, login/sign-up, newsletter: build the full designed UI and client-side validation, but on submit show a clear, designed "Preview: this would submit on the live site" state (and for checkout, a mocked confirmation flow that routes to `/order-confirmation/PREVIEW-1234` showing the cart). Account pages show the designed signed-out state plus a sample signed-in view clearly labelled as a sample. No calls to edge functions.

## Tech

- Vite + React 18 + TypeScript + react-router-dom 6 + Tailwind 3 (configure your own theme in your `tailwind.config.js` and `src/index.css`) + framer-motion + lenis (smooth scroll, optional). Fonts from Google Fonts via `<link>` in your `index.html`.
- Routes in `src/App.tsx`. Lazy-load pages with `React.lazy` so the home page stays light. Scroll to top on route change.
- Links must work under hash routing: always use react-router `<Link>`/`useNavigate`, never raw `href="/shop"` for internal links. Images from shared go through `media.*` / `sm()` (they are base-relative). Do not hardcode `/media/...`.
- Responsive: must be excellent at 390px phone width and at 1440px. Mobile nav menu. Touch targets 44px+.
- Accessibility: real buttons/links/labels, visible focus, alt text, contrast 4.5:1 for body text, and `prefers-reduced-motion` turns motion off.
- Performance: lazy images, `loading="lazy"`, the hero image eager; don't animate layout properties in loops; keep motion GPU-friendly (transform/opacity).

## Commands

From the repo root `/home/claude/mk/site`:
- Type-check + build your app: `cd apps/<yours> && npm run build` (must pass with zero TS errors).
- Hash-mode build for previews: `cd apps/<yours> && VITE_HASH_ROUTER=1 npx vite build`.
- Local preview: `cd apps/<yours> && npx vite preview --port <your port>` (A 4301, B 4302, C 4303, D 4304), run it in the background and stop it when done (kill only your own process, by port).
- Screenshots: `node /home/claude/mk/tools/shot.mjs http://localhost:<port>/<path> /tmp/<app>-<name>.png [width] [height]` (`FULL=1` full page; `SCROLL=1200` scroll first). Then Read the PNG to look at it. Supabase product photos and live-site images cannot load from this container, so they show as grey blocks in screenshots; judge layout, type, colour, spacing from that, and make sure the image boxes have fixed aspect ratios so real photos will sit right. Our own `media.*` photos do load.
- `npm install` has already been run at the root; do not add dependencies unless essential (if you must, `npm i <pkg> -w apps/<yours>` from the root and say so in your report).
- Do not run git. The coordinator commits and publishes.

## Quality bar

Look at your pages in screenshots at 1440 and 390 for every page, fix what looks weak, and repeat. Things that fail review: generic template sections, bordered tile grids on a pale ground, emoji icons, lorem ipsum, invented facts, broken mobile layout, text over photos without enough contrast, empty states that look broken, inconsistent product image sizes, a page that just lists data without design. Every page should feel finished and of a piece with the direction's home page. Optionally use the `mcp__21st__check` tool (load via ToolSearch "select:mcp__21st__check") on your main files for design-rule findings, and `mcp__Mobbin__search_screens` for references of specific flows (cart, checkout, product page).

Final report (your last message): what you built, any route not done or partially done, anything you had to fake or leave out, and shared-layer issues. Keep it short.
