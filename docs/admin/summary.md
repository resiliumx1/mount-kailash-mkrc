# Admin portal: summary for the redesign

Source: Lovable project code (read-only) plus schema columns. Details are in `nav.md`, `pages/*.md` and `schema.md`.
Access: `profiles.is_admin`; the `consultation_editor` role (RPC `has_consultation_access`) sees Consultations only. Shell: sidebar, command palette, AdminChat, realtime badges.

## Features: what each one reads (R) and writes (W)
| Page | Tables |
|---|---|
| Orders (+refund panel, Woo archive) | R/W orders, order_items, order_refunds; R legacy_woocommerce_orders; edge fn admin-refund |
| Payment Plans (+detail) | R/W payment_plans, payments, plan_billing_schedules; W payment_plan_audit; fn plan-autobill |
| Products | R/W products, product_categories, product_conditions(+assignments), bundle_items; storage product-images |
| Payment Alerts | R failed_order_alerts (W resolved), payment_attempts, email_send_failures |
| Abandoned Carts | R/W abandoned_carts, abandoned_cart_events; store_settings `abandoned_cart_recovery` |
| Wholesale Leads | R/W wholesale_leads (status, admin_notes) |
| Coupons | R/W coupons (create, toggle, delete only) |
| Consultations (+accept invite) | R/W consultation_bookings, _services, _practitioners, _settings, _editor_invites; Zoom status |
| Analytics | R orders, order_items, products (client-side charts) |
| Notifications / Email History | R/W notifications; R email log via edge function |
| Reviews | R/W reviews (approve, reject, delete) |
| Retreats / Retreat Dates | R/W retreat_gallery, retreat_videos, retreat_dates; R retreat_types |
| Webinars | R/W webinar_videos |
| Settings / Shipping | R/W store_settings, shipping_rates, delivery_zones |
| Articles / Testimonials | R/W articles, testimonials |
| Homepage / Navigation / Page Images | R/W store_settings (`site_content`, `site_navigation`, `site_images`); storage page-images |
| PowerTranz Test (hidden) | R/W powertranz_test_log |

## Wish-list gap analysis
- **Dashboard**: missing. /admin redirects to Orders; no KPIs. Analytics revenue counts unpaid, cancelled and test orders.
- **Commerce / product table + separate edit view**: missing. Inline card wall; renaming a product changes its slug.
- **Commerce / inventory**: partial. Only stock_quantity, low_stock_threshold, expires_at. No SKU, supplier, batch, COGS, margin or St Lucia/Jamaica locations; product_variants unused.
- **Commerce / order workflow**: partial. Separate payment and fulfilment status, tracking, full/partial refunds exist. Saving copies fulfilment into `status`; payment can be set paid by hand; 200-row cap, no status filter; no invoices, packing slips or partial shipments; order_status_history unused.
- **Commerce / abandoned cart recovery**: exists (chart, settings, WhatsApp/email; contact marks sent even if nothing was sent).
- **Commerce / wholesale lead ownership + quote history**: missing. Status and notes only.
- **Commerce / review moderation**: exists. Delete has no confirmation.
- **Commerce / coupons** (extra): partial. No edit; per-customer limits, product scope and redemptions exist in schema only.
- **Finance / payment plans by status, due dates, reminders, ageing**: partial. Tabs, autobill and audit exist. Active mixes paid and unpaid; "Delete" archives; Restore forces active; raw-JSON history; no disputed status, due dates or ageing.
- **Finance / payment alerts with retries + history**: partial. Only failed captures can be resolved; no retry, no history.
- **Bookings / central calendar (retreats, consultations, capacity, deposits)**: missing. Consultations are a table only; retreat_bookings has no admin page; retreat_types not editable.
- **Education / enrolment, attendance, certification**: missing. No tables or UI.
- **Customers / consolidated customer record**: missing. profiles exists, no Customers page.
- **Website / templates, drafts, versions, media library**: partial. Article published flag only; media library covers page-images/ only; no templates, versions or scheduling.
- **Administration / staff accounts + roles**: partial. Only the consultation-editor invite.
- **Administration / 2FA**: missing ("Remember me" inert, no forgot-password). **Audit log**: missing globally; payment_plan_audit only.

## Other issues to fix in the redesign
- Navigation and login:
  - Consultations and PowerTranz Test are missing from the nav and the command palette.
  - A consultation editor sees no nav and gets stuck on the login page.
  - Login sends admins to /products, but /admin goes to /orders.
- Pages show the title twice (layout H1 plus page H1).
- Wholesale Leads uses hard-coded grays, which break in dark mode.
- Retreat Dates saves the literal text "none" as the promo label.
- Email History filters apply only to rows already loaded.
- Test orders appear in the main order list.
- Cancelling an order can send two cancellation emails.
