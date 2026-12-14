# /retreats: Retreats

**Purpose:** Sells 7-day group immersions and private (solo) retreats at Mount Kailash, Saint Lucia. It has an availability calendar with live pricing that links to /retreats/book/:slug. WhatsApp is the fallback for any enquiry.

**Source:** src/pages/Retreats.tsx, src/components/retreats/*, src/hooks/use-retreats.ts. The footer is **UnifiedFooter** (documented in global.md), followed by WhatsAppFloat. A visit to `#calendar` smooth-scrolls to #retreat-calendar after 500 ms. Sections after DirectAnswer are wrapped in FadeInStagger. `ProtocolTimeline.tsx` exists, but this page does not use it.

## SEO
- title: "7-Day Wellness Retreats in Saint Lucia | Mount Kailash"
- description: "Immersive 7-day wellness retreats in the volcanic highlands of Soufrière, Saint Lucia: herbal feasts, bush-medicine protocols and consultations."
- path /retreats; ogImage retreat-hero-yoga.webp; breadcrumbs Retreats.
- JSON-LD:
  - A TouristAttraction: "Mount Kailash Wellness Retreats". Description: "7-day immersive wellness retreats in the volcanic highlands of Saint Lucia, with daily herbal feasts and clinical wellness medicine protocols." Address: Soufriere, LC.
  - One **Event** for each published future retreat_date:
    - name: the retreat type name;
    - location: Soufrière, Saint Lucia, LC;
    - offers: price_override_usd ?? base_price_usd. Availability is SoldOut when spots_booked >= spots_total. The URL is https://mountkailashslu.com/retreats/book/<slug>.
- Also RetreatFAQ FAQPage JSON-LD.

## Section order
1. RetreatsHero
2. DirectAnswer
3. RetreatPathSplit
4. ExperienceGrid
5. PriestKailashBio
6. RetreatGallery
7. RetreatVideoGallery
8. TransformationStories
9. TikTokGuestJourney
10. RetreatFAQ
11. RetreatCalendar (#retreat-calendar)
12. GroupRetreatsList
13. UnifiedFooter
14. WhatsAppFloat

## 1. RetreatsHero (min-h 90vh)
- Background: retreat-hero-yoga.webp. Alt: "Wellness retreat in Saint Lucia rainforest with golden light over the Pitons". It sits under a dark gradient and uses PageImage scope "RetreatsHero".
- H1: screen-reader-only text "Wellness Retreats in Saint Lucia — ", then the visible **"Restore. Reset. Reconnect."** (DM Sans 700, cream #F5F1E8).
- Sub: "For those running on empty. Seven days of cellular restoration to repair your nervous system and reclaim your vital force."
- CTAs:
  - **"Reserve Group Dates →"** (gold, Calendar icon) scrolls to the calendar.
  - **"Design Private Retreat →"** (outline, MessageCircle icon) opens `https://wa.me/+13059429407?text=Hello, I'd like to inquire about a private retreat at Mount Kailash.`
    - **BUG:** the `+` is not stripped from this link.
- Pills (glass): "📅 7-Day Protocols" · "🌿 Master Herbalist Guided" · "💧 Cellular Detox" · "✦ All-Inclusive"

## 2. DirectAnswer
- Q: "What is a Mount Kailash healing retreat?"
- A: "A Mount Kailash healing retreat is a seven-day immersive wellness stay in the volcanic highlands of Soufrière, Saint Lucia. Guests follow a guided traditional wellness medicine protocol with daily herbal feasts, steams, plant walks and a one-to-one consultation with Rt. Hon. Priest Kailash K. Leonce, paced for first-timers and seasoned wellness travellers alike."

## 3. RetreatPathSplit: "Choose Your Path"
- Sub: "Whether you seek community connection or private renewal, there's a retreat designed for you."
- **Group card** (gold top border):
  - Eyebrow "Group Experience". A corner badge "Next retreat: {MMMM yyyy}" shows only if a future group date exists.
  - H3 "The 7-Day Immersion".
  - Text: "Join a curated group of wellness seekers for guided healing, learning, and connection. Fixed dates with full programming."
  - Checklist:
    - Daily wellness medicine workshops
    - Traditional plant-based meals
    - Tropical rainforest excursions
    - Personal wellness consultation
    - Integration practices
    - Airport transfers
  - Price: the first `type==='group'` retreat_type's base_price_usd (fallback 3000), then " per person". The XCD rate is a hard-coded 2.70.
  - Button "See Available Dates →" scrolls to the calendar.
- **Private card** (green top border):
  - Eyebrow "Private Experience". H3 "Your Personal Sanctuary".
  - Text: "Custom dates and personalized attention. Ideal for couples, friends, or solo travelers seeking privacy and flexibility."
  - Checklist:
    - Flexible scheduling
    - One-on-one sessions with Priest Kailash
    - Custom wellness protocols
    - Private accommodation
    - All meals included
    - Dedicated guide
  - Price: "From" the solo base_price_usd (fallback 500), then " per night · 5-night min".
  - Button "Check Private Availability →" opens wa.me/13059429407 with "Hello, I'm interested in a private retreat. Can you share available dates?"
- **FLAGS:**
  - "5-night min" conflicts with solo_pricing_tiers / retreat_types (min 3 nights).
  - `useRetreatTypes` orders only by `type`. Four active types are "group": Bush Medicine Immersion $3000, Caribbean Wellness 2026 $70, Livestream $50 (plus the inactive Fortification). So `find(type==='group')` may pick the $70 or $50 event and show the wrong group price. The intended row is `group-immersion` ($3000).

## 4. ExperienceGrid: "Your Transformation Journey"
- Sub: "Every day is designed to nourish your body, expand your knowledge, and renew your spirit."
- 6 cards (each: eyebrow / H3 / text):

| Eyebrow | Title | Text |
|---|---|---|
| Learn (Leaf) | Wellness Medicine Workshops | Harvest herbs from organically mineral rich soil and learn traditional preparation methods passed down through generations. |
| Heal (Heart) | Personal Wellness Sessions | One-on-one time with Priest Kailash to develop your personalized wellness approach. |
| Nourish (UtensilsCrossed) | Plant-Based Cuisine | Farm-to-table Caribbean meals made with ingredients grown in our organically mineral rich soil gardens. |
| Explore (Mountain) | Tropical Rainforest | Guided walks through lush trails, Sulphur Springs visits, and breathtaking Piton views. |
| Rest (BedDouble) | Traditional Accommodations | Comfortable lodging nestled in nature — sleep to the sounds of the rainforest. |
| Integrate (Package) | Take-Home Practices | Leave with protocols, formulations, and practices to continue your transformation at home. |

## 5. PriestKailashBio
- Image: priest-kailash-host.webp (4:5, gold border). Alt: "Rt Hon Priest Kailash K Leonce welcoming guests".
- Pill "Meet Your Host". H2 "Rt Hon Priest Kailash K Leonce".
- Italic grey line: "He will guide you forward to that connection".
- Gold italic line: "Traditional Wisdom Keeper · 21 Years of Practice".
- Body:
  - "For over two decades, Priest Kailash has welcomed people from around the world into the rainforests of Saint Lucia. His approach weaves traditional Caribbean wellness medicine with deep reverence for nature — creating experiences that restore, educate, and inspire."
  - "Whether guiding a group through a morning herb harvest or sitting with you one-on-one, his warmth and knowledge make every guest feel at home in the healing process."
- Blockquote: "Nature has everything we need to heal. My role is simply to guide you back to that connection."
- Chips: "21+ Years Practice" · "Master Herbalist" · "Retreat Facilitator" · "500+ Guests Welcomed"

## 6. RetreatGallery: "Life at the Retreat" (bg green-dark)
- Sub: "Glimpses of connection, healing, food, and nature in St. Lucia."
- Data: `retreat_gallery.select('*').neq('category','other').order('display_order')`, with `.eq('category', x)` when a tab is active.
- The live data has 10 rows (data/retreat_gallery.json): categories experience ×7, healing ×1, food ×2. URLs are `…/storage/v1/object/public/retreat-images/<uuid>.webp`.
- Tabs appear only when the DB has images:
  - All
  - "The Moments" (experience)
  - "Healing" (healing has no TAB_MAP entry, so it falls back to its label)
  - "The Food" (food)
  - TAB_MAP also lists "The Space"/"The Medicine", but no category uses them.
- Grid: 2 columns on mobile, 4 on md; the first 8 images; items 0 and 3 span 2 rows. Each image has the alt "Retreat gallery" (generic). Clicking opens ImageLightbox.
- Fallback when the DB is empty: hero-farm, herb-processing, seamoss-harvest, retreat-hero-yoga (src/assets).
- Gallery titles (not displayed): Yoga, yoga, Men's retreat, Sulfur Springs, Retreat Food, Food, Group photo, Group Retreat, Walk, Scenery.

## 7. RetreatVideoGallery: "Sacred Journey Videos" (bg-cream)
- Sub: "Watch the transformative experiences, sacred ceremonies, and healing moments from our retreats."
- Tabs: All · Experience · Healing · Food.
- Data: `retreat_videos.select('*').neq('category','other').order('display_order')`.
- The live data has 2 Streamable videos:
  - "Family Reel " (category group_retreat; it appears only under All): https://streamable.com/x76rx7
  - "Fire talk (Retreat)" (experience): https://streamable.com/w9h7za
- Thumbnails:
  - Streamable: `https://cdn-cf-east.streamable.com/image/<id>.jpg`
  - YouTube: `img.youtube.com/vi/<id>/maxresdefault.jpg`
- Clicking opens a Dialog with an iframe. The embed URL is `streamable.com/e/<id>?autoplay=1` or `youtube.com/embed/<id>?autoplay=1`. Direct mp4 files play in a `<video>` tag. Other URLs open in a new tab.
- Empty state: "Videos Coming Soon" / "We're preparing beautiful videos of our retreat experience. Check back soon."
- Grid: 2 videos render in a 2-column layout, max-w-4xl.

## 8. TransformationStories: "Guest Stories"
- Sub: "Renewal, learning, and connection — in their own words."
- Data: `testimonials.select('*').eq('audience','retreat').eq('is_featured',true).order('display_order').limit(3)`.
- Each card has 5 gold stars, an italic quote, an initial-letter avatar, the name, and the author_title in gold.
- Live rows (all look seeded):
  - **Sarah Bennett**, Wellness Coach, Los Angeles: "Priest Kailash identified imbalances my functional doctor missed. Three months after my retreat, my labs were normal for the first time in 5 years."
  - **Michael Osei**, Tech Executive, London UK: "I came exhausted from burnout. Left with clarity I hadn't felt in a decade. The protocol continues to work months later."
  - **Jennifer Liu**, Yoga Instructor, Vancouver: "The cellular detox was intense but transformative. I lost 12 pounds of inflammation and my skin cleared completely."
- Code fallback (only if the query returns null):
  - Sarah B. (Toronto): "I came exhausted from burnout. I left with clarity, new habits, and a sense of peace I haven't felt in years."
  - Michael O. (New York): "The food alone was worth the trip — plus I learned so much about plants and traditional wellness."
  - Jennifer L. (London): "A reset I didn't know I needed. The rainforest, the people, the practices — everything was perfect."
- FLAG: the DB testimonials make health claims ("labs were normal", "lost 12 pounds of inflammation").

## 9. TikTokGuestJourney: "A Guest's Journey" (bg #f5f0e8; Cormorant Garamond H2)
- Sub: "See what a solo retreat at Mount Kailash looks like through the eyes of a guest".
- iframe: https://www.tiktok.com/embed/v2/7414056557769411873 (9:16, max width 400px).
- Link "@tishwonders on TikTok" → https://www.tiktok.com/@tishwonders

## 10. RetreatFAQ: "Everything You Need to Know"
- Single-open accordion of `retreatFaqs`. The verbatim Q&A is in global.md. Emits FAQPage JSON-LD.

## 11. RetreatCalendar (#retreat-calendar): "Check Availability"
- Sub: "Select your dates and view real-time pricing. 50% deposit secures your spot."
- Toggle: **"Solo Retreat"** (default) / **"Group Immersion"**.
- Month nav (‹ MMMM yyyy ›); weekday header Sun–Sat; 7-column grid; past days disabled.
- Solo mode:
  - Every future day is selectable (green tint). Click a start, then an end.
  - Price: `calculateSoloPrice(nights, solo_pricing_tiers)` = tier nightly × nights. Past 14 nights, the highest tier applies.
  - Tiers:
    - 3–6 nights: $500
    - 7–9 nights: $455 (9% off)
    - 10–14 nights: $415 (17% off)
  - A 1–2 night range returns null, so no price shows.
- Group mode:
  - Only days inside published group retreat_dates are enabled.
  - Clicking selects the whole block.
  - The start day shows a spots-left bubble: green 5+, blue ≤3, red 0.
  - Price = price_override_usd || group base || 3000, per person, nights shown as 7.
- Legend:
  - Group mode: "Available dates" / "Available spots" / "Limited spots" / "Selected".
  - Solo mode: "Available for solo booking" / "Selected".
- **"Your Selection"** panel:
  - Rows: Check-in, Check-out, Duration "{n} nights", and a Patrons stepper (1–10).
  - Line: "{price} × {n} × {g} patron(s)". A badge "{d}% extended stay discount" shows when there is a discount.
  - "Total"; "50% deposit due now".
  - Ticks:
    - ✓ 30-day pre-arrival protocol included
    - ✓ Payment plans available
    - ✓ 100% refundable to {30 group / 14 solo} days
  - Primary button **"Book Now — Pay in Full or 50% Deposit"** links to one of:
    - group: `/retreats/book/<group slug>?date=<retreat_date id>`
    - solo: `/retreats/book/<solo slug>?nights=<n>`
    - (fallback slugs: group-immersion / solo-retreat)
  - Secondary button "Coordinate via WhatsApp" sends: "Hello, I'm interested in booking a {type} retreat from {MMM d, yyyy} to {…} for {n} patron(s). Can you provide more details?"
  - Empty state:
    - Text "Select a highlighted date range to view pricing" (group) or "Click a start date, then an end date" (solo).
    - Button "Ask About Availability", which sends "Hello, I'm interested in a {type} retreat. Can you help me find available dates?"

## 12. GroupRetreatsList
- When there are **no** future group dates, it shows:
  - Card "Group Dates Coming Soon" / "We're finalizing our upcoming group retreat schedule. Reach out to be first to know."
  - Button "Get Notified via WhatsApp" (message "Hello, I'd like to be notified when group retreat dates are available.").
- Otherwise it renders nothing.

## Supabase queries (src/hooks/use-retreats.ts)
- `useRetreatTypes`: `retreat_types.select('*').eq('is_active',true).order('type')`
- `useRetreatDates(typeId?)`: `retreat_dates.select('*, retreat_types(*)').eq('is_published',true).gte('start_date', today).order('start_date')`
- `useNextGroupRetreat`: `retreat_dates.select('*, retreat_types!inner(slug,name,type)').eq('retreat_types.type','group').eq('is_published',true).gte('start_date',today).order('start_date').limit(1).single()`
- `useSoloPricingTiers`: `solo_pricing_tiers.select('*').order('min_nights')`
- Also queries retreat_gallery, retreat_videos and testimonials (retreat).

## Live data status (as of 2026-12-14)
- data/retreat_dates.json has 23 rows. The latest published group-immersion date is 2026-12-12 to 2026-12-19, which started before today. **So no published future dates exist.**
- Consequences:
  - There are no Event JSON-LD entries.
  - The "Next retreat" badge is hidden.
  - Group calendar mode has nothing to click.
  - GroupRetreatsList shows "Group Dates Coming Soon".
- Retreat types (data/retreat_types.json):

| Slug | Name | Price | Nights | Capacity | Active |
|---|---|---|---|---|---|
| group-immersion | Bush Medicine Immersion | $3000 per person | 7 | 10 | yes |
| solo-detox | Solo Deep Detox | $500 per night | 3–14 | 3 | yes |
| caribbean-wellness-2026 | Caribbean Wellness Saint Lucia 2026 | $70 | 1 | 200 | yes |
| caribbean-wellness-2026-livestream | Main Conference Livestream 2026 | $50 | 1 | 5000 | yes |
| fortification-retreat-2026 | Fortification Retreat 2026 | $4500 | 5 | 20 | **no** |

- The two WCE 2026 types have dates of 2026-10-11 (past). The /wce-2026 routes now redirect to /.

## Images
- retreat-hero-yoga.webp (hero + OG), priest-kailash-host.webp
- Gallery fallbacks: hero-farm, herb-processing, seamoss-harvest
- retreat-images bucket for the DB gallery
- mt-kailash-logo.webp (footer)

## Flags
- The WhatsApp number 13059429407 is hard-coded in the hero, PathSplit, Calendar and GroupRetreatsList. The live sales number is +17582855195.
- The hero WhatsApp link keeps the "+" in the wa.me path.
- The group price may display the wrong retreat type (see section 3).
- "5-night min" conflicts with the 3-night tier.
- The FAQ says the centre is in "Marc on the outskirts of Castries", but the hero, DirectAnswer and schema say Soufrière.
- The retreat testimonials are seeded and contain health claims.
- "500+ Guests Welcomed" and "21+ Years" are unverified.
