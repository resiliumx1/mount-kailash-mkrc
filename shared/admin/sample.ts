/**
 * Admin preview data.
 *
 * Catalogue, categories, reviews, retreats, consultation services, webinars, articles,
 * testimonials and shipping come from the real snapshots (shared/data). Everything that
 * would hold customer or payment details (orders, customers, plans, carts, leads, bookings,
 * alerts, staff) is GENERATED SAMPLE DATA with invented names and example.com emails.
 * Nothing here is read from, or written to, the live database.
 */
import productsSnap from "../data/products.json";
import categoriesSnap from "../data/product_categories.json";
import reviewsSnap from "../data/reviews.json";
import retreatTypesSnap from "../data/retreat_types.json";
import retreatDatesSnap from "../data/retreat_dates.json";
import servicesSnap from "../data/consultation_services.json";
import type { Product, Category, RetreatType, ConsultationService } from "../lib/types";

// ---------- deterministic random ----------
let seed = 20261216;
const rnd = () => ((seed = (seed * 1664525 + 1013904223) % 4294967296) / 4294967296);
const pick = <T,>(a: readonly T[]) => a[Math.floor(rnd() * a.length)];
const int = (lo: number, hi: number) => lo + Math.floor(rnd() * (hi - lo + 1));
const round2 = (n: number) => Math.round(n * 100) / 100;
/** "Today" for the preview, fixed so every direction shows the same numbers. */
export const TODAY = new Date("2026-12-16T15:00:00Z");
/** A time d days ago during Saint Lucia business hours (8:00 to 19:59 local, UTC-4). */
const daysAgo = (d: number, h = int(8, 19)) => {
  const t = new Date(TODAY.getTime() - d * 86400000);
  t.setUTCHours(h + 4, int(0, 59), 0, 0);
  return (t > TODAY ? new Date(t.getTime() - 86400000) : t).toISOString();
};
const daysAhead = (d: number) => new Date(TODAY.getTime() + d * 86400000).toISOString();

// ---------- catalogue (real) ----------
export const products = (productsSnap as unknown as (Product & Record<string, unknown>)[]).slice()
  .sort((a, b) => (a.display_order ?? 999) - (b.display_order ?? 999));
export const categories = categoriesSnap as unknown as Category[];
export const retreatTypes = retreatTypesSnap as unknown as RetreatType[];
export const consultServices = servicesSnap as unknown as ConsultationService[];
export const catName = (id: string | null | undefined) => categories.find((c) => c.id === id)?.name ?? "Uncategorised";

/** Inventory view of each real product. SKU, supplier, batch, cost are SAMPLE fields the live schema does not have yet. */
export type InventoryRow = {
  product: Product; sku: string; kind: "Physical" | "Digital" | "Event";
  tracked: boolean; stLucia: number; jamaica: number; lowAt: number;
  supplier: string; batch: string; expiry: string | null; costUsd: number; marginPct: number;
  issues: string[];
};
const SUPPLIERS = ["Own harvest, Soufrière", "Own harvest, Marc", "Bottle supplier (sample)", "Local farmer co-op (sample)"];
export const inventory: InventoryRow[] = products.map((p, i) => {
  const x = p as Record<string, unknown>;
  const kind = p.is_digital ? "Digital" : "Physical";
  const tracked = Boolean(x.track_inventory);
  const price = Number(p.price_usd ?? 0);
  const cost = round2(price * (0.22 + rnd() * 0.18));
  const issues: string[] = [];
  if (kind === "Physical" && !tracked) issues.push("Stock tracking off");
  if (!p.category_id) issues.push("No category");
  else if (p.category_id === p.secondary_category_id) issues.push("Same primary and secondary category");
  if (p.promotion_badge || p.promotion_text) issues.push("Old promotion text stored");
  const sl = tracked ? Number(x.stock_quantity ?? 0) : int(0, 60);
  return {
    product: p, sku: `MK-${(p.product_type ?? "item").slice(0, 3).toUpperCase()}-${String(i + 101).padStart(4, "0")}`,
    kind, tracked, stLucia: sl, jamaica: kind === "Digital" ? 0 : int(0, 25), lowAt: Number(x.low_stock_threshold ?? 5) || 5,
    supplier: kind === "Digital" ? "Digital" : pick(SUPPLIERS), batch: kind === "Digital" ? "" : `B26-${int(10, 52)}`,
    expiry: kind === "Digital" ? null : daysAhead(int(40, 700)).slice(0, 10),
    costUsd: kind === "Digital" ? 0 : cost, marginPct: price ? Math.round(((price - (kind === "Digital" ? 0 : cost)) / price) * 100) : 0,
    issues,
  };
});

// ---------- people (invented) ----------
const FIRST = ["Amara", "Jalen", "Keisha", "Marcus", "Nia", "Andre", "Talia", "Desmond", "Simone", "Kofi", "Renée", "Tyrone", "Imani", "Curtis", "Leah", "Omari", "Petra", "Winston", "Zora", "Elijah", "Maya", "Rohan", "Celeste", "Dwayne"];
const LAST = ["Joseph", "Charles", "Baptiste", "Edwards", "Francis", "St. Rose", "Alexander", "Mathurin", "Augustin", "Henry", "Pierre", "Daniel", "Emmanuel", "Lewis", "Clarke", "Felix"];
const PLACES: [string, string][] = [["Castries", "LC"], ["Gros Islet", "LC"], ["Vieux Fort", "LC"], ["Soufrière", "LC"], ["Kingston", "JM"], ["Brooklyn, NY", "US"], ["Miami, FL", "US"], ["Atlanta, GA", "US"], ["Toronto, ON", "CA"], ["London", "GB"], ["Port of Spain", "TT"], ["Bridgetown", "BB"]];
export type Customer = { id: string; name: string; email: string; phone: string; city: string; country: string; since: string; tags: string[]; consent: { email: boolean; whatsapp: boolean } };
export const customers: Customer[] = Array.from({ length: 36 }, (_, i) => {
  const f = FIRST[i % FIRST.length], l = LAST[(i * 7) % LAST.length];
  const [city, country] = PLACES[(i * 5) % PLACES.length];
  return {
    id: `cus_${i + 1}`, name: `${f} ${l}`, email: `${f}.${l.replace(/[^a-z]/gi, "")}@example.com`.toLowerCase(),
    phone: country === "LC" ? `+1 758 555 ${String(1000 + i * 37).slice(-4)}` : `+1 555 01${String(10 + i).slice(-2)}`,
    city, country, since: daysAgo(int(20, 700)).slice(0, 10), tags: [], consent: { email: rnd() > 0.3, whatsapp: rnd() > 0.4 },
  };
});

// ---------- orders (sample) ----------
export type PaymentStatus = "paid" | "pending" | "failed" | "refunded" | "partially_refunded";
export type FulfilmentStatus = "unfulfilled" | "packing" | "ready_for_pickup" | "dispatched" | "delivered" | "collected" | "cancelled";
export type DeliveryType = "pickup" | "local" | "international";
export type Order = {
  id: string; number: string; customerId: string; createdAt: string;
  items: { productId: string; name: string; qty: number; unitUsd: number }[];
  subtotalUsd: number; shippingUsd: number; discountUsd: number; totalUsd: number; refundedUsd: number;
  payment: PaymentStatus; paymentMethod: "Card (Authorize.net)" | "PayPal" | "PowerTranz";
  fulfilment: FulfilmentStatus; delivery: DeliveryType; courier: string | null; tracking: string | null;
  isTest: boolean; notes: string;
  timeline: { at: string; text: string; by: string }[];
};
const physical = products.filter((p) => !p.is_digital && Number(p.price_usd) > 0);
export const orders: Order[] = Array.from({ length: 44 }, (_, i) => {
  const c = customers[(i * 3) % customers.length];
  const n = int(1, 3);
  const items = Array.from({ length: n }, () => { const p = pick(physical); return { productId: p.id, name: p.name, qty: int(1, 2), unitUsd: Number(p.price_usd) }; });
  const subtotal = round2(items.reduce((s, x) => s + x.qty * x.unitUsd, 0));
  const delivery: DeliveryType = c.country === "LC" ? (rnd() > 0.5 ? "pickup" : "local") : "international";
  const ship = delivery === "pickup" ? 0 : delivery === "local" ? 11.11 : 30;
  const discount = rnd() > 0.85 ? round2(subtotal * 0.1) : 0;
  const age = Math.floor(i * 1.4) + int(0, 1);
  const payment: PaymentStatus = i === 3 ? "failed" : i === 7 || i === 12 ? "pending" : i === 20 ? "refunded" : i === 26 ? "partially_refunded" : "paid";
  let fulfilment: FulfilmentStatus;
  if (payment === "failed") fulfilment = "cancelled";
  else if (payment === "pending") fulfilment = "unfulfilled";
  else if (payment === "refunded") fulfilment = "cancelled";
  else if (age <= 1) fulfilment = "unfulfilled";
  else if (age <= 3) fulfilment = delivery === "pickup" ? "ready_for_pickup" : "packing";
  else if (age <= 8) fulfilment = delivery === "pickup" ? "collected" : "dispatched";
  else fulfilment = delivery === "pickup" ? "collected" : "delivered";
  const total = round2(subtotal + ship - discount);
  const createdAt = daysAgo(age);
  const courier = delivery === "international" && ["dispatched", "delivered"].includes(fulfilment) ? pick(["DHL Express", "FedEx", "USPS via Miami"]) : delivery === "local" && ["dispatched", "delivered"].includes(fulfilment) ? "Island courier" : null;
  const timeline = [{ at: createdAt, text: "Order placed", by: "Website" }];
  if (payment === "paid" || payment.includes("refund")) timeline.push({ at: createdAt, text: "Payment captured", by: "Payment gateway" });
  if (["packing", "ready_for_pickup", "dispatched", "delivered", "collected"].includes(fulfilment)) timeline.push({ at: daysAgo(Math.max(age - 1, 0)), text: "Stock allocated, packing", by: "Sample staff" });
  if (["dispatched", "delivered"].includes(fulfilment)) timeline.push({ at: daysAgo(Math.max(age - 2, 0)), text: `Dispatched with ${courier}`, by: "Sample staff" });
  if (fulfilment === "delivered") timeline.push({ at: daysAgo(Math.max(age - 6, 0)), text: "Delivered", by: courier ?? "" });
  if (fulfilment === "collected") timeline.push({ at: daysAgo(Math.max(age - 3, 0)), text: "Collected in person", by: "Sample staff" });
  return {
    id: `ord_${i + 1}`, number: `MK-${String(26480 - i)}`, customerId: c.id, createdAt, items,
    subtotalUsd: subtotal, shippingUsd: ship, discountUsd: discount, totalUsd: total,
    refundedUsd: payment === "refunded" ? total : payment === "partially_refunded" ? round2(items[0].unitUsd) : 0,
    payment, paymentMethod: pick(["Card (Authorize.net)", "Card (Authorize.net)", "PayPal", "PowerTranz"] as const),
    fulfilment, delivery, courier, tracking: courier && courier !== "Island courier" ? `${courier.slice(0, 3).toUpperCase()}${int(10000000, 99999999)}` : null,
    isTest: i === 30 || i === 41, notes: "", timeline,
  };
});

// ---------- payment plans (sample) ----------
export type PlanStatus = "active" | "overdue" | "completed" | "cancelled" | "disputed";
export type PaymentPlan = {
  id: string; customerId: string; item: string; kind: "Retreat" | "School" | "Wholesale" | "Consultation package";
  totalUsd: number; paidUsd: number; nextDue: string | null; status: PlanStatus; isTest: boolean; autobill: boolean;
  payments: { at: string; amountUsd: number; method: string; status: "succeeded" | "failed" | "refunded" }[];
  remindersSent: number;
};
export const paymentPlans: PaymentPlan[] = Array.from({ length: 16 }, (_, i) => {
  const kind = (["Retreat", "School", "Wholesale", "Consultation package"] as const)[i % 4];
  const total = kind === "Retreat" ? 3000 : kind === "School" ? 7400 : kind === "Wholesale" ? int(8, 30) * 100 : 1200;
  const status: PlanStatus = i < 6 ? "active" : i < 9 ? "overdue" : i < 13 ? "completed" : i === 13 ? "cancelled" : i === 14 ? "disputed" : "active";
  const paid = status === "completed" ? total : status === "cancelled" ? round2(total * 0.25) : round2(total * (0.2 + rnd() * 0.6));
  const n = Math.max(1, Math.round(paid / (total / 4)));
  const payments = Array.from({ length: n }, (_, k) => ({ at: daysAgo(15 + (n - k) * 30).slice(0, 10), amountUsd: round2(paid / n), method: pick(["Card", "PayPal"]), status: "succeeded" as const }));
  if (status === "overdue") payments.push({ at: daysAgo(int(3, 40)).slice(0, 10), amountUsd: round2(total / 4), method: "Card", status: "failed" as never });
  return {
    id: `plan_${i + 1}`, customerId: customers[(i * 5 + 2) % customers.length].id,
    item: kind === "Retreat" ? pick(retreatTypes).name : kind === "School" ? "Herbal Physician programme" : kind === "Wholesale" ? "Wholesale order (sample)" : "Consultation, 5-session package",
    kind, totalUsd: total, paidUsd: paid,
    nextDue: status === "completed" || status === "cancelled" ? null : status === "overdue" ? daysAgo(int(5, 75)).slice(0, 10) : daysAhead(int(2, 30)).slice(0, 10),
    status, isTest: i === 15, autobill: rnd() > 0.5, payments, remindersSent: status === "overdue" ? int(1, 3) : 0,
  };
});
export const planBalance = (p: PaymentPlan) => round2(p.totalUsd - p.paidUsd);
/** Days overdue, bucketed for the ageing report. */
export function ageing(p: PaymentPlan): "current" | "1-30" | "31-60" | "61-90" | "90+" {
  if (p.status !== "overdue" || !p.nextDue) return "current";
  const d = Math.floor((TODAY.getTime() - new Date(p.nextDue).getTime()) / 86400000);
  return d <= 30 ? "1-30" : d <= 60 ? "31-60" : d <= 90 ? "61-90" : "90+";
}

// ---------- payment alerts (sample) ----------
export type PaymentAlert = {
  id: string; at: string; kind: "Captured, no order" | "Webhook failed" | "Payment declined" | "Email not sent";
  amountUsd: number | null; customerId: string; detail: string; status: "open" | "retrying" | "resolved";
  owner: string | null; history: { at: string; text: string; by: string }[];
};
export const paymentAlerts: PaymentAlert[] = [
  { kind: "Captured, no order", detail: "PayPal capture succeeded but the order was not created (sample).", amountUsd: 55, status: "open" },
  { kind: "Webhook failed", detail: "Authorize.net webhook returned 500, will retry (sample).", amountUsd: 112.5, status: "retrying" },
  { kind: "Payment declined", detail: "Card declined: insufficient funds (sample).", amountUsd: 89, status: "open" },
  { kind: "Email not sent", detail: "Order confirmation email bounced (sample).", amountUsd: null, status: "resolved" },
  { kind: "Payment declined", detail: "3-D Secure not completed (sample).", amountUsd: 300, status: "resolved" },
].map((a, i) => ({
  ...a, id: `alert_${i + 1}`, at: daysAgo(i * 2), customerId: customers[(i * 7 + 1) % customers.length].id,
  owner: a.status === "open" ? null : pick(["Sample staff A", "Sample staff B"]),
  history: [{ at: daysAgo(i * 2), text: "Alert raised", by: "System" }, ...(a.status !== "open" ? [{ at: daysAgo(Math.max(i * 2 - 1, 0)), text: a.status === "resolved" ? "Marked resolved after checking the gateway" : "Retry scheduled", by: "Sample staff A" }] : [])],
})) as PaymentAlert[];

// ---------- abandoned carts (sample) ----------
export type AbandonedCart = { id: string; customerId: string; at: string; items: { name: string; qty: number; unitUsd: number }[]; valueUsd: number; remindersSent: number; status: "open" | "reminded" | "recovered" | "lost"; recoveredOrder: string | null; matchedToPayment: boolean };
export const abandonedCarts: AbandonedCart[] = Array.from({ length: 20 }, (_, i) => {
  const items = Array.from({ length: int(1, 3) }, () => { const p = pick(physical); return { name: p.name, qty: 1, unitUsd: Number(p.price_usd) }; });
  const status = (["recovered", "reminded", "open", "lost", "recovered"] as const)[i % 5];
  return {
    id: `cart_${i + 1}`, customerId: customers[(i * 11 + 4) % customers.length].id, at: daysAgo(i + 1), items,
    valueUsd: round2(items.reduce((s, x) => s + x.unitUsd, 0)), remindersSent: status === "open" ? 0 : int(1, 2), status,
    recoveredOrder: status === "recovered" ? orders[i % orders.length].number : null, matchedToPayment: status === "recovered" ? i % 10 !== 0 : false,
  };
});

// ---------- wholesale leads (sample) ----------
export type Lead = { id: string; company: string; contact: string; email: string; type: string; needs: string; at: string; status: "new" | "contacted" | "quoted" | "won" | "lost"; owner: string | null; nextStep: string | null; quotes: { at: string; ref: string; amountUsd: number; status: "sent" | "accepted" | "expired" }[] };
const COMPANIES = ["Green Leaf Health Store (sample)", "Island Wellness Spa (sample)", "Roots & Remedies Pharmacy (sample)", "Ital Kitchen Co. (sample)", "Harmony Yoga Studio (sample)", "Caribbean Naturals Ltd (sample)", "Vital Herbs Distributors (sample)"];
export const leads: Lead[] = COMPANIES.map((company, i) => {
  const status = (["new", "new", "contacted", "quoted", "won", "lost", "quoted"] as const)[i];
  return {
    id: `lead_${i + 1}`, company, contact: `${FIRST[i + 4]} ${LAST[i + 2]}`, email: `buyer${i + 1}@example.com`,
    type: pick(["Retail store", "Spa", "Pharmacy", "Restaurant", "Distributor"]), needs: pick(["Tinctures, 50 units a month", "Raw herbs in bulk", "Teas for resale", "Private-label enquiry", "Catalogue and bulk prices"]),
    at: daysAgo(i * 4 + 1), status, owner: status === "new" ? null : pick(["Goddess Itopia (sales)", "Sample staff B"]),
    nextStep: status === "new" ? "Assign an owner and reply within 2 business days" : status === "quoted" ? "Follow up on quote" : status === "contacted" ? "Send catalogue and prices" : null,
    quotes: status === "quoted" || status === "won" ? [{ at: daysAgo(i * 3).slice(0, 10), ref: `Q-26${40 + i}`, amountUsd: int(6, 40) * 100, status: status === "won" ? "accepted" : "sent" }] : [],
  };
});

// ---------- bookings (sample) ----------
export type Booking = {
  id: string; kind: "Consultation" | "Retreat" | "School"; title: string; customerId: string;
  start: string; end: string; mode: "Online" | "In person"; status: "confirmed" | "pending_payment" | "cancelled" | "completed" | "no_show";
  amountUsd: number; depositUsd: number; paidUsd: number; guests: number; room: string | null; packageSession: string | null; followUpDue: string | null;
};
export const bookings: Booking[] = [];
for (let i = 0; i < 14; i++) {
  const s = consultServices[i % 2];
  // Sessions at 10:00 or 14:00 Saint Lucia time (UTC-4), every day or two.
  const day = new Date(TODAY.getTime() + Math.round((i - 6) * 1.5) * 86400000);
  const start = new Date(Date.UTC(day.getUTCFullYear(), day.getUTCMonth(), day.getUTCDate(), i % 2 ? 18 : 14));
  bookings.push({
    id: `bk_c${i + 1}`, kind: "Consultation", title: s?.name ?? "MKRC Consultation", customerId: customers[(i * 13 + 3) % customers.length].id,
    start: start.toISOString(), end: new Date(start.getTime() + 45 * 60000).toISOString(), mode: "Online",
    status: i < 5 ? "completed" : i === 5 ? "no_show" : i === 9 ? "pending_payment" : i === 12 ? "cancelled" : "confirmed",
    amountUsd: Number(s?.price_usd ?? 300), depositUsd: 0, paidUsd: i === 9 ? 0 : Number(s?.price_usd ?? 300), guests: 1, room: null,
    packageSession: i % 2 === 1 ? `Session ${(i % 5) + 1} of 5` : null, followUpDue: i < 5 ? daysAhead(int(3, 20)).slice(0, 10) : null,
  });
}
retreatTypes.filter((r) => r.is_active).slice(0, 3).forEach((r, i) => {
  for (let k = 0; k < 2; k++) {
    const start = new Date(TODAY.getTime() + (12 + i * 20 + k * 6) * 86400000);
    const nights = Number((r as { min_nights?: number }).min_nights ?? 7) || 7;
    const total = Number(r.base_price_usd ?? 0) * (r.price_type === "per_night" ? nights : 1);
    bookings.push({
      id: `bk_r${i}${k}`, kind: "Retreat", title: r.name, customerId: customers[(i * 4 + k * 9 + 6) % customers.length].id,
      start: start.toISOString(), end: new Date(start.getTime() + nights * 86400000).toISOString(), mode: "In person",
      status: k === 0 ? "confirmed" : "pending_payment", amountUsd: total, depositUsd: round2(total / 2), paidUsd: k === 0 ? round2(total / 2) : 0,
      guests: r.type === "group" ? int(1, 2) : 1, room: r.type === "solo" ? "Rainforest cabin (sample)" : "Shared lodge room (sample)", packageSession: null, followUpDue: null,
    });
  }
});
export const retreatDates = retreatDatesSnap as unknown as { id: string; retreat_type_id: string; start_date: string; end_date: string; spots_total: number; spots_booked: number; is_published: boolean }[];

// ---------- school (sample: no tables exist yet) ----------
export type Student = { id: string; customerId: string; cohort: string; status: "applied" | "accepted" | "enrolled" | "deferred" | "graduated"; paidUsd: number; feeUsd: number; attendancePct: number | null; modulesDone: number; modulesTotal: number; certificate: "not yet" | "eligible" | "issued" };
export const students: Student[] = Array.from({ length: 12 }, (_, i) => {
  const status = (["applied", "applied", "accepted", "enrolled", "enrolled", "enrolled", "enrolled", "deferred", "graduated", "graduated", "enrolled", "accepted"] as const)[i];
  return {
    id: `stu_${i + 1}`, customerId: customers[(i * 3 + 1) % customers.length].id, cohort: status === "graduated" ? "2025 cohort" : "Next cohort (date to confirm)", status,
    feeUsd: 7400, paidUsd: status === "graduated" ? 7400 : status === "enrolled" ? int(2, 6) * 1000 : status === "accepted" ? 500 : 0,
    attendancePct: status === "enrolled" ? int(62, 100) : status === "graduated" ? int(85, 100) : null,
    modulesDone: status === "graduated" ? 10 : status === "enrolled" ? int(1, 8) : 0, modulesTotal: 10,
    certificate: status === "graduated" ? "issued" : status === "enrolled" && i === 6 ? "eligible" : "not yet",
  };
});

// ---------- reviews (real text, public view) ----------
export type AdminReview = { id: string; productId: string; rating: number; title: string | null; content: string | null; author: string | null; at: string; status: "pending" | "approved" | "rejected"; flag: string | null };
export const reviews: AdminReview[] = (reviewsSnap as unknown as { id: string; product_id: string; rating: number; title: string | null; content: string | null; user_name: string | null; created_at: string }[]).map((r, i) => ({
  id: r.id, productId: r.product_id, rating: r.rating, title: r.title, content: r.content, author: r.user_name, at: r.created_at,
  status: i < 4 ? "pending" : "approved", flag: null,
}));
reviews.unshift(
  { id: "rv_spam", productId: products.find((p) => p.slug === "the-answer")?.id ?? "", rating: 5, title: "Contact Dr. Herbal for cure", content: "Unrelated advert with a phone number (sample of spam the filter catches).", author: "Spam sample", at: daysAgo(1), status: "pending", flag: "Looks like spam" },
  { id: "rv_claim", productId: products.find((p) => p.slug === "the-answer")?.id ?? "", rating: 5, title: "It cured my illness", content: "A customer says a product cured a disease (sample). Approve only after editing the claim with the customer's consent.", author: "Sample customer", at: daysAgo(2), status: "pending", flag: "Health claim" },
);

// ---------- staff and audit (sample) ----------
export const staff = [
  { name: "Priest Kailash (sample login)", role: "Owner", areas: "Everything", twoFactor: true, lastActive: daysAgo(0) },
  { name: "Goddess Itopia (sample login)", role: "Sales manager", areas: "Commerce, Customers, Wholesale", twoFactor: true, lastActive: daysAgo(0) },
  { name: "Sample staff A", role: "Fulfilment", areas: "Orders, Inventory", twoFactor: false, lastActive: daysAgo(1) },
  { name: "Sample staff B", role: "Bookings", areas: "Bookings, Consultations", twoFactor: true, lastActive: daysAgo(2) },
  { name: "Sample staff C", role: "Finance", areas: "Finance", twoFactor: false, lastActive: daysAgo(5) },
];
export const auditLog = [
  { at: daysAgo(0), who: "Sample staff A", what: "Marked order MK-26478 as dispatched (DHL Express)" },
  { at: daysAgo(0), who: "Goddess Itopia (sample login)", what: "Sent quote Q-2643 to Roots & Remedies Pharmacy (sample)" },
  { at: daysAgo(1), who: "Sample staff C", what: "Recorded US$750 payment on plan_3" },
  { at: daysAgo(1), who: "Sample staff B", what: "Rescheduled consultation for a returning client" },
  { at: daysAgo(2), who: "Priest Kailash (sample login)", what: "Approved 2 reviews, rejected 1 as spam" },
  { at: daysAgo(3), who: "Sample staff A", what: "Changed stock of Pure Green (St Lucia) from 14 to 32" },
];

// ---------- helpers ----------
export const customerById = (id: string) => customers.find((c) => c.id === id)!;
export const productById = (id: string) => products.find((p) => p.id === id);
export const ordersFor = (cid: string) => orders.filter((o) => o.customerId === cid);
export const usd = (n: number) => `US$${n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
export const xcd = (n: number) => `EC$${(n * 2.7).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
export const SAMPLE_NOTICE = "Preview with sample data. Names, orders and payments are invented; the catalogue is real. Nothing here changes the live shop.";
