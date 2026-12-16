# /admin/coupons — Discount Codes

File: `src/pages/AdminCoupons.tsx` (uses `responsive.tsx` MobileTable/StackedCard).

## Purpose
Create percentage / fixed USD discount codes used at checkout; activate/deactivate; delete.

## Data
`coupons` (all, newest first): `id, code, description, discount_type (percent|fixed), discount_value, min_order_usd, max_uses, used_count, starts_at, expires_at, is_active, created_at`. No edge functions.

## Layout
- H1 "Discount Codes" + "Percentage or fixed-amount codes customers can apply at checkout." Button **New code**.
- Table (desktop): Code (monospace + copy button + description) | Discount ("10% off" / "$5.00 off") | Rules (Min order $X, Max N uses, Expires date, or "No restrictions") | Used ("used_count / max_uses") | Active (switch, writes `is_active`; "expired" badge if past expiry) | delete icon.
- Mobile: stacked cards with same info.
- Loading "Loading…"; empty "No discount codes yet."
- No search, filter, sort, stats, or pagination.

## Create discount code dialog (insert)
- Code (auto-uppercased, required, unique — duplicate error shown as "That code already exists"), placeholder WELCOME10.
- Description (internal).
- Type: Percentage off / Fixed amount (USD).
- Value (required > 0; percent ≤ 100).
- Minimum order (USD), Max uses (optional), Expires (date, optional).
- Cancel / Create.

## Delete
Confirm "Delete “CODE”? Customers will no longer be able to use this code. Past orders that used it are unaffected." -> hard delete.

## Known issues / oddities
- **No edit** — a typo requires delete + recreate. `starts_at` exists in DB but cannot be set.
- Nav description promises "referral codes" — none exist.
- No per-product/category scoping, no one-per-customer limit, no redemption history (which orders used it), no revenue attributed.
- Duplicate page title.
