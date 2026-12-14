import { labelFor } from "@shared/lib/site";
import type { Condition, ConditionAssignment, Product } from "@shared/lib/types";

/* ---------- colour maths ---------- */
const hex2rgb = (h: string) => {
  const s = h.replace("#", "");
  const n = parseInt(s.length === 3 ? s.split("").map((c) => c + c).join("") : s, 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
};
const rgb2hex = (r: number, g: number, b: number) =>
  "#" + [r, g, b].map((v) => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, "0")).join("");
export const mix = (a: string, b: string, t: number) => {
  const [r1, g1, b1] = hex2rgb(a), [r2, g2, b2] = hex2rgb(b);
  return rgb2hex(r1 + (r2 - r1) * t, g1 + (g2 - g1) * t, b1 + (b2 - b1) * t);
};
const lum = (h: string) => {
  const [r, g, b] = hex2rgb(h).map((v) => { const c = v / 255; return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4; });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
export const contrast = (a: string, b: string) => { const x = lum(a), y = lum(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); };

/** Pale wash of a label colour (cards, page fields). */
export const tintOf = (c: string, t = 0.2) => mix("#FFFFFF", c, t);
/** Darkened version of a label colour that reads at 4.5:1 on its own tint and on white. */
export function inkOf(c: string, on = tintOf(c)) {
  let out = c;
  for (let i = 0; i < 20 && (contrast(out, on) < 4.6 || contrast(out, "#FFFFFF") < 4.6); i++) out = mix(out, "#10231a", 0.12);
  return out;
}
/** Solid that can carry white text (buttons, filled chips). */
export function solidOf(c: string) {
  let out = c;
  for (let i = 0; i < 20 && contrast(out, "#FFFFFF") < 4.5; i++) out = mix(out, "#10231a", 0.1);
  return out;
}

export type Palette = { base: string; tint: string; ink: string; solid: string };
export const palette = (base: string, t = 0.2): Palette => { const tint = tintOf(base, t); return { base, tint, ink: inkOf(base, tint), solid: solidOf(base) }; };

/* ---------- needs (product_conditions) ---------- */
const NEED_BASE: Record<string, string> = {
  "inflammation-pain": "#C8571B",
  "gut-health": "#2F7D3A",
  "immune-defense": "#0F7F93",
  "stress-sleep": "#6A4BA8",
  "detox-cleansing": "#C0392B",
  "womens-health": "#B83A6F",
  "mens-health": "#A87A0C",
  "skin-health": "#2E8A7A",
  "respiratory-circulation": "#3567B5",
  "blood-vitality": "#8E2C48",
  "urinary-health": "#6C8A1E",
};
/** Short, friendly hints for the need tiles (from each condition's own description). */
export const NEED_SHORT: Record<string, string> = {
  "inflammation-pain": "Joints, swelling, aches",
  "gut-health": "Digestion, colon, gut repair",
  "immune-defense": "Defence, cellular protection",
  "stress-sleep": "Nerves, calm, sleep",
  "detox-cleansing": "Blood, liver, cleansing",
  "womens-health": "Hormones, cycle, womb",
  "mens-health": "Prostate, vitality",
  "skin-health": "Skin healing, antifungal",
  "respiratory-circulation": "Lungs, blood flow, heart",
  "blood-vitality": "Iron, blood building, energy",
  "urinary-health": "Kidneys, bladder, flow",
};
export const needPalette = (slug: string) => palette(NEED_BASE[slug] ?? "#3D715D");

/* ---------- sections of the site (each offer wears a colour too) ---------- */
export const SECTION = {
  shop: palette("#2F7D3A"),
  answer: palette("#E2B52C", 0.24),
  retreats: palette("#0F7F93"),
  consult: palette("#6A4BA8"),
  school: palette("#C8571B"),
  webinars: palette("#B83A6F"),
  wholesale: palette("#3567B5"),
  learn: palette("#6C8A1E"),
  account: palette("#3D715D"),
};
export type SectionKey = keyof typeof SECTION;

/* ---------- product colour ---------- */
export function productBase(p: Pick<Product, "slug" | "id">, conds?: { conditions: Condition[]; assignments: ConditionAssignment[] }) {
  const l = labelFor(p.slug);
  if (l.use) return l.color;
  if (conds) {
    const ids = conds.assignments.filter((a) => a.product_id === p.id).map((a) => a.condition_id);
    const first = conds.conditions.find((c) => ids.includes(c.id));
    if (first && NEED_BASE[first.slug]) return NEED_BASE[first.slug];
  }
  return l.color;
}
export const productPalette = (p: Pick<Product, "slug" | "id">, conds?: { conditions: Condition[]; assignments: ConditionAssignment[] }) =>
  palette(productBase(p, conds), 0.22);
