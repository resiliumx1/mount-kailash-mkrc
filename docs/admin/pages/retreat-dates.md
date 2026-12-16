# /admin/retreat-dates — Retreat Dates

File: `src/pages/AdminRetreatDates.tsx`.

## Purpose
Schedule departures for the **group** retreat: dates, capacity, price override, promo label.

## Data
- `retreat_types` (`type='group'`, `is_active`) — only the first is used.
- `retreat_dates` with `retreat_types(*)`: `id, retreat_type_id, start_date, end_date, spots_total, spots_booked, price_override_usd, promo_label, description`. Inserts, updates (price, promo label), deletes.

## Layout
- H1 "Retreat Dates" + "Manage group retreat schedule and promotional labels · Schedule retreats through 2030". Button **Add Date**.
- Table: Dates ("MMM d – MMM d, yyyy") | Spots ("booked/total") | Price (inline edit; "Default" when no override) | Promo Label (inline select: None, Few Slots Left, Reserve Your Spot, Early Bird, Last Chance, New — saves immediately) | delete (browser `confirm("Delete this date?")`).
- Loading spinner; empty: calendar icon "No group retreat dates. Add one above."

## Add Retreat Date dialog
Start Date, End Date (required), Total Spots (default 10), Price Override USD ("Default price"), Promo Label (None, presets, Custom… -> text), Description (textarea "Details shown when retreat is clicked..."). **Add Date**.

## Known issues / oddities
- **No list of who booked** — `retreat_bookings` has no admin page at all; spots_booked is just a number.
- Choosing "None" in the add dialog saves the literal string "none" as the promo label (bug: only "custom" and empty are handled).
- A custom promo label is not in the table's select options, so it renders blank/unselectable after creation.
- Description, total spots and dates cannot be edited after creation (delete + recreate).
- Always attaches to the first active group retreat type; private retreat types can't be scheduled here.
- Past dates are not hidden or separated; no calendar view; no deposit/balance tracking; no waitlist.
- Deleting a date with bookings is allowed with only a browser confirm.
- Duplicate page title.
