# /admin/reviews — Reviews

Files: `src/pages/AdminReviews.tsx`, `src/hooks/use-reviews.ts` (`useAdminReviews`, `useUpdateReviewStatus`, `useDeleteReviews`), `src/components/reviews/StarRating.tsx`.

## Purpose
Moderate customer product reviews (approve / reject / delete).

## Data
`reviews` joined to `products(name, slug)`: `id, product_id, user_name, user_email, rating, title, content, images (array of URLs), status (pending|approved|rejected), is_verified_purchase, created_at`. Writes `status`; deletes rows. Review images in storage (bound to owner per migration 0005).

## Layout
- H1 "Reviews" (serif font — inconsistent with other pages). Sort select: Newest First / Rating High→Low / Rating Low→High.
- Tabs: **Pending** (default) / Approved / Rejected / All.
- Bulk bar when rows selected: "N selected", **Approve**, **Reject**, **Delete** (no confirmation).
- Table (desktop): select-all checkbox | Product | User | Rating (stars) | Status badge | Date | Actions (Preview eye, Approve ✓ if not approved, Reject ✕ if not rejected). Mobile: stacked cards (no checkboxes, so no bulk on mobile).
- Preview dialog "Review Details": product, stars, status, title, content, image thumbnails, user name · email, date, "✓ Verified Purchase"; **Approve**, **Reject**, **Delete** (no confirmation).
- Loading spinner; empty "No {status} reviews found."

## Known issues / oddities
- No search, no product filter, no rating filter, no pagination.
- Delete (single and bulk) has no confirmation and is permanent.
- No reply-to-review, no edit, no "feature on homepage", no link to the order for verification, no moderation note/history (who approved).
- No count badges on tabs and no sidebar badge for pending reviews.
- Duplicate page title.
