# Home — `/` (src/pages/TrinityHomepage.tsx)

**Purpose:** Brand front door. Routes visitors into the four "pillars": Professional Supply (wholesale), The Apothecary (shop), Sacred Immersions (retreats), Herbal Physician School (external site), plus consultations.

**SEO**
- `<title>`: Mount Kailash Rejuvenation Centre — Clinical Wellness Medicine, Retreats & Herbal School, Saint Lucia
- description: Caribbean clinical wellness medicine from Soufrière, Saint Lucia. Shop herbal tinctures and sea moss, book a healing retreat, or train as an herbal physician with Priest Kailash.
- og:image: `${SITE_URL}/__l5e/assets-v1/81539928-61dc-4de9-85fd-67094b8a487e/og-default.jpg` (1200x630, alt "The Answer tincture — Mount Kailash Rejuvenation Centre"); canonical `${SITE_URL}/`

**Section order** (each section after the hero can be toggled off from admin via the `site_content` setting in `store_settings`: source_visible, products_visible, wholesale_visible, retreats_visible, school_visible, consultation_visible, testimonials_visible — all default true):
0. Gate Entrance overlay (first-time visitors only; see gate.md — `isReturningVisitor()` check)
1. HeroSection
2. SourceStory ("The Protocol")
3. RotatingApothecary (featured product carousel)
4. WholesaleAuthority
5. RidgeRetreat
6. SchoolSection
7. ConsultationCTA
8. SocialProofMatrix (testimonials)
9. HomepageFooter
+ floating WhatsAppFloat button, + ConsultationToast (bottom-left popup)

---

## 1. Hero (src/components/homepage/HeroSection.tsx)
Full-viewport dark-green section (radial gradient #0f3a2a → #061b14), gold accents (#c9a646 / #e2c866 / #b88a2e), cream text #f7f1df. Fonts: Cormorant Garamond (headline) + DM Sans.

- Screen-reader-only H1 prefix: "Mount Kailash Rejuvenation Centre — Caribbean Wellness Medicine, Wellness Retreats & Herbal School in Saint Lucia."
- **H1 (default; can be overridden by `site_content.headline`, which is '' by default):**
  "**Re**claim Your **Balance**.
  **Re**connect with your **essence**." (the words "Re", "Balance", "Re", "essence" are italic gold with animated sheen)
- Kicker below (gold, uppercase, wide tracking): **"Welcome to Mount Kailash."** (`site_content.welcome`)
- **4 pillar cards** (2x2 grid; each card = dark green with image on right 3/4 fading under gradient, gold icon disc, title, description, gold pill CTA). Text overridable by `site_content.pillars`:
  | Title | Description | CTA | Link | Image | Icon |
  |---|---|---|---|---|---|
  | Professional Supply | Clinical formulations for practitioners & retailers | Partner With Us | /wholesale | src/assets/pillar-wholesale.webp | ClipboardList |
  | The Apothecary | Hand-crafted remedies for personal use | Shop Remedies | /shop | src/assets/pillar-apothecary.webp | ShoppingBag |
  | Sacred Immersions | Seven-day stress recovery retreats | Reserve Dates | /retreats | src/assets/pillar-retreat.webp | Mountain |
  | Herbal Physician School | Master-level clinical certification | Start Training | https://herbalphysicianschoolmountkailash.netlify.app (external, new tab) | src/assets/pillar-school.webp | GraduationCap |
- **Right column:** founder portrait in gold frame — src/assets/priest-kailash-host.webp, alt "Rt Hon Priest Kailash K Leonce at the ridge in Saint Lucia". Gold corner flourishes + floating gold particles.
- **Trust bar** (bottom strip, uppercase small caps, gold icons):
  - Featured by St. Lucia Tourism (Award)
  - 3-Day US Delivery (Truck)
  - COA Documentation (FileCheck)
  - 500+ Physicians Trained (Users)
  - 21+ Years Clinical Practice (Clock)
  - Secure & Trusted (ShieldCheck)
- All images go through `<PageImage imageScope="HeroSection">`, meaning admins can swap them via page-image controls (see supabase.md).

## 2. Source Story (src/components/homepage/SourceStory.tsx)
Two columns. Left: image src/assets/apothecary-display.webp (alt "Harvesting medicinal herbs on the ridge at dawn") with overlapping stat card: **"40%"** / "Higher Sulfur Content".
Right:
- Eyebrow: **THE PROTOCOL**
- H2: **From Mineral Rich Soil to Cellular Terrain**
- Body: "Sulfur-rich ash increases alkaloid potency. Our wildcrafters harvest at dawn when concentrations peak. Each batch is processed by hand in our St. Lucia facility—delivered to practitioners and patients worldwide."
- Pull quote (gold left border): "Western medicine treats symptoms. We address terrain—the cellular environment where disease takes root." — Priest Kailash Leonce
- Button: **Explore Our Formulations →** (/shop)
- Decorative botanical vine SVG (VineVariationA) at section edge.

## 3. Rotating Apothecary (src/components/homepage/RotatingApothecary.tsx)
- H2 **The Apothecary**, sub "Small-batch formulations", link **View All Remedies →** (/shop)
- Auto-scrolling marquee (drag-scrollable, pause/play gold round button, edge fade masks) of featured products, duplicated for infinite loop.
- **Data:** `supabase.from("products").select("*").eq("is_active", true).eq("is_featured", true).order("display_order",{ascending:true}).limit(8)` — hidden entirely if none.
- Card (300px wide): square image `image_url` (object-contain, fallback /placeholder.svg), sale badge if `original_price_* > price` (label = `promotion_badge` or "NN% OFF"), name, `short_description`, price in current currency (`$` USD from `price_usd` or `EC$` from `price_xcd`), struck-through original price in red-sale styling, hover-revealed "Add to Cart" bar (actually just links to /shop/:slug — it does NOT add to cart).

## 4. Wholesale Authority (src/components/homepage/WholesaleAuthority.tsx)
Dark green (#0F281E) section with giant faint "500+" watermark.
- H2 **For Practitioners & Retailers**; sub "Clinical documentation. Volume pricing. Private labeling."
- 3 feature cards:
  - COA Documentation — "Full certificates of analysis for every batch"
  - Volume Pricing — "Tiered pricing from 50 units. Miami warehouse for 3-day US delivery."
  - Private Labeling — "Your brand, our formulations. White-label ready."
- Quote card: first `testimonials` row with audience `b2b` (via useManagedTestimonials("b2b")). Fallback hard-coded text (shown while loading): "The consistency of potency is what my patients notice within two weeks. I've been sourcing from Mount Kailash for 8 years and the quality has never wavered." — Dr. Mariana Vega, Naturopathic Physician  ⚠️ fallback looks like invented placeholder; check testimonials.json for the real b2b row.
- Buttons: **Access Wholesale Portal →** (/wholesale); **Download Price Sheet (PDF)** (⚠️ a `<button>` with no handler — does nothing; there is a real PDF in src/assets/MKRC_Bulk_Pricing_Final.pdf.asset.json and public/mount-kailash-product-catalogue.pdf).

## 5. Ridge Retreat (src/components/homepage/RidgeRetreat.tsx)
Left: 4:5 image src/assets/retreat-hero-yoga.webp (alt "Clinical immersion group at The Ridge, St. Lucia") with badge "25 Guests Maximum".
Right:
- Eyebrow **IMMERSIVE**
- H2 **The Holistic Retreat**
- H3 "7-Day Clinical Immersion in St. Lucia"
- Body: "Admittance by application. Work directly with Priest Kailash in the tropical rainforest. Develop your personalized protocol through daily clinical sessions, harvest walks, and formulation workshops."
- Bullets: Daily one-on-one consultations · Complete daily workshops · 90-day post-retreat protocol included · All inclusive amenities
- "Limited to 25 guests for personalized attention"
- Button **Request Application →** (/retreats)
- Divider, "Bringing a group or organization?" → outline button **Schedule Group Retreat →** (/retreats#calendar), small italic "Private bookings for 8–25 guests available year-round"
- Accent color #BC8A5F (copper).

## 6. School Section (src/components/homepage/SchoolSection.tsx)
Cream background.
- Eyebrow **CERTIFICATION PROGRAM**
- H2 **Mount Kailash School of Herbal Medicine**
- Sub: "Complete practitioner training from foundation to clinical certification"
- One big clickable card → https://herbalphysicianschoolmountkailash.netlify.app (new tab). Left 60% image src/assets/school-faculty-ceremony.webp (alt "Three herbal medicine practitioners in traditional ceremonial red sashes during certification ceremony"). Right 40%:
  - Pill: "6-Month Program + Immersion"
  - H3 **Herbal Physician Certification**
  - Bullets (icons): "6 months online + 3 weeks in-person immersion" (GraduationCap) · "Government-recognized certification" (Award) · "Clinical training & patient management" (Users) · "50 students per cohort (application required)" (CreditCard)
  - Button: **Explore the Full Program →**
  - Small italic: "Applications reviewed on a rolling basis. Next immersion: March 2026." ⚠️ date is in the past as of Dec 2026 — stale copy.
- Trust row (dots): "Next cohort: March 2026" · "Only 50 spots" · "Acceptance by application" ⚠️ stale date.

## 7. Consultation CTA (src/components/homepage/ConsultationCTA.tsx)
Rounded translucent card on cream. Left: circular portrait src/assets/priest-kailash-host.webp (alt "Rt. Hon. Priest Kailash, herbal physician and founder of Mount Kailash Rejuvenation Centre"), gold border.
- Eyebrow **Consultations**
- H2 (Cormorant): **Consult with Rt. Hon. Priest Kailash**
- Body: "Priest Kailash has spent more than twenty-five years helping people heal and live in alignment with nature. His medical and herbal training spans several countries. Sessions are held one-to-one, online, and can be booked directly below."
- Meta chips (icons): "{duration}, one to one" (Clock) · "From {price} USD" (Leaf; price from DB `consultation_services.price_usd`, fallback "300") · "Online" (Video) · "Saint Lucia practice" (MapPin)
- If there's an upcoming slot: "Next opening: {date/time in visitor's timezone}" (gold)
- Buttons: **Book a Consultation** (/consultations#book) · outline **Times, fees and formats** (/consultations)
- Footnote: "Sessions from USD 300 · 30–45 minutes"
- **Data:** `useNextConsultationSlot()` (src/hooks/use-consultations.ts — calls the consultation availability edge function; see consultations.md) → first slot start + service price/duration.

## 8. Testimonials — SocialProofMatrix (src/components/trinity/SocialProofMatrix.tsx)
Very dark green (#04140e/#061b14) "Sacred Apothecary Luxury" section with falling-leaf animation, gold specks, botanical pattern.
- Eyebrow (with ornaments): **Testimonials**
- H2 (Cormorant): **Real Stories. Real Transformation.**
- Sub: "For over 21 years, we've helped thousands restore their health and reclaim their balance naturally."
- Embla carousel (loop, autoplay 5.5s, pause on hover; 1/2/3 cards per view at mobile/md/lg), prev/next gold round arrows + pill dots.
- Card: gold double border, crest, monogram initials disc (no photos), name (Cormorant 26px), subtext (city/title), 5 gold stars (always 5 — hard-coded), italic quote, pill badges (first ❋, rest ✓).
- **Data:** `supabase.from('testimonials').select('*').eq('audience','b2c').eq('is_featured',true).order('display_order')` refetched every 30s. Map: name=author_name, subtext=author_title, quote, badges=[condition_addressed, results]. If the DB returns rows they REPLACE the hard-coded list. (Note: an empty array from DB would show zero cards.)
- **Hard-coded fallback testimonials** (⚠️ likely placeholder/invented — names like "Jennifer Liu, Yoga Instructor, Vancouver"; prefer DB testimonials in data/testimonials.json):
  1. Jennifer Liu — Yoga Instructor, Vancouver — "The cellular detox was intense but transformative. I lost 12 pounds of inflammation and my skin cleared completely." [Eczema, digestive issues] [Clear skin for first time in 15 years]
  2. David R. — Houston, TX — "I was skeptical but Virility worked. Energy, focus, everything improved. Ordering my third bottle." [Energy & focus improved]
  3. Keisha M. — Brooklyn, NY — "The Answer tincture gave me relief in 10 days. This is real medicine, not watered-down supplements. I can feel the difference." [Relief in 10 days]
  4. Amara Johnson — Atlanta, GA — "I've tried every wellness brand imaginable. Mount Kailash is the first one that delivered measurable change in my bloodwork." [Inflammation markers down] [Sleep restored]
  5. Marcus Bennett — London, UK — "The craftsmanship is unmistakable. From the soil to the bottle, you can feel the intention. My migraines have all but vanished." [Migraine relief]
  6. Sophia Patel — Toronto, ON — "Three months on the protocol and my hormonal cycles are finally regular. I cried the first time I felt truly balanced." [Hormonal balance] [Mood lifted]
  7. Elena Vasquez — Miami, FL — "This is the only apothecary I trust. The potency is undeniable and the guidance from the team has been priceless." [Trusted by family]
- Bottom: "❋ Rooted in Ancient Wisdom. Backed by Modern Science. ❋" + trust row: 21+ Years Clinical Practice · 500+ Physicians Trained · COA Documentation · Featured By St. Lucia Tourism.

## 9. Homepage Footer (src/components/homepage/HomepageFooter.tsx)
Dark green #0F281E, botanical FooterVine on top edge.
- Brand column: logo src/assets/mt-kailash-logo.webp (round 40px) + "Mount Kailash" / "Rejuvenation Centre"; text "Traditional St. Lucian wellness medicine for cellular wellness. 21+ years of clinical practice."; button **Chat on WhatsApp** → `https://wa.me/{whatsappNumber from store-context}?text=Hello, I'd like to learn more about Mount Kailash products and services.`
- If the admin has saved a custom `site_navigation` setting, the link columns are replaced by `<SiteFooterLinks/>` (groups Shop / Explore / Information — see global.md). Otherwise hard-coded:
  - **Shop:** All Products, Liquid Tinctures, Capsules & Powders, Traditional Teas, Raw Herbs (all → /shop)
  - **Education:** Foundations Course, Advanced Formulation, Practitioner Certification, Webinars (all → /webinars)
  - **Wholesale:** Wholesale Portal, Volume Pricing, COA Documentation, Private Labeling (all → /wholesale); then address "Marc, Castries, St. Lucia" (MapPin) and ContactNumbers (stacked).
- Bottom bar: "© {year} Mount Kailash Rejuvenation Centre. All rights reserved." · **Replay Intro** button (clears localStorage `mkrc-gate-seen` and reloads /) · "Legal:" Privacy Policy (/privacy-policy) · Terms & Conditions (/terms-and-conditions).

## Floating extras
- **WhatsAppFloat** (src/components/store/WhatsAppFloat.tsx) — see global.md.
- **ConsultationToast**: appears once per session after 15 s at bottom-left, auto-hides after 6 s. Text (from `site_content`, defaults): "🌿 Priest Kailash has limited consultation slots this month" with gold button **Book Now →** linking to `/retreats` (default toast_link — note it points to retreats, not consultations). Disabled when `toast_enabled` false. sessionStorage key `mkrc-consult-toast-shown`.

## Placeholder / caution notes
- Hard-coded testimonials + "Dr. Mariana Vega" quote are fallbacks; use DB testimonials.
- "Download Price Sheet (PDF)" button is dead.
- School dates "March 2026" stale.
- Stats used throughout: 500+ physicians trained, 21+ years clinical practice (consultation copy says "more than twenty-five years"), 25 guests max, 40% higher sulfur content.
