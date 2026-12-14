# Supabase: how the public site reads its data

## Project and client
- Project URL: `https://mcwthjcpcajhvhwpuvvs.supabase.co` (ref `mcwthjcpcajhvhwpuvvs`). index.html preconnects to it.
- Client: `src/integrations/supabase/client.ts`
  ```ts
  createClient<Database>(import.meta.env.VITE_SUPABASE_URL, import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY, {
    auth: { storage: brokeredPreviewStorage(), persistSession: true, autoRefreshToken: true }
  })
  ```
  - `brokeredPreviewStorage` is Lovable's preview-iframe auth storage shim. Use plain localStorage in a rebuild.
  - Env vars: `VITE_SUPABASE_URL` and `VITE_SUPABASE_PUBLISHABLE_KEY` (the anon/publishable key). I did not copy any keys.
- All public reads use the anon role. RLS (below) limits what anon can see.
- Edge functions are called in two ways:
  - `supabase.functions.invoke(name, {body})`
  - raw `fetch(`${VITE_SUPABASE_URL}/functions/v1/<name>`)` with headers `apikey` and `Authorization: Bearer <publishable key>`
- A drizzle schema also exists (`drizzle/schema.ts`, migrations 0000–0012), next to the older supabase/migrations SQL.

## Global queries (every page)
- **App.tsx** prefetch, react-query:
  - `products.select('*, product_categories!category_id(*)').eq('is_active',true).order('display_order')`
  - `product_categories.select('*')`
- **store-context** (`src/lib/store-context.tsx`): `store_settings.select('key,value').in('key', [...public keys])`. Keys: currency_rate, whatsapp, saint_lucia_phone_1, saint_lucia_phone_2, store_info. Snapshot in data/store_settings.json.
- **useSiteSetting(key)** (`src/hooks/use-site-controls.ts`): `store_settings.select('value').eq('key', key).maybeSingle()`.
  - Keys: site_operations, site_content, site_navigation, shipping_rules.
  - **None of these rows exist live**, so code defaults (zod schemas in src/lib/site-controls.ts) apply.
- **usePageImage(scope)** (`src/hooks/use-page-images.ts`): `store_settings.select('value').eq('key','site_images')`. **No row exists**, so every PageImage shows its bundled default.
- **CompareBar**: `products.select('id,name,image_url').in('id', compareIds)`.
- **Header search** (use-site-search): edge function `site-search`.
- **Chat widget**: `fetch …/functions/v1/concierge-chat` (streams). The chat also posts to tracking-subscribe on the server.

## Per-page query map
| Route | Reads | Edge functions / writes |
|---|---|---|
| / | products featured `.eq('is_active',true).eq('is_featured',true).order('display_order').limit(8)`; testimonials `.eq('audience','b2c').eq('is_featured',true).order('display_order')`; next consultation slot | consultation-availability `{next_only:true}` |
| /shop | products `*, product_categories!category_id(*)` active, `.or('expires_at.is.null,expires_at.gt.<now>')`, order display_order; product_categories; product_conditions + product_condition_assignments (condition filter) | — |
| /shop/:slug | product by slug (active, `.single()`); bundle_items `*, products(*)` (bundles only); product_variants; reviews_public (paged 10, count exact) + ratings; related products (same category, then featured) | insert `review_helpfulness` + rpc `increment_review_helpful`; the review form inserts into `reviews` (status pending); photos go to `review-images/{productId}/{userId}/{uuid}.jpg` |
| /the-answer | product slug the-answer + review stats (used only for JSON-LD) | — |
| /cart | (local cart) | GET capture-abandoned-cart?cartId= (restore link) |
| /checkout | store_settings shipping_rules (missing); shipping_rates active order region; delivery_zones active order name; coupons `.ilike('code', code)` | authnet-config, cardinal-jwt (3DS), authnet-charge, paypal-create-order, paypal-checkout, capture-abandoned-cart |
| /order-confirmation | orders (order_number, customer_name, email, totals, currency) by order_number — RLS-scoped | ebook-download |
| /compare | products by ids | — |
| /retreats | retreat_types active order type; retreat_dates `*, retreat_types(*)` published, start_date ≥ today; next group date (`retreat_types!inner`); solo_pricing_tiers order min_nights; retreat_gallery; retreat_videos; testimonials (retreat audience) | — |
| /retreats/book/:slug | same hooks as /retreats | authnet-config, cardinal-jwt, authnet-retreat-charge (fetch) |
| /consultations | consultation_services (active, order display_order); consultation_intake_questions (empty) | consultation-availability, consultation-book, consultation-pay |
| /consultations/manage/:token | — | consultation-manage (get / slots / reschedule / cancel) |
| /webinars | webinar_videos `*` order published_at desc | consultation-availability (next slot) |
| /school/herbal-physician | retreat_videos (school/lecture categories; none exist) | — |
| /learn | articles (id, slug, title, excerpt, author, published_date, updated_date, cover_image, meta_description), published, order published_date desc | — |
| /learn/:slug | articles `*` by slug, published | — |
| /wholesale | — | insert `wholesale_leads` (then opens WhatsApp) |
| /account | (guest) — ; (signed in) — | guest-orders, customer-portal |
| /account/orders(/:n) | orders + order_items for auth.uid (RLS) | — |
| /login | supabase.auth signInWithPassword / signUp | — |
| /pay/:planId | — | get-payment-plan, authnet-plan-charge, plan-autobill, create-paypal-plan-order, capture-paypal-plan-order |
| /goddess, /gate, legal, 404 | none | — |

## Edge functions used by public pages
authnet-config, cardinal-jwt, authnet-charge, paypal-create-order, paypal-checkout, capture-abandoned-cart, ebook-download, authnet-retreat-charge, consultation-availability, consultation-book, consultation-pay, consultation-manage, guest-orders, customer-portal, get-payment-plan, authnet-plan-charge, plan-autobill, create-paypal-plan-order, capture-paypal-plan-order, site-search, concierge-chat.

Admin-only functions, listed only: admin-refund, abandoned-cart-reminders, consultation-admin, consultation-invite-editor, consultation-calendly-sync, zoom-create-meeting, admin-email-history, send-order-emails, send-sms, powertranz-sale, youtube-sync, admin-assistant, woo-order.

## RLS (anon SELECT policies on catalog tables, from pg_policies)
- products: "Anyone can view active products": `(is_active = true) OR is_admin()`
- product_categories / product_conditions: rows with a non-empty name (and slug)
- product_condition_assignments: rows whose product is active (or admin)
- product_variants: variants of active products
- bundle_items: items of active bundles
- reviews: anon/authenticated can read `status='approved'`. The view **`reviews_public`** exposes id, product_id, images, helpful_count, is_verified_purchase, created_at, rating, user_name, status, title, content (no email). The front end reads the view.
- testimonials: non-empty quote and author_name
- retreat_types: is_active
- retreat_dates: is_published
- retreat_gallery: non-empty image_url
- retreat_videos: non-empty video_url
- solo_pricing_tiers: all rows
- consultation_services: is_active
- consultation_practitioners: is_active. The view **`consultation_practitioners_public`** exposes id, is_active, display_order, bio, photo_url, timezone, name, title and hides zoom_user_email.
- articles: is_published = true
- webinar_videos: `youtube_video_id IS NOT NULL AND (published_at IS NULL OR published_at <= now())`
- shipping_rates / delivery_zones: is_active
- store_settings: there are three anon-readable policies:
  - (a) "Anyone can view public store settings": currency_rate, whatsapp, saint_lucia_phone_1, saint_lucia_phone_2, store_info
  - (b) migration **0011** `"Public can read site control settings"`: `key IN ('site_operations','site_content','site_navigation','shipping_rules')`, plus `GRANT SELECT … TO anon, authenticated`
  - (c) migration **0012** `"Public can read page image settings"`: `key = 'site_images'`
- Orders, order_items, retreat_bookings, payments, payment_plans, profiles, carts and leads are locked down: owner or admin only, by migrations 0002–0004. Writes go through edge functions using the service role. **None of these were exported.**
- Live state: only the 5 keys in (a) have rows. All 0011/0012 keys are absent.

## Page image controls (migration 0012 / `site_images`)
- `src/lib/page-image-catalog.ts` defines `PAGE_IMAGE_SLOTS`. Each slot has: id `Scope.name`, scope, page, section, label, defaultSrc, alt, and optional defaultFit, defaultX, defaultY.
- There are 41 slots across Home, Shared (logos, seals), Shop, Wholesale, Retreats, Webinars, Consultations, The Answer, Business card and School. The full list with asset names is in assets-src.md.
- `<PageImage imageScope="X" src={default}>` looks up the slot by scope and default src.
- If `store_settings['site_images']` holds a published choice `{url, alt, fit, x, y}`, PageImage renders that URL with object-fit and object-position = `x% y%`. If the override fails to load, it falls back to the default.
- An admin ImageLibrary / StoredPageImages editor writes the key.
- **Live: no `site_images` row, so the bundled defaults are shown everywhere.** A rebuild can model this as a CMS "image slot" per section.

## Image URL patterns
- Product images: `https://mcwthjcpcajhvhwpuvvs.supabase.co/storage/v1/object/public/product-images/products/<slug>-main.webp`, plus `-alt-1.webp`, `-alt-2.webp`, …
  - Supplement-facts labels: `product-images/labels/<name>-isolated.webp`.
  - Exceptions: timestamped names (`detox-bundle-0-1772593170531.webp`, `queenly-tea-bundle-0-1772592840669.webp`), one png (`kingly-tea-bundle-main.png`), and legacy names that do not match the slug (`dewormer-main.webp` = Gut Balance, `fertility-main.webp` = Feminine Balance, `virility-main.webp` = Male Balance, `blood-detox-main.webp` = Herbal Detox, `fey-duvan-syrup-main.webp` = Anamu Syrup).
  - The authoritative values are `products.image_url` / `images` in data/products.json.
- Retreat gallery: `…/storage/v1/object/public/retreat-images/<uuid>.webp` (data/retreat_gallery.json).
- Review photos: `review-images` bucket (owner-bound uploads, migration 0005).
- Lovable CDN assets: `https://mountkailashslu.com/__l5e/assets-v1/<uuid>/<file>`. Used by `retreat_types.image_url` for 3 event types and by og-default (data/asset-urls.json).
- Webinars: `https://img.youtube.com/vi/<youtube_video_id>/maxresdefault.jpg` (stored in thumbnail_url).
- Retreat videos: Streamable / TikTok / YouTube. See data/retreat_videos.json and pages/retreats.md for the thumbnail rules.
- Review avatars: DiceBear `notionists` SVG seeded by user_name. These are generated.

## Row types (copied from src/integrations/supabase/types.ts — public/catalog tables only)
The full file has 69 tables and views. Customer, order, payment, lead, admin and WCE tables are omitted on purpose.

### products
```ts
Row: {
          additional_images: string[] | null
          badge: string | null
          category_id: string | null
          contraindications: string | null
          created_at: string | null
          description: string | null
          display_order: number | null
          dosage_instructions: string | null
          expires_at: string | null
          id: string
          image_url: string | null
          ingredients: string | null
          is_active: boolean | null
          is_digital: boolean
          is_featured: boolean | null
          label_image_url: string | null
          low_stock_threshold: number
          name: string
          original_price_usd: number | null
          original_price_xcd: number | null
          pharmaceutical_info: string | null
          price_usd: number
          price_xcd: number
          product_type: string
          promotion_badge: string | null
          promotion_text: string | null
          secondary_category_id: string | null
          short_description: string | null
          size_info: string | null
          slug: string
          stock_quantity: number
          stock_status: string | null
          track_inventory: boolean
          traditional_use: string | null
          updated_at: string | null
          woo_product_id: number | null
}
```

### product_categories
```ts
Row: {
          created_at: string | null
          description: string | null
          display_order: number | null
          id: string
          name: string
          slug: string
}
```

### product_conditions
```ts
Row: {
          created_at: string
          description: string | null
          display_order: number
          id: string
          name: string
          slug: string
}
```

### product_condition_assignments
```ts
Row: {
          condition_id: string
          created_at: string
          id: string
          product_id: string
}
```

### product_variants
```ts
Row: {
          created_at: string
          discount_percent: number
          id: string
          is_default: boolean
          price_usd: number
          price_xcd: number
          product_id: string
          size_label: string
          size_oz: number
          stock_status: string
}
```

### bundle_items
```ts
Row: {
          bundle_id: string
          created_at: string | null
          id: string
          product_id: string
          quantity: number | null
}
```

### reviews
```ts
Row: {
          content: string
          created_at: string
          helpful_count: number
          id: string
          images: Json | null
          is_verified_purchase: boolean
          product_id: string
          rating: number
          status: string
          title: string
          user_email: string
          user_name: string
}
```

### reviews_public
```ts
Row: {
          content: string | null
          created_at: string | null
          helpful_count: number | null
          id: string | null
          images: Json | null
          is_verified_purchase: boolean | null
          product_id: string | null
          rating: number | null
          status: string | null
          title: string | null
          user_name: string | null
}
```

### testimonials
```ts
Row: {
          audience: string
          author_name: string
          author_title: string | null
          condition_addressed: string | null
          created_at: string
          display_order: number
          id: string
          is_featured: boolean
          quote: string
          results: string | null
}
```

### retreat_types
```ts
Row: {
          additional_images: string[]
          base_price_usd: number
          created_at: string
          description: string | null
          id: string
          image_url: string | null
          includes: Json | null
          is_active: boolean
          max_capacity: number
          max_nights: number
          min_nights: number
          name: string
          price_type: string
          slug: string
          type: string
          updated_at: string
}
```

### retreat_dates
```ts
Row: {
          created_at: string
          description: string | null
          end_date: string
          id: string
          is_published: boolean
          price_override_usd: number | null
          promo_label: string | null
          retreat_type_id: string
          spots_booked: number
          spots_total: number
          start_date: string
          updated_at: string
}
```

### retreat_gallery
```ts
Row: {
          category: string
          created_at: string
          custom_category_label: string | null
          description: string | null
          display_order: number
          id: string
          image_url: string
          is_featured: boolean
          title: string | null
}
```

### retreat_videos
```ts
Row: {
          category: string
          created_at: string
          description: string | null
          display_order: number
          id: string
          is_featured: boolean
          thumbnail_url: string | null
          title: string | null
          video_url: string
}
```

### solo_pricing_tiers
```ts
Row: {
          created_at: string
          discount_percent: number
          id: string
          max_nights: number
          min_nights: number
          nightly_rate_usd: number
}
```

### consultation_services
```ts
Row: {
          admin_note: string | null
          buffer_after_minutes: number
          buffer_before_minutes: number
          created_at: string
          description: string | null
          display_order: number
          duration_display_label: string | null
          duration_minutes: number
          icon: string | null
          id: string
          image_url: string | null
          is_active: boolean
          long_description: string | null
          max_advance_days: number
          max_per_day: number | null
          min_notice_hours: number
          mode: string
          name: string
          practitioner_id: string | null
          price_needs_confirmation: boolean
          price_usd: number
          price_xcd: number
          product_id: string | null
          requires_payment: boolean
          slug: string
          updated_at: string
}
```

### consultation_practitioners
```ts
Row: {
          bio: string | null
          created_at: string
          display_order: number
          id: string
          is_active: boolean
          name: string
          photo_url: string | null
          timezone: string
          title: string | null
          updated_at: string
          zoom_user_email: string | null
}
```

### consultation_practitioners_public
```ts
Row: {
          bio: string | null
          display_order: number | null
          id: string | null
          is_active: boolean | null
          name: string | null
          photo_url: string | null
          timezone: string | null
          title: string | null
}
```

### consultation_availability
```ts
Row: {
          created_at: string
          day_of_week: number
          end_time: string
          id: string
          is_active: boolean
          practitioner_id: string
          start_time: string
          updated_at: string
}
```

### consultation_availability_overrides
```ts
Row: {
          created_at: string
          date: string
          end_time: string | null
          id: string
          is_available: boolean
          practitioner_id: string
          reason: string | null
          start_time: string | null
          updated_at: string
}
```

### articles
```ts
Row: {
          author: string
          body_markdown: string
          cover_image: string | null
          created_at: string
          excerpt: string | null
          id: string
          is_published: boolean
          meta_description: string | null
          published_date: string | null
          slug: string
          title: string
          updated_at: string
          updated_date: string | null
}
```

### webinar_videos
```ts
Row: {
          category: string
          created_at: string
          description: string | null
          display_order: number
          id: string
          is_featured: boolean
          published_at: string | null
          thumbnail_url: string | null
          title: string | null
          youtube_video_id: string
}
```

### shipping_rates
```ts
Row: {
          base_rate_usd: number
          countries: string[] | null
          created_at: string | null
          estimated_days: string | null
          id: string
          is_active: boolean | null
          per_item_rate_usd: number | null
          region: string
}
```

### delivery_zones
```ts
Row: {
          areas: string[]
          created_at: string | null
          delivery_time: string | null
          fee_usd: number
          fee_xcd: number
          id: string
          is_active: boolean | null
          name: string
          same_day_available: boolean | null
          same_day_cutoff: string | null
}
```

### store_settings
```ts
Row: {
          id: string
          key: string
          updated_at: string | null
          value: Json
}
```
