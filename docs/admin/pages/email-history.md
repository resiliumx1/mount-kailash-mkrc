# /admin/email-history — Email History

File: `src/pages/AdminEmailHistory.tsx`.

## Purpose
Read-only log of store emails as reported by Resend (not a local table).

## Data
Edge fn `admin-email-history` (cursor pagination `{after}`) returning `{emails: [{id, from, to[], cc[], subject, created_at, status}], has_more, next_cursor, fetched_at}`. No DB table. (Failed sends are separately stored in `email_send_failures`, shown on Payment Alerts.)

## Layout
- H2 (not H1) "Email History" with mail icon + "Store email activity reported directly by Resend." Button **Refresh history**.
- Info box: Delivered ≠ read; only Mount Kailash addresses; history may be limited; account emails sent through Lovable not included.
- Stat tiles: Loaded emails · Delivered / opened · Bounced / failed.
- Filters (stored in URL `?q=&status=&days=`): Recipient or subject search ("Search email or order number"), Delivery status (All, sent, delivered, opened, clicked, bounced, failed, complained, scheduled, delivery delayed, unknown), Time period (All loaded history, Last 7 days, Last 30 days).
- Caption "Showing X of Y loaded emails. Filters apply to loaded history. Last checked …".
- Email cards: Subject (or "(No subject)"), status pill (red for bounced/failed/complained), Recipient (+CC), Sent/created, From, Resend email ID.
- **Load older emails** (pagination).
- States: "Loading email history…", error alert, empty "No matching emails in loaded history — Try clearing filters or loading older emails. An empty list does not prove no emails were sent."

## Known issues / oddities
- Filters only apply to pages already loaded (client-side), so search can miss older emails.
- No email body preview, no resend, no link to the related order/customer/booking.
- No local email log/template management; templates live in code/edge functions.
- WhatsApp/SMS sends are not logged anywhere in admin.
- Duplicate title (layout H1 + page H2).
