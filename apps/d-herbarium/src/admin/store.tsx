/**
 * Admin preview store. Everything starts from shared/admin sample data and only changes
 * local React state. Nothing is ever sent to Supabase or an edge function.
 */
import { createContext, useCallback, useContext, useMemo, useReducer, useRef, useState, type ReactNode } from "react";
import {
  orders as sOrders, inventory as sInventory, paymentPlans as sPlans, paymentAlerts as sAlerts, abandonedCarts as sCarts,
  leads as sLeads, bookings as sBookings, students as sStudents, reviews as sReviews, staff as sStaff, auditLog as sAudit,
  retreatTypes as sRetreatTypes, retreatDates as sRetreatDates, TODAY,
  type Order, type InventoryRow, type PaymentPlan, type PaymentAlert, type AbandonedCart, type Lead, type Booking, type Student, type AdminReview,
} from "@shared/admin/sample";
import webinarSnap from "@shared/data/webinar_videos.json";
import articleSnap from "@shared/data/articles.json";
import testimonialSnap from "@shared/data/testimonials.json";
import zonesSnap from "@shared/data/delivery_zones.json";
import ratesSnap from "@shared/data/shipping_rates.json";
import type { RetreatType } from "@shared/lib/types";

const clone = <T,>(x: T): T => JSON.parse(JSON.stringify(x));
const daysAgoISO = (d: number) => new Date(TODAY.getTime() - d * 86400000).toISOString();

export type AOrder = Order & { packed: boolean[]; shipments: { at: string; items: string[]; courier: string; tracking: string }[] };
export type Coupon = { id: string; code: string; description: string; type: "percent" | "fixed"; value: number; minOrderUsd: number; maxUses: number | null; perCustomer: number | null; startsAt: string; expiresAt: string | null; active: boolean; used: number; scope: string };
export type Webinar = { id: string; youtube_video_id: string; title: string; thumbnail_url: string | null; published_at: string; category: string; is_featured: boolean };
export type ContentItem = { id: string; kind: "Page" | "Article"; title: string; path: string; status: "Draft" | "Scheduled" | "Published"; scheduledFor: string | null; updatedAt: string; author: string; versions: { at: string; by: string; note: string }[] };
export type ATestimonial = { id: string; author_name: string; author_title: string | null; quote: string; audience: string | null; is_featured: boolean; permission: boolean };
export type StaffMember = { name: string; email: string; role: string; areas: string; twoFactor: boolean; lastActive: string; invited?: boolean };
export type AuditEntry = { at: string; who: string; what: string; area: string };
export type Zone = { id: string; name: string; areas: string[]; fee_xcd: number; fee_usd: number; delivery_time: string; is_active: boolean };
export type Rate = { id: string; region: string; countries: string[]; base_rate_usd: number; per_item_rate_usd: number; estimated_days: string; is_active: boolean };
export type Settings = {
  inbox: string; phoneUs: string; phoneLc1: string; phoneLc2: string; whatsapp: string; salesManager: string; announcement: string;
  pickupFree: boolean; localXcd: number; internationalUsd: number; zones: Zone[]; rates: Rate[];
};

const areaOf = (what: string) =>
  /order|dispatch|pack|refund/i.test(what) ? "Orders" : /stock|inventory|transfer/i.test(what) ? "Inventory"
  : /plan|payment|alert/i.test(what) ? "Finance" : /quote|lead|wholesale/i.test(what) ? "Wholesale"
  : /review/i.test(what) ? "Website" : /consult|retreat|booking|resched/i.test(what) ? "Bookings"
  : /student|certificate|school/i.test(what) ? "School" : /staff|role|two-step/i.test(what) ? "Administration"
  : /product|price/i.test(what) ? "Products" : "Website";

export type State = {
  orders: AOrder[]; inventory: InventoryRow[]; plans: PaymentPlan[]; alerts: PaymentAlert[]; carts: AbandonedCart[];
  leads: Lead[]; bookings: Booking[]; students: Student[]; reviews: AdminReview[]; coupons: Coupon[]; webinars: Webinar[];
  content: ContentItem[]; testimonials: ATestimonial[]; staff: StaffMember[]; audit: AuditEntry[]; retreatTypes: RetreatType[];
  retreatDates: typeof sRetreatDates; settings: Settings; altText: Record<string, string>;
};

function initial(): State {
  const coupons: Coupon[] = [
    { id: "cp1", code: "WELCOME10", description: "First order, newsletter sign-up", type: "percent", value: 10, minOrderUsd: 0, maxUses: 500, perCustomer: 1, startsAt: "2026-01-01", expiresAt: null, active: true, used: 132, scope: "Whole shop" },
    { id: "cp2", code: "ANSWER5", description: "US$5 off The Answer", type: "fixed", value: 5, minOrderUsd: 40, maxUses: null, perCustomer: 1, startsAt: "2026-06-01", expiresAt: "2027-01-31", active: true, used: 41, scope: "The Answer only" },
    { id: "cp3", code: "RETREAT2027", description: "Early booking for 2027 retreats", type: "percent", value: 15, minOrderUsd: 0, maxUses: 40, perCustomer: 1, startsAt: "2026-11-01", expiresAt: "2027-02-28", active: true, used: 6, scope: "Retreats" },
    { id: "cp4", code: "BLACKFRIDAY25", description: "Black Friday weekend", type: "percent", value: 25, minOrderUsd: 50, maxUses: 300, perCustomer: 1, startsAt: "2026-11-27", expiresAt: "2026-11-30", active: false, used: 188, scope: "Whole shop" },
    { id: "cp5", code: "TRADETRIAL", description: "Wholesale trial order", type: "percent", value: 20, minOrderUsd: 200, maxUses: 10, perCustomer: 1, startsAt: "2026-09-01", expiresAt: null, active: false, used: 2, scope: "Wholesale" },
  ];
  const articles = (articleSnap as { id: string; title: string; slug: string; is_published: boolean; updated_at: string; author: string }[]).map((a) => ({
    id: a.id, kind: "Article" as const, title: a.title, path: `/learn/${a.slug}`, status: a.is_published ? "Published" as const : "Draft" as const,
    scheduledFor: null, updatedAt: a.updated_at, author: a.author, versions: [{ at: a.updated_at, by: "Site controls", note: "Created" }],
  }));
  const page = (id: string, title: string, path: string, status: ContentItem["status"], d: number, kind: ContentItem["kind"] = "Page", scheduledFor: string | null = null): ContentItem => ({
    id, kind, title, path, status, scheduledFor, updatedAt: daysAgoISO(d), author: kind === "Page" ? "Sample staff B" : "Mount Kailash Rejuvenation Centre",
    versions: [{ at: daysAgoISO(d), by: "Sample staff B", note: "Updated wording" }, { at: daysAgoISO(d + 30), by: "Priest Kailash (sample login)", note: "Approved for publishing" }, { at: daysAgoISO(d + 90), by: "Site build", note: "First version" }],
  });
  const content: ContentItem[] = [
    page("pg_home", "Home", "/", "Published", 3), page("pg_shop", "Shop", "/shop", "Published", 10), page("pg_retreats", "Retreats", "/retreats", "Published", 6),
    page("pg_school", "School", "/school", "Published", 14), page("pg_consult", "Consultations", "/consultations", "Published", 21), page("pg_wholesale", "Wholesale", "/wholesale", "Published", 40),
    page("pg_holiday", "Holiday opening hours (sample)", "/learn/holiday-hours", "Scheduled", 1, "Article", "2026-12-20"),
    page("pg_seamoss", "How to prepare sea moss gel (sample)", "/learn/sea-moss-gel", "Draft", 2, "Article"),
    ...articles,
  ];
  const staff: StaffMember[] = sStaff.map((s, i) => ({ ...s, email: `staff${i + 1}@example.com` }));
  return {
    orders: clone(sOrders).map((o) => ({ ...o, packed: o.items.map(() => ["dispatched", "delivered", "collected", "ready_for_pickup"].includes(o.fulfilment)), shipments: [] })),
    inventory: clone(sInventory), plans: clone(sPlans), alerts: clone(sAlerts), carts: clone(sCarts), leads: clone(sLeads),
    bookings: clone(sBookings), students: clone(sStudents), reviews: clone(sReviews), coupons,
    webinars: clone(webinarSnap as unknown as Webinar[]), content,
    testimonials: (testimonialSnap as unknown as ATestimonial[]).map((t, i) => ({ id: t.id, author_name: t.author_name, author_title: t.author_title, quote: t.quote, audience: t.audience, is_featured: Boolean(t.is_featured), permission: i % 3 !== 2 })),
    staff, audit: sAudit.map((a) => ({ ...a, area: areaOf(a.what) })),
    retreatTypes: clone(sRetreatTypes), retreatDates: clone(sRetreatDates),
    settings: {
      inbox: "info@mountkailashslu.com", phoneUs: "+1 (305) 942-9407", phoneLc1: "+1 (758) 285-5195", phoneLc2: "+1 (758) 722-3660",
      whatsapp: "+17582855195", salesManager: "Goddess Itopia Archer", announcement: "Orders placed before 20 December ship before the holidays.",
      pickupFree: true, localXcd: 30, internationalUsd: 30,
      zones: clone(zonesSnap as unknown as Zone[]), rates: clone(ratesSnap as unknown as Rate[]),
    },
    altText: {},
  };
}

type Coll = { [K in keyof State]: State[K] extends (infer U)[] ? (U extends object ? K : never) : never }[keyof State];
type Items = { [K in Coll]: State[K] extends (infer U)[] ? U : never };
type Item<K extends Coll> = Items[K];
type Action =
  | { t: "patch"; k: Coll; match: (x: unknown) => boolean; patch: (x: never) => object }
  | { t: "insert"; k: Coll; item: unknown }
  | { t: "remove"; k: Coll; match: (x: unknown) => boolean }
  | { t: "settings"; v: Settings }
  | { t: "alt"; src: string; alt: string }
  | { t: "log"; e: AuditEntry };

function reducer(s: State, a: Action): State {
  switch (a.t) {
    case "patch": return { ...s, [a.k]: (s[a.k] as unknown[]).map((x) => (a.match(x) ? { ...(x as object), ...a.patch(x as never) } : x)) };
    case "insert": return { ...s, [a.k]: [a.item, ...(s[a.k] as unknown[])] };
    case "remove": return { ...s, [a.k]: (s[a.k] as unknown[]).filter((x) => !a.match(x)) };
    case "settings": return { ...s, settings: a.v };
    case "alt": return { ...s, altText: { ...s.altText, [a.src]: a.alt } };
    case "log": return { ...s, audit: [a.e, ...s.audit] };
  }
}

export type Toast = { id: number; title: string; body?: string; tone?: "ok" | "warn" };
export const PREVIEW_SAVED = "Saved in preview (not sent to the live shop)";
export const ME = "You (sample owner)";

type Ctx = {
  s: State;
  patch: <K extends Coll>(k: K, match: (x: NoInfer<Item<K>>) => boolean, patch: (x: NoInfer<Item<K>>) => Partial<NoInfer<Item<K>>>) => void;
  insert: <K extends Coll>(k: K, item: NoInfer<Item<K>>) => void;
  remove: <K extends Coll>(k: K, match: (x: NoInfer<Item<K>>) => boolean) => void;
  setSettings: (v: Settings) => void;
  setAlt: (src: string, alt: string) => void;
  /** Records the change in the activity log and shows the preview toast. */
  done: (what: string, toastTitle?: string, body?: string) => void;
  toast: (t: Omit<Toast, "id">) => void;
  toasts: Toast[];
  dismiss: (id: number) => void;
  showTest: boolean;
  setShowTest: (b: boolean) => void;
};
const C = createContext<Ctx | null>(null);

export function AdminProvider({ children }: { children: ReactNode }) {
  const [s, dispatch] = useReducer(reducer, undefined, initial);
  const [toasts, setToasts] = useState<Toast[]>([]);
  const [showTest, setShowTest] = useState(false);
  const n = useRef(0);
  const dismiss = useCallback((id: number) => setToasts((t) => t.filter((x) => x.id !== id)), []);
  const toast = useCallback((t: Omit<Toast, "id">) => {
    const id = ++n.current;
    setToasts((all) => [...all.slice(-2), { ...t, id }]);
    window.setTimeout(() => dismiss(id), 5200);
  }, [dismiss]);
  const value = useMemo<Ctx>(() => ({
    s, toasts, dismiss, toast, showTest, setShowTest,
    patch: (k, match, patch) => dispatch({ t: "patch", k, match: match as (x: unknown) => boolean, patch: patch as never }),
    insert: (k, item) => dispatch({ t: "insert", k, item }),
    remove: (k, match) => dispatch({ t: "remove", k, match: match as (x: unknown) => boolean }),
    setSettings: (v) => dispatch({ t: "settings", v }),
    setAlt: (src, alt) => dispatch({ t: "alt", src, alt }),
    done: (what, title, body) => {
      dispatch({ t: "log", e: { at: new Date().toISOString(), who: ME, what, area: areaOf(what) } });
      toast({ title: title ?? what, body: body ?? PREVIEW_SAVED });
    },
  }), [s, toasts, dismiss, toast, showTest]);
  return <C.Provider value={value}>{children}</C.Provider>;
}

export function useAdmin() {
  const c = useContext(C);
  if (!c) throw new Error("useAdmin outside AdminProvider");
  return c;
}
