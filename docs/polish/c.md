# Direction C ("the gathering") — design QA and polish pass

Screenshots (before and after): `/home/claude/mk/shots/polish-c/` — every public route and every admin route at 1440×900 and 390×844, full page (taken with reduced motion so scroll-reveal sections show; product photos and Supabase images are blocked in this environment and show blank).

## What changed

### Whole site (header, footer, floating bits)
- Footer bottom padding raised so the fixed "Preview" switcher (bottom centre) never covers Privacy / Terms / My account at the end of a page.
- Chat button lifted above the Preview switcher on phones (it was hidden behind it at 390px); it also lifts above the Compare bar when that is open.
- Compare bar gets bottom room so its "Clear" and "Compare now" buttons sit above the Preview switcher.
- Footer column headings no longer wrap ("Gather and learn" was breaking onto two lines on phones, misaligned with "Shop").
- "Come and sit with us" calendar rows: smaller label column on phones so the dates wrap less.
- Product cards: review count no longer splits into "3" / "reviews" on separate lines on phones; product names use balanced wrapping and a slightly smaller size on phones so long names ("Super Female Wellness Package") don't stack four lines deep.

### Home
- Hero poster no longer zooms (Ken Burns) and is anchored to the top, so the poster's own title ("Caribbean Wellness Saint Lucia 2026") is no longer cropped off.

### Shop
- Condition chips in the sticky filter bar fade out at the right edge instead of being cut mid-word ("Inflammation & Pain | (" looked broken); the group's label says it scrolls.

### Product page
- Purchase block: Size and Stock are now two labelled rows (the size text was squeezed beside the stock line).
- Add to cart button no longer wraps onto two lines on phones (price in the button is shown from 400px up; the big price is right above it).

### Cart and checkout
- Cart order summary showed "Subtotal" twice; the duplicate small row is gone.
- Cart suggestions ("Most often taken home") skip books, so remedies are suggested instead of the eBook.
- Checkout with an empty cart now has an eyebrow, one explanatory line and "Visit the apothecary" instead of a bare heading.
- Checkout progress pills wrap instead of running off-screen on phones ("4 Payment" was hidden).
- Discount code placeholder is no longer forced to capitals (it was truncated as "DISCOUNT OR REFERRAL COD").

### The Answer
- The second hero photo is loaded eagerly (it sits in the first screen).

### School / prospectus
- School page key facts use a smaller size on phones (3-line wraps).
- Prospectus key-facts grid had 7 cells in a 2-column grid, leaving a dead empty grey cell; "Next intake" and "Class size and fees" are merged into one "Intake, class size, fees: On enquiry" cell.

### Goddess page
- Roles cards used a bright rust orange plus gold and leaf green; now restrained to the direction's greens and cream (D2 palette).

### Account
- Order status tracker labels overlapped on phones ("ProcessingShipped"); the tracker is 2×2 on phones, 4 across from 640px.
- Order total no longer says "US$115 USD".
- Manage booking: "Book your next session" (shorter, no longer a two-line pill).

### Staff admin
- All dates and times are formatted in `America/St_Lucia` (shared `TZ` + `fdate` in `admin/ui.tsx`); the sample notice in the header says once "Dates and times are St Lucia time."
- Calendar groups consultations by their Saint Lucia calendar day (not UTC); reschedule pre-fills and saves the time as Saint Lucia time (UTC−4) instead of treating it as UTC.
- Dashboard: date line is generated from the sample date (was hard-coded text); count badges are a fixed width so "48" no longer shifts its row; chart labels have thousands separators; chart and "Today and coming up" panels no longer stretch to equal height (big empty area under the chart); upcoming bookings drop the repeated "Consultation:" prefix and wrap instead of truncating.
- KPI tiles shrink on phones so "US$15,414.46" no longer spills out of its card.
- Bottom padding raised so the Preview switcher never covers the last table row or buttons.
- Orders: customer names don't wrap; filter box placeholder shortened and box widened (was truncated).
- Payment plans: empty ageing buckets (US$0.00) are neutral, not alarm red; names don't wrap.
- Inventory: product column has a minimum width and the "Tracking off" chip sits under the name (names were wrapping to three lines).
- Retreats: nights show "7" instead of "7–7" when min and max are equal; guest names don't wrap.
- School: student names don't wrap; "Issue certificate" stays on one line.

## Verification
- `npx tsc --noEmit -p .` clean; `VITE_HASH_ROUTER=1 npx vite build` succeeds.
- No page-level horizontal overflow at 390px on any public or admin route (scripted check over all 59 routes); no page errors.

## Noticed but left
- Product photos, the retreat gallery and the host photo are Supabase/live-site images, blank here; layout judged without them.
- Shop "Every remedy" grid ends with one lone card on desktop (49 products, 4 columns); left as is rather than hide a product.
- Home, Wholesale and Shop reuse the same handful of real photos (garden tour, healer with calabash); there are no other real photos to swap in without breaking the no-stock/no-AI rule.
- The Answer hero on phones shows two images side by side (arch + bottle photo); it reads as intentional asymmetry but is a little tight at 390px.
- Calendar (admin) retreat bookings repeat a bar on every night of a stay; readable, but busy in a long-stay month.
- Admin sample notice wraps to three lines on phones.
- Compare page hero uses a food photo, not product-related; no better real photo available.
