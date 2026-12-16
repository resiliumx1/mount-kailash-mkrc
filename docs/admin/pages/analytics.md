# /admin/analytics — Analytics (closest thing to a dashboard)

File: `src/pages/AdminAnalytics.tsx` (React Query + Recharts).

## Purpose
Store performance overview: KPIs vs previous period, revenue trend, product/category sales, customers, geography, reviews, slow movers, AI-chat analytics, demand alerts.

## Data (read-only)
- `orders` (`id, created_at, total_usd, email, city, country, user_id`) current period + previous period.
- `order_items` (`product_id, product_name, quantity, price_usd, order_id`) for current orders.
- `products` (`id, name, slug, stock_status, category_id, product_type`, active only) + count.
- `product_categories` (`id, name`).
- `reviews` (`id, rating, user_name, title, content, created_at, product_id, status`).
- `chat_analytics_events` (`event_type` session_start|product_click|whatsapp_handoff|symptom_query, `symptom`, `product_name`, `created_at`).

## Controls
Header H1 "Analytics" + "Performance overview for your store"; range select: Last 7 days / **Last 30 days** (default) / Last 90 days / All time. No export, no custom dates, no channel/location filter.

## Sections (top to bottom)
1. KPI cards (6) with % change vs previous equal period: Products (change always 0), Orders, Revenue, Avg Order, Customers (unique emails), Reviews (all-time count; change = period vs prev).
2. Revenue Over Time (area chart by day).
3. Top Products by Revenue (horizontal bar, top 10, tooltip units sold) | Sales by Category (donut).
4. New vs Returning Customers (stacked weekly bars — "returning" only within the period) | Orders by Geography (top 10 countries).
5. Average Rating Trend (line) | Recent Reviews (5 latest, "View All →" link to /admin/reviews).
6. Slow Movers — No Orders in Period (table: Product, Type, Stock Status, **Promote** = opens public product page). Max 15.
7. AI Chat Analytics: tiles Sessions (All Time), Sessions (Period), Chat→Shop Rate, WhatsApp Handoffs; bar chart Top Symptoms / Conditions Asked.
8. Review Intelligence: Average Rating (approved only), Rating Distribution (1–5★), Review Velocity (12 weeks).
9. Revenue by Product Category (big donut — duplicates section 3).
10. Inventory & Demand Alerts table: Status badge (High Demand / 0 Sales, No Orders, Most Reviewed), Product, Type, Chat Recs, Reviews, **Promote**. Max 20.
Empty states: italic one-liners per chart ("Orders will appear here once your store receives its first purchase.", etc.).

## Known issues / oddities
- **Revenue counts every order row**: unpaid, cancelled, refunded and test orders are all included (no filter on `payment_status`, `is_test`, refunds). Figures are overstated.
- No traffic/visitor/conversion data despite nav description ("Revenue, traffic and conversion").
- Duplicate category charts (section 3 donut and section 9 donut).
- "Products" KPI shows a fake 0% change.
- "Promote" button only opens the shop page.
- Hard-coded chart colours/tooltips (white tooltip, dark text, cream tiles) — poor in dark mode.
- No consultations, retreats, payment plans, wholesale or abandoned-cart revenue in the overview; no outstanding balances; no finance view.
- Not the landing page (admin lands on Orders); there is no real dashboard with to-dos.
- Duplicate page title.
