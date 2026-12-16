# /admin/orders — Orders (default admin landing page)

Files: `src/pages/AdminOrders.tsx`, `src/components/admin/OrderRefundPanel.tsx`, `src/components/admin/WooLegacyOrders.tsx`, `src/lib/refund-calc.ts`.

## Purpose
List and manage store orders: view details, change payment/fulfilment status, add tracking, resend emails, refund (card orders). Second tab shows read-only legacy WooCommerce archive.

## Layout
- Page H1 "Orders" (duplicates the layout header H1).
- Segmented tabs: **Lovable Orders** | **WooCommerce (legacy)**.

## Tab 1: Lovable Orders
Data: `orders` (`select *`, newest first, **hard limit 200**, no pagination), `order_items` (`in order_id`), grouped client-side.

Controls (right-aligned): checkbox **Hide test orders** (default ON, filters `is_test`), search box (client-side, 260px) "Search by order #, name, email, tracking..." matching `order_number`, `email`, `customer_name`, `tracking_number`.
- **No status filter, no date filter, no sort control, no totals/stats, no export, no bulk actions.**

List = stacked cards (not a table). Each card:
- `order_number` (large) + "TEST" tag if `is_test`
- `customer_name`, created date-time, `email`
- right: `$total_usd` and `currency_used`
- pills: payment (`payment_status`: unpaid amber / paid green / refunded grey) and fulfilment (`fulfillment_status` falling back to `status`: unfulfilled amber / shipped blue / delivered green / cancelled grey)
- line items summary "Product ×qty, … · N items"
- tracking link (carrier URL for usps/ups/fedex/dhl) if `tracking_number`.

States: spinner while loading; "No orders found." when empty.

### Detail drawer (right slide-over, max-w-lg)
Opened by card click or via notifications (`location.state.openOrderId`). Esc / backdrop / browser Back close it; body scroll locked.
Sections:
1. Header: order number, date, payment + fulfilment pills, Test tag, close.
2. **Shipping Address** (`address_line1`, `address_line2`, `city`, `state_province`, `postal_code`, `country`) or "No address on file".
3. **Products**: each item `product_name`, qty, unit (`unit_price` ?? `price_usd`), line total; Subtotal (`subtotal_usd`), Shipping (`shipping_usd`), Total (`total_usd`) USD, Refunded (`refunded_usd`) if >0. (No tax, no discount/coupon line shown.)
4. **Refunds** panel (OrderRefundPanel) — see below.
5. **Customer**: name, email (copy button), phone (copy button).
6. **Payment & Fulfillment**: payment status, fulfilment status, tracking (link) or "No tracking number yet".
7. **Order Note** (`note` or `customer_notes`) if present.
8. Inline **Edit status & tracking** form (when editing).

Footer buttons (when not editing): **Edit status & tracking** (primary), **Resend confirmation** (calls edge fn `send-order-emails` `emailType: order_placed, force: true`), **Send cancellation email** (only if `status = cancelled` and email; `window.prompt` for reason; `send-order-emails` `order_cancelled`).

### Edit form (writes `orders`)
- Payment status select: unpaid / paid / refunded (manual — admin can mark paid with no payment record).
- Fulfilment status select: unfulfilled / shipped / delivered / cancelled.
- Reason for cancellation textarea (required when changing to cancelled) — appended to `admin_notes` as `[YYYY-MM-DD] Cancelled: reason`.
- Carrier select: No carrier / USPS / UPS / FedEx / DHL / Other.
- Tracking # text.
- Save changes / Cancel.
Save writes `payment_status`, `fulfillment_status`, **`status` (set equal to fulfilment status)**, `tracking_number`, `tracking_carrier`, optional `admin_notes`.
Side effects after save:
- became shipped (or tracking changed while shipped) -> `send-order-emails` `order_shipped` + `send-sms` `order_shipped`
- became delivered -> `send-order-emails` `order_delivered`
- became cancelled -> `send-order-emails` `order_cancelled` (with reason) + `send-sms` `order_cancelled`
Toasts report email success/failure.

### Refunds panel (OrderRefundPanel)
Data: `order_refunds` for the order (`amount_usd`, `reason`, `admin_note`, `kind` refund|void, `refund_transaction_id`, `created_at`, `items` json, `includes_shipping`, `customer_emailed_at`).
- 3 stat tiles: Paid (total_usd), Refunded (refunded_usd), Left.
- History list of refunds: type (Refund / Payment cancelled (void)), amount, items list, shipping, date, txn id, reason, internal note, "Customer emailed {date}" or "Customer not emailed", button **Email customer / Email again** (edge fn `admin-refund` `scope: resend_email`).
- If no `payment_transaction_id`: "No card transaction on file… PayPal orders are refunded in PayPal." Fully refunded message otherwise. Else button **Refund items or amount**.
- Refund dialog: mode tabs **Choose items** (checkbox + qty stepper per line, "Also refund shipping") / **Custom amount** (number, max = refundable); reason chips (Item out of stock, Damaged in transit, Customer changed mind, Wrong item sent, Order cancelled) + free text (min 3 chars); internal note; switch "Email the customer a refund confirmation"; summary "You're refunding $X" with note that full refund marks order cancelled. Submit -> edge fn `admin-refund` `scope: order` (card refund or void via gateway; emails customer).

## Tab 2: WooCommerce (legacy)
Data: `legacy_woocommerce_orders` (server-side paginated 50/page with exact count). Read-only.
- Caption: "Read-only archive of historical WooCommerce orders (Jul 2022 – May 2026). N orders in range." + Refresh.
- Filters: From date (default 2022-01-01), To date (tomorrow), Status (Any, completed, processing, on-hold, pending, cancelled, refunded, failed — raw `wc-` values), Search on enter (email, first/last name, order_id, items).
- Card: `#order_id`, status pill, "Woo · Archive" tag, name, email, date, `currency order_total`, `payment_method`, items (pipe-separated string).
- Pagination Previous / Page X of Y / Next.
- Drawer: customer (name, email, phone), billing address, items list, total. No actions.

## Known issues / oddities
- Duplicate page title (layout H1 "Orders" + page H1 "Orders").
- Only last 200 orders loaded; search is client-side so older orders are unfindable.
- `status` column is overwritten with fulfilment status; sidebar badge counts `status='pending'`, which this page never sets — badge semantics unclear (likely counts unpaid/new checkouts).
- Payment and fulfilment are only two dropdowns; no packing/dispatch stages, no partial shipment, no courier for local delivery, no invoice or packing slip, no print, no timeline/audit of who changed what.
- Payment status can be set to "paid" manually without any record.
- Cancelling via edit sends the cancellation email automatically; the separate "Send cancellation email" button can then send a second one.
- No coupon/discount, tax, or payment method/gateway shown in detail; no link to customer history or payment plan.
- Test orders are mixed into the same table (hidden by a checkbox).
- WooCommerce archive and live orders are in separate tabs with different card formats; no unified customer view.
