# /admin/retreats — Retreats (page title says "Retreat Media")

Files: `src/pages/AdminRetreats.tsx`, `src/hooks/use-retreat-gallery.ts` (gallery table + `retreat-images` storage).

## Purpose
Retreat gallery images, retreat videos, and retreat offerings (types). Nav label "Retreats" but the page H1 is **"Retreat Media"** (serif) — mismatch with layout header "Retreats".

## Data
- Gallery: retreat gallery table via hook (`id, image_url, title, description, category, is_featured`), storage bucket `retreat-images`.
- `retreat_videos`: `id, video_url, title, description, category, is_featured, display_order`.
- `retreat_types`: `id, slug, name, type (group|solo), base_price_usd, price_type (per_person|per_night), max_capacity, min_nights, max_nights, description, image_url, additional_images, is_active, created_at`.
- `retreat_dates` (optional initial date insert: `retreat_type_id, start_date, end_date, spots_total, is_published`).

## Header
H1 "Retreat Media" + button **Edit retreat page photos** (links to `/admin/page-images?page=Retreats`).

## Tabs
### Gallery (default)
- "Manage retreat gallery images" + **Add Image** dialog: file drop (image/*), Title, Description, Category (RETREAT_CATEGORIES e.g. experience/healing/food/other), checkbox "Feature in hero section". **Upload Image**.
- Grid of square tiles: category badge, Featured badge; hover overlay buttons Edit (inline title/description), Star (toggle featured), Delete (browser confirm). Skeleton loading; empty "No images yet" + "Add First Image".
### Videos
- "Manage retreat videos (YouTube URLs or direct links)" + **Add Video** dialog: Video URL (required), Title, Description, Category / Retreat Type (Experience, Healing, Food, Other, Special Retreat, Solo Retreat, Group Retreat), Featured checkbox.
- Stats tiles: Total Videos, Special Retreat, Solo Retreat, Group Retreat counts.
- Cards: title, URL, category badge, description, inline category select, star featured toggle, delete (confirm). No thumbnail/preview.
### Retreats
- "Manage retreat offerings (group events, solo immersions)" + **Add Retreat** dialog: Retreat Name*, Type (Group/Solo), Base Price USD*, Capacity, Min Nights, Max Nights, Description, Images (4 slots, first = Cover), checkbox "Add an initial scheduled date" (Start, End, Spots). **Create Retreat**.
- Cards: cover image, name, Active/Hidden badge, "Group · $price · cap N", description; **Hide/Show**, delete (browser confirm).

## Known issues / oddities
- **Retreat offerings cannot be edited** after creation (no edit for name, price, description, images, nights) — only hide/show/delete.
- Retreat **bookings are not visible anywhere in admin** (no attendee list, no deposits/balances, no check-in) although `retreat_bookings` exists and customers pay via `retreat-checkout` / `authnet-retreat-charge`.
- Scheduling is split: initial date here, further dates on /admin/retreat-dates (group only).
- Gallery/video ordering cannot be changed (no drag/reorder) though `display_order` exists.
- Title mismatch "Retreat Media" vs nav "Retreats"; duplicate page title.
