/**
 * Admin information architecture and derived views, shared by all four directions so every
 * style has the same sections, the same numbers and the same rules.
 */
import {
  orders, paymentPlans, paymentAlerts, abandonedCarts, leads, bookings, inventory, reviews, students,
  customers, customerById, planBalance, TODAY, type Order,
} from "./sample";

/** The review's structure: Dashboard, Commerce, Finance, Bookings & Education, Customers, Website, Administration. */
export const adminNav = [
  { group: "Dashboard", items: [{ label: "Today", path: "/admin", hint: "What needs doing, then the numbers" }] },
  { group: "Commerce", items: [
    { label: "Orders", path: "/admin/orders", hint: "Payment and fulfilment, kept separate" },
    { label: "Products", path: "/admin/products", hint: "Searchable catalogue table" },
    { label: "Inventory", path: "/admin/inventory", hint: "Stock by location, batches, margins" },
    { label: "Discount codes", path: "/admin/discounts", hint: "Codes and limits" },
    { label: "Abandoned carts", path: "/admin/abandoned-carts", hint: "Recovery, with consent" },
    { label: "Wholesale", path: "/admin/wholesale", hint: "Leads, owners, quotes" },
  ] },
  { group: "Finance", items: [
    { label: "Payment plans", path: "/admin/payment-plans", hint: "By status, with ageing" },
    { label: "Payment alerts", path: "/admin/payment-alerts", hint: "Failures, retries, resolution" },
    { label: "Reports", path: "/admin/reports", hint: "Revenue that counts only paid orders" },
  ] },
  { group: "Bookings & Education", items: [
    { label: "Calendar", path: "/admin/calendar", hint: "Consultations and retreats together" },
    { label: "Consultations", path: "/admin/consultations", hint: "Sessions, packages, follow-ups" },
    { label: "Retreats", path: "/admin/retreats", hint: "Dates, capacity, rooms, deposits" },
    { label: "School", path: "/admin/school", hint: "Applications, enrolment, attendance, certificates" },
    { label: "Webinars", path: "/admin/webinars", hint: "Replays and categories" },
  ] },
  { group: "Customers", items: [{ label: "Customers", path: "/admin/customers", hint: "One record per person" }] },
  { group: "Website", items: [
    { label: "Pages and content", path: "/admin/content", hint: "Drafts, published, versions" },
    { label: "Media library", path: "/admin/media", hint: "All images in one place" },
    { label: "Reviews", path: "/admin/reviews", hint: "Moderation queue" },
    { label: "Shipping and settings", path: "/admin/settings", hint: "Rates, contact details" },
  ] },
  { group: "Administration", items: [
    { label: "Staff and roles", path: "/admin/staff", hint: "Accounts, roles, two-step sign-in" },
    { label: "Activity log", path: "/admin/activity", hint: "Who changed what" },
  ] },
] as const;
export const adminRoutes = adminNav.flatMap((g) => g.items.map((i) => i.path));

// ---------- statuses, labels and tones ----------
export const paymentLabel: Record<Order["payment"], string> = { paid: "Paid", pending: "Awaiting payment", failed: "Payment failed", refunded: "Refunded", partially_refunded: "Part refunded" };
export const fulfilmentLabel: Record<Order["fulfilment"], string> = { unfulfilled: "To pack", packing: "Packing", ready_for_pickup: "Ready for pickup", dispatched: "Dispatched", delivered: "Delivered", collected: "Collected", cancelled: "Cancelled" };
export type Tone = "neutral" | "good" | "warn" | "bad" | "info";
export const toneFor = (s: string): Tone =>
  /paid|delivered|collected|completed|resolved|won|approved|confirmed|issued|graduated|recovered/i.test(s) ? "good"
  : /fail|overdue|disputed|declined|lost|rejected|no_show|bad|out/i.test(s) ? "bad"
  : /pending|awaiting|to pack|open|new|retry|low|applied|reminded/i.test(s) ? "warn"
  : /dispatched|packing|ready|quoted|contacted|enrolled|accepted|active/i.test(s) ? "info" : "neutral";

/** Orders a customer pays for and that count. Test records never count. */
export const realOrders = orders.filter((o) => !o.isTest);
const inLastDays = (iso: string, d: number) => TODAY.getTime() - new Date(iso).getTime() <= d * 86400000;

export const kpis = (() => {
  const paid = realOrders.filter((o) => o.payment === "paid" || o.payment === "partially_refunded");
  const last30 = paid.filter((o) => inLastDays(o.createdAt, 30));
  const prev30 = paid.filter((o) => !inLastDays(o.createdAt, 30) && inLastDays(o.createdAt, 60));
  const net = (xs: Order[]) => xs.reduce((s, o) => s + o.totalUsd - o.refundedUsd, 0);
  const outstanding = paymentPlans.filter((p) => !p.isTest && (p.status === "active" || p.status === "overdue")).reduce((s, p) => s + planBalance(p), 0);
  return {
    revenue30: net(last30), revenuePrev30: net(prev30), orders30: last30.length,
    avgOrder: last30.length ? net(last30) / last30.length : 0,
    outstandingPlans: outstanding,
    upcomingBookings: bookings.filter((b) => new Date(b.start) > TODAY && b.status !== "cancelled").length,
    note: "Net of refunds. Unpaid, cancelled and test orders are excluded.",
  };
})();

/** Revenue per week for the last 8 weeks (paid, net of refunds). */
export const weeklyRevenue = Array.from({ length: 8 }, (_, k) => {
  const end = TODAY.getTime() - (7 - k) * 7 * 86400000, start = end - 7 * 86400000;
  const v = realOrders.filter((o) => (o.payment === "paid" || o.payment === "partially_refunded") && +new Date(o.createdAt) > start && +new Date(o.createdAt) <= end)
    .reduce((s, o) => s + o.totalUsd - o.refundedUsd, 0);
  return { label: new Date(end).toLocaleDateString("en-GB", { day: "numeric", month: "short" }), usd: Math.round(v * 100) / 100 };
});

/** The dashboard's first block: actionable issues, most urgent first. Each links to a filtered list. */
export type Task = { id: string; area: string; title: string; detail: string; count: number; to: string; urgency: "now" | "today" | "this week" };
export const tasks: Task[] = ([
  { id: "pack", area: "Orders", title: "Paid orders to pack", detail: "Paid and not yet packed or dispatched", count: realOrders.filter((o) => o.payment === "paid" && o.fulfilment === "unfulfilled").length, to: "/admin/orders?view=to-pack", urgency: "now" },
  { id: "alerts", area: "Finance", title: "Payment alerts to check", detail: "Money may have been taken without an order", count: paymentAlerts.filter((a) => a.status !== "resolved").length, to: "/admin/payment-alerts", urgency: "now" },
  { id: "pickup", area: "Orders", title: "Waiting for pickup", detail: "Ready in Saint Lucia, customer not yet collected", count: realOrders.filter((o) => o.fulfilment === "ready_for_pickup").length, to: "/admin/orders?view=pickup", urgency: "today" },
  { id: "overdue", area: "Finance", title: "Overdue instalments", detail: "Payment plans past their due date", count: paymentPlans.filter((p) => !p.isTest && p.status === "overdue").length, to: "/admin/payment-plans?status=overdue", urgency: "today" },
  { id: "leads", area: "Wholesale", title: "New wholesale leads without an owner", detail: "Assign someone and reply", count: leads.filter((l) => !l.owner).length, to: "/admin/wholesale?view=unassigned", urgency: "today" },
  { id: "stock", area: "Inventory", title: "Low or untracked stock", detail: "Physical products running low or with tracking off", count: inventory.filter((r) => r.kind === "Physical" && (!r.tracked || r.stLucia <= r.lowAt)).length, to: "/admin/inventory?view=attention", urgency: "this week" },
  { id: "reviews", area: "Website", title: "Reviews waiting for moderation", detail: "Includes flagged spam and health claims", count: reviews.filter((r) => r.status === "pending").length, to: "/admin/reviews?status=pending", urgency: "this week" },
  { id: "followups", area: "Consultations", title: "Consultation follow-ups to book", detail: "Completed sessions with a follow-up due", count: bookings.filter((b) => b.followUpDue).length, to: "/admin/consultations?view=follow-ups", urgency: "this week" },
  { id: "deposits", area: "Retreats", title: "Retreat deposits not yet paid", detail: "Booked places held without a deposit", count: bookings.filter((b) => b.kind === "Retreat" && b.status === "pending_payment").length, to: "/admin/retreats?view=unpaid", urgency: "this week" },
  { id: "applications", area: "School", title: "School applications to review", detail: "New applications before any payment", count: students.filter((s) => s.status === "applied").length, to: "/admin/school?status=applied", urgency: "this week" },
  { id: "carts", area: "Commerce", title: "Recoverable carts", detail: "Customers who agreed to reminders", count: abandonedCarts.filter((c) => c.status === "open" && customerById(c.customerId).consent.email).length, to: "/admin/abandoned-carts?status=open", urgency: "this week" },
] as Task[]).filter((t) => t.count > 0);

/** One customer record: purchases, balances, bookings, messages. Sensitive consultation notes are NOT here. */
export function customerRecord(id: string) {
  const c = customerById(id);
  const os = orders.filter((o) => o.customerId === id);
  const plans = paymentPlans.filter((p) => p.customerId === id);
  const bks = bookings.filter((b) => b.customerId === id);
  const carts = abandonedCarts.filter((x) => x.customerId === id);
  const school = students.filter((s) => s.customerId === id);
  const spent = os.filter((o) => o.payment === "paid" || o.payment === "partially_refunded").reduce((s, o) => s + o.totalUsd - o.refundedUsd, 0);
  const balance = plans.filter((p) => p.status !== "cancelled").reduce((s, p) => s + planBalance(p), 0);
  return { customer: c, orders: os, plans, bookings: bks, carts, school, spentUsd: spent, balanceUsd: balance };
}
export const customerList = customers.map((c) => customerRecord(c.id)).sort((a, b) => b.spentUsd - a.spentUsd);
