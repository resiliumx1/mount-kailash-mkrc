# Review fixes (December 2026 review of the OLD mountkailashslu.com)

The owner's reviewer listed problems with the old site. Every direction (A, B, C, D) must address
every front-end item below. Admin is out of scope (we do not touch admin).

Shared helpers already written — USE them, do not re-implement:
- `@shared/lib/policy`: `discount(p)` (only discount allowed; never show `promotion_badge`/`promotion_text`),
  `sizeOf(p)`, `stockOf(p)`, `shopLinks`, `isBestSeller(p)`, `delivery` (options + `defaultNote`),
  `returnsPolicy`, `consultFormats`, `consultTerms`, `retreatTerms`.
- `@shared/lib/data`: `useReviewStats()` → `{[productId]: {count, avg}}` (same source as product page reviews).
- `@shared/lib/site`: `site.serviceEmail` (shared team inbox for customer service), `site.places`
  (registered office Marc/Castries vs retreat venue Soufrière vs pickup), `liveAssets` (staged images already remapped to real photos).

Rules: no invented facts, stats, testimonials, certifications or claims. Keep each direction's own visual style.

## Checklist items (ID — requirement)

D1 Imagery: no staged/AI-looking scenes. Only real photos (`media.*`, the kept `liveAssets`, Supabase product images). Don't use the `c40004…`/clay-pot style renders. (liveAssets already remapped; check for any other stock/Unsplash/AI images.)
D2 Restraint: one heading font + one body font (mono for small labels OK), solid buttons (no gradient/glow buttons), no ornamental borders, generous white space, limited palette.
D3 No intro curtain/splash/loader overlay; no theme switch; testimonials simple (no carousel gimmicks); homepage not overloaded.
D4 Contrast: body text ≥ 4.5:1 everywhere, especially Home hero, The Answer (incl. FAQ) and Webinars. Fix any low-opacity text (e.g. text-white/50, opacity-60 on body copy) on dark backgrounds.
D5 Header + first screen: ONE primary action in hero (Shop), other services secondary; header not crowded.
D6 No admin link anywhere in customer navigation/footer.
D7 Cellular Terrain: if mentioned, explain it in plain words (the body's inner environment — diet, minerals, hydration, cleansing — shapes how it copes; the idea goes back to 19th-century physiologist Claude Bernard's "milieu intérieur"). REMOVE the attributed quote "Western medicine treats symptoms…" (not verified as his words) everywhere incl. lib/school.ts; no fabricated quote. Show a neutral line like "A quotation from Priest Kailash will go here once approved" ONLY if the layout needs it — prefer simply no quote.
D8 No repeated information across home sections (same stats/blurbs twice).
D9 Remove "40% higher sulfur", lab/certification/"cGMP"/"government certified"/delivery promise claims ("same-day worldwide" etc.) unless in DB data.
S1 Shop filters: categories + `?type=tincture`, `?category=`, `?condition=` all work from URL and from UI; never show a filter that returns 0 results (hide empty ones); an empty result shows a clear reset.
S2 "Best sellers" link → `shopLinks.bestSellers` shows best sellers; "Shop by condition" → `shopLinks.byCondition` opens the conditions section. Both must be implemented in Shop by reading `?view=`.
S3 Product page: size (`sizeOf`), price (+ `discount` if any), quantity stepper, stock (`stockOf`), Add-to-cart together in the top purchase block; long description/ingredients/dosage BELOW.
S4 Use the word "Cart" everywhere (never "Bag"/"Basket").
S5 Shipping and returns visible BEFORE payment: on product page (short lines + link) and in Cart (delivery options + `returnsPolicy.short`), linking to `/terms-and-conditions#shipping` and `#returns` (add those anchors on Legal page).
S6 Checkout delivery choice: use `delivery.options`; show `delivery.defaultNote`; do NOT preselect pickup silently — require a choice or default to pickup with the note clearly visible; the total updates.
S7 Mobile: no horizontal overflow at 360px on Cart/Checkout/Product; Remove button fully visible. Add `overflow-x:hidden` safety on body only if needed; fix the real cause.
S8 Only one floating element: no cookie banner + chat bubble stack. If a WhatsApp/chat button exists, single, small, not overlapping the cart CTA on mobile. No cookie banner needed (no tracking in previews).
L1 Footer category links use `shopLinks` (Liquid Tinctures → tinctures, Capsules & Powders, Traditional Teas, Raw Herbs, Bundles…).
L2 Education links go to real pages: `/school`, `/school/herbal-physician` (programme), `/webinars`, `/learn`. No labels like "Foundations Course"/"Advanced Formulation"/"Practitioner Certification" unless they link to a real section of the school page that describes them.
L3 Any "Book consultation" link → `/consultations`.
L4 Social icons: only `site.instagram` and `site.youtube`. No Facebook, no generic homepages.
L5 "Shipping & delivery" and "Returns" are real links (`/terms-and-conditions#shipping`, `#returns`). Wholesale: "Compliance docs" / "Sample request" / "Shipping info" each go to a real destination (wholesale enquiry form with the request type preselected, or the terms anchors) or are removed.
L6 Webinars "Watch recording" → YouTube replay (never a Zoom join URL).
L7 Wholesale: no "Download free guide"/"Download price sheet" button unless a real file exists — rename to "Request the wholesale catalogue" which opens the enquiry form. Remove any wholesale download from Home.
A1 Accessibility: every icon-only button has aria-label; visible focus ring (`:focus-visible` outline) globally; text uses rem/px that scales (no fixed-height text containers that clip at 200% zoom); `prefers-reduced-motion` disables smooth scroll/large animations (Lenis off, framer-motion reduced).
A2 Images: `loading="lazy"` + `decoding="async"` below the fold; use `sm()` 900px variants for cards/thumbnails.
T1 The Answer: one discount from `discount(p)` (27.5%); never "28%" or "50%". Review count from `useReviewStats`/`useReviews` — same number in shop card and on page. No spam reviews. No disease-cure claims in page copy (immune "support" wording, FDA disclaimer present). FAQ contrast fixed.
C1 Consultations: show both formats from `consultFormats` with a booking path for each (online → the booking calendar/flow on the page; in person → `site.whatsappLink("…in-person consultation…")`). Remove any copy saying in-person sessions are bookable online.
C2 Returning clients + packages: show `consultTerms` (rescheduling, cancellation, returning-client sign-in, package tracking). ConsultManage page shows reschedule/cancel + package sessions remaining (sample data, preview).
R1 Retreats: state clearly the venue is in Soufrière (`retreatTerms.venue`) and the office/registered address is Marc, Castries (`retreatTerms.office`). Fix any copy that conflates them.
R2 Retreats show: rooms/bathrooms/dining/shared spaces section (use real photos we have; where none exist, a clearly labelled "Photos of bedrooms, bathrooms, dining and shared spaces coming soon" tile — no stock images), dates (or "Group dates coming soon"), capacity (`max_capacity`), arrival (`retreatTerms.arrival`), inclusions (`includes`), deposit + cancellation (`retreatTerms`), tailoring (`retreatTerms.tailoring`).
W1 Webinars: no testimonial about stopping hormone therapy or PSA drops; no unverified attendee stats; contrast fixed; replay links per L6.
K1 School: ONE consistent set of facts in both school variants: intake/cohort date, capacity, length, fees → if not confirmed, say "Next intake, class size and fees confirmed on enquiry" — never two different numbers. Programme length: don't state "6 months + 3 weeks" in one place and "10 months" elsewhere; use one description or "confirmed on enquiry".
K2 School "Start enrolment"/"Apply" → programme information section or an application form (preview: submits nothing) BEFORE any payment. No direct pay buttons.
K3 Credibility: testimonials only from DB `testimonials` (permission assumed there); add small note "Shared with permission" only if data says so — otherwise none. No invented video testimonials; video testimonials only from real `retreat_videos`/YouTube.
K4 Contact: customer-service email shown = `site.serviceEmail` (shared team inbox); phone calls stay with the sales manager numbers. Replace `site.email` (goddessitopia@) in customer-facing contact spots with `site.serviceEmail`.
