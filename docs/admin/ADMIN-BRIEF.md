# Admin redesign brief (all four directions)

The owner asked for the admin to be redesigned in each of the four styles. Build it INSIDE each app
under `/admin/*` with its own staff layout (no public header, footer, chat bubble, cookie banner).
It must feel like the same brand as that direction, but calmer and denser: this is a work tool for staff.

## Sources
- What exists today: `docs/admin/summary.md`, `docs/admin/nav.md`, `docs/admin/pages/*.md` (every feature of the live admin), `docs/admin/schema.md`.
- The reviewer's admin requests: review sections 4 to 6 (summarised below).
- Shared data, already written, USE IT (do not duplicate): `shared/admin/sample.ts` (real catalogue + invented sample orders, customers, plans, alerts, carts, leads, bookings, students, staff, audit) and `shared/admin/model.ts` (`adminNav` IA, `tasks` for the dashboard, `kpis`, `weeklyRevenue`, `customerRecord`, `customerList`, status labels, `toneFor`). Also `shared/data/*` snapshots for retreats, webinars, articles, testimonials, shipping, settings.

## Hard rules
- Preview only. NEVER call Supabase writes or edge functions. All actions change local React state and show a small toast like "Saved in preview (not sent to the live shop)". Show `SAMPLE_NOTICE` once, in a slim banner in the admin shell.
- Never show real customer data (there is none in the samples; do not query any).
- Every page has ONE heading (the old admin repeated headings). ONE search (a command/search box in the header, not also in the sidebar).
- Destructive actions (delete product, cancel order, refund, reject) need a confirmation dialog that names the record.
- Money: two decimals always, US$ and EC$ consistently (`usd()`, `xcd()` from sample.ts).
- Test records (isTest) are hidden by default with a "Show test records" toggle, and never counted in totals.
- Accessible: real buttons/links, labels on inputs, focus visible, tables with <th scope>, works at 1280px and usable at 390px (sidebar becomes a drawer; tables scroll inside their own container).

## Routes and what each page must do (IA = `adminNav` in model.ts)
- `/admin/login`: branded sign-in screen (email, password, then a 2-step code step). In preview a button "Enter the preview" skips it. No real auth.
- `/admin` Dashboard: first an "Needs attention" list from `tasks` (each row: area, title, detail, count, link to the filtered page, urgency). Then KPIs from `kpis` with its note, an 8-week revenue chart (`weeklyRevenue`), and today's/upcoming bookings. Explain counts in words (the reviewer could not tell what "59 notifications" meant).
- Commerce
  - `/admin/orders`: table (number, date, customer, items, total, Payment status, Fulfilment status, delivery type). Separate filters for payment and fulfilment, views: All, To pack (`?view=to-pack`), Ready for pickup (`?view=pickup`), Dispatched, Local vs International. Order detail (drawer or `/admin/orders/:number`): items, totals, payment panel (method, status, refund with amount + reason, confirm), fulfilment stepper (Received → Payment verified → Stock allocated → Packed → Dispatched/Ready for pickup → Delivered/Collected) with courier + tracking fields, partial fulfilment (per-item checkboxes), buttons Print invoice / Print packing slip (open a printable view), timeline from `timeline`, customer link.
  - `/admin/products`: searchable, sortable TABLE (image thumb, name, category, type Physical/Digital/Event, price US$/EC$, stock, status visible/hidden, issues badge). Filters: category, type, visibility, has issues. Bulk select. Row opens a SEPARATE edit view `/admin/products/:slug` with tabs: Details, Pricing (US$ + EC$ at 2 dp; promotion shown as computed discount only), Inventory, Images, SEO, Danger zone (hide / delete with confirmation). Flag the real data problems from `inventory[].issues`.
  - `/admin/inventory`: per product: SKU, St Lucia qty, Jamaica qty, low-stock level, supplier, batch, expiry, unit cost, margin %. Views: Needs attention (`?view=attention`), Low stock, Expiring within 90 days, Tracking off. A "Transfer stock" dialog (St Lucia ↔ Jamaica). Label clearly which columns are new (SKU, supplier, batch, cost, Jamaica) and "sample values".
  - `/admin/discounts`: codes table with edit (the old admin had no edit), limits, dates, redemptions.
  - `/admin/abandoned-carts`: recovery rate, list with status, reminders sent, consent (email/WhatsApp from customer.consent), "Matched to payment" check; send reminder only if consent.
  - `/admin/wholesale`: leads pipeline (New, Contacted, Quoted, Won, Lost) as board or table, owner assignment, next step, quote history per lead, "Create quote" dialog.
- Finance
  - `/admin/payment-plans`: tabs Active, Overdue, Completed, Cancelled, Disputed (never mix paid and unpaid). Columns: customer, item, kind, total, paid, balance, next due, reminders. Ageing summary (current, 1-30, 31-60, 61-90, 90+) using `ageing()`. Plan detail: payment history, record payment, send reminder, schedule.
  - `/admin/payment-alerts`: open / retrying / resolved, owner, "Retry safely", "Mark resolved" with note, history timeline.
  - `/admin/reports`: revenue (paid only, net of refunds) by week, by channel (local vs international vs pickup), by product; plans outstanding; export CSV button (preview toast).
- Bookings & Education
  - `/admin/calendar`: month or week calendar with consultations and retreats together (colour by kind), capacity per retreat date, click opens booking.
  - `/admin/consultations`: sessions list (upcoming, past, cancelled, no-show), mode, package session X of 5, follow-ups due (`?view=follow-ups`), reschedule, video link status. Private clinical notes are NOT shown here; show a lock line "Consultation notes are kept separately with restricted access".
  - `/admin/retreats`: retreat types (editable details, inclusions, price), dates with spots total/booked, participants, rooms, deposits paid/balance, unpaid view (`?view=unpaid`), arrival info.
  - `/admin/school`: applications → accepted → enrolled → graduated pipeline, fees paid/balance, attendance %, modules progress, certificate status (issue certificate action). Note that these tables do not exist yet (new capability).
  - `/admin/webinars`: library table from `shared/data/webinar_videos.json` with categories (fix "general"), featured, YouTube link.
- `/admin/customers`: list from `customerList` (name, location, total spent, balance, last order, bookings, consent). Record page `/admin/customers/:id`: one view of orders, plans/balances, bookings, school, carts, consent and messages; contact buttons.
- Website
  - `/admin/content`: pages and articles with Draft / Scheduled / Published, preview, version history list, testimonials (with "permission on file" checkbox), homepage sections.
  - `/admin/media`: grid of all images (our `media.*`, real liveAssets, product images) with dimensions, where used, alt text.
  - `/admin/reviews`: Pending / Approved / Rejected / All tabs; flags (spam, health claim); approve/reject with confirm; shows that published count matches the storefront (count per product).
  - `/admin/settings`: contact details (shared team inbox), WhatsApp, shipping options (pickup free / local EC$30 / international US$30), delivery zones and rates tables.
- Administration
  - `/admin/staff`: staff table (role, areas, 2-step sign-in on/off, last active), invite dialog, roles matrix (Owner, Sales, Fulfilment, Bookings, Finance, Consultation editor) showing what each can see.
  - `/admin/activity`: audit log from `auditLog`, filter by person and area.

## Design per direction
Keep the direction's palette, fonts and component language but quieter: solid surfaces, clear tables,
status chips using `toneFor`, generous row height, one accent. Sidebar groups from `adminNav` with
the group names exactly as given. Do not use decorative imagery inside admin pages (a small logo is fine).
