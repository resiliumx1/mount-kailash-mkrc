# /account/orders: My Orders (and /account/orders/:orderNumber)

**Purpose:** A paginated order history for a signed-in user, plus an order detail page. This is an older UI than the CustomerPortal on /account.

- **Source:** src/pages/MyOrders.tsx and src/pages/MyOrderDetail.tsx
- **Footer:** StoreFooter
- **Indexing:** noindex
- **Auth:** if the user is not signed in, the page redirects to `/login` with `state.from` set so the user returns afterwards.

## /account/orders

**SEO**
- title: "My Orders | Mount Kailash"
- description: "View your order history."

**Data.** A direct table query, protected by RLS (the user can read only their own orders):
```
orders.select('id, order_number, created_at, total_usd, total_xcd, currency_used, status, payment_status, order_items(id)', {count:'exact'})
  .eq('user_id', user.id).order('created_at', {ascending:false}).range(page*10, page*10+9)
```

**Layout and copy**
- Link: "← Back to Account"
- H1: "My Orders"
- Line under the heading: "Signed in as {email}"
- Button: "Sign Out", which signs the user out and navigates to /
- Empty state:
  - Package icon
  - Heading "No orders yet"
  - Text "When you place your first order, it will show up here."
  - Button "Start Shopping"
- Each order card shows:
  - The order number (monospace)
  - A status badge: pending (amber), processing (blue), shipped (indigo), delivered (green) or cancelled (red)
  - A payment badge, "payment: {status}": pending, paid, failed or refunded
  - "{Month D, YYYY} · {n} item(s)"
  - The amount, in the visitor's currency setting ("EC$" or "$")
  - Button: "View Details ›", linking to /account/orders/{order_number}
- Pagination: "Previous" · "Page x of y" · "Next"

## /account/orders/:orderNumber

**SEO**
- title: "Order {number} | Mount Kailash"
- description: "Order details"
- noindex

**Data**
- `orders.select('*').eq('order_number', n).eq('user_id', uid).maybeSingle()`
- `order_items.select('id, product_id, product_name, quantity, price_usd, price_xcd').eq('order_id', id)`
- `products.select('id, image_url').in('id', productIds)`

**Not found state**
- Heading: "Order not found"
- Text: "We couldn't find an order with that number on your account."
- Button: "Back to My Orders"

**Layout and copy**
- Link: "← Back to My Orders"
- Eyebrow: "Order Number". H1: the order number (monospace)
- Line: "Placed on {Month D, YYYY, h:mm}"
- Card "Order Status":
  - A capitalised status badge
  - A 4-step timeline with icons: "Order placed" → "Processing" → "Shipped" → "Delivered"
  - If the order is cancelled, the timeline is replaced by "This order was cancelled."
  - When a tracking number exists: "Tracking: {number} ({carrier})"
- Card "Items":
  - Each line has a 64px thumbnail, the name, "Qty: n", the line total and "{unit} each"
  - Totals: Subtotal / Shipping / Total {currency}
- Card "Delivery": name, address lines, city, state, postcode, country, phone
- Card "Payment": the method (capitalised), "Status: {payment_status}" and the transaction id (monospace)
- Amounts use the currency the order was placed in (currency_used): EC$ or $.
