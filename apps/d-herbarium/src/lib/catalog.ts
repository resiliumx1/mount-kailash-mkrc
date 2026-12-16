import { useMemo } from "react";
import type { Condition, ConditionAssignment, Product } from "@shared/lib/types";
import { labelFor } from "@shared/lib/site";
import { useConditions, useProducts } from "@shared/lib/data";
import { discount } from "@shared/lib/policy";

/* ---------- colour ---------- */
const hex = (h: string) => h.replace("#", "").match(/.{2}/g)!.map((x) => parseInt(x, 16));
export function mix(a: string, b: string, t: number) {
  const A = hex(a), B = hex(b);
  return "#" + A.map((v, i) => Math.round(v * t + B[i] * (1 - t)).toString(16).padStart(2, "0")).join("");
}
/** Tinted plate for a formula: its label colour washed into herbarium paper. */
export function plateFor(slug: string) {
  const c = labelFor(slug).color;
  return { ink: c, plate: mix(c, "#F3F0E9", 0.26), deep: mix(c, "#1d2a22", 0.55), wash: mix(c, "#E9E6DF", 0.12) };
}

/* ---------- form (drawers) ---------- */
export type FormKey = "tincture" | "tea" | "capsule" | "raw" | "bundle" | "book" | "soap";
export const FORMS: { key: FormKey; label: string; plural: string; code: string; note: string }[] = [
  { key: "tincture", label: "Tincture", plural: "Tinctures & tonics", code: "T", note: "Fermented liquid formulas in amber glass" },
  { key: "tea", label: "Tea", plural: "Traditional teas", code: "Te", note: "Hand-blended loose and boxed teas" },
  { key: "capsule", label: "Capsule", plural: "Capsules & powders", code: "C", note: "Concentrated herb in vegetable capsules" },
  { key: "raw", label: "Raw herb", plural: "Raw herbs", code: "R", note: "Wildcrafted single herbs, dried whole" },
  { key: "bundle", label: "Bundle", plural: "Bundles & kits", code: "B", note: "Complementary formulas packed together" },
  { key: "book", label: "Book", plural: "Books", code: "Bk", note: "Manuals from the school" },
  { key: "soap", label: "Soap", plural: "Soaps", code: "S", note: "Handcrafted sea moss soap" },
];
const CAT_FORM: Record<string, FormKey> = {
  tonics: "tincture", "traditional-teas": "tea", "capsules-powders": "capsule", "raw-herbs": "raw", bulk: "raw",
  "curated-bundles": "bundle", books: "book", soaps: "soap",
};
export function formOf(p: Product): FormKey {
  const cat = p.product_categories?.slug;
  if (cat && CAT_FORM[cat]) return CAT_FORM[cat];
  const t = (p.product_type ?? "").toLowerCase();
  if (t === "bundle") return "bundle";
  if (t === "capsule") return "capsule";
  if (t === "raw_herb" || t === "bulk" || t === "powder") return "raw";
  if (t === "book") return "book";
  if (t === "soap") return "soap";
  if (/tea/i.test(p.name)) return "tea";
  return "tincture";
}
export const formLabel = (k: FormKey) => FORMS.find((f) => f.key === k)!.label;

/* ---------- names ---------- */
/** "Bay Leaf (Laurus nobilis)" -> { common: "Bay Leaf", latin: "Laurus nobilis" } */
export function splitName(name: string): { common: string; latin: string | null } {
  const m = name.match(/^(.*?)\s*\(([A-Z][a-z]+ [a-z][a-z-]+)\)\s*$/);
  return m ? { common: m[1], latin: m[2] } : { common: name, latin: null };
}
/** Binomials named in the ingredients list, e.g. "Anamu (Petiveria alliacea)". */
export function latinPlants(p: Product): { common: string; latin: string }[] {
  const out: { common: string; latin: string }[] = [];
  const own = splitName(p.name);
  if (own.latin) out.push({ common: own.common, latin: own.latin });
  const re = /([A-Z][A-Za-z' -]{1,40}?)\s*\(([A-Z][a-z]+ [a-z][a-z-]+)\)/g;
  let m: RegExpExecArray | null;
  const src = p.ingredients ?? "";
  while ((m = re.exec(src))) {
    const common = m[1].replace(/^(\d+% )?(Dried |Organic )?/i, "").trim();
    if (!out.some((o) => o.latin === m![2])) out.push({ common, latin: m[2] });
  }
  return out;
}
/** Split an ingredients string on commas that are not inside parentheses. */
export function ingredientList(s: string | null | undefined): string[] {
  if (!s) return [];
  const clean = s.replace(/^Includes:\s*/i, "");
  const out: string[] = []; let depth = 0, cur = "";
  for (const ch of clean) {
    if (ch === "(") depth++;
    if (ch === ")") depth = Math.max(0, depth - 1);
    if (ch === "," && depth === 0) { out.push(cur.trim()); cur = ""; } else cur += ch;
  }
  if (cur.trim()) out.push(cur.trim());
  return out.filter(Boolean);
}

/* ---------- badges & sale ---------- */
const BADGES: Record<string, string> = {
  best_seller: "Best seller", "100_natural": "100% natural", wildcrafted: "Wildcrafted", fermented: "Fermented",
  popular: "Popular", staff_pick: "Staff pick", bulk: "Bulk, per lb", new: "New",
};
export const badgeText = (b: string | null | undefined) => (b ? BADGES[b] ?? b.replace(/_/g, " ") : null);
/** The one discount a page may show, computed from the real prices (promotion_badge/promotion_text are ignored). */
export function saleOf(p: Product) {
  const d = discount(p);
  return d ? { pct: d.pct, label: `${d.pct} off`, saveUsd: d.saveUsd } : null;
}

/* ---------- catalogue numbers + needs ---------- */
export const pad3 = (n: number) => String(n).padStart(3, "0");
/** Catalogue numbers follow display order: the first specimen in the cabinet is No. 001. */
export function useCatalogue() {
  const products = useProducts();
  const { conditions, assignments } = useConditions();
  return useMemo(() => {
    const no = new Map<string, string>();
    products.forEach((p, i) => no.set(p.id, pad3(i + 1)));
    const needs = new Map<string, Condition[]>();
    for (const p of products) {
      const ids = assignments.filter((a: ConditionAssignment) => a.product_id === p.id).map((a) => a.condition_id);
      needs.set(p.id, conditions.filter((c) => ids.includes(c.id)));
    }
    return { products, conditions, assignments, no: (p: Product) => no.get(p.id) ?? "000", needs: (p: Product) => needs.get(p.id) ?? [] };
  }, [products, conditions, assignments]);
}
/** The one-line need shown on a specimen label. */
export function needLine(p: Product, needs: Condition[]) {
  return needs[0]?.name.replace(/&/g, "and") ?? labelFor(p.slug).use ?? p.product_categories?.name ?? "Apothecary";
}
export function stockText(p: Product) {
  if (p.stock_status === "out_of_stock") return "Out of stock";
  if (p.stock_status === "low_stock") return "Low stock";
  return null;
}
