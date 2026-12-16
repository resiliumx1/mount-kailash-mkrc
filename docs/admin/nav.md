# Admin shell: navigation, header, roles, login

Source: `src/App.tsx`, `src/components/admin/AdminLayout.tsx`, `AdminSidebar.tsx`, `nav-config.ts`,
`AdminCommandPalette.tsx`, `AdminChat.tsx`, `ConsultationOnlyGuard.tsx`, `src/hooks/use-admin.ts`,
`src/hooks/use-consultation-access.ts`, `src/pages/AdminLogin.tsx`.

## Routes
- `/admin/login` (outside layout), `/consultation-admin/accept` (outside layout, invite acceptance).
- `/admin` (layout) -> index redirects to `/admin/orders`.
- Children: page-images, settings, shipping, homepage, navigation, articles, testimonials, products,
  retreats, retreat-dates, reviews, webinars, analytics, orders, notifications, payment-plans,
  wholesale-leads, email-history, payment-alerts, coupons, abandoned-carts, consultations, powertranz-test.
- Every child except `consultations` is wrapped in `ConsultationOnlyGuard` (per-route, in App.tsx).

## Sidebar (nav-config.ts `ADMIN_NAV`) — all groups have scope "admin"

| Group | Item | Route | Icon (lucide) | Badge | Header description |
|---|---|---|---|---|---|
| Overview | Analytics | /admin/analytics | BarChart3 | – | Revenue, traffic and conversion summary across the store. |
| Overview | Notifications | /admin/notifications | Bell | `notifications` = unread notifications (`notifications.is_read=false`) | Every alert raised by the store, newest first. |
| Overview | Email History | /admin/email-history | Mail | – | Resend email recipients, subjects and delivery statuses. |
| Commerce | Orders | /admin/orders | ShoppingCart | `orders` = `orders.status='pending'` | All customer orders, fulfilment status and refunds. |
| Commerce | Products | /admin/products | Package | – | Catalogue, pricing, images, stock and sale badges. |
| Commerce | Discount Codes | /admin/coupons | Ticket | – | Coupons, referral codes and their redemption limits. |
| Commerce | Abandoned Carts | /admin/abandoned-carts | ShoppingBasket | – | Carts left behind, recovery reminders and conversions. |
| Commerce | Payment Plans | /admin/payment-plans | Wallet | – | Instalment plans, scheduled charges and payment links. |
| Commerce | Payment Alerts | /admin/payment-alerts | AlertTriangle | `paymentAlerts` = `failed_order_alerts.resolved=false` | Captures and webhooks that did not produce an order. |
| Commerce | Wholesale Leads | /admin/wholesale-leads | Building2 | `wholesaleLeads` = `wholesale_leads.status='new'` | B2B enquiries, their status and CSV export. |
| Commerce | Reviews | /admin/reviews | Star | – | Customer reviews awaiting moderation or already published. |
| Content | Articles | /admin/articles | Newspaper | – | Drafts, published articles and search descriptions. |
| Content | Testimonials | /admin/testimonials | Quote | – | Customer quotes, featured stories and ordering. |
| Content | Page Images | /admin/page-images | Images | – | Page photos, section images, gallery images and covers. |
| Content | Homepage | /admin/homepage | Home | – | Homepage content, destinations and featured products. |
| Content | Navigation | /admin/navigation | Navigation | – | Main menu and footer links. |
| Content | Retreats | /admin/retreats | Mountain | – | Retreat programmes, pricing and published details. |
| Content | Retreat Dates | /admin/retreat-dates | CalendarDays | – | Scheduled departures, capacity and spots booked. |
| Content | Webinars | /admin/webinars | Video | – | Webinar library, categories and YouTube sync. |
| Site operations | Site Settings | /admin/settings | Settings | – | Announcements, contact details and WhatsApp. |
| Site operations | Shipping & Delivery | /admin/shipping | Truck | – | International rates, local areas and free delivery. |

Badge `consultations` is computed (upcoming non-cancelled/no-show/completed bookings with `starts_at >= now`
+ past bookings still `pending_payment`) but **no nav item uses it**.

### NOT in the nav (reachable only by URL)
- **/admin/consultations** — no sidebar item, no command-palette entry, though `Stethoscope`/`Sparkles` icons are imported in nav-config (leftover). The `consultations` badge count is computed but never shown.
- **/admin/powertranz-test** — payment gateway test page, hidden.
- Consequence: a `consultation_editor` (non-admin) gets **zero** nav groups (`visibleGroups` only returns groups with scope "consultations", and none exist). The sidebar shows only the search button plus the scope note. Brand link falls back to `/admin`, which redirects to `/admin/orders`, which the guard bounces to `/admin/consultations`.

## Sidebar behaviour
- Desktop (>=1024px): persistent sidebar 268px, collapsible to 72px icon rail (state in localStorage `mk-admin-nav-rail`). Rail shows tooltips and a red dot for badges.
- Group headers are collapsible accordions (state in localStorage `mk-admin-nav-groups`); the active group is forced open; a collapsed group shows the summed badge count.
- Single-item groups render as a promoted top-level link (none currently).
- Active row: tinted background, ring, 4px left accent bar.
- "Search pages ⌘K" button at the bottom of nav. Scope note box (consultation editors only).
- Footer: "Signed in as {email}" / "Consultation editor access {email}".
- Mobile/tablet (<1024): hamburger opens a left Sheet drawer (300–330px) with brand, the same nav, theme toggle, Back to site, Sign out.

## Header (sticky)
- Hamburger (mobile).
- Breadcrumb `Group > Item` (lg+), H1 = item label, description line (md+) from nav-config.
  - Note: many pages also render their own H1/title, so the page title appears twice.
- Search button with ⌘K hint (lg+) -> command palette (`cmdk` dialog listing all visible nav items with description; Cmd/Ctrl+K toggles).
- Notifications bell (admins only, lg+): unread count badge (99+), dropdown of latest 6 notifications (icon by type: order, request, payment, stock, message), relative time, unread dot, "Mark all as read" (updates all `notifications.is_read`), click marks one read and, if `related_order_id`, navigates to `/admin/orders` with `state.openOrderId`. Footer link "View all notifications". Realtime subscription on `notifications` + `failed_order_alerts`.
- Account menu: avatar initial + email (xl+); items: Light/Dark mode, Back to site, Sign out.
- Overflow "⋮" menu (mobile): Search pages, Notifications (with count), theme toggle, Back to site.
- Global banner above content (admins, not on payment-alerts page): "{n} payment(s) were captured without creating an order. Review now →" linking to /admin/payment-alerts.
- Content max-width 1400px.

## Admin Assistant (AdminChat)
- Floating gold star button bottom-right on all /admin routes (admins only). Panel 420×620: "Admin Assistant — Read-only · Internal".
- Calls edge function `admin-assistant` with full message history (Bearer user token). Markdown answers.
- Suggested prompts: "Show me unpaid orders", "How many orders are pending fulfillment?", "What does the Reviews tab do?". Clear conversation (trash), close. No persistence.

## Roles
- **Admin**: `profiles.is_admin = true` (read client-side in `useAdmin`). Sees everything. Scope label "Admin".
- **Consultation editor**: RPC `has_consultation_access(_user_id)` true but not admin. Scope label "Consultations". Layout forces any non-`/admin/consultations` path to `/admin/consultations`; also the per-route guard. No bell, no chat, no payment banner.
- Anyone else signed in -> redirected to `/`. Not signed in -> `/admin/login`.
- A third label "Organiser" exists in code (`scopeLabel`) but is unreachable (leftover from retired WCE event).
- Real enforcement is RLS; client checks are UI only. No staff management UI, no granular roles, no 2FA, no audit log.

## Login (/admin/login)
- Forces light theme. "Back to site" link. Card with star-seal logo, "Mount Kailash Admin", "Sign in to manage your store".
- Fields: Email (type email, required), Password (required, show/hide eye toggle), "Remember me" checkbox (**not wired to anything**), Sign In button (spinner "Signing in...").
- Supabase `signInWithPassword`. Error -> destructive toast "Login failed" + message.
- On success, only if `isAdmin` redirects to `/admin/products` (note: layout index goes to `/admin/orders` — inconsistent landing page). A **consultation editor stays stuck on the login page** after signing in (no redirect for them); they must navigate to /admin manually.
- No "forgot password", no magic link, no 2FA, no rate-limit messaging.
