# Direction A (fire and forest): design-QA polish pass

Screens: `/home/claude/mk/shots/polish-a/` (every public route and 26 admin routes, 1440 and 390, full page; `full-*` = with items in the cart and compare list).
Checks: `npx tsc --noEmit -p .` clean; `VITE_HASH_ROUTER=1 npx vite build` OK; no page-level horizontal overflow on any route at 390px, and none on Home/Product/Cart/Checkout/admin Orders at 360px (empty and filled cart).

## Changes

### Everywhere (public site)
- Floating "Ask the herbalist" button now sits above the Preview bar (it was hidden under it on phones, and overlapped it at tablet widths).
- Footer bottom row has room for the Preview bar, so Privacy / Terms / the FDA line are never covered.
- Footer: link columns get more width; the email no longer breaks mid-word ("info@mountkailashslu.c om") and phone numbers no longer split.
- Mobile menu has bottom room for the Preview bar; the floating chat button hides while the menu or search is open (the menu has its own WhatsApp button, so one floating element only).
- Compare tray: its content sits above the Preview bar, and it no longer shows on Cart / Checkout (it covered the total and the pay button on phones).
- Buttons: 16px text and slightly tighter padding on phones, centred text; stops long labels ("Book an online consultation", "Ask about an in-person visit") wrapping to two lines inside the pill.
- Product cards (Shop, Home, Cart, related): name above price instead of side by side, so long botanical names wrap to 2 lines instead of 4; "Best seller" is a small tag instead of a dangling "· Best seller" line; cards in a row are equal height (Home grid was ragged).

### Home
- "Stay on the mountain" band: extra dark layer on phones, where the copy ran over the light side of the photo (contrast).
- "Made this season" grid: equal-height cards.

### Product / Cart / Checkout / Compare
- Checkout delivery choices: on phones the price moves under the label; before, "Delivery within Saint Lucia" was squeezed to one word per line.
- Compare: fixed table layout so columns are equal (one long ingredients list made a column three times wider and its image huge); product images and Add to cart buttons capped in width.

### Retreats
- "Get notified on WhatsApp" (wrapped to two lines in the price card on phones) is now a full-width "Notify me on WhatsApp".

### Consultations
- Online / in-person cards: tighter padding on phones so their buttons fit on one line.
- Disabled "Choose a time" now says why: "Select a session above first."

### Wholesale
- The same hands-chopping photo appeared 4 times on the page (problem cards, categories, private label). Problem cards are now text-only; the four categories each use a different real photo; the private-label image is the kitchen team, with an honest alt text (it was labelled "tincture lineup" but showed herbs being chopped); hero uses the real garden photo directly.

### Webinars
- Titles tidied for display: "Rt Hononorable" typo → "Rt Honourable", "…'s Zoom Meeting" → "…: live session replay", doubled spaces removed.

### Account (customer view)
- My orders on phones: one thumbnail instead of three stacked, so the order number stays on one line (it wrapped to three).

### Staff admin
- Every date and time formatted in `America/St_Lucia` (dates, short dates, date-times, dashboard "today", calendar); bare calendar dates (retreat start/end) are shown as written so they cannot slip a day.
- Header strip says once: "All dates and times in St Lucia time (AST)"; the per-page "Times in Saint Lucia time" lines were removed.
- Calendar puts each booking on its St Lucia day (it used the UTC day, so an evening booking would show on the next day); "today" highlight uses the St Lucia date.
- Consultation reschedule field was labelled "Saint Lucia time" but read and saved the value as UTC (4 hours off). It now pre-fills and saves in St Lucia time.
- Room for the Preview bar at the bottom of every admin page and of the sidebar / mobile drawer.
- Dashboard "Today and upcoming": titles and times wrap instead of being cut off with "…" on phones; empty state added.
- Orders table: narrower items column (full list on hover) and no-wrap payment chip, so the Delivery column fits at 1440; Retreat participants dates shortened ("28 Dec – 4 Jan 2027") so Balance is no longer cut off.
- Customer record: order numbers no longer wrap ("MK-" / "26480").

## Noticed but left
- Product photos and the retreat gallery/video tiles are blank here only because supabase.co / mountkailashslu.com are blocked in this sandbox.
- Admin tables still scroll sideways at 390px (as the brief allows) with no visual scroll hint; the month calendar also scrolls on phones.
- Quotations shown as Priest Kailash's own words on the school page ("All disease is dis-ease…", "Before you heal others…") and the retreat host card ("Nature has everything we need…") come from content; review D7 forbids unverified attributed quotes, so the owner should confirm them or they should go.
- School tuition (US$8,300 list / US$7,400 paid in full) is stated, consistently, in both school variants; K1 allows "confirmed on enquiry" if these are not confirmed.
- Checkout's empty state ("Your cart is empty") is plainer than the Cart empty state; left as is.
- Hero primary buttons are ember while The Answer / Retreats bands use cream buttons: deliberate in this direction (one ember action per screen), left.
- Learn shows "No articles published yet" (only a draft article exists in the data).
