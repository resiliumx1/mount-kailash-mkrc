# /admin/powertranz-test — PowerTranz staging test (developer tool)

File: `src/pages/AdminPowertranzTest.tsx`. **Not in the sidebar** (URL only). `noindex` Helmet tag.

## Purpose
Run test card sales against the PowerTranz staging gateway (incl. 3-D Secure challenge) and view a run log. Developer/integration tool, not an operational screen.

## Data
- Edge fn `powertranz-sale` (sale; `action: complete` after 3DS).
- `powertranz_test_log` (limit 50): `id, order_id, card_brand, card_last4, approved, iso_response_code, response_message, transaction_identifier, created_at`.
- `public/ptz-3ds-done.html` posts the SpiToken back via `postMessage`.

## Layout
- H1 "PowerTranz staging test" + "Staging only. Card numbers and CVV are never stored — only brand and last 4."
- Quick buttons: Run Visa (approve) ••2222, Run Mastercard (approve) ••2222, Run Visa (decline test) ••0121.
- Form (prefilled test values): Card number, Exp MM, Exp YY, CVV, Cardholder, Amount (2.70), Currency (XCD), Address, City, Postal; **Run with form values**.
- 3-D Secure panel: iframe of bank challenge + Cancel.
- "Response from PowerTranz": masked merchant ID/lengths/endpoint line, raw JSON `<pre>`, **Copy response**.
- Log table: Time | Order | Card (brand •••• last4) | Result (Approved/Declined + message) | ISO | Transaction ID (copy).
- Empty row "No runs yet."

## Notes for redesign
- Should live under an Administration > Developer / Integrations area, hidden from day-to-day staff.
- Own `p-6 max-w-4xl` wrapper (double padding). Duplicate title concerns don't apply (layout shows "Admin" because the route isn't in nav-config).
