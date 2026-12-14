# /checkout — Checkout

Source: `src/pages/Checkout.tsx`.
Also: `src/components/payments/AuthorizeNetCardForm.tsx`, `src/lib/cardinal-3ds.ts`, `src/hooks/use-shipping-config.ts`, `supabase/functions/_shared/shipping-pricing.ts`, `src/lib/tracking.ts`, `@paypal/react-paypal-js` (the PayPalScriptProvider is set up in App/main — see global.md).

## Purpose
A one-page guest or signed-in checkout. It collects contact, delivery, billing and notes, then takes payment by card (Authorize.net Accept.js, with optional Cardinal 3-D Secure) or by PayPal.

## SEO
No SEOHead, so it uses the index.html defaults. Consider noindex in the rebuild.

## Layout / copy in order
- Processing overlay: spinner with "Finalizing your order — please don't close this window…".
- Empty cart: H1 "Your cart is empty", button "Continue Shopping".
- Link "← Back to Cart"; H1 **Checkout**.
- Step chips: "Your order" → "Contact" → "Delivery" (only if the cart has physical items) → "Payment". Done steps show a check icon; the active step is highlighted.
- Grid `lg:grid-cols-5`. The summary comes first in the DOM (top on mobile) and sits in the right 2 columns on desktop.

### Right: "Your Order" card (sticky)
- Each item: name, a −/+/trash stepper (aria labels "Decrease quantity of {name}" and similar), and the line price.
- Coupon: input with placeholder "Discount or referral code" (forced uppercase) and a button "Apply" / "Checking…" / "Applied".
  - Errors: "That code isn't valid or has expired." / "This code needs a minimum order of ${min}."
  - Success (green #15803d): "{CODE} applied — {n}% off" or "— ${n} off".
  - Hint: "Referral code added from your link — tap Apply to use it." Attribution capture is retired, so this never triggers now.
- Subtotal; "Discount ({code})" −amount; "Shipping" amount or "Free" (physical carts only); **Total** primary + secondary.
- `<FDADisclaimer variant="compact" />` below the card.

### Left column cards
1. **Contact Information**
   - "Full Name *" (max 120). Error after blur: "Please enter your name."
   - "Email *". Error: "Enter a valid email address — your confirmation goes here."
   - "Phone *" when the cart is physical, otherwise "Phone (optional)". Error: "We need a number for delivery updates."
2. **Delivery** (only if any item has is_digital=false)
   - Select "Delivery Method *". Placeholder "Choose how you'll get your order". Options:
     - "Pickup in person at Mount Kailash, Saint Lucia — Free"
     - "Local Delivery — 30 XCD (Saint Lucia)"
     - "International Shipping — $30 USD"
   - Helper (none chosen): "Please choose a delivery method. Orders outside Saint Lucia need International Shipping."
   - Pickup note: "Pickup means you collect the order yourself in Saint Lucia. Nothing will be posted to you."
   - Choosing local or pickup forces country=LC.
   - Address fields (unless pickup):
     - "Address Line 1 *" ("Please enter an address."), "Address Line 2".
     - "City *" ("Please enter a city."), "State / Parish".
     - "Postal / ZIP Code" — `*` and required for US/CA/GB, with the error "Your bank checks this — please enter the ZIP/postal code."
     - "Country *" select. Order: Saint Lucia, United States, Canada, United Kingdom, Australia, New Zealand, Antigua and Barbuda, Bahamas, Barbados, Belize, Bermuda, Cayman Islands, Dominica, Dominican Republic, Grenada, Guyana, Haiti, Jamaica, Saint Kitts and Nevis, Saint Vincent and the Grenadines, Suriname, Trinidad and Tobago, Turks and Caicos Islands, U.S. Virgin Islands.
3. **Card Billing Address**
   - When shipping: checkbox "My billing address is the same as my delivery address" (default checked).
   - Otherwise (pickup or digital): "Your bank checks this address against the card before approving the payment, so it is required even though nothing is being shipped."
   - When needed:
     - "Name on Card / Account".
     - "Billing Address Line 1 *" ("Please enter the billing address."), "Billing Address Line 2".
     - "City *", "State / Parish".
     - "Postal / ZIP Code" (* for US/CA/GB; "Your bank checks this — please enter the ZIP/postal code on the card.").
     - "Country *".
     - Note: "Use the address your card statement is sent to — banks check this when approving the payment."
4. **Order Notes (optional)**: textarea, placeholder "Any special requests or delivery instructions..." (max 1000).
5. **Payment** (header shows "Total {amount}")
   - Checkbox: "I have read and agree to the Terms & Conditions and Privacy Policy." Both links open in a new tab.
   - Blocking hint, in priority order: "Add your contact details to continue." / "Complete your delivery address to continue." / "Complete your billing address to continue." / "Please agree to the Terms & Privacy Policy."
   - **AuthorizeNetCardForm**:
     - Fields:
       - "Cardholder Name" (prefilled from the full name);
       - "Card Number" (placeholder "1234 5678 9012 3456", grouped in 4s, Luhn check);
       - "Expiry" (MM/YY);
       - "CVV" ("123");
       - "Zip / Postal" (prefilled from shipping zip).
     - Errors:
       - "Cardholder name is required."
       - "Enter a valid card number."
       - "Enter expiry as MM/YY." / "This card is expired."
       - "Enter the 3–4 digit CVV / CVC."
       - "Zip / postal code is required."
       - On submit: "Please correct the highlighted fields."
     - Button: "Pay ${total} USD". While busy it shows "Verifying…" or "Processing…"; status "Verifying your card with your bank…" during 3DS.
     - Footer: "🔒 Secure card processing by Authorize.net".
     - Load failure: "{error} Please refresh and try again, or email info@mountkailashslu.com."
   - Divider "OR PAY WITH PAYPAL".
   - PayPalButtons (vertical, rect, label paypal, height 48). Greyed out and non-clickable until canPay.
- Mobile sticky bottom bar: "Order total {amount}" and the status "Processing payment…" / "Ready to pay below" / "{done} of {n} steps complete".

## Pricing logic (client display; the server re-computes)
- subtotal = Σ price_usd × qty (and XCD the same way).
- Discount: percent → subtotal × value/100; fixed → min(value, subtotal). XCD discount = USD × 2.7.
- Shipping = `shippingQuote(...)`:
  - pickup or no physical items → 0.
  - **The `shipping_rules` store_setting does not exist in the DB, so `rules.enabled=false`.** Local is then a flat **30 XCD** (≈ $11.11), and international a flat **$30 USD**. The shipping_rates and delivery_zones tables are loaded but **ignored** while rules are disabled.
  - With rules enabled: free over free_shipping_min_usd. Local uses the delivery_zone fee when city matches an area (else local_fallback_xcd). International uses the matching country rate base + per_item×(qty−1) (else the catch-all rate, else international_fallback_usd).
- canPay = shipping config loaded AND contact/shipping/billing complete AND terms agreed AND the cart is not empty.

## Data / edge functions
- `useShippingConfig()` → `loadShipping(supabase)`, refetched every 30s:
  ```ts
  supabase.from('store_settings').select('value').eq('key','shipping_rules').maybeSingle()
  supabase.from('shipping_rates').select('*').eq('is_active', true).order('region')
  supabase.from('delivery_zones').select('*').eq('is_active', true).order('name')
  ```
- Coupon check (client, advisory only): `supabase.from("coupons").select("*").ilike("code", code).maybeSingle()`. Valid when is_active, inside starts_at/expires_at, used_count < max_uses, and subtotal ≥ min_order_usd. Coupons were not exported (admin data).
- Abandoned-cart capture: debounced 1.2s once the email is valid. `POST /functions/v1/capture-abandoned-cart` with {email, customer_name, phone, user_id, subtotal_usd, items[{product_id,name,quantity,price_usd}]}.
- Card:
  - `supabase.functions.invoke("authnet-config")` → {apiLoginId, clientKey}. Load `https://js.authorize.net/v1/Accept.js`, then `authenticateCard` (Cardinal 3DS via the `cardinal-jwt` fn; it no-ops when not configured), then `Accept.dispatchData` → opaqueData.
  - `POST /functions/v1/authnet-charge` with {items[{product_id,quantity}], form{…all fields, delivery_type default "pickup", billing_same_as_shipping}, opaqueData, threeDS, currency_used, coupon_code}. Authorization is Bearer user token or publishable key.
  - Response {order_number, order_id}.
- PayPal:
  - createOrder → `supabase.functions.invoke("paypal-create-order", {body:{items, delivery_type, country, city, coupon_code}})` → {orderID}.
  - onApprove → `actions.order.capture()`, then `POST /functions/v1/paypal-checkout` with {items, form, paypal_order_id, paypal_capture_id, currency_used, coupon_code} → {order_number, order_id}.
- On success:
  - clearCart();
  - `dataLayerPush("purchase", {order_number, transaction_id, value: totalUsd, currency:"USD", pathway_key, referral_code, utm_source})`;
  - `pixelTrack("Purchase", {value, currency:"USD"})`;
  - toast "Order placed!" / "Confirmation #{n}";
  - navigate to `/order-confirmation/{order_number}?o={order_id}`.
- Errors: toast "Payment failed" / "PayPal payment problem" with "{message} If the charge went through but you don't see a confirmation, email info@mountkailashslu.com." (20s).
  - PayPal SDK error: "PayPal could not complete this payment. You can try again or pay by card."

## Placeholder / inconsistency flags
- The fallback contact email **info@mountkailashslu.com** differs from the store_info email (goddessitopia@mountkailashslu.com).
- The delivery labels hard-code "30 XCD" / "$30 USD". The DB shipping_rates and delivery_zones are unused until a `shipping_rules` setting with enabled=true is created.
- Cart and product pages advertise "EC$15–25" local delivery.
