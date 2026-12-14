# /order-confirmation/:orderNumber — Order confirmation

Source: `src/pages/OrderConfirmation.tsx`.

## Purpose
The thank-you page after a successful checkout. It also offers ebook downloads for digital products.

## SEO
None (index.html defaults). Should be noindex.

## Copy (centered card)
- Check-circle icon. H1 **Thank you for your order**.
- "Your payment was received and your order is now being prepared."
- Box: label "ORDER NUMBER", value `{orderNumber}` in monospace (or "—").
- Ebook block, shown when `?o=<orderId>` is present and the ebook check returns items:
  - Title "Your ebook is ready to download".
  - One button per ebook: "⬇ Download {title} (PDF)".
  - Note: "We've also emailed you this download link."
- Status line:
  - loading → "Loading order…";
  - order readable (owner/admin by RLS) → "A confirmation email is on its way to **{email}**.";
  - guest (RLS hides the order) → "✉ Keep this order number — you can look up your order anytime from the customer portal."
- Buttons: "Continue Shopping" (outline → /shop) and "View My Orders" (→ /account).
- Footer text: "Questions? Contact us at info@mountkailashslu.com" (mailto).
- StoreFooter.

## Data
```ts
supabase.from("orders").select("order_number, customer_name, email, total_usd, total_xcd, currency_used").eq("order_number", orderNumber).maybeSingle()
// RLS: only the owner (auth) or an admin gets a row; guests get null.
GET {SUPABASE_URL}/functions/v1/ebook-download?order={orderId}&check=1 → {ebooks:[{product_id,title}]}
download link: {SUPABASE_URL}/functions/v1/ebook-download?order={orderId}&product={product_id}
```
The digital product is `the-new-herbal-manual-ebook` (is_digital true).

## Flags
- The contact email info@mountkailashslu.com is inconsistent with the store email.
