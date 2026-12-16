# /admin/notifications — Notifications

File: `src/pages/AdminNotifications.tsx`. Also surfaced in the header bell (latest 6).

## Purpose
Feed of store alerts (new orders, requests, payments, stock, messages).

## Data
`notifications` (limit 200, newest first, realtime): `id, type (order|request|payment|stock|message), title, body, is_read, related_order_id, created_at`. Writes `is_read`.

## Layout
- H1 "Notifications" + "N unread" / "All caught up". Button **Mark all as read** (only when unread > 0).
- List of rows: coloured circular icon by type, bold title, body (1 line, truncated), relative time ("5 min ago", "2 hours ago"), red unread dot; unread rows lightly tinted.
- Click: marks read; if `related_order_id` navigates to /admin/orders and opens that order's drawer.
- Loading spinner; empty "No notifications yet."

## Known issues / oddities
- No filter by type, no search, no pagination beyond 200, no delete/archive.
- Only order-linked notifications are actionable; others (requests, stock, messages) do nothing on click.
- Body is truncated to one line with no way to expand.
- Consultation, wholesale, payment-plan events are not linked to their pages.
- Duplicate page title.
