# /shop/:slug — Product detail

Source: `src/pages/ProductDetail.tsx`.
Components:
- `src/components/store/{ProductGallery, VariantSelector, RelatedProducts, SaleBadge, CompareButton, StoreFooter, WhatsAppFloat}.tsx`
- `src/components/reviews/{ReviewSection, ReviewCard, ReviewForm, StarRating}.tsx`
- `src/components/FDADisclaimer.tsx`
- `src/hooks/{use-products, use-product-variants, use-reviews, use-cart}.ts`

Legacy route `/product/:slug` redirects here (App.tsx).

## Purpose
The single product page. It covers gallery, price, benefits, dosage, description, label image, add to bag, compare, reviews and related products.

## Slug redirects (client-side `<Navigate replace>`)
- blood-detox → herbal-detox
- dewormer → gut-balance
- fey-duvan-syrup → anamu-syrup
- fertility → feminine-balance
- virility-herbal-virility-supplement → male-balance
- virility → male-balance

## SEO (react-helmet, set per product)
- title: `${product.name} | Mount Kailash Apothecary`, cut to 60 chars.
- description: short_description, else description, else the fallback text ``${name} — single-origin Caribbean botanical formulation hand-crafted in Soufrière, Saint Lucia, for traditional wellness use.``. HTML is stripped, whitespace collapsed, and it is cut to 155 chars.
- canonical: `https://mountkailashslu.com/shop/{slug}`. **Exception:** `/shop/the-answer` canonicalises to `/the-answer`.
- Tags: og:type=product, og:image = image_url, and twitter title/description/image.
- JSON-LD Product. Fields: name, description, image, brand "Mount Kailash Rejuvenation Centre", category = category name, and an Offer (price USD, InStock/OutOfStock, url).
  - For the-answer, name is "The Answer Tincture" and the description is: "The Answer Tincture — flagship botanical formulation of Foy Duran, Vervain and Soursop leaves, oak-aged in Soufrière, Saint Lucia, for traditional cellular wellness and rejuvenation."
  - aggregateRating is included **only when real approved reviews exist** (average to 1dp, reviewCount).

## Layout / sections in order
1. **Loading**: skeletons. **Not found**: H1 "Product Not Found", text "The product you're looking for doesn't exist or has been removed.", button "Back to Shop".
2. Link "← Back to Shop" (#1b4332, hover #d4a373).
3. Two-column grid, `lg:grid-cols-[1fr_450px]`.

### Left: ProductGallery (sticky top-24)
- The images are [image_url, ...additional_images].
- Main image is 1:1 with click-to-zoom (ImageLightbox). With more than one image it shows hover prev/next arrows and an "i / n" counter. Thumbnails are 80px, object-contain on a dark green bg.
- No images: a ProductPlaceholder SVG by type.
- Badge stack, top-left:
  - If original_price_usd > price: a SaleBadge. Label = promotion_badge, unless that is "savings"/"popular"/"limited"; otherwise "{pct}% OFF".
  - Else if promotion_badge is set: an accent Badge with a sparkle: savings → "Hot Deal", popular → "Popular", limited → "Limited", else the raw value.
  - Product `badge` (only when there is no promotion and no original price): best_seller → "Best Seller" (orange), fermented → "Fermented", wildcrafted → "100% Natural", new → "New".
  - stock_status != in_stock: a destructive badge "Out of Stock" / "Low Stock" / "Pre-order".

### Right: details
1. Category name, uppercase (links to /shop).
2. H1 product.name (serif).
3. short_description (large muted). **Note:** many DB short_descriptions are multi-paragraph and contain `\n`.
4. Trust line:
   - "Fermented Formulation" with a flask icon (only if badge=fermented);
   - "100% Natural • Made in Saint Lucia • Non-GMO • Vegan" with a leaf icon;
   - "Local Delivery Available" with a truck icon (only if store-context `isLocalVisitor`, i.e. Saint Lucia visitor).
5. Promotion callout. Shown if there is promotion_text or original_price: a tag icon with `promotion_text` or "Special Offer!", then "Save {amount} on this item".
6. Price: primary × qty (3xl bold), the original struck through, and the secondary currency. `size_info` sits below.
7. **Key Benefits** (if traditional_use): traditional_use **split on commas**, first 5 shown as check bullets. This produces odd fragments because traditional_use is prose.
8. **Dosage**: dosage_instructions (pre-line). The Contraindications warning box shows if set; all are null today.
9. **About This Formulation**: description rendered as HTML (`dangerouslySetInnerHTML` after decodeHtmlEntities). The DB text is plain with `\n`.
10. **Product Label & Supplement Facts** (if label_image_url): a "Tap to zoom" button opens the lightbox.
11. `<FDADisclaimer variant="compact" />`.
12. VariantSelector. Shown only if product_variants rows exist; **0 rows in the DB**, so it never renders.
13. Quantity stepper, labelled "Quantity", from 1 up.
14. Button "Add to Bag" (variant hero, xl), or "Out of Stock" disabled. Plus a CompareButton (adds to the compare list, max 3).
15. For product_type raw_herb only: "Bulk Orders Available" — "Each order is 1 lb. Contact us for discounted pricing on quantities of 4-10 lbs." The link "WhatsApp for Bulk Pricing" goes to wa.me/{whatsapp} with the text "Hi, I'd like to inquire about bulk pricing for {name} (4-10 lbs)."
16. Accordions (multiple, all closed):
    - "The Science" = pharmaceutical_info
    - "Ingredients" = ingredients
    - "Sourcing & Integrity" (static checks): "100% Natural" / "Vegan & Non-GMO" / "Made in Saint Lucia" / "No synthetic fillers or artificial coloring"
    - "Shipping & Delivery" (static):
      - **St. Lucia (Local Delivery)**: "📞 Call our local number for expedited delivery in St. Lucia." / "Delivery fees: EC$15-25 depending on zone."
      - **International Shipping**: "3-5 day shipping from U.S. for all international orders." / "Tracking provided for all orders."
17. "What's Inside This Bundle". Shown only for product_type "bundle" with bundle_items rows. Three products are typed bundle: super-female-wellness-package, male-potency-kit-bundle and immunity-kit-bundle, but **bundle_items is empty**, so it never renders.

### Below the grid
- **ReviewSection** — H2 "Customer Reviews".
  - With reviews: "{avg}" + stars + "Based on N review(s)", and 5→1 distribution bars (gold).
  - Without: "No reviews yet". The empty list shows "Be the first to share your journey" / "Your experience helps others on their wellness path." / "Write a Review".
  - Button "Write a Review" (outline, MessageSquarePlus icon).
  - List: 10 per page, with a "Load More Reviews" button.
  - ReviewCard:
    - stars, bold title, and a "Verified Purchase" badge if flagged; then the content and up to N 80px images;
    - avatar from DiceBear notionists, seeded by name (`https://api.dicebear.com/9.x/notionists/svg?seed={name}&backgroundColor=b6e3f4,c0aede,d1d4f9,ffd5dc,ffdfbf&radius=50`);
    - "{name} · {Mon d, yyyy}", and a "Helpful (n)" thumbs-up button.
  - ReviewForm dialog, titled "Write a Review":
    - Fields: Rating (interactive stars), Name ("Your name"), Email ("your@email.com"), Review Title ("Summarize your experience"), Your Review ("Share your experience with this product...").
    - Has a hidden honeypot field.
    - Zod validation: name 1–100 "Name is required"; email "Valid email required"; title 1–200 "Title is required"; content 10–5000 "Review must be at least 10 characters"; rating "Please select a rating".
    - Signed out: "Want to add photos? Sign in first. You can still post your written review now." (links /account). Signed in: up to 3 images, ≤2MB each, compressed to 1200px JPEG 0.8, uploaded to storage bucket `review-images/{productId}/{userId}/{uuid}.jpg`.
    - Submit: "Submit Review". It inserts into `reviews` with status "pending".
    - Success state: "✓ Thank you! Your review is pending approval." plus a toast with the same message.
  - Helpful: inserts into `review_helpfulness` {review_id, session_id from localStorage `kailash_session_id`}, then `rpc("increment_review_helpful", {p_review_id})`.
    - Duplicate vote → toast "You've already marked this review as helpful."
- **RelatedProducts** — H2 "You May Also Need".
  - Up to 3 products: same category_id first (excluding self), then topped up with is_featured products.
  - Each card: image, category badge, name, price primary + secondary, and an outline "View Details" button.
- StoreFooter (global.md) and WhatsAppFloat (global.md).

## Data loaded
```ts
useProduct(slug): supabase.from("products").select("*, product_categories!category_id(*)").eq("slug", slug).eq("is_active", true).single()
useBundleItems(id) [only bundles]: supabase.from("bundle_items").select("*, products(*)").eq("bundle_id", id)
useProductVariants(productId): supabase.from("product_variants")... (0 rows)
useProductReviews(productId, page): supabase.from("reviews_public").select("id, product_id, user_name, rating, title, content, images, status, helpful_count, is_verified_purchase, created_at", {count:"exact"}).eq("product_id", id).eq("status","approved").order("created_at",{ascending:false}).range(page*10, page*10+9)
useReviewStats(productId): supabase.from("reviews_public").select("rating").eq("product_id", id).eq("status","approved")
RelatedProducts: products eq(category_id).neq(id).eq(is_active).limit(3); then eq(is_featured) not in(...) limit(3-n)
```
Snapshots: data/products.json, data/reviews.json (109 approved; 1 spam review excluded, see the note there), data/product_variants.json ([]), data/bundle_items.json ([]).

## Images
- Supabase storage: `product-images/products/<slug>-main.webp`, `-alt-N.webp`, and `product-images/labels/<name>-isolated.webp` (label images).
- A few products use timestamped names, e.g. `queenly-tea-bundle-0-1772592840669.webp`, and one uses png: `kingly-tea-bundle-main.png`.

## Placeholder / data-quality flags
- Key Benefits splits prose on commas, which produces broken bullets.
- Contraindications are null for every product.
- The Shipping accordion copy ("3-5 day shipping from U.S.") contradicts "3-Day US Delivery" elsewhere.
- product_type is inconsistent. All the teas, and the Queenly/Kingly/Detox bundles, are typed "tincture". Red Raspberry Leaf ("2oz Dried Leaves") is typed tincture too. The 9 `bulk-*`/raw items are raw_herb, so they do show the bulk WhatsApp notice.
- Some `ingredients` contradict the descriptions; they look seeded. Example: Tranquility's ingredients list Passionflower/Valerian while its description says Soursop/Vervain/Hemp.
- The Answer data: price_usd 25, original_price_usd 34.50 (XCD 67.50 / 95), promotion_badge "SALE — 28% OFF". promotion_text is "Limited Time Sale — 50% Off The Answer", which **contradicts** the 28% figure.
- Reviews: the 108 older ones are dated Aug–Dec 2025, are all 4–5★ and "verified", and look seeded. Only 2 came from real users (2026); one of those was spam with third-party contact info and was **excluded from the export**.
