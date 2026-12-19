# Direction B (colour-coded apothecary): polish pass

Every change is in `apps/b-apothecary/`. Screenshots are in `/home/claude/mk/shots/polish-b/`, taken at 1440×900 and 390×844 for every public route and the main admin routes.

## Whole site
- **Mobile menu fixed.** The menu was stuck inside the 72px header, because the header's blur effect traps fixed-position elements. It now opens full screen above the page.
- **Preview bar no longer covers content.**
  - The footer's bottom row has extra bottom padding.
  - The chat button, chat panel, compare tray and pop-up messages all sit above the fixed "Preview" bar on phones.
  - The chat panel now scrolls instead of running off short screens.
- **Headings and paragraphs wrap more evenly**, so single words no longer hang on a line of their own.
- **Large intro statements are smaller on phones** (The Answer, Wholesale, Retreats, Consultations), so they no longer fill the whole screen.
- **Footer social buttons** have more even spacing.
- **Chat greeting** spells the sales manager's name with consistent punctuation.

## Shop cards (product grids)
- Long category labels are cut short instead of pushing the card wider.
- The name and price are always stacked, so long names no longer squeeze the price.
- Ratings show as "4.7 (3)" on phones and "4.7 · 3 reviews" on wider screens.

## Product page
- The Ingredients section is in normal type; it was in typewriter-style type before.
- The Add-to-Cart button drops the price on very narrow phones so the label fits on one line.
- On phones, the thumbnails scroll sideways in one row instead of wrapping into a jumble.

## Home
- The retreat card photo no longer repeats the consultation photo further down. It now uses the coconut-milk wood-fire photo, which is a real photo and has new alt text.

## Cart and Checkout
- On phones, the order summary and Checkout button now come before the delivery and returns notes, not after them.
- The gap between the two lines of each big heading ("Where should it go?") is fixed.

## Retreats and Retreat booking
- The price is smaller on phones so it doesn't wrap.
- The venue line drops the bracketed extra details so it reads cleanly.
- The "Your stay" form heading no longer sits on top of its box border.

## School
- The prospectus tiles now show real module titles instead of blank boxes: two columns on phones, four on desktop.
- The comparison table becomes stacked cards on phones, so it no longer needs sideways scrolling.

## Webinars
- Fixed the "Hononorable" typo in a speaker's title, and shortened "Rt Honourable" to "Rt. Hon.".

## Learn
- Condition names say "and" instead of "&".

## Account
- On phones, the summary tiles are compact rows instead of tall boxes.

## Manage consultation
- The time label now reads "Saint Lucia time" instead of "His time".

## Admin (all pages)
- **Every date and time is now in St Lucia time** (America/St_Lucia), including the "is today" checks and calendar day grouping. The preview strip at the top says once: "All dates and times are St Lucia time."
- The bottom padding is bigger, and the save bars and pop-up messages sit above the Preview bar.
- Sidebar links are easier to tap.
- On phones, the search box has a shorter placeholder.
- On phones, two filter drop-downs can sit side by side.

## Admin Dashboard
- Removed the empty space under the chart panel.
- On phones, booking status labels sit under the booking name.
- Added a "No bookings coming up." empty state.

## Admin Orders
- New card list on phones (order number, total, date, customer, items, delivery, status), with an empty state. Desktop keeps the table.

## Admin Bookings
- Calendar: the month, week and agenda all use St Lucia dates. The agenda no longer lists the same booking twice. Retreats show "until [end date]", and the agenda title says "(St Lucia time)".
- Consultations table:
  - Mode is merged into the When column ("14:00 · Online").
  - Payment shows a Paid/Awaiting label with the amount underneath.
  - Session shows "3 of 5".
  - Names don't wrap.
  - The Cancel button is no longer pushed off screen at 1440px.
  - New empty-state text.
- The reschedule field label says "New date and time (St Lucia time)".
- Retreat guests table: names don't wrap, and the room drop-down is wide enough to read. The empty message now depends on which filter is on.

## Admin Products, Website and Customers
- Sticky save bars sit above the Preview bar.
- Website: "Publish on" says St Lucia time. The media grid is two columns on phones, and there's a new empty state for media.
- Clearer empty-state wording for customers ("No orders yet.") and for inventory.

## Noticed but left alone
- The decorative circles on the order-confirmation page are clipped at the corner.
- The Answer page's "community challenge / monthly winner" copy may be a claim nobody has checked. Confirm it with the owner.
- The School prospectus panel on desktop has spare space above the tiles.
- Product photos showed blank in testing only because the image host was blocked.
- Prices and order numbers stay in the monospace font. That font is part of this direction's look.
- On phones, the footer YouTube button wraps to a second row.
- The admin sidebar still scrolls on 900px-tall screens.
- The Account tabs scroll sideways on phones.
- The payment-plans ageing grid leaves one card alone on its last row on phones.
- The chat name "Goddess R Itopia" comes from shared data. I fixed the punctuation in this app only.
- Retreat booking descriptions come from the database and were not edited.
- The Learn page has no articles yet; it shows an empty state.
- Manage consultation showed "your time" as UTC in automated tests only. Real browsers use the visitor's own time zone.
