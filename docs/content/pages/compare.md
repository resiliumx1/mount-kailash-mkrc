# /compare — Product comparison

Source: `src/pages/ComparePage.tsx`, `src/lib/comparison-context.tsx`, `src/components/store/{CompareBar, CompareButton}.tsx`.

## Purpose
A side-by-side table of up to 3 products, added via the CompareButton on product pages.

## SEO
None (index.html defaults).

## Behaviour
- Compare list in localStorage `kailash_compare` = {items:[ids], dismissed, timestamp}. It expires after 24h.
- Max 3. Adding a 4th shows the toast "Maximum 3 items — remove one to add another". Adding shows the toast "Added to compare" with a "View" action (→ /compare).
- Deep link: `/compare?compare=id1,id2,id3` replaces the list.
- CompareBar (global, from App shell): a floating bar shown when items exist and the bar is not dismissed. See global.md.

## Copy
- Empty: scale icon, H1 "No Products to Compare", "Select up to 3 products from the shop to compare side by side.", button "Browse Products".
- Filled:
  - H1 "Product Comparison", with buttons "Clear All" (ghost) and "Print" (window.print).
  - Table. The header row "Product" holds each product's image (128px, object-contain), a red ✕ remove button, and the name linking to /shop/:slug.
  - Rows:
    - "Price" (primary + secondary)
    - "Category"
    - "Type" (product_type title-cased, underscores become spaces)
    - "Size" (size_info or "—")
    - "Key Benefits" (traditional_use split on commas, first 3)
    - "Stock" (badge "In Stock" / "Low Stock" / "Out of Stock")
  - Action row: "View Product" (shopping-bag icon) per column.
- Print styles hide the controls.

## Data
```ts
supabase.from("products").select("*, product_categories!category_id(*)").in("id", items)
```
No is_active filter here.
