# /admin/homepage — Homepage

Files: `src/pages/AdminHomepage.tsx`, `SettingEditor`, `EditorFields`, `contentSchema`/`contentDefault`.

## Purpose
Edit homepage copy, the four "destination" pillars, section visibility, consultation reminder toast, featured products.

## Data
- `store_settings` key `site_content` = {headline (≤150), welcome (≤100), pillars[4]{title ≤60, description ≤100, cta ≤35, route (safe link)}, source/products/wholesale/retreats/school/consultation/testimonials `_visible` booleans, toast_enabled, toast_text (≤180), toast_label (≤30), toast_link}.
- `products` (`id, name, is_featured, display_order`, active only) — writes `is_featured`, `display_order` directly.

## Layout (no H1)
- Button **Edit homepage photos** (`/admin/page-images?page=Home`).
- SettingEditor toolbar (Unsaved/Saved, View page, Discard, Save changes) covering:
  - "Homepage introduction": Custom headline (blank keeps current), Welcome line.
  - "Four main destinations": Destination 1–4 × {title, link, description, button label}.
  - "Visible sections": switches Source, Products, Wholesale, Retreats, School, Consultation, Testimonials.
  - "Consultation reminder": switch, Reminder text, button label, destination.
- "Featured products" (separate, saves instantly, outside the Save toolbar): search, scrollable list of checkbox + product name + Display order number (saves on blur).

## Known issues / oddities
- Mixed save models: top part needs Save; Featured products save instantly — confusing.
- Changing a product's display order here also changes shop ordering (same column).
- No live preview; no hero image/video control here (separate Page Images page); no scheduling.
- Fixed exactly 4 pillars.
