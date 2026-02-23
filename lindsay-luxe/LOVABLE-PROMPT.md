# Copy this entire prompt into Lovable to recreate A. Lindsay Luxe Estates

Paste everything below the line into Lovable's chat when creating a **new project**. Say: "Build this luxury real estate website. Use React, Vite, React Router, and Tailwind. Follow this spec exactly."

---

Build a luxury real estate website for **Ashante Lindsay**, licensed real estate agent in **Antigua & Barbuda**. Brand: **A. Lindsay Luxe Estates**. Tagline: *Your doorway to Caribbean paradise.*

## Tech stack
- React + Vite + React Router
- Tailwind CSS
- No rounded corners on buttons (sharp, architectural)

## Design system (Tailwind)
- **Fonts:** Serif for headings → use Cormorant Garamond (Google Font) or similar editorial serif. Sans for body/nav → Outfit or similar clean sans. Add both via Google Fonts in index.html.
- **Colors (use these exact hex):**
  - Ocean deep: `#0d2137` (nav background, dark sections, text)
  - Ocean mid: `#1a3a52` (body text secondary)
  - Teal: `#2d5f6f` (labels, tags)
  - Sand: `#c4b8a8` (borders)
  - Sand light: `#e8e2d9` (light sections)
  - White: `#faf9f7` (background)
  - Gold accent: `#c9a962` (CTAs, underlines, dividers)
  - Gold soft: `#d4bc7a` (hover)
- **Layout:** Max width 1280px for content, generous padding. Editorial feel, lots of whitespace.

## Navigation (on every page)
- Fixed top bar. On **Home** only: transparent over hero, then solid dark (`#0d2137` with 92% opacity + backdrop blur) on scroll.
- Left: logo text "A. Lindsay Luxe Estates" linking to home.
- Right: links in order — Luxury Homes · Container Homes · Prefab Homes · About · Contact. Small caps, letter-spacing, hover underline in gold.
- Mobile: hamburger menu; same 5 links in a full-screen drawer.

## Pages and routes
- `/` — Home
- `/luxury-homes` — Luxury Homes
- `/container-homes` — Container Homes (with anchor `#container-businesses` for subsection)
- `/prefab-homes` — Prefab Homes
- `/about` — About Ashante
- `/contact` — Contact

---

## Home page (`/`)

### Hero (full viewport height)
- Full-bleed background image (use placeholder: `https://images.unsplash.com/photo-1613490493576-7fde63acd811` or similar luxury villa aerial). Dark overlay (e.g. gradient from transparent to `rgba(13,33,55,0.6)`).
- Agent name in huge serif: **"Ashante"** on one line (solid white), **"Lindsay"** on next line (italic, outline/stroke style — white with transparent fill and 1px white stroke).
- Thin gold horizontal line under the name.
- Subtitle (small caps): "Licensed Real Estate Agent · Antigua & Barbuda"
- Tagline (italic serif): "Your doorway to Caribbean paradise"
- Two buttons: **View Listings** (solid gold bg) → link to `/luxury-homes`. **Get In Touch** (outline white) → link to `/contact`. Sharp corners.
- At bottom center: subtle "Scroll" text with a thin vertical line (animated subtle pulse).

### Search bar (directly under hero)
- White card with soft shadow. Grid of dropdowns + button:
  - **Property Type:** All Types, Luxury Homes, Container Homes, Prefab Homes, Container Businesses, Land
  - **Location:** All Locations, Jolly Harbour, English Harbour, Half Moon Bay, St. John's, Island-Wide
  - **Bedrooms:** Any, 1+, 2+, 3+, 4+, 5+
  - **Price Range:** Any, Under $200K, $200K–$500K, $500K–$1M, $1M–$3M, $3M+
  - Button: **Find My Property**. On click: if Property Type = Luxury Homes → navigate to `/luxury-homes`; Container Homes → `/container-homes`; Prefab Homes → `/prefab-homes`; Container Businesses → `/container-homes#container-businesses`.

### Marquee strip
- Thin strip, sand-light background. Infinite horizontal scroll (CSS animation). Text in small caps with dot separators: "Luxury Villas · Container Homes · Prefab Homes · Beachfront Estates · Investment Properties · Antigua & Barbuda · English Harbour · Jolly Harbour · Citizenship by Investment" (duplicate for seamless loop).

### About Ashante (preview)
- Two columns. Left: image (placeholder or 4:5 aspect) with offset gold border and a small badge "10+ Years Experience". Right: small caps label with gold line "Meet Your Agent", headline "About Ashante", 2 short paragraphs about her expertise and Caribbean roots, then 6 tags: Luxury Villas · Container Homes · Prefab Homes · Investment Properties · Citizenship by Investment · Property Management. Button "My Full Story" → `/about`.

### Featured Listings
- Label "Curated Collection", headline "Featured Listings".
- Asymmetric grid: one large card (2 rows) on left, two smaller cards stacked on right. Each card: full-bleed image, location (small caps), property name (serif), price and bed/bath. On hover: darken overlay and show "View Property" link. Large card → `/luxury-homes`, top right → `/container-homes`, bottom right → `/container-homes` or a listing.

### Services (dark section, bg `#0d2137`)
- Headline "Services". 3×2 grid of cards. Each: large faint number (01–06), service name in serif, 2-sentence description. Top border of card turns gold on hover. Services: 1) Property Acquisition 2) Luxury Home Sales 3) Investment Consulting 4) Relocation Services 5) Citizenship by Investment 6) Property Management.

### Testimonials
- Centered. Large open-quote in gold. Three client quotes in large italic serif; rotate every 6 seconds with fade. Dot navigation below. Faint large "AL" watermark behind text.

### Contact section
- Label "Get In Touch", headline "Begin Your Journey". Two columns: left — Phone, Email, Office address, Hours (each with small caps label, separated by thin gold/sand line). Right — Form: First Name, Last Name, Email, Interest (dropdown: Luxury Homes, Container Homes, etc.), Message. Underline-only inputs. Full-width gold submit "Send Message".

### Footer
- Dark bg `#0d2137`, thin gold top border. Three columns: left — "A. Lindsay Luxe Estates" + tagline; center — © 2025 Ashante Lindsay; right — Instagram, Facebook, WhatsApp, LinkedIn (text links).

---

## Luxury Homes (`/luxury-homes`)
- Full-width banner with same villa image + dark overlay. Title "Luxury Homes", subtitle "Antigua's Finest Residences".
- Intro paragraph: "From oceanfront villas to private hilltop estates, discover Antigua's most exclusive residential properties. Each home is presented with white-glove service and unmatched local expertise."
- Grid of property cards (same style as Featured Listings): image, location, name, price, bed/bath, hover "View Details". Use 2–3 placeholder cards.
- CTA strip: "Looking for something specific? Let Ashante find it for you." + Enquire button → `/contact`.

## Container Homes (`/container-homes`)
- Banner with container-home image (e.g. tropical exterior). Title "Container Homes", subtitle "Modern. Sustainable. Caribbean."
- Intro about repurposed shipping containers, custom-built, delivered to location.
- Section "Container Residences" — grid of 3–4 listing cards (placeholder images OK).
- Full-width feature banner with pool/courtyard image, overlay, headline "Container Living Reimagined", button "Start Your Journey" → `/contact`.
- Section **Container Businesses** (id="container-businesses"): different background (e.g. sand-light). Title "Container Businesses", subtitle about mobile retail, F&B, office, pop-ups. Two side-by-side images (placeholders). Button "Enquire About a Container Business" → `/contact`.
- **How It Works:** 4 steps in a row: 01 Dream · 02 Submit the Form · 03 We Review Your Needs · 04 We Guide You. Short description under each.

## Prefab Homes (`/prefab-homes`)
- Banner (architectural/prefab placeholder). Title "Prefab Homes", subtitle "Precision-built. Rapidly delivered. Caribbean-ready."
- Intro about prefabricated homes, factory-built, Caribbean climate.
- Grid of prefab options (placeholder cards).
- **Key Benefits:** 4 items in a row: Fast Construction · Cost Efficient · Weather Resistant · Fully Customizable (icon or diamond + label).
- CTA: "Interested in a Prefab Home? Let's talk." + Enquire → `/contact`.

## About (`/about`)
- Banner (beachfront or portrait placeholder). Title "About Ashante".
- Two columns: left — image with offset gold border; right — "Her Story" and 4 paragraphs about her background, Caribbean roots, expertise, mission.
- Row of stats: 10+ Years · 50+ Properties Sold · $25M+ Total Value · 2 Islands Served.
- Specialties: same 6 tags as home.
- Centered mission quote in italic: "I believe that finding your place in the Caribbean should feel effortless and inspiring..." — Ashante Lindsay. Gold dividers above/below.
- CTA "Ready to work with Ashante?" → Contact.

## Contact (`/contact`)
- Same layout as Home contact section: "Begin Your Journey", contact details left, form right. No hero.

---

## Images
Use Unsplash or placeholders for now. Later replace with:
- Hero: luxury Caribbean villa aerial
- Listings: villa terrace, container exteriors/interiors, beachfront, courtyard pool, café/retail containers

Keep all images editorial and aspirational; avoid generic stock look.

---

## Behavior
- Nav: on Home, detect scroll; when user has scrolled past ~50% of viewport height, switch nav to solid dark with backdrop blur.
- Testimonials: auto-rotate every 6s; clicking a dot switches to that quote.
- Scroll reveal: subtle fade-up for sections as they enter viewport (optional).
- Search "Find My Property": navigate based on selected Property Type as described above.

Build this as a multi-page React app with the above structure, Tailwind for all styling, and React Router for navigation. Match the luxury Caribbean editorial aesthetic throughout.
