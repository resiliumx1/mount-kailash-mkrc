# /admin/consultations — Consultations (+ /consultation-admin/accept)

Files: `src/pages/AdminConsultations.tsx`, `src/components/admin/consultations/{BookingsTable,ZoomStatusCard,ConsultationEditors,ConsultationNotifySettings}.tsx`, `src/pages/ConsultationAdminAccept.tsx`, `src/lib/consultation-utils.ts`.

**Not linked in the sidebar or command palette** (URL only). Only page a `consultation_editor` can reach.

## Purpose
Private consultation booking system: bookings list + management, weekly availability and date exceptions, session-type (service) catalogue, practitioner profile, notification address, editor access management. Also shows historic sessions imported from Calendly (read-only).

## Data
- `consultation_bookings`: `id, booking_reference, service_id, practitioner_id, starts_at, ends_at, customer_name, customer_email, customer_phone, customer_timezone, mode (online|in_person), status (pending_payment|confirmed|completed|cancelled|no_show), amount, payment_transaction_id, zoom_join_url, needs_verification, package_purchase_email, internal_notes`.
- `consultation_calendly_events`: `id, calendly_event_uri, starts_at, ends_at, invitee_name, invitee_email, invitee_timezone, event_name, organizer_name, location_type, status, join_url, synced_at, sent_confirmation_at`.
- `consultation_services`, `consultation_practitioners` — loaded via edge fn `consultation-admin` `{action: admin_catalog}`; written directly.
- `consultation_availability` (`practitioner_id, day_of_week, start_time, end_time, is_active`), `consultation_availability_overrides` (`practitioner_id, date, is_available, start_time, end_time, reason`).
- `consultation_settings` (key `consultation_notifications` -> `{label, notify_email}`), `user_roles` (role `consultation_editor`), `consultation_editor_invites` (`email, display_name, invited_at, accepted_at, status, expires_at, resend_count`), `profiles`.
- Edge functions: `consultation-admin` (actions: admin_catalog, create, reschedule, cancel, resend_email [confirmation|join_link], set_status, update_notes, zoom_status), `zoom-create-meeting`, `consultation-calendly-sync` (send_confirmation), `consultation-invite-editor` (invite/resend/revoke). RPC `consultation_accept_own_invite`, `has_consultation_access`.

## Header
H1 "Consultations" + "Private sessions with {practitioner} · times shown in {tz}" (default America/St_Lucia). Buttons **Refresh**, **Add booking**. Page adds its own `p-4/p-6` padding (double padding inside layout). Skeleton loading.

## Tabs
### 1. Bookings
- **Zoom connection card**: status (Connected / Not configured / Credentials rejected), hosts → zoom emails, "N upcoming online sessions", badge "N without a link" / "all have links", "Needs a link: refs…", **Re-check**.
- Toolbar: Search (name, email, reference, service); Date preset (Today, **Next 7 days default**, This month, Past sessions, All dates, Custom range -> From/To); Organizer (All, each practitioner, Calendly hosts); Payment status (Any, Paid, Awaiting payment, Refunded, Cancelled, No charge). Summary "N sessions · $X booked value", **Clear filters**, "Historic Calendly sessions last imported {date}".
- Table (≥768px): Session (date/time with year + status badge + "verify package" badge) | Customer (name, email) | Type (service, mode) | Organizer | Payment badge (derived) | Amount | Source (Site/Calendly) | **Manage** / **View**. Mobile: cards.
- Empty: "No consultations match these filters."
- Detail dialog (site booking): time in practitioner tz + customer's tz, reference · email · phone, service · practitioner · mode; Video room box (Open join link, Copy link); buttons **Reschedule** (dialog: datetime-local, "Keep current time" / "Move session" -> emails customer), **Cancel** (emails customer, reason "Cancelled by Mount Kailash", no confirm prompt), **Resend confirmation**, **Resend join link** (online), **Create video room** (online, no link); Session status select (confirmed, completed, cancelled, no_show); Internal notes (saves on blur).
- Detail dialog (Calendly row): read-only note; **Send confirmation / Send confirmation again** (branded email).

### 2. Availability
- **Weekly windows**: rows of Day select, start time, end time (save on blur), Open/Closed switch, Remove; **Add a window** (defaults Tue 14:00–17:00).
- **Date exceptions**: list (date, Open/Closed badge, hours, reason, Remove); add form: Date, switch "Open specially/Closed", From/To (if open), Reason, **Add exception**.

### 3. Session types
- Intro text; amber box "Still to confirm with the client" listing services with `admin_note`.
- Per service editor card: header badges (Hidden, No payment taken, Price needs confirming), Move up/down, **Duplicate** (creates hidden copy).
  Fields: Name, Web address slug, Format offered (both/online/in person), Icon picker, Card image URL, Short line on the card, Longer description, Minutes, Length shown to visitors, Price USD, Price XCD (auto ×2.7 unless edited), Notice hours, Book ahead (days), Most per day, Buffer before, Buffer after, Order on the site, switch Payment taken at booking (warning when off), switch Price is placeholder, Internal note, switch Bookable/Hidden. **Save session type**, **Remove** (browser confirm).
- **Add a session type** (inserts hidden default: 45 min, $300 / EC$810).

### 4. Practitioner
Per practitioner: Name, Title, Timezone (free text), Zoom account email, Photo URL, Biography, switch Taking bookings; **Save practitioner**.

### 5. Settings & access (admin-only panels; render nothing for editors)
- **Consultations notification address**: email (validated) + Save (upsert `consultation_settings`). Fallback address shown if none set.
- **Consultation Editors**: invite form (Email required, Name optional, **Invite**); list with status badge (Active, Invited, Expired, Revoked), invited/accepted dates, resend count; **Resend**, **Revoke** (browser confirm). Invite links valid 12h.

## Manual "Add a booking" dialog
Session type (select), Start (datetime-local in tz), Format (Online/In person), Name, Email (required), Phone (optional), Notes, switch "Mark as already settled (no card taken)" (default ON), Amount owed (USD) when off. Creates via `consultation-admin` `create` with `send_email: true`.

## /consultation-admin/accept (invite acceptance)
Dark green/gold branded card "Mount Kailash Consultations — Accept Your Invitation". Phases: verifying (spinner), invalid ("link no longer valid… ask a site administrator" + "Go to admin sign in"), ready (Choose password, Confirm password, min 8, must match, **Set password & continue**), done ("Welcome Aboard", redirect to /admin/consultations). Uses `verifyOtp` + `updateUser` + RPC `consultation_accept_own_invite`.

## Known issues / oddities
- Not in navigation; editors get an empty sidebar; sidebar `consultations` badge is computed but unused.
- Date filter defaults to "Next 7 days", so the table often looks empty.
- Payment state is derived heuristically (`amount > 0` counts as Paid even without a transaction id).
- "Add booking" defaults to "already settled", so admin-created bookings show Paid/No charge without a payment record.
- Cancel has no confirmation and a fixed reason.
- Timezone and image/photo fields are free-text URLs (no media picker).
- Calendar view missing: only a table; no capacity view, no deposit tracking.
- Mixed styles: hard-coded amber/emerald/white backgrounds (Zoom card `bg-white` buttons) break dark mode.
- Duplicate page title (layout H1 + page H1).
