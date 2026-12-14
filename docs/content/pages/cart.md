# /cart — Shopping Bag

Source: `src/pages/Cart.tsx`. It uses `useCart`, `useStore`, StoreFooter and WhatsAppFloat.

## Purpose
Review the bag, change quantities, and go to checkout or order via WhatsApp. It also restores abandoned carts from recovery-email links (`/cart?recover=<cartId>`).

## SEO
No SEOHead/Helmet, so the page inherits the index.html defaults (see global.md SEO table).

## States and copy
- **Loading / restoring**: H1 "Shopping Bag", then "Restoring your saved bag…" or "Loading your cart...".
- **Empty**: leaf icon, H1 "Your Bag is Empty" (Cormorant Garamond), subline "Your healing journey starts here", button "Continue Shopping" (→ /shop, forest bg / cream text). StoreFooter follows.
- **Filled**, in order:
  1. Link "← Back to Shop".
  2. Breadcrumb "Home / Shop / Your Bag".
  3. H1 "Shopping Bag ({n} item|items)".
  4. Left (2/3): a row per item.
     - 128–144px image (object-contain), name (Cormorant 20px, links to the product), "{unit price} each", size_info, short_description (2-line clamp).
     - Qty stepper (−/+) and a red "Remove" with a trash icon.
     - Line total: primary + secondary currency (right on desktop, below on mobile).
  5. Right (1/3, sticky): **Order Summary**.
     - "Subtotal" {primary}; "Shipping" "Calculated at checkout".
     - If isLocalVisitor: green "Local delivery available from EC$15".
     - "Total" {primary} / {secondary}.
     - Button "Proceed to Checkout →" (→ /checkout, forest, 52px).
     - "🔒 Secure Checkout" micro-text.
     - Green #25D366 button "Order via WhatsApp" → `https://wa.me/{whatsapp}?text=Hi, I'm ready to checkout but have a question about my order.`
     - "🌿 100% Natural · 🇱🇨 Made in St. Lucia".
     - Link "Continue Shopping".
  6. StoreFooter, WhatsAppFloat.

## Data / behaviour
- The cart lives in `useCart()` (see global.md): localStorage for guests, `cart_items` table for signed-in users. Products are joined from `products`.
- `updateQuantity({productId, quantity})`; quantity 0 removes the item. `removeFromCart(productId)`.
- Recovery:
  - `GET {SUPABASE_URL}/functions/v1/capture-abandoned-cart?cartId=<id>` with apikey + Bearer publishable key. The response is `{cart:{items:[{product_id, quantity}]}}`; each item is re-added through addToCart.
  - Success toast: "Welcome back" / "We've restored the items you left behind."
  - Failure toast: "We couldn't restore that bag" / "The saved cart may have expired. Browse the shop to start again."
  - The `recover` param is then removed from the URL.
- Subtotals use price_usd/price_xcd × qty. formatPriceBoth picks primary/secondary from the selected currency (global.md).

## Placeholder flags
- "Local delivery available from EC$15" disagrees with checkout, which charges a flat 30 XCD local fee (see checkout.md).
