/**
 * Admin preview store. Every action changes local React state only: nothing is sent to Supabase,
 * the payment gateways or any email/SMS service. Each change adds an entry to the activity log
 * and shows the "Saved in preview" toast.
 */
import { createContext, useCallback, useContext, useMemo, useReducer, useRef, useState, type ReactNode } from "react";
import * as S from "@shared/admin/sample";
import webinarsSnap from "@shared/data/webinar_videos.json";
import testimonialsSnap from "@shared/data/testimonials.json";
import articlesSnap from "@shared/data/articles.json";
import shippingSnap from "@shared/data/shipping_rates.json";
import zonesSnap from "@shared/data/delivery_zones.json";
import type { Webinar, Testimonial } from "@shared/lib/types";

export const ME = "You (preview)";
export const PREVIEW_TOAST = "Saved in preview (not sent to the live shop)";

/* ---------- extended record types ---------- */
export type OrderX = S.Order & { stage: number; packed: boolean[]; refunds: { at: string; amountUsd: number; reason: string }[]; manualPaymentRef: string | null };
export type InvX = S.InventoryRow & { visible: boolean; name: string; slug: string; categoryId: string | null; secondaryId: string | null; priceUsd: number; priceXcd: number; originalUsd: number | null; shortDesc: string; seoTitle: string; seoDesc: string; alts: Record<string, string>; promoText: string | null };
export type Coupon = { id: string; code: string; kind: "percent" | "fixed"; value: number; minOrderUsd: number; limitTotal: number | null; limitPerCustomer: number | null; startsAt: string | null; endsAt: string | null; redemptions: number; active: boolean; scope: string };
export type ContentItem = { id: string; kind: "Page" | "Article"; title: string; path: string; status: "draft" | "scheduled" | "published"; scheduledFor: string | null; updatedAt: string; versions: { at: string; by: string; note: string }[] };
export type TestimonialX = Testimonial & { permission: boolean; visible: boolean };
export type StaffX = { id: string; name: string; email: string; role: string; areas: string; twoFactor: boolean; lastActive: string | null; invited: boolean };
export type AuditX = { at: string; who: string; what: string; area: string };
export type HomeSection = { id: string; name: string; visible: boolean };
export type RetreatDateX = (typeof S.retreatDates)[number] & { promo_label?: string | null };
export type Settings = { inbox: string; phoneUs: string; phoneLc: string; whatsapp: string; address: string; pickupFree: boolean; localFeeXcd: number; intlFeeUsd: number; announcement: string };
export type Zone = { id: string; name: string; areas: string[]; fee_usd: number; fee_xcd: number; delivery_time: string; is_active: boolean; same_day_available: boolean };
export type Rate = { id: string; region: string; countries: string[]; base_rate_usd: number; per_item_rate_usd: number; estimated_days: string; is_active: boolean };

const stageOf = (o: S.Order) => {
  if (o.fulfilment === "cancelled") return -1;
  if (o.fulfilment === "delivered" || o.fulfilment === "collected") return 5;
  if (o.fulfilment === "dispatched" || o.fulfilment === "ready_for_pickup") return 4;
  if (o.fulfilment === "packing") return 2;
  return o.payment === "paid" || o.payment === "partially_refunded" ? 1 : 0;
};
const areaOf = (what: string) =>
  /order|dispatch|pack/i.test(what) ? "Orders" : /quote|lead|wholesale/i.test(what) ? "Wholesale" : /plan|payment|refund/i.test(what) ? "Finance"
  : /consultation|booking|retreat/i.test(what) ? "Bookings" : /review/i.test(what) ? "Website" : /stock/i.test(what) ? "Inventory" : "Other";

function initial() {
  const clone = <T,>(x: T): T => JSON.parse(JSON.stringify(x));
  const orders: OrderX[] = clone(S.orders).map((o) => ({ ...o, stage: stageOf(o), packed: o.items.map(() => stageOf(o) >= 3), refunds: o.refundedUsd ? [{ at: o.createdAt, amountUsd: o.refundedUsd, reason: o.payment === "refunded" ? "Order cancelled" : "Item out of stock" }] : [], manualPaymentRef: null }));
  const inventory: InvX[] = S.inventory.map((r) => {
    const p = r.product as S.InventoryRow["product"] & { is_active?: boolean | null };
    return {
      ...clone(r), product: r.product, visible: p.is_active !== false, name: p.name, slug: p.slug, categoryId: p.category_id, secondaryId: p.secondary_category_id,
      priceUsd: Number(p.price_usd ?? 0), priceXcd: Number(p.price_xcd ?? Number(p.price_usd ?? 0) * 2.7), originalUsd: p.original_price_usd ?? null,
      shortDesc: (p.short_description ?? "").replace(/<[^>]+>/g, " ").trim(), seoTitle: `${p.name} | Mount Kailash`, seoDesc: "",
      alts: {}, promoText: p.promotion_badge || p.promotion_text ? [p.promotion_badge, p.promotion_text].filter(Boolean).join(" · ") : null,
    };
  });
  const coupons: Coupon[] = [
    { id: "cp1", code: "WELCOME10", kind: "percent", value: 10, minOrderUsd: 0, limitTotal: null, limitPerCustomer: 1, startsAt: "2026-01-01", endsAt: null, redemptions: 41, active: true, scope: "Whole shop" },
    { id: "cp2", code: "ANSWER15", kind: "percent", value: 15, minOrderUsd: 50, limitTotal: 200, limitPerCustomer: 1, startsAt: "2026-11-01", endsAt: "2026-12-31", redemptions: 23, active: true, scope: "The Answer only" },
    { id: "cp3", code: "RETREAT100", kind: "fixed", value: 100, minOrderUsd: 1000, limitTotal: 20, limitPerCustomer: 1, startsAt: "2026-09-01", endsAt: "2027-03-31", redemptions: 4, active: true, scope: "Retreat bookings" },
    { id: "cp4", code: "SUMMER20", kind: "percent", value: 20, minOrderUsd: 0, limitTotal: 100, limitPerCustomer: 1, startsAt: "2026-06-01", endsAt: "2026-08-31", redemptions: 100, active: false, scope: "Whole shop" },
    { id: "cp5", code: "STAFFFAMILY", kind: "percent", value: 25, minOrderUsd: 0, limitTotal: null, limitPerCustomer: null, startsAt: null, endsAt: null, redemptions: 9, active: true, scope: "Whole shop" },
  ];
  const article = (articlesSnap as unknown as { id: string; title: string; slug: string; is_published: boolean | null; updated_at: string }[]).map<ContentItem>((a) => ({
    id: a.id, kind: "Article", title: a.title, path: `/learn/${a.slug}`, status: a.is_published ? "published" : "draft", scheduledFor: null, updatedAt: a.updated_at,
    versions: [{ at: a.updated_at, by: "Sample staff B", note: "Edited body text" }],
  }));
  const PAGES: [string, string][] = [["Home", "/"], ["Shop", "/shop"], ["The Answer", "/the-answer"], ["Retreats", "/retreats"], ["Consultations", "/consultations"], ["School", "/school"], ["Wholesale", "/wholesale"], ["Webinars", "/webinars"], ["Privacy policy", "/privacy-policy"], ["Terms and conditions", "/terms-and-conditions"]];
  const pages: ContentItem[] = [
    ...PAGES.map<ContentItem>(([title, path], i) => ({
      id: `pg_${i}`, kind: "Page", title, path, status: "published", scheduledFor: null, updatedAt: new Date(S.TODAY.getTime() - (i + 2) * 86400000 * 3).toISOString(),
      versions: [
        { at: new Date(S.TODAY.getTime() - (i + 2) * 86400000 * 3).toISOString(), by: "Priest Kailash (sample login)", note: "Published" },
        { at: new Date(S.TODAY.getTime() - (i + 9) * 86400000 * 3).toISOString(), by: "Sample staff B", note: "First draft" },
      ],
    })),
    { id: "pg_new1", kind: "Article", title: "Sea moss: what the research says (sample draft)", path: "/learn/sea-moss-research", status: "draft", scheduledFor: null, updatedAt: S.TODAY.toISOString(), versions: [{ at: S.TODAY.toISOString(), by: "Sample staff B", note: "Draft started" }] },
    { id: "pg_new2", kind: "Article", title: "Preparing for your first retreat (sample)", path: "/learn/first-retreat", status: "scheduled", scheduledFor: "2027-01-06", updatedAt: S.TODAY.toISOString(), versions: [{ at: S.TODAY.toISOString(), by: "Goddess Itopia (sample login)", note: "Scheduled for 6 January" }] },
    ...article,
  ];
  const testimonials: TestimonialX[] = (testimonialsSnap as unknown as Testimonial[]).map((t, i) => ({ ...t, permission: i % 3 !== 2, visible: true }));
  const staff: StaffX[] = S.staff.map((s, i) => ({ ...s, id: `st_${i}`, email: `staff${i + 1}@example.com`, invited: false }));
  const audit: AuditX[] = S.auditLog.map((a) => ({ ...a, area: areaOf(a.what) }));
  const homeSections: HomeSection[] = ["Hero: Nature's answers", "Shop by need (colour labels)", "The Answer feature", "Retreats", "Consultations", "School", "Testimonials", "Wholesale strip"].map((name, i) => ({ id: `hs_${i}`, name, visible: true }));
  const settings: Settings = { inbox: "info@mountkailashslu.com", phoneUs: "+1 (305) 942-9407", phoneLc: "+1 (758) 285-5195", whatsapp: "+1 (758) 285-5195", address: "Marc, Castries, St. Lucia, West Indies", pickupFree: true, localFeeXcd: 30, intlFeeUsd: 30, announcement: "" };
  return {
    orders, inventory, coupons,
    carts: clone(S.abandonedCarts), leads: clone(S.leads), plans: clone(S.paymentPlans), alerts: clone(S.paymentAlerts),
    bookings: clone(S.bookings), students: clone(S.students), reviews: clone(S.reviews),
    webinars: clone(webinarsSnap as unknown as Webinar[]), pages, testimonials, homeSections, staff, audit,
    retreatTypes: clone(S.retreatTypes), retreatDates: clone(S.retreatDates) as RetreatDateX[],
    settings, zones: clone(zonesSnap as unknown as Zone[]), rates: clone(shippingSnap as unknown as Rate[]),
    customers: clone(S.customers),
  };
}
export type Data = ReturnType<typeof initial>;
type Action = { key: keyof Data; fn: (v: never) => unknown; log?: { what: string; area?: string } };

function reducer(state: Data, a: Action): Data {
  const next = { ...state, [a.key]: (a.fn as (v: unknown) => unknown)(state[a.key]) } as Data;
  if (a.log) next.audit = [{ at: new Date().toISOString(), who: ME, what: a.log.what, area: a.log.area ?? areaOf(a.log.what) }, ...next.audit];
  return next;
}

type Toast = { id: number; msg: string; detail?: string };
type Ctx = {
  data: Data;
  /** Change one collection in local state. `log` adds an activity entry; toast defaults to the preview notice. */
  act: <K extends keyof Data>(key: K, fn: (v: Data[K]) => Data[K], opts?: { log?: string; area?: string; toast?: string | false; detail?: string }) => void;
  notify: (msg: string, detail?: string) => void;
  toast: Toast | null;
  dismiss: () => void;
  showTest: boolean;
  setShowTest: (v: boolean) => void;
};
const C = createContext<Ctx | null>(null);

export function AdminStore({ children }: { children: ReactNode }) {
  const [data, dispatch] = useReducer(reducer, undefined, initial);
  const [toast, setToast] = useState<Toast | null>(null);
  const [showTest, setShowTest] = useState(false);
  const timer = useRef<number>();
  const notify = useCallback((msg: string, detail?: string) => {
    setToast({ id: Date.now(), msg, detail });
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setToast(null), 4200);
  }, []);
  const act = useCallback<Ctx["act"]>((key, fn, opts = {}) => {
    dispatch({ key, fn: fn as (v: never) => unknown, log: opts.log ? { what: opts.log, area: opts.area } : undefined });
    if (opts.toast !== false) notify(opts.toast ?? PREVIEW_TOAST, opts.detail ?? opts.log);
  }, [notify]);
  const value = useMemo(() => ({ data, act, notify, toast, dismiss: () => setToast(null), showTest, setShowTest }), [data, act, notify, toast, showTest]);
  return <C.Provider value={value}>{children}</C.Provider>;
}
export function useAdmin() {
  const v = useContext(C);
  if (!v) throw new Error("useAdmin outside AdminStore");
  return v;
}
/** Replace one record (matched by id) inside a collection. */
export const patch = <T extends { id: string }>(id: string, p: Partial<T> | ((x: T) => Partial<T>)) => (xs: T[]) =>
  xs.map((x) => (x.id === id ? { ...x, ...(typeof p === "function" ? p(x) : p) } : x));
