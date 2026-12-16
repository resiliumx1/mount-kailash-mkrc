# /admin/products — Products

Files: `src/pages/AdminProducts.tsx`, `src/components/admin/ProductImageUpload.tsx`, `src/lib/image-utils.ts`.

## Purpose
Catalogue management: create products, rename, reprice, categorise, badge, stock tracking, digital flag, images, show/hide, delete. All editing is inline on a card grid — **there is no separate product edit view**.

## Data
- `products` (`select *, product_categories!category_id(*)`, ordered by `display_order`) — columns used: `id, name, slug, product_type, category_id, secondary_category_id, price_usd, price_xcd, short_description, badge, stock_status, image_url, additional_images, expires_at, is_active, track_inventory, stock_quantity, low_stock_threshold, is_digital, display_order`.
- `product_categories` (`id, name, display_order`).
- Storage bucket `product-images` (images compressed client-side to max 1200px).
- No edge functions. React Query; invalidates `admin-products` and public `products` caches.

## Header
H1 "Products" + "Manage products, images, and badges" (duplicate of layout title). Button **Add Product**.

## Stats cards (3)
Total Products · With Images · Missing Images. (No stock value, no low-stock count, no out-of-stock count.)

## Controls
- Search box "Search products..." (client-side: name, slug).
- Bulk bar (appears when ≥1 card checkbox selected): "N selected", "Assign category..." select, **Apply**, **Clear**. Only bulk action is set primary category.
- **No filters** (category, type, status, stock, active/hidden), no sort, no table view, no pagination, no export/import.

## Product card grid (1–4 columns)
Each card:
- Hidden products: dimmed, dashed border, strip "Hidden from shop".
- Select checkbox.
- Name (pencil -> inline input; Enter saves, Esc cancels; **renaming also regenerates `slug`** — breaks existing URLs).
- Price "$USD / EC$XCD" (click -> two inline inputs USD/XCD; blank XCD = USD×2.7).
- Image status badge: "WooCommerce Img" (orange, URL contains wp-content/mountkailashslu.com), "Has Image", "No Image".
- Selects (save immediately): Primary category (incl. Uncategorized), Second category (optional), Shop badge (None, Best Seller, New, Staff Pick, 100% Natural, Low Stock, Back in Stock, Limited Edition, Bulk, Popular).
- Checkbox **Track stock quantity** -> number input (saves on blur, min 0) + "in stock · low" when qty ≤ `low_stock_threshold` (default 5; threshold not editable here).
- Checkbox **Digital product (no shipping)**.
- ProductImageUpload component (primary + additional images, upload/replace/remove to `product-images`).
- Button **Hide from Shop / Show in Shop** (toggles `is_active`).
- Button **Delete Product** -> confirm "This action cannot be undone…" -> hard delete.

States: spinner while loading; "No products found" with package icon when search returns nothing.

## Add New Product dialog (insert `products`)
- Product Name (required) — slug auto-generated.
- Type select: Tincture, Capsule, Tea, Oil, Powder, Bundle, Sea Moss, Soap, Book, Raw Herb, Other.
- Category select.
- Price USD (required), Price XCD (optional, auto ×2.7).
- Short Description (textarea).
- Badge select; Stock Status select: In Stock, Low Stock, Out of Stock, Pre-order.
- Images: 4 slots (first = Primary), accept jpeg/png/webp/gif.
- Checkbox "Set an expiration date" -> datetime-local; "Product will be automatically hidden from the shop after this time."
- **Create Product** (disabled until name + USD price).
Not editable anywhere in admin: long description, ingredients/usage, SEO fields, weight/dimensions, SKU, variants/sizes, compare-at/sale price, wholesale price, display order, `stock_status` after creation, expiry after creation, product type after creation.

## Known issues / oddities
- Inline editing on a card wall; no detail/edit page. Each select saves instantly with no undo.
- Two parallel stock concepts: `stock_status` (set at creation only) and `track_inventory/stock_quantity`; plus "Low Stock"/"Back in Stock" exist as manually chosen *badges*.
- Stock is a single number: no SKU, location (St Lucia / Jamaica), supplier, batch/lot, expiry per batch, cost/COGS, margin, stock movements/history.
- Renaming silently changes slug.
- Hard delete with no check for existing orders.
- Price XCD fallback uses a hard-coded 2.7 rate.
- Duplicate page title.
