# /admin/payment-alerts — Payment Alerts

File: `src/pages/AdminPaymentAlerts.tsx`. Badge in sidebar = unresolved `failed_order_alerts`. Global red banner in layout links here.

## Purpose
Surface payments captured without an order, webhook failures, failed checkout attempts and failed notification emails.

## Data (all read on load + realtime on `failed_order_alerts`, `payment_attempts`)
- `failed_order_alerts` (limit 100): `id, paypal_capture_id, paypal_order_id, customer_email, customer_name, amount_usd, error_message, resolved, created_at`.
- `payment_attempts` (limit 100): `id, stage, error_name, error_message, paypal_order_id, cart_total_usd, customer_email, created_at`. Split client-side: stage starts with "webhook" -> webhook failures; else "failed attempts" (only first 30 shown).
- `email_send_failures` (limit 50): `id, email_type, recipient, error_message, created_at`.

## Layout
- H1 "Payment Alerts" + "Failed webhooks and captured payments that never became orders." Button **Refresh**.
- 3 stat tiles (red when >0): Unmatched captures (open), Webhook failures (count of loaded), Email failures (count of loaded).
- Section "Payments captured without an order" + toggle **Show resolved / Hide resolved**. Card: customer name/email, amount, `Txn {capture id} · Order ref {id} · email`, error box, timestamp; button **Mark resolved / Reopen** (writes `failed_order_alerts.resolved`). Empty: "No unmatched captures. Every successful payment created an order."
- Section "Payment provider webhook failures": error_name · stage, message, time, email. Empty: "No webhook failures logged."
- Section "Failed payment attempts": error_name · stage, cart total, message, time, email. Empty: "No failed checkout attempts logged."
- Section "Notification email failures": `email_type → recipient`, error, time. Empty: "No email delivery failures."
- Loading: centered spinner.

## Known issues / oddities
- Webhook/attempt/email failures cannot be resolved, assigned, retried or dismissed — they accumulate forever and the counts never go down.
- No "create order from this capture", no retry, no link to customer/order, no resolution note, no who-resolved/when (resolution history missing).
- Column names say `paypal_*` but hold card gateway ids.
- No filters, date range, or search; fixed limits (100/100/50, 30 shown).
- Duplicate page title.
