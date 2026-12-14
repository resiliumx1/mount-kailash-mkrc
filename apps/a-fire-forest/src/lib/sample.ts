import type { Product } from "@shared/lib/types";

/** Clearly labelled sample data for signed-in views in these previews. Built from real catalogue items and prices. */
export type SampleOrder = { number: string; date: string; status: "processing" | "shipped" | "delivered"; lines: { p: Product; qty: number }[]; shipping: number; tracking?: string };

export function sampleOrders(products: Product[]): SampleOrder[] {
  const by = (slug: string) => products.find((p) => p.slug === slug);
  const pick = (slugs: string[]) => slugs.map(by).filter(Boolean) as Product[];
  const [a, b, c, d] = pick(["the-answer", "pure-green", "pure-gold", "colax"]).concat(products.slice(0, 4));
  return [
    { number: "MK-SAMPLE-0003", date: "2026-12-09", status: "processing", lines: [{ p: a, qty: 2 }, { p: b, qty: 1 }], shipping: 30 },
    { number: "MK-SAMPLE-0002", date: "2026-11-21", status: "shipped", lines: [{ p: c, qty: 1 }], shipping: 30, tracking: "9400 0000 0000 0000 0000 00" },
    { number: "MK-SAMPLE-0001", date: "2026-10-02", status: "delivered", lines: [{ p: d, qty: 1 }, { p: a, qty: 1 }], shipping: 30 },
  ].filter((o) => o.lines.every((l) => l.p)) as SampleOrder[];
}
export const orderTotal = (o: SampleOrder) => o.lines.reduce((s, l) => s + Number(l.p.price_usd ?? 0) * l.qty, 0) + o.shipping;

export const samplePlan = { id: "sample", name: "Herbal Physician Course, 4 payments", started: "2026-09-01", total: 8300, paid: 4150, payments: [["2026-09-01", 2075], ["2026-10-01", 2075]] as [string, number][] };
