# /admin/payment-plans — Payment Plans

Files: `src/pages/AdminPaymentPlans.tsx`, `src/components/admin/PaymentPlanDetail.tsx`, `src/components/admin/responsive.tsx` (ScrollTabs, FilterSheet, MobileTable, StackedCard). Public payer page: `/pay/:planId` (`PaymentPlanPay.tsx`).

## Purpose
Create manual instalment plans for a customer + package (typically retreats), share a pay link (`https://www.mountkailashslu.com/pay/{id}`), view payments, refund, manage card auto-billing, edit, archive.

## Data
- `payment_plans` (all rows, newest first; realtime refresh on changes): `id, customer_name, customer_email, package_name, total_amount, amount_paid, balance_remaining, min_payment, status (active|paid|cancelled), notes, archived_at, archived_by, created_at`.
- `payments` (per plan): `amount, paypal_capture_id (used as generic txn id), status, type (payment|refund|void), card_last4, card_type, refunded_amount, parent_payment_id, reason, admin_note, created_at`.
- `plan_billing_schedules`: `amount, cadence, status, next_run_date, last_run_at, last_error`.
- `payment_plan_audit`: `action, changes (json), actor_id, actor_email, created_at` — written client-side on create/update/archive/restore.
- Edge functions: `admin-refund` (scope `plan_payment`), `plan-autobill` (actions `sync`, `cancel`).

## Header
H1 "Payment Plans" + subtitle "Create instalment plans, share payment links, review logs and issue refunds." (duplicate of layout title). Button **New Plan**.

## Filters
- Tabs: **Active** (archived_at null) | **Archived** (archived_at set).
- Search (client-side): customer name, email, package. On mobile inside a "Search" FilterSheet.
- No status filter, no sort, no date range, no stats.

## Table (desktop) / stacked cards (mobile)
Columns: Customer (name + email) | Package | Total | Paid | Remaining (bold) | Status pill (paid green, cancelled grey, else amber) | Actions (**View**, **Copy** link — hidden when archived). Row click opens detail.
Empty: "No payment plans yet." / "No archived plans." Loading: "Loading…".

## Create Payment Plan dialog (insert `payment_plans` + audit `plan_created`)
- Customer name (required), Customer email (type email, required), Package / item (required, placeholder "e.g. 7-Day Wellness Immersion"), Total amount USD (required > 0), Min payment (optional).
- Sets `balance_remaining = total`. On success the pay link is copied to clipboard; toast "Plan created — link copied". **No email is sent to the customer**; no due dates, no instalment schedule, no deposit, no link to an order/retreat booking/customer record.

## Detail dialog (max-w-3xl)
Title: customer name + status badge + "archived" badge; description "package · email".
Stat tiles: Total, Paid, Remaining, Refunded.
Warning banner: "Ledger mismatch: payments total $X but the plan shows $Y paid." and/or "N payment attempt(s) did not succeed."
Tabs:
1. **Payment log** — each payment: ±amount, type badge, non-succeeded status badge, "$X refunded" badge, date, `txn {id}`, card type ••last4, reason, note; **Refund** button on succeeded payments with refundable balance.
2. **Auto-billing** — schedules: "$amount cadence", status badge, next charge date, last synced, last_error; **Sync charges** (`plan-autobill` sync) and **Cancel auto-pay** (`plan-autobill` cancel). Empty: "No automatic payments set up. The customer can turn on recurring instalments from their payment link."
3. **Edit** — Customer name, email, Package, Total, Minimum payment, Internal notes; **Save changes** (recalculates balance; if balance ≤ 0 sets status paid) and **Delete plan** / **Restore plan** (confirm dialog; archive = set `archived_at`, `status=cancelled`, link disabled; restore sets `status=active`).
4. **History** — audit rows: action, date, actor email, raw JSON diff in a `<pre>`.

Refund payment dialog: amount (prefilled with refundable), Reason (required, ≥3 chars), Internal note. Text says money returns via Authorize.net; unsettled payments are voided. Calls `admin-refund` scope `plan_payment`.

## Known issues / oddities
- **Active tab mixes fully paid plans with plans still owing** (only archived vs not). No split for completed / active / overdue / cancelled / disputed.
- No due dates, instalment schedule, overdue detection, ageing, or reminders (only optional customer-set auto-billing).
- "Delete plan" actually archives and sets status cancelled; restoring sets status "active" even if the plan was fully paid.
- Edit tab tracks a `status` value but has no status control.
- Column `paypal_capture_id` holds Authorize.net/PowerTranz txn ids (naming legacy).
- History tab shows raw JSON to the admin.
- Audit rows are inserted from the browser (not tamper-proof) and only cover plan edits, not payments.
- Plans are not linked to customers, orders or retreat bookings; customer identity is free text.
- Duplicate page title.
