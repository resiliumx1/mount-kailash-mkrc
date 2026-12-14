# /account: Your Account

**Purpose:** A single route that shows one of two views depending on sign-in state:
- **Signed out:** a **guest order lookup** (email + order number) with a shipment tracker.
- **Signed in:** a **customer portal** with orders, payment plans and retreat bookings.

**Source:** src/pages/CustomerAccountPage.tsx (contains GuestOrderLookup), src/components/account/CustomerPortal.tsx, src/hooks/use-auth.

**Footer:** StoreFooter (both views).

**Indexing:** noindex.

While `useAuth()` is loading, the page shows a spinner centred on #F4EFEA.

## SEO
| View | title | description | path |
|---|---|---|---|
| Guest | "Your Account \| Mount Kailash" | "Look up your orders and track shipments." | /account, noindex |
| Portal | "Your Account \| Mount Kailash" | "Your orders, payment plans and retreat bookings." | /account, noindex |

## A. Guest view (GuestOrderLookup)

### Layout
- Max width 560px, top padding 90px.
- Follows dark mode: it watches `html.dark` / `data-theme`.
- Colours:
  - Light: page #F4EFEA, card #fff, text #193325 / #3D715D / #8a8d94.
  - Dark: page #0d1a14, card #1a2f25.
- Buttons: #1b4332 background, height 48, radius 10.

### Copy, top to bottom
1. Link "← Back to Shop" (/shop)
2. H1 "Your Account" (Cormorant 600, 36px)
3. Sub: "Look up your orders and track shipments"
4. Sign-in card:
   - "See everything in one place"
   - "Sign in with the email you used with us to view all your orders, payment plans and retreat bookings."
   - Button "Sign in or create account" → /login, with state `{from:'/account'}`
5. Lookup card:
   - Leaf icon
   - "Enter the email you used at checkout to view your orders and tracking info."
   - Fields:
     - "Email address" (placeholder "you@example.com", required)
     - "Order number" (placeholder "MK20260101-0001", required)
   - Button "Find My Orders"
   - Hint: "Your order number is in your confirmation email (e.g. MK20260101-0001)."
   - If the order number is missing, a toast appears: "Order number required" / "Please enter the order number from your confirmation email."

### Lookup call
`supabase.functions.invoke('guest-orders', {body:{email, order_number}})` returns `{orders, orderItems}`.

On error, a toast appears: "Error" / "Could not look up orders. Please try again."

### Results
- Header chip: "Welcome back 🌿" with the email, plus a "Different email" link that resets the form.
- **Empty state:**
  - Leaf icon
  - "No orders found" / "We couldn't find any orders for this email."
  - Button "Browse our shop →"
- **Order card** contains:
  - the date ("Mon D, YYYY")
  - a status pill: Processing (pending or processing), Shipped, Delivered, Cancelled
  - "#{order_number}"
  - the items, formatted "{name} ×{qty}"
  - "${total_usd} {currency_used}"
  - tracking, linked to the carrier
- **"Track a Shipment" card** (shown only after a lookup):
  - Input "Enter tracking number"
  - Carrier select: USPS / UPS / FedEx / DHL / Other
  - Button "Track", which opens the carrier URL in a new tab:
    - USPS: `tools.usps.com/go/TrackConfirmAction?tLabels=`
    - UPS: `ups.com/track?tracknum=`
    - FedEx: `fedex.com/fedextrack/?trknbr=`
    - DHL: `dhl.com/en/express/tracking.html?AWB=`

### URL params
- `?order=success`: clears the cart and shows the toast "Order complete" / "Thank you! Your order has been received." This is a legacy WooCommerce return.
- `?email=&order=` (or `order_number=`): prefills both fields and runs the lookup automatically.
- `?track=` (or `tracking=`) and `&carrier=`: prefill the tracker.

## B. Signed-in view (CustomerPortal)

### Data
`supabase.functions.invoke('customer-portal')` (uses the user's token) returns `{email, emailVerified, orders[], plans[], bookings[]}`. Each part carries:
- **orders:** items, totals, shipping, refunds, tracking.
- **plans:** package_name, total_amount, amount_paid, balance_remaining, status, payments[].
- **bookings:** retreat_types {name, image_url}, start_date, end_date, guest_count, total_usd, amount_paid_usd, balance_due_usd, status.

On error, the page shows the function's error message, or "We couldn't load your account right now.", with a [Try again] button.

### Layout
- Page background #F4EFEA, top padding 90px, max-w-3xl, DM Sans.
- H1 "Your Account" (Cormorant, 4xl), with the user's email under it.
- "Sign out" button (LogOut icon) at the top right.
- If the email is unverified, an amber note: "Confirm your email address (check your inbox) to see purchases you made before creating this account."
- Tab bar (white pill, active tab #1b4332):
  - "Overview"
  - "Orders ({n})"
  - "Payment plans ({n})"
  - "Retreats ({n})"

### Overview tab
- Three stat buttons; each one switches to the matching tab:
  - Wallet: "Balance due" = open plan balances + upcoming booking balances
  - CalendarHeart: "Upcoming retreats"
  - Package: "Orders in progress"
- Sections, shown only when non-empty:
  - "Payments to finish" (plans)
  - "Upcoming retreats"
  - "Orders on the way"
- If all are empty: "You're all caught up. Nothing is due and nothing is on the way." with the button "Visit the shop".

### Cards
- **OrderCard** (accordion):
  - Header: order number; "{date} · {n} item(s) · ${total}"; a status pill:
    - Refunded (grey)
    - Cancelled
    - Delivered (green)
    - Shipped (blue)
    - Awaiting payment (amber, when payment is not paid)
    - Being prepared (amber)
  - Expanded: "{qty}× {name}" with the price; Shipping; Refunded (red); "Tracking: {link}".
- **PlanCard:**
  - package_name; "Started {date}"
  - Pill: "Paid in full", "In progress" or the raw status
  - Progress bar (#3D715D)
  - "${paid} paid" / "${left} left of ${total}", or "Nothing left to pay"
  - Up to 5 payments, shown as "{date} · Payment|Refund" with the amount
  - Button "Make a payment" → /pay/{plan id}
- **BookingCard:**
  - Image (96px, hidden on mobile)
  - Retreat name; pill "Confirmed", "Pending confirmation" or "Cancelled"
  - "{start} – {end} · {n} guest(s)"
  - "Total $x · Paid $y · Balance due $z" (balance shown in amber)

### Tab empty states
| Tab | Message | Button |
|---|---|---|
| Orders | "No shop orders yet." | "Visit the shop" |
| Plans | "You have no payment plans." | "Explore retreats" |
| Retreats | "No upcoming retreats booked." | "Explore retreats" |

The Retreats tab also has a section "Past and cancelled".

## Flags
- **No customer data was exported.** By design, nothing was rendered with real accounts.
- **Two order views with different styles.** /account/orders (MyOrders) is a separate, older list that uses a different visual style from the portal.
