# /admin/webinars — Webinars

Files: `src/pages/AdminWebinars.tsx`, `src/hooks/use-webinar-videos.ts`.

## Purpose
Manage the webinar library pulled from the YouTube channel's live streams: categorise, feature, delete.

## Data
`webinar_videos`: `id, title, description, thumbnail_url, published_at, category, is_featured` (+ YouTube id). Edge fn `youtube-sync` (returns `totalFound, inserted, updated`).

## Layout
- Button **Edit webinar page photos** (link to `/admin/page-images?page=Webinars`) placed *above* the title.
- H1 "Webinar Videos" + "Only live streams from your YouTube channel. Assign categories to organize them." Button **Sync Live Streams**.
- List rows: thumbnail (160×96), title, description (2 lines), Category select (General, Women's Health, Men's Health, Nutrition, Herbal Medicine, Detox, Mental Wellness — saves immediately), published date, "Featured" label; buttons **Feature/Unfeature**, delete (no confirmation).
- Loading spinner; empty "No webinar videos yet. Click "Sync Live Streams"…".

## Known issues / oddities
- Delete has no confirmation; a deleted video comes back on the next sync.
- No manual add (non-YouTube), no title/description override, no ordering, no search/filter, no hidden state.
- No registration/attendee management for upcoming live webinars (library only).
- Title mismatch ("Webinar Videos" vs nav "Webinars"); duplicate page title; action button above the heading.
