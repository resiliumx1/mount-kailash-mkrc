# /pay/:planId — Payment plan portal (unlisted)

Source: `src/pages/PaymentPlanPay.tsx`. The link is sent privately to a customer with an instalment plan. Not linked from navigation. `<meta name="robots" content="noindex">`.

## SEO
Helmet: title "Payment · Mount Kailash Rejuvenation Centre", robots noindex. It does not use SEOHead.

## Data
- `supabase.functions.invoke("get-payment-plan", { body: { planId } })` returns `{ plan, schedule }`.
  - plan: id, customer_name, package_name, total_amount, amount_paid, balance_remaining, min_payment, status, customer_email.
  - schedule: `{ amount, cadence, next_run_date }` or null.
- No direct table reads. payment_plans data is customer-personal, so nothing was exported.

## States
- Loading: a centred spinner (Loader2, primary colour).
- Not found or error:
  - H1 (Cormorant Garamond) "Payment plan not found"
  - "This link is invalid or has been removed. Please contact Mount Kailash for assistance."

## Layout and copy (verbatim)
Page background: `linear-gradient(180deg, #f5f1e8 0%, #faf7f0 35%, #ffffff 100%)`. Font DM Sans. Container `max-w-2xl`.

Header (centred):
- Image `/star-seal-for-lovable.png` (64×64), tinted green with a CSS filter. PageImage scope "PaymentPlanPay".
- H1 Cormorant Garamond, #1b4332: "Mount Kailash Rejuvenation Centre"
- Lock icon + "Secure payment portal"

Card (rounded-2xl, soft green shadow):
1. Green band (#1b4332, white text): "PAYMENT FOR" (11px tracking) / {customer_name} (xl/2xl semibold) / {package_name}
2. Balance block:
   - "REMAINING BALANCE", with "{$amount_paid} of {$total_amount} paid" on the right.
   - Big number {balance_remaining} (Cormorant 4xl/5xl, #1b4332).
   - Progress bar: h-2, fill #1b4332, width = paid / total.
3. Body, one of:
   - **Paid in full** (status = paid or balance ≤ 0): green check (#15803d), "Paid in full" / "Thank you for completing your payment."
   - **Held for review** (amber #b45309, ShieldCheck):
     - "Payment received — under review"
     - "Your card payment of **{amount}** was accepted by our payment processor and is being reviewed before it settles. Your balance will update automatically once it clears, usually within one business day."
     - "Please don't submit this payment again — you would be charged twice. Questions? Email info@mountkailashslu.com."
   - **Receipt**: "Payment received — {amount}" / "Remaining balance: **{balance}**". If a balance remains, a "Make another payment" link.
   - **Payment form**:
     - Label "Amount to pay now (USD)", a $-prefixed text input (h-12, lg), prefilled with the full balance.
     - "Min {min(min_payment,balance)} · Max {balance}", with chips "25%", "50%", "Full".
     - `parseAmount` accepts "$1,227.60", "1227,60" and similar.
     - Error box (red #fee2e2 / #991b1b) when an error is set.
     - If a schedule exists: info box with RefreshCw icon: "Automatic instalments of **{amount}** are set up ({cadence}), next on {date}. You can still make an extra payment below at any time."
     - Otherwise a two-button toggle: "Pay once" | "Automatic instalments". The selected one has border #1b4332 and a tinted background.
       - In auto mode: "Charge this amount" with a select (Every week / Every 2 weeks / Every month; default monthly).
       - Auto-mode note: "Your card is charged {amt} starting tomorrow until the balance of {balance} is cleared. You can cancel any time by contacting us."
     - After auto setup, a green box: "Automatic instalments are now active. You'll receive a receipt after each payment."
     - If the amount is valid: AuthorizeNetCardForm (see checkout.md), with the cardholder name prefilled, collectAddress on, and button label "Start {cadence} payments of ${amt}" in auto mode.
     - If the amount is invalid: dashed box "Enter an amount between {min} and {max} to continue."
     - For pay-once with a valid amount: divider "OR PAY WITH PAYPAL", then PayPalButtons (vertical, rect, label "pay").
     - Footer line: ShieldCheck "Encrypted & processed securely by Authorize.net and PayPal"
4. Below the card: "Questions? Email info@mountkailashslu.com"

## Edge functions
- `get-payment-plan` `{planId}`
- `authnet-plan-charge` `{planId, requestedAmount, opaqueData, threeDS, cardholderName, billingZip, billingAddress, email}` → `{success, plan, amount, held, reviewReason}`
- `plan-autobill` `{action:"setup", planId, amount, cadence, opaqueData, threeDS, cardholderName, billingZip, billingAddress, email}` → `{success}`
- `create-paypal-plan-order` `{planId, requestedAmount}` → `{orderID}`
- `capture-paypal-plan-order` `{orderID, planId}` → `{success, plan, amount}`
- `extractFnError` reads the JSON or text body of a failed function call and shows it to the user.

## Images
`public/star-seal-for-lovable.png`

## Flags
- This page is functional, not marketing. Its palette (#1b4332 green, cream gradient) differs from the main site.
- PayPal is hidden in auto-instalment mode.
