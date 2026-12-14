# /retreats/book/:slug: Retreat Booking

**Purpose:** Lets a visitor pay for a retreat, either the full amount or a 50% deposit, by card through Authorize.net. Visitors arrive here from the RetreatCalendar "Book Now" button.

- **Source:** src/pages/RetreatBooking.tsx
- **Card form:** src/components/payments/AuthorizeNetCardForm.tsx. Its fields, validation and 3-D Secure flow are documented in checkout.md.
- **Footer:** none. The page has the global header only.

## URL params
- `:slug` is a retreat_types.slug. The page looks it up among the **active** types. The live slugs are group-immersion, solo-detox, caribbean-wellness-2026 and caribbean-wellness-2026-livestream.
- `?date=<retreat_dates.id>` applies to group bookings. The page finds that date among the published future dates.
- `?nights=N` applies to solo bookings. The initial value is max(3, N), and defaults to 7 when the param is missing.

## SEO
- title: `Book {name} | Mount Kailash`, cut to 60 characters
- description: the retreat_types.description with HTML stripped, cut to 158 characters. If there is no description, the fallback is "{name} — an immersive {min_nights||7}-night herbal retreat in Soufrière, Saint Lucia with daily bush-medicine feasts and clinical guidance."
- path `/retreats/book/{slug}`, **noindex**

## Layout and verbatim copy
- While the retreat type is loading, or if the slug is not found, the page shows only a centred spinner. **BUG:** an unknown slug never leaves this state. The calendar's fallback slug "solo-retreat" does not exist in the database.
- Link: "← Back to Retreats" (to /retreats)
- H1: "Book: {retreatType.name}"
- Sub: "Group immersion — fixed dates." for group types, otherwise "Solo retreat — choose your dates and length of stay."
- Left column (3/5 width):
  - **"Your Stay"** card
    - Group: shows "**{MMM d, yyyy}** → **{MMM d, yyyy}**", or "—" when there is no date.
    - Solo: "Check-in *" (date input; min is tomorrow; default is today + 14 days) and "Nights *" (number input; min/max from retreat_types).
    - Both: "Guests *" (number input; min 1; max is max_capacity).
  - **"Contact Information"** card: "Full Name *" (max 120), "Email *" (max 255; shows "Enter a valid email." when invalid), "Phone *" (max 30), "Special Requests" (textarea, max 1000).
  - **"Payment"** card, radio options (default is deposit):
    - "Pay in full": "Pay ${total} USD now and you're fully booked."
    - "50% deposit": "Pay ${total/2} USD now. Balance of ${total/2} USD due before arrival."
- Right column (2/5 width, sticky): **"Booking Summary"**
  - Rows: Retreat, Guests, Nights (solo only), Check-in, Check-out.
  - Then: "Total" "${x} USD"; **"Due now"**; and "Balance before arrival" when it applies.
  - Hint "Complete your details to continue." while the form is incomplete.
  - Then the AuthorizeNetCardForm, which collects the billing address. It is disabled until name, valid email, phone and a total above 0 are all present.

## Pricing
- Group: (price_override_usd ?? base_price_usd) × guests
- Solo: calculateSoloPrice(nights, solo_pricing_tiers).total × guests. The tiers are 3–6 nights at $500, 7–9 at $455, and 10–14 at $415.
- All amounts are USD only. The page does not use the currency switcher.

## Payment flow
1. The card form tokenizes the card through Accept.js, which returns opaqueData. Cardinal 3-D Secure runs when it is configured.
2. `POST {VITE_SUPABASE_URL}/functions/v1/authnet-retreat-charge`
   - Headers: `apikey`, plus `Authorization: Bearer <user token || publishable key>`.
   - Body: `{retreat_type_id, retreat_date_id, start_date, end_date, guest_count, payment_option, opaqueData, threeDS, cardholder_name, billing_address, contact_name, contact_email, contact_phone, special_requests}`
3. On success the response has a booking_id.
   - Toast "Retreat booked!" with either "Deposit received. Balance of ${b} due before arrival." or "Payment received in full."
   - Then the page navigates to `/retreats?booked=1`. **Note:** /retreats does nothing with `?booked=1`, so no confirmation is shown.
4. On error: toast "Payment failed" with `{error || "Booking failed."}`, kept on screen for 20 seconds.

## Supabase
- The page reads useRetreatTypes, useRetreatDates (published, start_date ≥ today) and useSoloPricingTiers. The queries are listed in retreats.md.
- The booking row in retreat_bookings is written only on the server, by the edge function.

## Flags
- No published future dates exist (see retreats.md). A group link therefore always shows "—" dates. The fallback start_date of today + 14 days is still sent to the function.
- The Nights input allows values below min_nights (the floor is 1). calculateSoloPrice returns null for 1–2 nights, which makes the total 0 and disables payment.
- The UI never mentions a payment plan, even though the calendar promises "Payment plans available".
- There is no PayPal option here, unlike /checkout.
