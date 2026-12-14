# Global elements — Mount Kailash Rejuvenation Centre (mountkailashslu.com)

Source: Lovable project 06c3af1c-d734-4b8c-9407-8e990610ebb1 (React + Vite + Tailwind + shadcn/ui + Supabase). `SITE_URL = "https://mountkailashslu.com"`, `CONTACT_EMAIL = "goddessitopia@mountkailashslu.com"` (src/lib/site-config.ts).

App shell (src/App.tsx): every non-/admin route renders `<StoreHeader/>` (fixed top), the page, `<CompareBar/>` (product compare tray), `<ChatWidget/>` (AI herbal advisor) and `<CookieConsent/>`. Theme: next-themes, default **light**, system allowed, toggle via `SkyToggle` (sun/moon "sky" switch). PayPal JS SDK loaded globally (USD, intent capture, funding venmo/paylater/card). GTM / Meta Pixel via src/lib/tracking.ts. Redirects: /privacy → /privacy-policy, /terms → /terms-and-conditions, /index → /, /product → /shop, /product/:slug → /shop/:slug, /wce-2026/*, /wce/*, /wce-admin/* → / (retired "WCE 2026" Caribbean wellness event). `COMING_SOON = false`.

## Brand / tokens seen in code
- Deep greens: #0F281E, #061b14, #07201a, #09251b, #0f3a2a, #1B4332, #2D6A4F, #1a3c2a, #1c4a1c/#2e6e2e (chat)
- Golds: #c9a646, #e2c866, #b88a2e, #D4A373, #BC8A5F (copper), #c9a84c, #e8c870
- Creams: #F5F1E8, #f7f1df, #d8cdb1, #A8B5A0 (sage text)
- Fonts: Cormorant Garamond (display serif), DM Sans (body), Jost (testimonial labels)
- CSS vars: --site-bg-primary, --site-bg-secondary, --site-bg-card, --site-gold, --site-text-primary/secondary/muted, --site-border, --site-header-bg (src/styles/mkrc-theme.css / index.css) with light & dark variants.

## Header — StoreHeader (src/components/store/StoreHeader.tsx)
Fixed, blurred, 64px tall, z 9999. On the homepage, first-time visitors don't see it until the Gate intro finishes (`gate-complete` event / localStorage `mkrc-gate-seen`).
- Optional bars above (admin-controlled `site_operations` setting): announcement bar (text + optional link), notice bar (status text). Both off by default.
- If visitor IP country is LC (ipapi.co): bar "📞 Live in St. Lucia? Call our local number for expedited delivery!"
- Left: round logo src/assets/mt-kailash-logo.webp + "Mount Kailash" / "Rejuvenation Centre" (serif bold + small muted).
- **Nav (default `navigationDefault`, admin can override/hide via `site_navigation` setting, max 9):**
  1. Home → /
  2. Shop → /shop
  3. Wholesale → /wholesale
  4. Retreats → /retreats
  5. School → https://herbalphysicianschoolmountkailash.netlify.app (external, new tab)
  6. The Answer → /the-answer
  7. Consultations → /consultations
  8. Webinars → /webinars
  Active link: primary color + 2px underline. Desktop ≥lg; below lg a right Sheet drawer with same links (active prefixed "→ "), then "My Account" (/account), "Admin Login" (/admin/login), "Theme" + SkyToggle, and "Chat with Herbalist" WhatsApp link.
- Right actions: SiteSearch (search icon → dropdown searching products/pages, src/components/store/SiteSearch.tsx + hooks/use-site-search.ts), SkyToggle (theme, hidden on xs), CurrencyToggle, account icon (/account), cart bag icon with count badge (bounces when items added) → /cart, small admin user icon (/admin/login, hidden xs), hamburger (mobile).

## Currency switcher (src/components/store/CurrencyToggle.tsx + src/lib/store-context.tsx)
- Dropdown button showing "$ US$ ▾" or "$ EC$ ▾"; items "🇺🇸 USD (US$)" and "🇱🇨 XCD (EC$)".
- Default USD. On load it calls `https://ipapi.co/json/`; if country_code === "LC" → sets XCD and `isLocalVisitor = true`. A saved choice in localStorage `preferred_currency` wins.
- Prices are NOT converted on the fly: each product has both `price_usd` and `price_xcd` columns. `formatPrice` → `US$12.00` or `EC$32.40`. `exchangeRate` (store_settings `currency_rate.usd_to_xcd`, default 2.70) is used for things like shipping/variants conversions.
- Checkout charges in USD (PayPal + card processors).

## Store settings loaded globally (store-context)
`supabase.from("store_settings").select("key, value")` on load, every 30 s, and on `store-settings-saved` event. Keys used: `currency_rate` {usd_to_xcd}, `whatsapp` {number, sales_manager}, `store_info` {email, phone}, `saint_lucia_phone_1`, `saint_lucia_phone_2`. Defaults in code:
- WhatsApp / US phone: **+1 305-942-9407** (`+13059429407`)
- Sales manager: **Goddess Itopia Archer** (chat panel credits "Honourable Goddess R Itopia Archer — Global Sales Manager")
- Email: **goddessitopia@mountkailashslu.com**
- Saint Lucia phones: **+1 (758) 285-5195** and **+1 (758) 722-3660**
(See data/store_settings.json for live values.)

## Contact details summary
- Phones (ContactNumbers component, src/components/ContactNumbers.tsx): 🇺🇸 305-942-9407 · 🇱🇨 +1 (758) 285-5195 · 🇱🇨 +1 (758) 722-3660 — each `tel:` link. Variants: stacked or inline with "·" separators.
- WhatsApp: https://wa.me/13059429407 (+ prefilled text). Default message (`site_operations.whatsapp_message`): "Hello, I'd like a consultation on which products are right for me." Footer variant message: "Hello, I'd like to learn more about Mount Kailash products and services."
- Email: goddessitopia@mountkailashslu.com
- Address used in footer: "Marc, Castries, St. Lucia". Retreat FAQ: grounds in the mountains of Marc on the outskirts of Castries; programming in Soufrière volcanic highlands; ~90 min from Hewanorra International Airport (UVF). Homepage SEO says "from Soufrière, Saint Lucia".
- Socials:
  - Real profiles:
    - Instagram https://www.instagram.com/mountkailashslu/ (@mountkailashslu). It is in the index.html JSON-LD sameAs, and /the-answer links to it.
    - X/Twitter @MountKailash (twitter:site, sameAs). Not verified.
    - Founder LinkedIn https://www.linkedin.com/in/hon-priest-kailash-leonce-0259271b (Person JSON-LD).
  - StoreFooter icons point to the bare placeholders `https://instagram.com` and `https://facebook.com`. No real Facebook URL appears anywhere in code. web/social.md lists the profiles found by web search (FB page, YouTube channel, founder's personal IG). Confirm these with the client.
- WhatsApp numbers:
  - Live store_settings `whatsapp` / sales manager = **+17582855195** (St Lucia). `useStore().whatsappNumber` uses it, so StoreFooter and UnifiedFooter WhatsApp links follow it.
  - **Hard-coded https://wa.me/13059429407** (the US / Mount Kailash LLC number) is used in WhatsAppFloat, RetreatsHero, PathSplit, the retreat calendar, GroupRetreatsList, CourseDetailHero, the wholesale components and GoddessCard.
  - The rebuild should use one source of truth.
- Legal entity block (from /terms-and-conditions):
  - MKRC, Marc, Bexon, Castries, Saint Lucia · +1 (758) 285-5195 · info@mountkailashslu.com
  - Mount Kailash LLC, Lake Worth, Florida, USA · 1 (305) 942-9407

## Floating WhatsApp button (src/components/store/WhatsAppFloat.tsx)
Round green floating button (class `whatsapp-float`, MessageCircle icon), aria-label "Chat with {salesManager} on WhatsApp", link `https://wa.me/13059429407?text={whatsapp_message}`. Hidden if `site_operations.whatsapp_enabled` false. Used on homepage and several pages.

## Chat widget / AI concierge (src/components/ChatWidget.tsx + src/components/MountKailashChat.jsx)
- Hidden until the gate intro is done (same localStorage flag). Floating 60px round FAB bottom-right, green gradient (#1c4a1c→#2e6e2e), white star-seal logo (/star-seal-for-lovable.png), pulsing red dot.
- After 5 s a white speech bubble appears for 8 s: "👋 Need help finding the right herb? I'm your personal health advisor — ask me anything!"
- Panel: 420px wide (600 maximized; full-width 95vh bottom sheet on mobile), black frame, title row "MOUNT KAILASH" (gold uppercase) with minimize "—", maximize, close. Minimized bar: "Mount Kailash AI Assistant".
- Inside (MountKailashChat): green header with star seal, "MOUNT KAILASH" / "Nature's Answers for Optimum Health & Wellbeing", tabs **Chat | Products**, Light/Dark toggle.
- **Welcome message** (from ChatWidget):
  "Blessed Love 🌿
  Welcome to Mount Kailash Rejuvenation Centre. I'm your AI Health Assistant — here to guide you on your path to natural wellness.
  I can help you with:
  • 🌿 Finding the right herbal remedy for your condition
  • 💊 Understanding our product range and bundles
  • 🏔️ Learning about our 7-day healing retreats in St. Lucia
  • 📚 Exploring our herbal physician training school
  • 📦 Wholesale & practitioner sourcing
  What brings you here today? Tell me your health concern or goal and I'll guide you to the right solution."
- Quick-prompt chips (horizontal scroll): I have constipation · I can't sleep well · I have low energy & fatigue · I have prostate issues · I need immune support · I have irregular periods · I have anxiety & stress · I want to improve circulation · I have respiratory issues · I want a detox · I have high blood sugar · I need something for men's vitality
- Input placeholder "Describe your symptoms or health concern…", round send button "➤".
- Messages POST (streaming SSE, OpenAI-style deltas) to edge function **`concierge-chat`** at `${VITE_SUPABASE_URL}/functions/v1/concierge-chat` with `{messages, sessionId}`; Authorization Bearer publishable key. Bold product names in replies are auto-linked to /shop/{slug}. Analytics rows inserted into `chat_analytics_events` (session_start, symptom_query, product_click, whatsapp_handoff).
- Handoff card (when reply contains "💬 CONNECT_WITH_TEAM" or phrases like "contact our team"): "👋 Talk to a real person" / "Our wellness team can help with pricing, orders, and personalised advice." Buttons: 💬 WhatsApp Us (wa.me/13059429407) · ✉️ Email Us (mailto goddessitopia@…) · 🛍️ Visit Shop (/shop).
- Error text: "I apologize — there was a connection issue. Our team is ready to help you directly."
- **Products tab**: "Product Catalogue" / "Wildcrafted herbal formulations from the rainforests of St. Lucia"; grouped cards (emoji + name + category + "View in shop →", colored left border) under Tonics, Traditional Teas, Capsules & Powders, Curated Bundles; then "📞 Contact Our Team" box with WhatsApp + email buttons and "Honourable Goddess R Itopia Archer — Global Sales Manager".
- The system-prompt product knowledge in MountKailashChat.jsx (`PRODUCT_KNOWLEDGE`) contains a concise description of every product — useful copy reference (benefits + key herbs). The live prompt actually used server-side lives in the concierge-chat edge function. Chat card list (name → slug → category → emoji → accent color):
  The Answer the-answer Immune Support 🛡️ #e8b84b · Gut Balance gut-balance Digestive Health 🌿 #7aa25b · Feminine Balance feminine-balance Women's Health 🌸 #d4707a · Pure Green pure-green Energy & Iron 💚 #5a8f5a · Prosperity prosperity Prostate Health ⭐ #c4973a · Male Balance male-balance Male Vitality 🔥 #c45a3a · Hemp Syrup hemp-syrup Sleep & Calm 🌙 #7a6b9e · Colax colax Colon Cleanse 🔵 #3a8ab5 · Pure Gold pure-gold Respiratory ✨ #d4af37 · Herbal Detox herbal-detox Detoxification ❤️ #c0392b · Anamu Syrup anamu-syrup Blood Regulation 💧 #8e44ad · Tranquility tranquility Mental Wellness 🧘 #5d6d7e · Free Flow free-flow Circulation 🌊 #e74c3c · Virili-Tea · Moon Cycle Tea · Restful Tea · Digestive Rescue · Urinary Cleanse Tea · Medina Tea · Virility Male Balance Capsules · Nerve Tonic Capsules · bundles (Male Potency Kit, Prostate Health Bundle, Super Female Wellness Package, Feminine Balance Kit, Immunity Kit (slug immunity-kit-bundle), Digestive Bundle, Detox Bundle, Male Vitality Package, Queenly Tea Bundle, Kingly Tea Bundle). Raw herbs: Soursop Leaves, Blue Vervain, St. John's Bush, Cassia Alata, Red Raspberry Leaf. Also "The NEW Herbal Manual" (the-new-herbal-manual-ebook), "Seamoss Soaps" (handcrafted-seamoss-soaps-3-pack), Colax Quarterly Subscription.
  - Product knowledge copy (verbatim summaries): see the `PRODUCT_KNOWLEDGE` block reproduced in data/chat-product-knowledge.txt.

## Cookie banner (src/components/CookieConsent.tsx)
Bottom full-width bar, bg #1a3c2a, cream text, appears 1.2 s after load if localStorage `mkrc-cookie-consent` unset.
Text: "We use cookies to improve your experience. See our **Privacy Policy** for details." Links: "Learn More" (/privacy-policy), gold button **Accept** (stores "accepted"). No decline option.

## FDA disclaimer (src/components/FDADisclaimer.tsx)
Text (verbatim): "* These statements have not been evaluated by the Food and Drug Administration. This product is not intended to diagnose, treat, cure, or prevent any disease."
Variants: `compact` (small italic muted box) and `banner` (full-width centered italic box). Used on product/shop/The Answer pages.

## FAQ component (src/components/FaqSection.tsx) + copy (src/content/faqs.ts)
Accordion (single, collapsible), default heading "Frequently asked questions", emits FAQPage JSON-LD. Same copy is prerendered.

### retreatFaqs (used on /retreats)
1. **What is included in a Mount Kailash Rejuvenation Centre retreat in Saint Lucia?** — Every retreat includes lodging, all plant-based herbal feasts, airport transfers, daily workshops, herbal materials and a personal wellness consultation with Rt. Hon. Priest Kailash K. Leonce. Guided excursions into the volcanic highlands around Soufrière are also part of the week.
2. **Where is the retreat centre located in Saint Lucia?** — Mount Kailash Rejuvenation Centre is in Saint Lucia, with retreat grounds in the mountains of Marc on the outskirts of Castries and programming in the Soufrière volcanic highlands. It is roughly a 90-minute drive from Hewanorra International Airport (UVF).
3. **How long is the retreat and what does a typical day look like?** — The core immersion runs seven days. A typical day opens with a herbal tonic and movement, continues with a teaching session, a plant walk or steam, two herbal feasts, and closes with rest and reflection.
4. **Do I need any experience with herbal or wellness medicine to attend?** — No experience is required — the protocols are paced for first-timers as well as seasoned wellness travellers. Every guest receives a one-to-one consultation so the week is adjusted to their own condition.
5. **Can you accommodate dietary restrictions and allergies?** — Yes. All feasts are fully plant-based and prepared from produce grown in mineral rich soil gardens, and most allergies and sensitivities can be accommodated when declared at booking.
6. **What is the cancellation and refund policy for a retreat booking?** — Group retreats are fully refundable 30 or more days before arrival and 50% refundable 15–29 days before; private retreats are fully refundable 14 or more days before. Any cancellation can instead be taken as full credit toward a future date.

### theAnswerFaqs (used on /the-answer)
1. **What is The Answer tincture from Mount Kailash Rejuvenation Centre?** — The Answer is the flagship botanical tincture of Mount Kailash Rejuvenation Centre in Saint Lucia, formulated by Rt. Hon. Priest Kailash K. Leonce. It is a wildcrafted extraction steeped for 21 days in oak barrels and used as a daily cellular support and cleansing tonic.
2. **What are the ingredients in The Answer?** — The formulation is built on Foy Duran (Anamu), Vervain and Soursop leaves, all wildcrafted in Saint Lucia. Nothing synthetic is added — the liquid is plant material, extraction medium and time.
3. **How do I take The Answer, and how much?** — The standard adult serving is one capful or the dropper measure stated on the bottle, taken once or twice daily in a little water, away from heavy food. Begin at half the serving for the first three days so the body can adjust.
4. **How long does one bottle last and when will I notice a difference?** — At one serving per day a bottle typically lasts about four weeks. Most people report changes in digestion, energy and sleep within the first two to three weeks of consistent use.
5. **Is The Answer safe to take with other supplements or medication?** — The Answer is a food-grade botanical preparation and is commonly taken alongside other herbs. If you are pregnant, nursing, or on prescription medication, review it with your physician first or book a consultation with the Mount Kailash Rejuvenation Centre team.
6. **Do you ship The Answer to the United States and internationally?** — Yes. Orders ship from Saint Lucia and from a Miami fulfilment point, with most United States deliveries arriving in about three business days, and international shipping is available at checkout.

### wholesaleFaqs (used on /wholesale)
1. **What does Mount Kailash Rejuvenation Centre supply at wholesale?** — Mount Kailash Rejuvenation Centre wholesales single-origin Saint Lucia botanicals: herbal tinctures, sea moss preparations, syrups, capsules, teas and selected raw herbs. Supply is aimed at clinics, practitioners, dispensaries and wellness retailers.
2. **Who can open a wholesale account?** — Licensed practitioners, clinics, spas, retailers and wellness brands can open an account. Each partnership starts with a short conversation about your patient or customer base rather than a fixed online form.
3. **How fast do wholesale orders reach the United States?** — Most United States wholesale orders arrive in roughly three business days from the Miami fulfilment point. Caribbean and international freight is quoted per shipment.
4. **Do you provide certificates of analysis and batch documentation?** — Yes. Every batch ships with documentation, including certificate of analysis paperwork on request, plus harvest origin and batch identifiers for your own record-keeping.
5. **Is private label or white label production available?** — Yes. Mount Kailash Rejuvenation Centre produces private-label formulations under your own brand, including bespoke blends developed with Rt. Hon. Priest Kailash K. Leonce.
6. **How is wholesale pricing structured?** — Pricing is tiered and scales with case volume across the catalogue rather than published as a single public rate card. You receive a written quote for your specific mix after the first conversation.

## Cart behaviour (src/hooks/use-cart.ts; StoreProvider in src/lib/store-context.tsx holds currency/contacts only)
- Guests: cart stored in localStorage key `cart` as `[{productId, quantity}]`; product rows fetched with `supabase.from("products").select("*, product_categories!category_id(*)").in("id", ids)`.
- Logged-in users: table `cart_items` (user_id, product_id, quantity) joined `products(*, product_categories!category_id(*))`.
- addToCart increments existing qty; toast "Added to cart" / "Product has been added to your cart."; remove toast "Removed from cart" / "Product has been removed from your cart."; error toast "Failed to add product to cart."
- `cartTotal` sums `price_usd * quantity` (USD). Header badge = total quantity.
- Note: variants (product_variants) are handled in ProductDetail / Cart pages (see those files).


## Footers (which page uses which)
| Footer | Component | Pages |
|---|---|---|
| HomepageFooter | src/components/homepage/HomepageFooter.tsx | / (documented in pages/home.md §9) |
| StoreFooter | src/components/store/StoreFooter.tsx | /shop, /shop/:slug, /cart, /checkout, /compare, /order-confirmation, /the-answer, /school/herbal-physician, /learn, /learn/:slug, /account (guest + portal), /account/orders, /account/orders/:n |
| UnifiedFooter | src/components/trinity/UnifiedFooter.tsx | /retreats |
| WebinarFooter | src/components/webinar/WebinarFooter.tsx | /webinars (documented in pages/webinars.md) |
| Wholesale Footer | src/components/wholesale/Footer.tsx | /wholesale (and legacy Index.tsx, which is not routed) — documented in pages/wholesale.md |
| none | — | /consultations, /consultations/manage/:token, /retreats/book/:slug, /login, /privacy-policy, /terms-and-conditions, /pay/:planId, /goddess (it has its own card footer), /gate, 404 |
| VideoFooter | src/components/store/VideoFooter.tsx | **unused** (it plays /videos/hero-background.mp4) |

### StoreFooter (verbatim)
- `bg-primary text-primary-foreground`, with FooterVine decoration on the top edge. Grid `md:grid-cols-2 lg:grid-cols-6`.
- Brand column:
  - mt-kailash-logo.webp (40px round), "Mount Kailash" / "Rejuvenation Centre".
  - Text: "100% natural herbal remedies from the rainforests of St. Lucia. Non-GMO, vegan formulations. 21+ years of wellness medicine tradition."
- The next three columns show only when `site_navigation` is absent, which is the case on the live site. Otherwise they become `<SiteFooterLinks/>`.
  - **Shop:** All Products, Liquid Tinctures, Capsules & Powders, Traditional Teas, Curated Bundles, Raw Herbs. All link to /shop with no filter.
  - **Explore:** built from `LINK_NODES` (src/lib/internal-links.ts), excluding the current path. Each link has `title` = blurb.
    - Shop the Caribbean Herbal Apothecary → /shop
    - The Answer — Caribbean Immune Elixir → /the-answer
    - Herbal Physician Certification — School of Wellness Medicine → /school/herbal-physician
    - Wellness Retreats in Saint Lucia → /retreats
    - Wellness Medicine Webinars with Priest Kailash → /webinars
    - Wholesale Caribbean Botanicals → /wholesale
  - **Information:**
    - Wholesale Inquiries → /wholesale
    - "Shipping & Delivery" and "Returns Policy": plain text, **not links (dead items)**.
- **Legal:** Terms & Conditions → /terms-and-conditions; Privacy Policy → /privacy-policy.
- **Contact:**
  - Mail icon + {storeEmail} = goddessitopia@mountkailashslu.com.
  - ContactNumbers (US 305-942-9407 · LC +1 (758) 285-5195 · LC +1 (758) 722-3660).
  - "WhatsApp" → wa.me/{live whatsapp, + stripped}.
  - MapPin "Mount Kailash Rejuvenation Centre / St. Lucia, West Indies".
  - Social: round Instagram and Facebook icon buttons linking to **placeholder** https://instagram.com and https://facebook.com.
- Bottom bar:
  - "© {year} Mount Kailash Rejuvenation Centre. All rights reserved."
  - Right: "Traditional use based on St. Lucian wellness medicine practices under the guidance of Rt Hon Priest Kailash K Leonce."

### UnifiedFooter (/retreats)
- Brand: mt-kailash-logo.webp, "Mount Kailash" / "Rejuvenation Centre", "Traditional St. Lucian wellness medicine for cellular wellness. 21+ years of clinical practice."
- "Chat on WhatsApp" button (#c9a84c) with prefilled message "Hello, I'd like to learn more about Mount Kailash products and services." It uses the live store WhatsApp number.
- Columns (code defaults):
  - **Shop:** All Products, Liquid Tinctures, Capsules & Powders, Traditional Teas, Raw Herbs (→ /shop)
  - **Practitioners:** Wholesale Portal, Volume Pricing, COA Documentation, Private Labeling (→ /wholesale)
  - **Visit:** Retreat Programs, Group Immersions, Solo Detox Retreats, Book Consultation (→ /retreats), then "Marc, Castries, St. Lucia" and stacked ContactNumbers.
  - "Book Consultation" goes to /retreats, not /consultations.
- Bottom: "© {year} Mount Kailash Rejuvenation Centre. All rights reserved." · "Legal:" Privacy Policy, Terms & Conditions. FooterVine decoration.
- The grid is lg:grid-cols-5, but only 4 columns render.

### WebinarFooter
"MKRC"; nav Shop, Retreats, School (external Netlify URL), Webinars; "© Mount Kailash Rejuvenation Centre". Full detail is in pages/webinars.md.

## RelatedLinks ("Explore also") — src/components/RelatedLinks.tsx
- A `<nav>` with heading "Explore also" (xs uppercase, tracking .2em). Grid of 1/2/3 columns; each item is a serif xl name with the blurb below.
- Items come from `LINK_NODES[nodeId].related`:
  - home → shop, the-answer, retreats
  - shop → the-answer, wholesale, school
  - the-answer → shop, retreats, school
  - school → the-answer, retreats, webinars
  - retreats → the-answer, school, webinars
  - webinars → school, the-answer, shop
  - wholesale → shop, the-answer
- The same map drives BreadcrumbList JSON-LD. Trails: the-answer = Home › Shop › The Answer; all others = Home › node.

## CompareBar — src/components/store/CompareBar.tsx (global, every non-admin route)
- Fixed bottom bar (z-40, bg-card, top border). It appears when the comparison context holds at least 1 item and has not been dismissed.
- Loads `products.select("id, name, image_url").in("id", items)`.
- Shows 48px thumbnails, each with a red round × to remove it, then "{n}/3 selected".
- Buttons: "Compare Now" (→ /compare), "Clear", and a dismiss ×. The maximum is 3 products.

## SEO — SEOHead (src/components/SEOHead.tsx)
- Every SEOHead page sets:
  - title, description, canonical = https://mountkailashslu.com + the lowercased path with no trailing slash
  - robots "index, follow", or "noindex, nofollow" when noindex is set
  - og:title / description / url / image (1200×630; default og-default.jpg), twitter summary_large_image
  - WebPage JSON-LD, optional BreadcrumbList, and an optional page schema
- Pages without SEOHead inherit the index.html defaults below.

| Route | Title | Indexing |
|---|---|---|
| / | Mount Kailash Rejuvenation Centre — Clinical Wellness Medicine, Retreats & Herbal School, Saint Lucia | index |
| /shop | Herbal Tinctures & Sea Moss Apothecary \| Mount Kailash | index |
| /shop/:slug | {product.name} \| Mount Kailash Apothecary (≤60 chars) | index |
| /the-answer | The Answer Tincture — Anamu & Soursop \| Mount Kailash | index |
| /retreats | 7-Day Wellness Retreats in Saint Lucia \| Mount Kailash | index |
| /retreats/book/:slug | Book {name} \| Mount Kailash | noindex |
| /consultations | Herbal Consultation in Saint Lucia or Online \| Mount Kailash | index |
| /consultations/manage/:token | Manage your consultation \| Mount Kailash | noindex |
| /school/herbal-physician | Herbal Physician Certification \| Mount Kailash School | index |
| /webinars | Free Herbal Medicine Webinars \| Mount Kailash | index |
| /wholesale | Wholesale Caribbean Botanicals \| Mount Kailash | index |
| /learn | Caribbean Herbal Medicine Articles \| Mount Kailash | index |
| /learn/:slug | {title} \| Mount Kailash Learn (≤70) | index |
| /account | Your Account \| Mount Kailash | noindex |
| /account/orders(/:n) | My Orders / Order {number} \| Mount Kailash | noindex |
| /login | Sign In \| Mount Kailash | noindex |
| /privacy-policy | Privacy Policy \| Mount Kailash Rejuvenation Centre | index |
| /terms-and-conditions | Terms & Conditions \| Mount Kailash Rejuvenation Centre | index |
| /pay/:planId | Payment · Mount Kailash Rejuvenation Centre | noindex |
| /goddess | see pages/goddess.md | — |
| /gate | Mount Kailash | — |
| 404 | Lost in the Forest — 404 \| Mount Kailash Rejuvenation Centre | noindex,follow |
| /cart, /checkout, /compare, /order-confirmation | none: index.html defaults (should be noindex) | index (default) |

Descriptions for each route are in its pages/*.md file.

## index.html defaults
- title: "Clinical Wellness Medicine & Herbal Retreats | Mount Kailash"
- description / og / twitter description: "Caribbean clinical wellness medicine from Soufriere, Saint Lucia: herbal tinctures, sea moss, healing retreats and herbal physician training."
- keywords: "herbal medicine Saint Lucia, Caribbean botanicals wholesale, Priest Kailash, Mount Kailash Rejuvenation Centre, herbal tinctures, The Answer tincture, healing retreats Saint Lucia, wellness medicine, clinical wellness medicine"
- og:image: /__l5e/assets-v1/81539928-…/og-default.jpg (1200×630), alt "Mount Kailash Rejuvenation Centre — Clinical Wellness Medicine, Saint Lucia". twitter:site @MountKailash. Canonical "/".
- Scripts and verification:
  - Ahrefs Web Analytics script (data-key in index.html)
  - google-site-verification meta tag
  - GTM and Meta Pixel are loaded from src/lib/tracking.ts
- Fonts:
  - DM Sans (300–700 plus italics), Cormorant Garamond (400/500/700 plus italics), Jost (300/400/500)
  - Cormorant and Jost woff2 files are preloaded
  - /star-seal-for-lovable.png is preloaded as the LCP image
- Theme bootstrap:
  - localStorage `theme`, falling back to prefers-color-scheme, sets the `dark` class
  - `mkrc-theme` (default 'dark') is written to `data-mkrc-theme`
  - adds the `js-active` class
- Gate skeleton: full-screen #12200e with a #c9a96e star-seal mask, before React mounts.
- JSON-LD (4 blocks):
  1. Organization + HealthAndBeautyBusiness:
     - slogan "Nature's answers for optimum health and wellbeing"
     - founder "Rt. Hon. Priest Kailash K. Leonce", "Grand Master Herbal Physician, Founder"
     - address Soufrière LC; logo /star-seal.png
     - sameAs IG + Twitter
     - subjectOf / citation: National Geographic "On the botanical wellness travel trail in St Lucia"
     - knowsAbout list
  2. LocalBusiness (#localbusiness): priceRange "$$"; areaServed Saint Lucia, Caribbean, United States, United Kingdom, Canada.
  3. Person (#priest-kailash): "more than 21 years of clinical practice … teacher of over 500 certified herbal physicians"; sameAs LinkedIn + IG.
  4. WebSite with a SearchAction → /shop?q={search_term_string}.
- `#seo-static-fallback` (crawler-readable HTML, hidden once JS runs) contains long-form copy worth reusing. It is verbatim in index.html:
  - Sections:
    - H1 "Mount Kailash Rejuvenation Centre — Clinical Wellness Medicine from Saint Lucia"
    - Shop the Apothecary
    - The Answer Tincture ("Foy Duran, Vervain, and Soursop Leaves")
    - Webinars & Education
    - Healing Retreats
    - School ("cohorts of up to 50 students")
    - Wholesale
    - "Soufriere, Saint Lucia — Where the Medicine Comes From" (2 paragraphs on volcanic soil, wildcrafting, sea moss)
    - "The Clinical Practice" (3 paragraphs, including the disclaimer)
    - "Rt Hon Priest Kailash K Leonce" (2 paragraphs: 21+ yrs, 500+ physicians, webinars to 40+ countries, National Geographic)
    - "By the Numbers": 43,000+ bottles formulated annually · 21+ years of clinical herbal practice · 500+ herbal physicians trained · 3 days to US door
    - Contact: Soufriere address
  - Fallback nav labels: Shop the Apothecary, The Answer Tincture, Webinars, Healing Retreats, School of Wellness Medicine, Wholesale, Customer Account.
  - **Flag:** the fallback links `/customer-portal`, which is not a route (it would hit the 404). robots.txt disallows it.

## robots.txt / sitemap.xml / llms.txt (public/)
- robots.txt:
  - Allows / and disallows /account, /customer-portal, /admin, /pay/, plus the legacy WordPress paths (/wp-content/, /wp-admin, /wp-includes/, /wp-login.php, /xmlrpc.php, /category/, /tag/, /*?p=).
  - Explicitly allows AI crawlers: GPTBot, OAI-SearchBot, ChatGPT-User, PerplexityBot, ClaudeBot, Claude-Web, anthropic-ai, Google-Extended, CCBot, cohere-ai, Bytespider.
  - Sitemap line included.
- sitemap.xml:
  - Generated by scripts/generate-sitemap.ts; lastmod 2026-10-20.
  - Pages with priorities: / 1.0; /shop 0.9; /the-answer 0.9; /webinars, /retreats, /school/herbal-physician, /wholesale, /consultations 0.8; /learn 0.7.
  - Also 48 /shop/{slug} URLs at 0.7. These are all active products **except `the-answer`**.
  - No /learn/* entries, because there are no published articles. Legal pages are not listed.
- llms.txt:
  - Summary: Soufrière; 21+ yrs; 500+ physicians; 43,000+ bottles; 3-day US delivery; "seven-day wellness retreats".
  - Page list with one-liners: Home, Shop, The Answer ("steeped 21 days in oak barrels"), Webinars, Retreats, School, Consultations, Learn, Wholesale ("Miami warehouse, 3-day US delivery").
