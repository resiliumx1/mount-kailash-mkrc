import { useMemo } from "react";
import { useProducts, useRetreatTypes } from "@shared/lib/data";
import type { Product } from "@shared/lib/types";
import { isSymposium } from "./rhythm";

/** Clearly-labelled SAMPLE account data for the preview. Built from real catalogue items; nothing here is a real customer. */
export type SampleOrder = {
  number: string; date: string; status: "processing" | "shipped" | "delivered"; payment: "paid";
  items: { p: Product; qty: number }[]; shipping: number; tracking?: { no: string; carrier: string };
};
export const SAMPLE_USER = { name: "Sample Customer", email: "sample@example.com" };
export const SAMPLE_PLAN = { id: "sample-plan", package_name: "Herbal Physician Course · 4 payments", total: 8300, paid: 4150, started: "2026-10-02", payments: [["2026-10-02", 2075], ["2026-11-02", 2075]] as [string, number][], min: 100 };

export function useSample() {
  const products = useProducts();
  const types = useRetreatTypes();
  return useMemo(() => {
    const pick = (re: RegExp) => products.find((p) => re.test(p.slug)) ?? products[0];
    const a = pick(/the-answer/), b = pick(/pure-green/), c = pick(/tranquility|restful/), d = pick(/anamu/);
    const orders: SampleOrder[] = products.length ? [
      { number: "MK20261208-0001", date: "2026-12-08", status: "processing", payment: "paid", items: [{ p: a, qty: 2 }, { p: c, qty: 1 }], shipping: 30 },
      { number: "MK20261114-0002", date: "2026-11-14", status: "shipped", payment: "paid", items: [{ p: b, qty: 1 }], shipping: 30, tracking: { no: "SAMPLE123456", carrier: "USPS" } },
      { number: "MK20260921-0003", date: "2026-09-21", status: "delivered", payment: "paid", items: [{ p: d, qty: 1 }, { p: a, qty: 1 }], shipping: 0 },
    ] : [];
    const group = types.find((t) => t.type === "group" && !isSymposium(t.slug)) ?? types.find((t) => !isSymposium(t.slug));
    const booking = group ? { name: group.name, image: group.image_url, start: "2027-03-14", end: "2027-03-21", guests: 1, total: 3000, paid: 1500 } : null;
    return { orders, booking };
  }, [products, types]);
}
export const orderTotal = (o: SampleOrder) => o.items.reduce((s, x) => s + (x.p?.price_usd ?? 0) * x.qty, 0) + o.shipping;
