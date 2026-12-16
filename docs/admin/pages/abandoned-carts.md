# /admin/abandoned-carts — Abandoned Carts

Files: `src/pages/AdminAbandonedCarts.tsx`, `src/components/admin/CartRecoveryChart.tsx`, `src/components/admin/CartRecoverySettings.tsx`.

## Purpose
Follow up shoppers who entered contact details at checkout but did not pay: manual WhatsApp/email outreach, automated staged reminder emails, CRM webhook sync, recovery chart.

## Data
- `abandoned_carts` (limit 300, by `last_seen_at` desc): `id, email, customer_name, phone, items (json: product_id, name, quantity, price_usd), subtotal_usd, recovered, recovered_order_id, last_seen_at, created_at, recovery_sent_at, recovery_sent_count, admin_notes, reminder_stage, last_reminder_at, webhook_synced_at, webhook_last_status`.
- `abandoned_cart_events` (`event_type` captured|reminder_sent|recovered, `value_usd`, `created_at`) for chart.
- `store_settings` row key `abandoned_cart_recovery` (json: enabled, webhook_url, from_email, reminders[{hours, subject, body}]).
- Edge fn `abandoned-cart-reminders` ("Run reminders now").

## Layout (top to bottom)
1. H1 "Abandoned Carts" + "Shoppers who entered their details at checkout but didn't complete payment." + **Refresh**.
2. **Recovery conversions** chart (Recharts composed): bars Captured / Reminders sent / Recovered per day, line Recovery rate %; range toggle 7d / 30d / 90d; summary "X of Y captured carts recovered (Z%) · $V recovered".
3. Toggle button **Automation, templates & CRM sync** -> settings panel:
   - Switch "Reminders on/off".
   - CRM webhook URL (events cart_captured, cart_updated, cart_reminder_sent, cart_recovered).
   - Reminder sender (from email).
   - Reminder steps (default 3: 2h, 24h, 72h): Send after (hours), Subject, Body, delete step. Placeholders `{{first_name}} {{name}} {{items}} {{total}} {{recovery_link}}`.
   - **Save settings**, **Add reminder** (default 168h), **Run reminders now** (edge fn; toast "N reminder(s) sent").
4. Stat tiles: Open carts · Value at risk · Contacted · Recovered.
5. Tabs **Open / Recovered / All** + search (name, email, phone).
6. Cart cards: name ("Unknown shopper"), status badge (Recovered / Contacted ×N / Not contacted), email · phone, last seen, last contacted, "Reminder stage N · CRM synced {date} | not synced | {status}", subtotal, item count, item lines with prices.
   Actions: **WhatsApp** (opens wa.me with prefilled message; disabled without phone; increments `recovery_sent_count`), **Email** (opens mailto: with prefilled text; increments count), **Copy link** (`/cart?recover={id}`), **Mark recovered** (sets `recovered`), **Note** (textarea + Save note -> `admin_notes`), **Delete** (confirm, hard delete).
Empty: cart icon, "No carts here yet — Carts appear once a shopper enters their email on checkout and leaves without paying." Loading: "Loading…".

## Known issues / oddities
- WhatsApp and Email buttons only open external apps; the cart is marked "contacted" even if the admin never sends. Manual email is via mailto, not the Resend templates.
- "Mark recovered" does not link an order (`recovered_order_id` not set manually).
- Template editor is plain text in a collapsible panel; no preview, no test send.
- 300-row limit; no date filters; no sort.
- Duplicate page title.
