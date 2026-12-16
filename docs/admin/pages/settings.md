# /admin/settings — Site Settings

Files: `src/pages/AdminSiteSettings.tsx`, `src/components/admin/site-controls/{SettingEditor,EditorFields}.tsx`, `src/hooks/use-site-controls.ts`, `src/lib/site-controls.ts`.

## Purpose
Global site switches and contact details (announcement bar, notice, floating WhatsApp, store contact, WhatsApp contact, Saint Lucia phone lines).

## Data
`store_settings` key/value JSON rows (upsert on `key`), polled every 30s:
- `site_operations` = {announcement_enabled, announcement_text (≤180), announcement_link (site path or https), notice_enabled, notice_text (≤400), whatsapp_enabled, whatsapp_message (≤500)}
- `store_info` = {email (email), phone (7–30 chars)}
- `whatsapp` = {number (`^\+?[0-9]{7,15}$`), sales_manager (1–100)}
- `saint_lucia_phone_1`, `saint_lucia_phone_2` (scalar strings)

## SettingEditor pattern (shared)
Each block has its own toolbar: status text "Unsaved changes"/"Saved settings", **View page** (opens `/`), **Discard**, **Save changes** (zod validation; errors in toast). Warns on browser unload when dirty. Loading spinner; error "Could not load settings. Retry".

## Layout (no H1 on the page — relies on layout header)
1. Block `site_operations`:
   - "Announcements & notices": Announcement bar (switch), Announcement destination, Announcement text (textarea), Site notice (switch), Notice text (textarea).
   - "WhatsApp": Floating WhatsApp button (switch), Opening message (textarea).
2. "Store contact" block: Customer contact email, US contact number.
3. "WhatsApp contact" block: WhatsApp number, Contact name.
4. "Saint Lucia contact numbers": Saint Lucia line 1, line 2 + **Save local numbers** (own button, regex validation).

## Known issues / oddities
- Four separate Save buttons/toolbars on one page (each block saves independently) — easy to lose edits; three repeated "View page" buttons all open the homepage.
- No preview of the announcement bar.
- Store business details (legal name, address, tax, currency, locations St Lucia/Jamaica, hours) are not configurable.
- Email sender/templates, payment gateway, SMS settings not exposed here.
