# /admin/testimonials — Testimonials

Files: `src/pages/AdminTestimonials.tsx`, `site-controls/ContentManager.tsx`, `testimonialSchema`.

## Purpose
Manage customer quotes shown on homepage/shop, wholesale and retreat pages.

## Data
`testimonials`: `id, author_name, author_title, quote, condition_addressed, results, audience (b2c|b2b|retreat), is_featured, display_order`.

## Layout (ContentManager, no H1)
- List: Search (customer name), **Add new**; rows sorted by `display_order`: name, title/location, badge "{audience} · Featured|Hidden", **Edit**, delete (confirm).
- Edit view: **Back**, **Save**. Fields: Customer name (required ≤100), Customer title / location (≤150), Quote (textarea, required ≤2500), Audience select (Homepage / shop, Wholesale, Retreats), Display order (0–999), Condition addressed (≤150), Results (≤300), Featured on the site (switch).

## Known issues / oddities
- "Hidden" badge actually means not featured; there's no separate published state.
- No photo/avatar, no rating, no source link (e.g. from a review), no drag reorder (number field only).
- Badge shows raw audience code (b2c/b2b/retreat).
- Overlaps conceptually with product Reviews; no "promote review to testimonial".
