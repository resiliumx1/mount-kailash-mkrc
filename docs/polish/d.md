# Direction D (living herbarium): design QA and polish pass

Screenshots: `/home/claude/mk/shots/polish-d/` (`d-*` = 1440x900, `m-*` = 390x844, full page; `a-*` = staff admin).
Checked: `npx tsc --noEmit -p .` is clean, the hash build passes, every route has one H1, and no route scrolls sideways at 360px or 390px (58 routes).

## App wiring
- The shared catalogue store (`StoreProvider`) now wraps only the public site, inside `App.tsx`. The staff admin no longer loads the live catalogue: a network check shows 0 Supabase data calls on admin pages (product thumbnails still load from storage). `PreviewSwitcher` stays inside the Router.

## Whole public site (header, footer, floating items)
- The "Ask the herbalist" chat button sits above the Preview bar on phones and tablets (`bottom-[72px]`, back to 24px from `lg`), so the two no longer overlap at about 768px.
- The compare tray has room at the bottom for the Preview bar, so the bar no longer covers the "Compare" button.
- The footer has extra bottom padding, so the Preview bar never covers the FDA disclaimer at the end of a page.
- Mobile menu: it now sits above the chat button. It has extra bottom padding, so its last buttons can be scrolled clear of the Preview bar. It now lists **Articles** (`/learn`), which was only in the footer before.
- The "Mount Kailash" wordmark no longer wraps onto two lines on phones.

## Product cards (Home, Shop, Product "related")
- On phones the cards now show **two per row** instead of one very tall card per row. On a phone this cut the Shop page from about 33,600px to about 11,000px and made Home much shorter. The card is denser on phones: the "Need" cell is hidden, the size is hidden and the buttons are stacked. Desktop is unchanged.
- Cards in a row are now all the same height.
- The badge moves to the bottom corner of the plate on phones, so it no longer covers the catalogue number.
- "Amber Glass Bottle with Dropper" is dropped from sizes on cards (it is the same for every tincture), so lines no longer wrap awkwardly.

## Home
- The collection grid has 8 picks, not 7, so the 4-column grid has no empty slot.
- The hero photo uses a landscape crop on phones, so the first screen is no longer one tall portrait image.
- The Answer section had a placeholder-looking database blurb. It is now one plain sentence that makes no claim ("traditionally taken to support the body's natural defences").

## Retreats
- The second hero button ("Design a private retreat") is now an outline button instead of solid yellow. This leaves one primary action per hero (review item D5).
- On phones the Stay/Group/Dates boxes on each retreat card are stacked label/value rows instead of three cramped columns.
- The solo nightly rate boxes in the date picker no longer overflow on phones ("US$500/night" was running past its cell).
- "Where you stay" terms now use a 4-column grid on desktop, so the page reads as one even block instead of a narrow, ragged one.
- Gallery captions from the database start with a capital letter ("yoga" becomes "Yoga").

## The Answer
- Removed "Nature's most potent immune-fortifying herbs", an unsupported superlative claim. It now reads "Caribbean herbs traditionally taken for immune support".

## Webinars
- Typo from YouTube titles: "Hononorable" is shown as "Honourable". All-caps opening words ("BALANCED", "BALANCE Your food…") are shown in sentence case.
- The featured-session heading was too big: it ran under the image stamp and dominated the band. It now uses a smaller size.
- "a certification" in the School teaser is now "a structured programme" (wording only, no new claim).

## Consultations, retreat booking, account
- Removed the doubled currency wording ("US$300 USD", "US$1,592.50 USD now", "Total USD … US$125"). Prices read "US$300" everywhere.
- The follow-on package card said "No payment required", which looked like an error. It now says "Included in your package".
- On the manage-booking page, "His time" is now "Saint Lucia time".
- The Pay page had no H1. The customer name in the payment card is now the page H1.

## School
- The hub fact "Tuition: $7,400 in full · from $2,075 × 4" is now spelled out as "…in full, or 4 payments of $2,075; confirmed when you are accepted", so it matches the "confirmed on enquiry" message.
- The payment-plan rows said "today", which implied paying now, against review item K2. They now say "on acceptance".

## Wholesale
- The same chopping-board photo appeared 4 times and the garden photo twice. The problem/solution cards no longer have photos, and the four "drawer" cards use the direction's own botanical line drawings. The private-label panel uses a different real photo with correct alt text (the old alt text described the wrong image).
- Drawer header text contrast raised (`paper/70` to `paper/85`).

## Cart
- Removed the clipped two-line database blurbs under each line (some were health claims such as "anti-inflammatory and analgesic") and shortened the bottle size text, so each cart line is compact.

## Staff admin
- **Time zone:** every admin date and time now formats with `timeZone: "America/St_Lucia"`. Before, date-only output used UTC, so a late-evening order could show the next day. The calendar files consultations by their St Lucia day, and today's date and the month label are worked out in St Lucia time. The slim sample banner says once: "All dates and times are St Lucia time." The separate "(Saint Lucia time)" note on order detail was removed as redundant.
- On a narrow screen (below 1024px), the first column of every data table (order number, customer and so on) stays fixed while the table scrolls sideways (phones, narrow windows).
- Retreats participants table: Retreat and Room are merged into one column, and the dates are split over two lines. The full table now fits at 1440px, where before the Arrival and Status columns were cut off.
- Consultations table: Mode is merged under the client name and the date and time are on two lines, so the Reschedule and Cancel buttons are no longer cut off.
- Abandoned carts: the consent chips are stacked and the items column is narrower, so the table is narrower.
- Calendar: a multi-day retreat stay shows its name on the first day and on each Monday. Other days show a quiet "→ guest" continuation instead of the same truncated "Bush Medicine Immer…" in every cell. On phones the agenda lists a stay once, not once per night.
- Dashboard on phones: in "Today and upcoming bookings", the status chip drops below the text instead of squeezing booking titles to 1 to 2 words per line.
- Stat tiles: the value font scales down on phones, so "US$15,414.46" no longer touches the tile edge.
- Customer record: the phone number no longer splits across lines.
- The admin main area has 96px of bottom padding, so the Preview bar never covers the last table row or the pagination.

## Noticed but left
- Product and webinar images are blank in these screenshots only because the network is blocked here. The layout was judged without photos.
- The retreat contact sheet has 7 tiles from `retreat_gallery` (Supabase images). If any of those are missing on the live site, the grid will show empty frames. Worth checking with real network access.
- Some product descriptions in the database still carry health claims ("anti-inflammatory", "immune system" and similar). These come from the data, not page copy. They are still shown on the product page and in search, and should be cleaned in the catalogue itself.
- School variant B (the prospectus) still shows a hero "Print" button next to "Apply now". It is harmless, but could be moved to the contents column.
- The Webinars "Recordings on file 220 / Drawers 6 / Cost $0" strip and the Learn page's "No articles published yet" state are both honest. Learn will look thin until articles are published.
- The admin sidebar is a fixed full-height panel. In full-page screenshots it appears to stop at 900px, but in a real browser it stays in place and scrolls internally.
- I did not touch `shared/` or the other apps.
