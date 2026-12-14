# /shop — Shop (Apothecary listing)

Source: `src/pages/Shop.tsx` plus `src/components/store/{ShopHero, ShopFilterNav, SearchDropdown, FeaturedProduct, ProductCard, SaleBadge, TrustBar, StoreFooter, MobileStickyCtA, RecentSalesPopup}.tsx`, `src/components/{RelatedLinks, FDADisclaimer}.tsx`, `src/lib/internal-links.ts`.

## Purpose
The main storefront grid of all active products. It has filter-by-goal (condition), filter-by-form (product_type), sort, and a live search. The query param `?q=` pre-fills the search (the header site search links here).

## SEO
- title: `Herbal Tinctures & Sea Moss Apothecary | Mount Kailash`
- description: `Hand-formulated herbal tinctures, sea moss, capsules and teas from mineral-rich Saint Lucia botanicals. Single-origin, 3-day US delivery.`
- path `/shop`. The ogImage is the bundled `shop-hero-apothecary.webp`. Breadcrumbs: Home > "Shop the Caribbean Herbal Apothecary".
- JSON-LD: CollectionPage. name "Mount Kailash Herbal Apothecary"; description "Caribbean herbal tinctures, capsules, teas, and raw wellness medicine hand-formulated in Saint Lucia."; url https://mountkailashslu.com/shop; about Thing "Caribbean Wellness Medicine".

## Sections in order

### 1. ShopHero (dark green, bg image at brightness .55, gradient overlay)
- Image: `src/assets/shop-hero-apothecary.webp`, through PageImage scope "ShopHero". It is admin-overridable via site_images, but no override exists today.
- H1, with a visually hidden prefix "Shop Caribbean Wellness Medicine Tinctures & Herbal Remedies — " followed by the visible text **Rejuvenation Starts Here**.
- Gold subline: "The Mount Kailash Apothecary — Clinical formulas from our St. Lucia practice"
- Body: "Complete protocols for inflammation, immunity, hormonal balance, and cellular repair. From our St. Lucian clinic to your doorstep."
- CTAs: "Shop Best Sellers →" (gold pill) and "Shop by Condition →" (outline). Both just anchor to `#filter-nav`.
- Trust pills: "3-Day US Shipping" · "Wildcrafted in St. Lucia" · "COA Documentation".

### 2. "Our Formulas" product reel
- Gold uppercase label "Our Formulas".
- A horizontal, drag-scrollable marquee (useMarquee speed 0.5) of the first 12 active products that have an image_url, with the list doubled for looping.
- Each item is a 100px white circle (80px on mobile) holding the product image, with the name below (2-line clamp). Each links to `/shop/:slug`.

### 3. ShopFilterNav (sticky, `id="filter-nav"`, top-16, bg #f5f0e8)
- Desktop:
  - [Compass] **Shop by Goal ▾** dropdown. Options: "All", then every product_condition by display_order, each with its product count "(n)".
  - [Flask] **Form ▾** dropdown. Options: "All Forms", Tinctures, Capsules, Teas, Books, Bulk.
  - Search input, placeholder "Search products..." (220px wide). It has a typeahead SearchDropdown and a "view all" action.
  - Count pill: "N products", or "N of M products" when filtered, or "N results" when searching.
  - "Sort ▾" menu: Featured / Price: Low → High / Price: High → Low / Newest.
- An active filter shows as a dark-green pill with an X. A badge appears: "Filtered: {Goal} + {Form}" with "Clear all ✕".
- Tablet: the search is on row 1. Row 2 holds the "Goal ▾", "Form ▾", count and Sort controls.
- Mobile: full-width search (44px), then three buttons (Goal, Form, sliders icon for Sort). Each opens a bottom sheet titled "Shop by Goal" / "Product Form" / "Sort". The count is shown centred below.
- Form → product_type map:
  - tinctures → tincture; capsules → capsule; teas → tea; books → book; raw-herbs ("Bulk") → raw_herb, powder, bulk.
  - Live product_type counts (49 active): tincture 31, raw_herb 9, capsule 3, bundle 3, book 2, soap 1. **No product is typed "tea"**; all the teas are "tincture". So the "Teas" filter is always empty. "Bulk" returns the 9 raw_herb items, and soaps have no filter.
- Condition icon map (lucide):
  - immunity → ShieldCheck; sleep/stress → Moon; women → Heart; men → Dumbbell; digestion → Utensils; detox → RefreshCw;
  - circulation → Activity; inflammation/pain → Flame; skin → Sun; respiratory → Wind; energy → Zap; curated-protocols → Package; default → Leaf.

### 4. Main
1. `<FDADisclaimer variant="banner" />` (text in global.md).
2. While searching: the line `{n} result(s) for "<strong>{q}</strong>"`.
3. Loading: 8 skeleton cards.
4. Default view (no filter, sort=featured):
   - a. **FeaturedProduct** (The Answer). Loads `useProduct("the-answer")`.
     - The card links to `/shop/the-answer`, with a gradient green background and a faint botanical SVG pattern.
     - Badges, top right: a SaleBadge (if original_price_usd > price_usd; label = promotion_badge or "{pct}% OFF") and a star chip "Flagship Product".
     - Image: `src/assets/the-answer-chronixx-studio.webp` (PageImage scope "FeaturedProduct").
     - Eyebrow "Our Foundational Protocol"; H2 = product.name (Cormorant Garamond).
     - Body (hard-coded): "Wildcrafted Vervine extracted within 6 hours of harvest for maximum alkaloid retention. The anti-inflammatory protocol trusted by thousands."
     - Price: the primary price in gold, 32px. When on sale, the original price is struck through and the line "Limited Time — Save {pct}%" shows. A secondary currency price is also shown.
     - Button "Add to Cart" (cart icon). It calls addToCart qty 1.
   - b. **Condition rows**. The first 4 conditions that have products, each with up to 8 products. Row header = condition name plus a "View All →" button that sets the filter.
   - c. **"All Remedies"**: an H2 and a grid of all active products, 2/3/4 columns.
5. Filtered view:
   - The line "{n} product(s) found" (not shown when searching), then the grid.
   - Empty state: leaf icon. Title "No remedies found", or `No products found for "{q}"` when searching. Body "Try adjusting your filters to find what you're looking for." (or "Try a different search term or clear filters."). Button "Clear Filters" / "Clear Search".

### ProductCard (used across shop, related, etc.)
- 1:1 image (product.image_url). When there is no image, a ProductPlaceholder SVG by type is shown.
- Top-left: a coloured dot for the form. Tincture #8B4513, capsule #BC8A5F, tea #2D5F2D, other #999.
- Top-right: a stock badge ("Out of Stock"/"Low Stock", red) if stock_status != in_stock; otherwise a SaleBadge when on sale.
- Name: uppercase, 13px bold, 2-line clamp.
- 5 gold stars + "(N)". **FAKE: N = 30 + (parseInt(last 4 hex of product.id,16) % 231).** It is not tied to the reviews table, and the stars are always 5.
- Price: red #b91c1c when on sale, with the original struck through. A desktop "+" circle does quick-add; on mobile there is a full-width "Add to Cart" button.

### 5. TrustBar (bg #0d1a0f, gold icons)
"Secure Checkout" · "3-Day US Delivery" · "100% Natural" · "COA Verified" (the RotateCcw icon is mismatched).

### 6. RelatedLinks nodeId="shop" — heading "Explore also"
Each entry shows its name, then its blurb on the next line:
- **The Answer — Caribbean Immune Elixir**: "Read the story behind our oak-aged immune tincture of Anamu, Vervain, and Soursop."
- **Wholesale Caribbean Botanicals**: "Source practitioner-grade Saint Lucia botanicals for your clinic or dispensary."
- **Herbal Physician Certification — School of Wellness Medicine**: "Train as a certified herbal physician in Saint Lucia under Priest Kailash."

### 7. StoreFooter — see global.md "Footers"

### 8. MobileStickyCtA (it is actually desktop-only, `hidden md:block`)
- A fixed bottom bar (#1b4332) with the button "Not sure which protocol? Ask our AI Herbal Physician".
- The button dispatches the `open-concierge` window event, which opens the chat widget.

### 9. RecentSalesPopup — **FAKE SOCIAL PROOF**
A hard-coded list of 18 "purchases" is shown at random. The first appears after 8s, then one every 15s, each for 5s, with at most 6 per session (sessionStorage `mkrc_popup_count`).
- Card text: "Someone in {city}, {country}" / "just purchased **{product}**" / "{n} minutes ago".
- The thumbnail is matched to a product by name, and the card links to that product (fallback `/shop/the-answer`).
- Hard-coded entries (product, city, country, minutes):
  - The Answer, Brooklyn US 3; Colax Colon Cleanser, Toronto Canada 7; Pure Green, London UK 12; Virili-Tea, Castries Saint Lucia 5;
  - Hemp Syrup, Atlanta US 18; Moon Cycle Tea, Bridgetown Barbados 2; Gut Balance, Houston US 9; Super Male Vitality Package, Miami US 14;
  - Restful Tea, Kingston Jamaica 6; Sea Moss, New York US 4; Detox Bundle, Soufrière Saint Lucia 11; Queenly Tea Bundle, Port of Spain Trinidad 8;
  - The Answer, Chicago US 1; Immunity Kit, Montego Bay Jamaica 16; Kingly Tea Bundle, Lagos Nigeria 10; Medina Tea, Charlotte US 3;
  - Blue Vervaine, Roseau Dominica 7; Digestive Bundle, Antigua & Barbuda 13.
- Recommendation: drop this from the rebuild, or replace it with real order data.

## Data loaded
- `useProducts()`:
  `supabase.from("products").select("*, product_categories!category_id(*)").eq("is_active", true).order("display_order",{ascending:true}).or("expires_at.is.null,expires_at.gt.<nowISO>")`
- `useConditions()`: product_conditions ordered by display_order. `useProductConditionAssignments()`: all of product_condition_assignments (product_id, condition_id). See supabase.md.
- `useProduct("the-answer")`: products.eq(slug).eq(is_active).single().
- Snapshots: data/products.json (49), product_conditions.json, product_condition_assignments.json.

## Interactive behaviour
- Search: 300ms debounce. It matches name, description, short_description, product_type and slug (case-insensitive).
- Sorting by price uses price_usd; "Newest" sorts by created_at desc.
- When a filter or sort changes, the page smooth-scrolls to #filter-nav.
- Add to cart goes through `useCart().addToCart({productId, quantity:1})` (see global.md cart).

## Images
- shop-hero-apothecary.webp (hero + og) and the-answer-chronixx-studio.webp (featured).
- All product images come from Supabase storage `product-images/products/*.webp`.

## Placeholder / fake flags
- The review counts on cards are fake (an id hash) and the 5 stars are fixed.
- The RecentSalesPopup purchases are fabricated.
- The FeaturedProduct body copy is hard-coded marketing ("trusted by thousands").
- The "Shop Best Sellers" and "Shop by Condition" CTAs both just scroll to the filter bar; there is no best-seller logic.
- TrustBar uses a RotateCcw (returns) icon for "COA Verified".
- The product_type data leaves the Teas form filter empty, because teas are typed tincture.
