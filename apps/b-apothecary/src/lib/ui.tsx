import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { useStore } from "@shared/lib/store";
import { useConditions } from "@shared/lib/data";
import { labelFor } from "@shared/lib/site";
import { discount } from "@shared/lib/policy";
import type { Condition, ConditionAssignment, Product } from "@shared/lib/types";
import { productPalette, type Palette } from "./colour";

/* ---------- toasts, compare tray, chat panel: app-level UI state ---------- */
type Toast = { id: number; title: string; body?: string; img?: string | null; tint?: string; action?: { label: string; to: string } };
type UI = {
  toast: Toast | null;
  notify: (t: Omit<Toast, "id">) => void;
  dismiss: () => void;
  addToCart: (p: Product, qty?: number) => void;
  compare: string[];
  toggleCompare: (id: string) => void;
  clearCompare: () => void;
  chatOpen: boolean;
  setChatOpen: (v: boolean) => void;
};
const Ctx = createContext<UI | null>(null);

const readCompare = (): string[] => {
  try {
    const v = JSON.parse(localStorage.getItem("mk-b-compare") || "null");
    if (v && Array.isArray(v.items) && Date.now() - (v.t ?? 0) < 86400000) return v.items.slice(0, 3);
  } catch { /* ignore */ }
  return [];
};

export function UIProvider({ children }: { children: ReactNode }) {
  const store = useStore();
  const [toast, setToast] = useState<Toast | null>(null);
  const [compare, setCompare] = useState<string[]>(readCompare);
  const [chatOpen, setChatOpen] = useState(false);
  const timer = useRef<number>();

  useEffect(() => { try { localStorage.setItem("mk-b-compare", JSON.stringify({ items: compare, t: Date.now() })); } catch { /* */ } }, [compare]);

  const notify = useCallback((t: Omit<Toast, "id">) => {
    setToast({ ...t, id: Date.now() });
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setToast(null), 3400);
  }, []);

  const value = useMemo<UI>(() => ({
    toast, notify, dismiss: () => setToast(null),
    addToCart: (p, qty = 1) => {
      store.add(p.id, qty);
      const count = store.count + qty;
      const total = store.subtotal + store.price(p) * qty;
      notify({ title: `${p.name} added`, body: `${count} in your cart · ${store.format(total)}`, img: p.image_url, action: { label: "View cart", to: "/cart" } });
    },
    compare,
    toggleCompare: (id) => setCompare((c) => {
      if (c.includes(id)) return c.filter((x) => x !== id);
      if (c.length >= 3) { notify({ title: "Compare holds three", body: "Remove one to add another." }); return c; }
      return [...c, id];
    }),
    clearCompare: () => setCompare([]),
    chatOpen, setChatOpen,
  }), [toast, notify, store, compare, chatOpen]);

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}
export function useUI() {
  const v = useContext(Ctx);
  if (!v) throw new Error("useUI outside provider");
  return v;
}

/* ---------- product helpers ---------- */
export function useProductMeta() {
  const conds = useConditions();
  return useMemo(() => {
    const byProduct = new Map<string, Condition[]>();
    for (const a of conds.assignments as ConditionAssignment[]) {
      const c = conds.conditions.find((x) => x.id === a.condition_id);
      if (!c) continue;
      const list = byProduct.get(a.product_id) ?? [];
      if (!list.includes(c)) list.push(c);
      byProduct.set(a.product_id, list);
    }
    for (const l of byProduct.values()) l.sort((a, b) => (a.display_order ?? 99) - (b.display_order ?? 99));
    const pal = (p: Product): Palette => productPalette(p, conds);
    const needs = (p: Product) => byProduct.get(p.id) ?? [];
    const tag = (p: Product) => labelFor(p.slug).use ?? needs(p)[0]?.name.replace(/&/g, "and") ?? p.product_categories?.name ?? "Apothecary";
    return { conds, pal, needs, tag };
  }, [conds]);
}

/** The only discount we show is computed from the real prices (shared policy); promotion_badge/promotion_text are ignored. */
export const onSale = (p: Product) => !!discount(p);
/** e.g. "27.5%" (already includes the % sign), or "" when there is no discount. */
export const salePct = (p: Product) => discount(p)?.pct ?? "";

const TYPE: Record<string, string> = { tincture: "Tincture", raw_herb: "Raw herb", capsule: "Capsules", bundle: "Bundle", book: "Book", soap: "Soap", tea: "Tea" };
export const formOf = (p: Product) => {
  const n = p.name.toLowerCase();
  if (/tea\b|tea bundle|-tea/.test(n) || p.product_categories?.slug === "traditional-teas") return "Tea";
  if (/bundle|kit|package/.test(n)) return "Bundle";
  return TYPE[p.product_type ?? ""] ?? "Remedy";
};

export const clean = (s: string | null | undefined) =>
  (s ?? "").replace(/<[^>]+>/g, " ").replace(/&nbsp;/g, " ").replace(/&amp;/g, "&").replace(/&#39;|&rsquo;/g, "’").replace(/&quot;/g, '"').replace(/[ \t]+/g, " ").trim();
export const firstPara = (s: string | null | undefined) => clean(s).split(/\n\s*\n|\n/)[0] ?? "";
export const paras = (s: string | null | undefined) => clean(s).split(/\n\s*\n|\n/).map((x) => x.trim()).filter(Boolean);

export const fmtDate = (d: string, opts: Intl.DateTimeFormatOptions = { day: "numeric", month: "long", year: "numeric" }) =>
  new Date(d.length === 10 ? d + "T12:00:00" : d).toLocaleDateString("en-GB", opts);

/** Sets the document title (and keeps the site name on the end). */
export function useTitle(t: string) {
  useEffect(() => { document.title = t ? `${t} | Mount Kailash` : "Mount Kailash Rejuvenation Centre"; }, [t]);
}
