/**
 * Admin preview store. Everything starts from the shared sample data and only ever changes
 * local React state. No Supabase reads or writes, no edge functions.
 */
import { createContext, useCallback, useContext, useMemo, useReducer, useRef, useState, type ReactNode } from "react";
import {
  orders as sOrders, inventory, paymentPlans, paymentAlerts, abandonedCarts, leads as sLeads, bookings as sBookings,
  students as sStudents, reviews as sReviews, staff as sStaff, auditLog, retreatTypes as sRetreatTypes, retreatDates as sRetreatDates,
  type Order, type InventoryRow, type PaymentPlan, type PaymentAlert, type AbandonedCart, type Lead, type Booking, type Student, type AdminReview, type Customer,
  customers, TODAY,
} from "@shared/admin/sample";
import webinarsSnap from "@shared/data/webinar_videos.json";
import articlesSnap from "@shared/data/articles.json";
import testimonialsSnap from "@shared/data/testimonials.json";
import ratesSnap from "@shared/data/shipping_rates.json";
import zonesSnap from "@shared/data/delivery_zones.json";
import type { RetreatType, Testimonial } from "@shared/lib/types";
import { coupons as sCoupons, homepageSections, sitePages, type Coupon } from "./data";

// ---------- record types ----------
export type AOrder = Order & { stage: number; shipped: boolean[]; partial: boolean };
export type AProduct = InventoryRow & {
  visible: boolean; priceUsd: number; priceXcd: number; name: string; shortDescription: string;
  categoryId: string | null; secondaryCategoryId: string | null; productType: string;
  seoTitle: string; seoDescription: string; alt: string; images: string[];
};
export type ABooking = Booking & { videoLink: "ready" | "missing" | "n/a"; arrival: string | null };
export type Webinar = { id: string; youtube_video_id: string; title: string; published_at: string; category: string; is_featured: boolean };
export type Article = { id: string; title: string; slug: string; status: "Draft" | "Scheduled" | "Published"; when: string | null; updated: string; author: string; versions: { at: string; by: string; note: string }[] };
export type ATestimonial = Testimonial & { permission: boolean; visible: boolean };
export type StaffMember = { name: string; email: string; role: string; areas: string; twoFactor: boolean; lastActive: string | null; invited?: boolean };
export type AuditEntry = { at: string; who: string; what: string; area: string };
export type Rate = { id: string; region: string; countries: string[]; base_rate_usd: number; per_item_rate_usd: number; estimated_days: string; is_active: boolean };
export type Zone = { id: string; name: string; areas: string[]; fee_xcd: number; delivery_time: string; is_active: boolean };
export type Settings = { inbox: string; phone: string; whatsapp: string; whatsappName: string; pickupNote: string; localXcd: number; intlUsd: number; rates: Rate[]; zones: Zone[] };
export type Section = { id: string; label: string; visible: boolean };

export type State = {
  orders: AOrder[]; products: AProduct[]; coupons: Coupon[]; carts: AbandonedCart[]; leads: Lead[];
  plans: PaymentPlan[]; alerts: PaymentAlert[]; bookings: ABooking[]; students: Student[]; reviews: AdminReview[];
  webinars: Webinar[]; articles: Article[]; pages: Article[]; testimonials: ATestimonial[]; sections: Section[];
  staff: StaffMember[]; audit: AuditEntry[]; retreatTypes: RetreatType[]; retreatDates: typeof sRetreatDates;
  settings: Settings; customers: Customer[]; alts: Record<string, string>;
};

export const stageOf = (o: Order) =>
  o.fulfilment === "cancelled" ? 0 : o.payment === "pending" || o.payment === "failed" ? 1 : o.fulfilment === "unfulfilled" ? 2
  : o.fulfilment === "packing" ? 3 : o.fulfilment === "ready_for_pickup" || o.fulfilment === "dispatched" ? 5 : 6;

const areaOf = (t: string) =>
  /order|dispatch|pack|refund/i.test(t) ? "Orders" : /stock|inventory|transfer/i.test(t) ? "Inventory" : /product/i.test(t) ? "Products"
  : /plan|payment|alert|invoice/i.test(t) ? "Finance" : /quote|lead|wholesale/i.test(t) ? "Wholesale" : /consult|retreat|booking|session|student|certificate|school/i.test(t) ? "Bookings"
  : /review|article|page|testimonial|webinar|media|alt text|homepage|shipping|setting/i.test(t) ? "Website" : /staff|role|invite|two-step/i.test(t) ? "Administration" : "Other";

function init(): State {
  const vid = (i: number): "missing" | "ready" => (i % 3 === 0 ? "missing" : "ready");
  return {
    orders: sOrders.map((o) => ({ ...o, items: o.items.map((x) => ({ ...x })), timeline: [...o.timeline], stage: stageOf(o), shipped: o.items.map(() => stageOf(o) >= 5), partial: false })),
    products: inventory.map((r) => ({
      ...r, visible: Boolean((r.product as { is_active?: boolean }).is_active ?? true),
      priceUsd: Number(r.product.price_usd ?? 0), priceXcd: Number(r.product.price_xcd ?? Number(r.product.price_usd ?? 0) * 2.7),
      name: r.product.name, shortDescription: r.product.short_description ?? "", categoryId: r.product.category_id, secondaryCategoryId: r.product.secondary_category_id,
      productType: r.product.product_type ?? "other", seoTitle: `${r.product.name} | Mount Kailash`, seoDescription: (r.product.short_description ?? "").slice(0, 155),
      alt: r.product.name, images: [r.product.image_url, ...(r.product.additional_images ?? [])].filter(Boolean) as string[],
    })),
    coupons: sCoupons.map((c) => ({ ...c })),
    carts: abandonedCarts.map((c) => ({ ...c })),
    leads: sLeads.map((l) => ({ ...l, quotes: [...l.quotes] })),
    plans: paymentPlans.map((p) => ({ ...p, payments: [...p.payments] })),
    alerts: paymentAlerts.map((a) => ({ ...a, history: [...a.history] })),
    bookings: sBookings.map((b, i) => ({
      ...b, videoLink: b.mode === "Online" && (b.status === "confirmed" || b.status === "pending_payment") ? vid(i) : "n/a",
      arrival: b.kind === "Retreat" ? (i % 2 ? "Flight details not received yet" : "Arrives UVF 14:20, transfer booked (sample)") : null,
    })),
    students: sStudents.map((s) => ({ ...s })),
    reviews: sReviews.map((r) => ({ ...r })),
    webinars: (webinarsSnap as Webinar[]).map((w) => ({ id: w.id, youtube_video_id: w.youtube_video_id, title: w.title, published_at: w.published_at, category: w.category, is_featured: w.is_featured })),
    articles: (articlesSnap as { id: string; title: string; slug: string; is_published: boolean; updated_at: string; author: string }[]).map((a) => ({
      id: a.id, title: a.title, slug: a.slug, status: a.is_published ? "Published" : "Draft", when: null, updated: a.updated_at, author: a.author,
      versions: [{ at: a.updated_at, by: "Imported from the current site", note: "First version" }],
    })),
    pages: sitePages.map((p) => ({ ...p, versions: [...p.versions] })),
    testimonials: (testimonialsSnap as Testimonial[]).map((t) => ({ ...t, permission: false, visible: Boolean(t.is_featured) })),
    sections: homepageSections.map((s) => ({ ...s })),
    staff: sStaff.map((s, i) => ({ ...s, email: `staff${i + 1}@example.com` })),
    audit: auditLog.map((a) => ({ ...a, area: areaOf(a.what) })),
    retreatTypes: sRetreatTypes.map((r) => ({ ...r, includes: [...(r.includes ?? [])] })),
    retreatDates: sRetreatDates.map((d) => ({ ...d })),
    settings: {
      inbox: "hello@mountkailashslu.com", phone: "+1 758 285 5195", whatsapp: "+1 758 285 5195", whatsappName: "Goddess Itopia Archer (sales)",
      pickupNote: "Collect in person in Saint Lucia, by appointment.", localXcd: 30, intlUsd: 30,
      rates: (ratesSnap as Rate[]).map((r) => ({ id: r.id, region: r.region, countries: r.countries, base_rate_usd: r.base_rate_usd, per_item_rate_usd: r.per_item_rate_usd, estimated_days: r.estimated_days, is_active: r.is_active })),
      zones: (zonesSnap as Zone[]).map((z) => ({ id: z.id, name: z.name, areas: z.areas, fee_xcd: z.fee_xcd, delivery_time: z.delivery_time, is_active: z.is_active })),
    },
    customers,
    alts: {},
  };
}

type Action = { type: "set"; key: keyof State; fn: (v: never) => unknown; log?: string };
function reducer(s: State, a: Action): State {
  const next = { ...s, [a.key]: a.fn(s[a.key] as never) } as State;
  if (a.log) next.audit = [{ at: new Date().toISOString(), who: "You (preview)", what: a.log, area: areaOf(a.log) }, ...next.audit];
  return next;
}

type Toast = { id: number; text: string; body?: string };
type Ctx = {
  s: State;
  /** Update one slice. `log` adds a line to the activity log; a toast confirms the preview save. */
  set: <K extends keyof State>(key: K, fn: (v: State[K]) => State[K], log?: string, toast?: string | false) => void;
  toast: (text: string, body?: string) => void;
};
const AdminCtx = createContext<Ctx | null>(null);
export const PREVIEW_SAVED = "Saved in preview (not sent to the live shop)";

export function AdminProvider({ children }: { children: ReactNode }) {
  const [s, dispatch] = useReducer(reducer, undefined, init);
  const [toasts, setToasts] = useState<Toast[]>([]);
  const n = useRef(0);
  const toast = useCallback((text: string, body?: string) => {
    const id = ++n.current;
    setToasts((x) => [...x.slice(-2), { id, text, body }]);
    setTimeout(() => setToasts((x) => x.filter((t) => t.id !== id)), 4200);
  }, []);
  const set = useCallback<Ctx["set"]>((key, fn, log, t) => {
    dispatch({ type: "set", key, fn: fn as never, log });
    if (t !== false) toast(t ?? PREVIEW_SAVED, log);
  }, [toast]);
  const value = useMemo(() => ({ s, set, toast }), [s, set, toast]);
  return (
    <AdminCtx.Provider value={value}>
      {children}
      <div aria-live="polite" className="pointer-events-none fixed bottom-4 right-4 z-[90] flex w-[min(380px,calc(100vw-32px))] flex-col gap-2 no-print">
        {toasts.map((t) => (
          <div key={t.id} role="status" className="fadein pointer-events-auto rounded-xl border border-line2 bg-[#1b231c] px-4 py-3 shadow-[0_16px_40px_-16px_rgba(0,0,0,.9)]">
            <p className="m-0 text-[14px] text-cream">{t.text}</p>
            {t.body && <p className="m-0 mt-0.5 text-[13px] text-ash">{t.body}</p>}
          </div>
        ))}
      </div>
    </AdminCtx.Provider>
  );
}
export function useAdmin() {
  const c = useContext(AdminCtx);
  if (!c) throw new Error("useAdmin outside AdminProvider");
  return c;
}

// ---------- shared derived helpers (live, from state) ----------
export const custName = (s: State, id: string) => s.customers.find((c) => c.id === id)?.name ?? "Unknown";
export const isPaid = (o: Order) => o.payment === "paid" || o.payment === "partially_refunded";
export const daysUntil = (iso: string) => Math.ceil((new Date(iso).getTime() - TODAY.getTime()) / 86400000);
export const lowStock = (p: AProduct) => p.kind === "Physical" && p.tracked && p.stLucia <= p.lowAt;
export const expiringSoon = (p: AProduct) => p.kind === "Physical" && !!p.expiry && daysUntil(p.expiry) <= 90;
export const needsAttention = (p: AProduct) => p.kind === "Physical" && (!p.tracked || lowStock(p) || expiringSoon(p));

/** The dashboard list, recomputed from live state so it shrinks as staff work through it. */
export function liveTasks(s: State) {
  const real = s.orders.filter((o) => !o.isTest);
  const list = [
    { id: "pack", area: "Orders", title: "Paid orders to pack", count: real.filter((o) => o.payment === "paid" && (o.fulfilment === "unfulfilled" || o.fulfilment === "packing")).length, unit: ["paid order is", "paid orders are"], tail: "waiting to be packed or dispatched", to: "/admin/orders?view=to-pack", urgency: "Now" },
    { id: "alerts", area: "Finance", title: "Payment alerts to check", count: s.alerts.filter((a) => a.status !== "resolved").length, unit: ["payment alert is", "payment alerts are"], tail: "open: money may have been taken without an order", to: "/admin/payment-alerts", urgency: "Now" },
    { id: "pickup", area: "Orders", title: "Waiting for pickup", count: real.filter((o) => o.fulfilment === "ready_for_pickup").length, unit: ["order is", "orders are"], tail: "ready in Saint Lucia and not yet collected", to: "/admin/orders?view=pickup", urgency: "Today" },
    { id: "overdue", area: "Finance", title: "Overdue instalments", count: s.plans.filter((p) => !p.isTest && p.status === "overdue").length, unit: ["payment plan is", "payment plans are"], tail: "past their due date", to: "/admin/payment-plans?status=overdue", urgency: "Today" },
    { id: "leads", area: "Wholesale", title: "Wholesale leads without an owner", count: s.leads.filter((l) => !l.owner).length, unit: ["new lead has", "new leads have"], tail: "nobody assigned to reply", to: "/admin/wholesale?view=unassigned", urgency: "Today" },
    { id: "stock", area: "Inventory", title: "Low, expiring or untracked stock", count: s.products.filter(needsAttention).length, unit: ["product needs", "products need"], tail: "a stock check (low, expiring within 90 days, or tracking off)", to: "/admin/inventory?view=attention", urgency: "This week" },
    { id: "reviews", area: "Website", title: "Reviews waiting for moderation", count: s.reviews.filter((r) => r.status === "pending").length, unit: ["review is", "reviews are"], tail: "waiting, including flagged spam and health claims", to: "/admin/reviews?status=pending", urgency: "This week" },
    { id: "followups", area: "Consultations", title: "Consultation follow-ups to book", count: s.bookings.filter((b) => b.followUpDue).length, unit: ["client needs", "clients need"], tail: "a follow-up session booked", to: "/admin/consultations?view=follow-ups", urgency: "This week" },
    { id: "deposits", area: "Retreats", title: "Retreat deposits not yet paid", count: s.bookings.filter((b) => b.kind === "Retreat" && b.status === "pending_payment").length, unit: ["retreat place is", "retreat places are"], tail: "held without a deposit", to: "/admin/retreats?view=unpaid", urgency: "This week" },
    { id: "applications", area: "School", title: "School applications to review", count: s.students.filter((x) => x.status === "applied").length, unit: ["application is", "applications are"], tail: "waiting for a decision", to: "/admin/school?status=applied", urgency: "This week" },
    { id: "carts", area: "Commerce", title: "Recoverable carts", count: s.carts.filter((c) => c.status === "open" && s.customers.find((x) => x.id === c.customerId)?.consent.email).length, unit: ["cart belongs", "carts belong"], tail: "to customers who agreed to reminders", to: "/admin/abandoned-carts?status=open", urgency: "This week" },
  ];
  return list.filter((t) => t.count > 0).map((t) => ({ ...t, sentence: `${t.count} ${t.count === 1 ? t.unit[0] : t.unit[1]} ${t.tail}.` }));
}
