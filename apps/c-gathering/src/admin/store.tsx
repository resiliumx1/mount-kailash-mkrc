/**
 * Admin preview store. Everything starts from the shared sample data and only changes local
 * React state. No Supabase reads or writes happen anywhere in the admin.
 */
import { createContext, useCallback, useContext, useMemo, useReducer, useRef, useState, type ReactNode } from "react";
import {
  orders as sOrders, paymentPlans, paymentAlerts, abandonedCarts, leads as sLeads, bookings as sBookings, students as sStudents,
  reviews as sReviews, inventory as sInventory, staff as sStaff, auditLog as sAudit, retreatTypes as sRetreatTypes, retreatDates as sRetreatDates,
  TODAY,
  type Order, type PaymentPlan, type PaymentAlert, type AbandonedCart, type Lead, type Booking, type Student, type AdminReview, type InventoryRow,
} from "@shared/admin/sample";
import webinarsSnap from "@shared/data/webinar_videos.json";
import articlesSnap from "@shared/data/articles.json";
import testimonialsSnap from "@shared/data/testimonials.json";
import shippingSnap from "@shared/data/shipping_rates.json";
import zonesSnap from "@shared/data/delivery_zones.json";
import type { Webinar, Article, Testimonial, RetreatType } from "@shared/lib/types";
import { site } from "@shared/lib/site";

export type Coupon = { id: string; code: string; description: string; type: "percent" | "fixed"; value: number; minOrderUsd: number; maxUses: number | null; perCustomer: number | null; used: number; startsAt: string; endsAt: string | null; active: boolean; redemptions: { order: string; at: string; savedUsd: number }[] };
export type StaffMember = { name: string; role: string; areas: string; twoFactor: boolean; lastActive: string; email?: string; invited?: boolean };
export type AuditEntry = { at: string; who: string; what: string; area?: string };
export type ContentPage = { id: string; title: string; kind: "Page" | "Article" | "Homepage section"; status: "Draft" | "Scheduled" | "Published"; updated: string; scheduledFor?: string | null; versions: { at: string; by: string; note: string }[] };
export type ShippingRate = { id: string; region: string; countries: string[]; base_rate_usd: number; per_item_rate_usd: number; estimated_days: string; is_active: boolean };
export type Zone = { id: string; name: string; areas: string[]; fee_usd: number; fee_xcd: number; delivery_time: string; same_day_available: boolean; is_active: boolean };
export type Settings = { inbox: string; salesPhone: string; whatsapp: string; pickupFree: boolean; localXcd: number; internationalUsd: number; announcement: string };
export type WebinarRow = Webinar & { hidden?: boolean };
export type TestimonialRow = Testimonial & { permission: boolean; published: boolean };

const day = 86400000;
const ago = (d: number) => new Date(TODAY.getTime() - d * day).toISOString();
const ahead = (d: number) => new Date(TODAY.getTime() + d * day).toISOString();

const sampleCoupons: Coupon[] = [
  { id: "cp1", code: "WELCOME10", description: "10% off a first order (sample)", type: "percent", value: 10, minOrderUsd: 0, maxUses: null, perCustomer: 1, used: 38, startsAt: ago(200).slice(0, 10), endsAt: null, active: true, redemptions: [{ order: "MK-26471", at: ago(4), savedUsd: 6.5 }, { order: "MK-26462", at: ago(9), savedUsd: 11.2 }] },
  { id: "cp2", code: "RETREAT150", description: "US$150 off a retreat booked before March (sample)", type: "fixed", value: 150, minOrderUsd: 1000, maxUses: 20, perCustomer: 1, used: 4, startsAt: ago(30).slice(0, 10), endsAt: ahead(75).slice(0, 10), active: true, redemptions: [{ order: "Retreat booking (sample)", at: ago(6), savedUsd: 150 }] },
  { id: "cp3", code: "ANSWER5", description: "US$5 off The Answer (sample)", type: "fixed", value: 5, minOrderUsd: 30, maxUses: 100, perCustomer: null, used: 100, startsAt: ago(120).slice(0, 10), endsAt: ago(10).slice(0, 10), active: false, redemptions: [] },
  { id: "cp4", code: "WHOLESALE15", description: "15% for approved wholesale partners (sample)", type: "percent", value: 15, minOrderUsd: 250, maxUses: null, perCustomer: null, used: 12, startsAt: ago(90).slice(0, 10), endsAt: null, active: true, redemptions: [{ order: "MK-26455", at: ago(14), savedUsd: 48 }] },
];

const articles = articlesSnap as unknown as (Article & { is_published?: boolean; updated_date?: string })[];
const sampleContent: ContentPage[] = [
  ...articles.map((a) => ({ id: a.id, title: a.title, kind: "Article" as const, status: a.is_published ? "Published" as const : "Draft" as const, updated: a.updated_date ?? a.published_date ?? ago(30), versions: [{ at: a.updated_date ?? ago(30), by: "Sample staff B", note: "Published" }, { at: ago(60), by: "Sample staff B", note: "First draft" }] })),
  { id: "pg_home", title: "Homepage", kind: "Page", status: "Published", updated: ago(3), versions: [{ at: ago(3), by: "Priest Kailash (sample login)", note: "Changed featured products" }, { at: ago(20), by: "Sample staff B", note: "New retreat dates band" }] },
  { id: "pg_school", title: "Herbal Physician School", kind: "Page", status: "Published", updated: ago(8), versions: [{ at: ago(8), by: "Sample staff B", note: "Updated fees table" }] },
  { id: "pg_retreats", title: "Retreats", kind: "Page", status: "Draft", updated: ago(1), versions: [{ at: ago(1), by: "Sample staff B", note: "Draft: new venue wording (Soufrière)" }] },
  { id: "ar_draft", title: "How to take tinctures (sample draft)", kind: "Article", status: "Scheduled", updated: ago(2), scheduledFor: ahead(5).slice(0, 10), versions: [{ at: ago(2), by: "Goddess Itopia (sample login)", note: "Scheduled" }] },
  { id: "hs_hero", title: "Homepage: hero", kind: "Homepage section", status: "Published", updated: ago(3), versions: [{ at: ago(3), by: "Sample staff B", note: "New photograph" }] },
  { id: "hs_pillars", title: "Homepage: four pillars", kind: "Homepage section", status: "Published", updated: ago(40), versions: [{ at: ago(40), by: "Sample staff B", note: "Text edit" }] },
];

export type AdminState = {
  orders: Order[]; inventory: InventoryRow[]; plans: PaymentPlan[]; alerts: PaymentAlert[]; carts: AbandonedCart[]; leads: Lead[];
  bookings: Booking[]; students: Student[]; reviews: AdminReview[]; staff: StaffMember[]; audit: AuditEntry[]; coupons: Coupon[];
  retreatTypes: RetreatType[]; retreatDates: typeof sRetreatDates; webinars: WebinarRow[]; content: ContentPage[]; testimonials: TestimonialRow[];
  shipping: ShippingRate[]; zones: Zone[]; settings: Settings; deleted: string[];
};

const clone = <T,>(x: T): T => JSON.parse(JSON.stringify(x));
function initial(): AdminState {
  return {
    orders: clone(sOrders), inventory: clone(sInventory), plans: clone(paymentPlans), alerts: clone(paymentAlerts), carts: clone(abandonedCarts),
    leads: clone(sLeads), bookings: clone(sBookings), students: clone(sStudents), reviews: clone(sReviews),
    staff: clone(sStaff) as StaffMember[], audit: (clone(sAudit) as AuditEntry[]).map((a) => ({ ...a, area: areaOf(a.what) })), coupons: sampleCoupons,
    retreatTypes: clone(sRetreatTypes), retreatDates: clone(sRetreatDates),
    webinars: (webinarsSnap as unknown as Webinar[]).map((w) => ({ ...w })),
    content: sampleContent,
    testimonials: (testimonialsSnap as unknown as Testimonial[]).map((t, i) => ({ ...t, permission: i % 3 !== 2, published: true })),
    shipping: clone(shippingSnap) as unknown as ShippingRate[], zones: clone(zonesSnap) as unknown as Zone[],
    settings: { inbox: site.serviceEmail, salesPhone: site.phones[0].display, whatsapp: site.whatsapp, pickupFree: true, localXcd: 30, internationalUsd: 30, announcement: "Free pickup in Saint Lucia. Local delivery EC$30, international US$30." },
    deleted: [],
  };
}
function areaOf(what: string) {
  return /order|dispatch/i.test(what) ? "Orders" : /quote|wholesale/i.test(what) ? "Wholesale" : /plan|payment/i.test(what) ? "Finance"
    : /consult|retreat|booking/i.test(what) ? "Bookings" : /review/i.test(what) ? "Website" : /stock|product/i.test(what) ? "Inventory" : "Other";
}

type Action = { type: "update"; fn: (s: AdminState) => AdminState };
const reducer = (s: AdminState, a: Action) => a.fn(s);

export const ME = "Priest Kailash (sample login)";
export const PREVIEW_TOAST = "Saved in preview (not sent to the live shop)";

type Toast = { id: number; text: string; detail?: string };
type Ctx = {
  s: AdminState;
  /** Change local state, log it to the activity log and show a preview toast. */
  act: (what: string, fn: (s: AdminState) => AdminState, toast?: string) => void;
  toast: (text: string, detail?: string) => void;
  toasts: Toast[];
  dismiss: (id: number) => void;
  showTest: boolean; setShowTest: (v: boolean) => void;
};
const AdminCtx = createContext<Ctx | null>(null);

export function AdminProvider({ children }: { children: ReactNode }) {
  const [s, dispatch] = useReducer(reducer, undefined, initial);
  const [toasts, setToasts] = useState<Toast[]>([]);
  const [showTest, setShowTest] = useState(false);
  const n = useRef(0);
  const dismiss = useCallback((id: number) => setToasts((t) => t.filter((x) => x.id !== id)), []);
  const toast = useCallback((text: string, detail?: string) => {
    const id = ++n.current;
    setToasts((t) => [...t.slice(-2), { id, text, detail }]);
    window.setTimeout(() => dismiss(id), 4200);
  }, [dismiss]);
  const act = useCallback((what: string, fn: (s: AdminState) => AdminState, t?: string) => {
    dispatch({ type: "update", fn: (st) => { const next = fn(st); return { ...next, audit: [{ at: new Date().toISOString(), who: ME, what, area: areaOf(what) }, ...next.audit] }; } });
    toast(t ?? PREVIEW_TOAST, what);
  }, [toast]);
  const v = useMemo(() => ({ s, act, toast, toasts, dismiss, showTest, setShowTest }), [s, act, toast, toasts, dismiss, showTest]);
  return <AdminCtx.Provider value={v}>{children}</AdminCtx.Provider>;
}
export function useAdmin() {
  const c = useContext(AdminCtx);
  if (!c) throw new Error("useAdmin outside AdminProvider");
  return c;
}

/** Replace one record in a list by id-like key. */
export function patch<T>(xs: T[], match: (x: T) => boolean, fn: (x: T) => T): T[] {
  return xs.map((x) => (match(x) ? fn(x) : x));
}
