# /admin/shipping — Shipping & Delivery

Files: `src/pages/AdminShipping.tsx`, `site-controls/{SettingEditor,ContentManager,EditorFields}.tsx`, `supabase/functions/_shared/shipping-pricing.ts` (DEFAULT_SHIPPING).

## Purpose
Configure checkout shipping: global rules, international rate regions, local (Saint Lucia) delivery zones.

## Data
- `store_settings` key `shipping_rules` = {enabled, free_shipping_min_usd, local_fallback_xcd, international_fallback_usd} (money 0–10000).
- `shipping_rates`: `id, region, countries (text[] of ISO-2), base_rate_usd, per_item_rate_usd, estimated_days, is_active`.
- `delivery_zones`: `id, name, areas (text[]), fee_xcd, fee_usd (auto = xcd/2.7), delivery_time, same_day_available, same_day_cutoff, is_active`.

## Layout (no H1; layout header supplies title)
1. **Delivery rules** (SettingEditor toolbar: Unsaved/Saved, View page -> /checkout, Discard, Save changes). Help text: flat rates remain until editable rates enabled; international = base + per extra item; zero threshold disables free delivery. Fields: Use editable rates at checkout (switch), Free delivery minimum (USD), Unmatched local area fee (XCD), Unmatched international fee (USD).
2. Tabs **International shipping** | **Local delivery** — each a ContentManager:
   - List view: Search box, **Add new**; rows show title (region / zone name), subtitle (estimate), price line ("US$30.00 base · US$0.00 / extra item" or "EC$30.00 · areas"), Active/Inactive badge, **Edit**, delete (confirm "This removes the record from the site").
   - Edit view (replaces list): **Back** (confirm discard if dirty), "Editing"/"New record", **Save**.
     - International fields: Region name, Country codes (comma-separated ISO-2; blank = rest of world), Base rate (USD), Each extra item (USD), Delivery estimate, Active.
     - Local fields: Zone name, Areas (comma separated, ≥1), Delivery fee (XCD), Delivery estimate, Same-day delivery (switch), Same-day cutoff (time, Saint Lucia), Active.
   - Empty: "No records yet."

## Known issues / oddities
- The master switch "Use editable rates at checkout" means the tables may be ignored — confusing state; no indicator on the tabs.
- No weight-based rates, no carrier integration, no Jamaica local zones (only one local currency XCD), no pickup option.
- Rows sorted by `display_order` that these tables don't edit.
- Hard-coded 2.7 XCD/USD rate.
