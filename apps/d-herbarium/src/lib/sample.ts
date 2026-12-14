import { useMemo } from "react";
import type { Product } from "@shared/lib/types";
import { useProducts, useSoloTiers } from "@shared/lib/data";
import { soloQuote } from "@/lib/retreat";

/**
 * Sample account data for the preview. Nothing here is a real customer: products and prices come from the
 * catalogue, retreat prices from the solo tiers, and every screen that shows it is labelled "Sample".
 */
export type SampleLine = { p: Product; qty: number };
export type SampleOrder = {
  number: string; date: string; status: "processing" | "shipped" | "delivered"; payment: "paid";
  lines: SampleLine[]; shipping: number; tracking?: { no: string; carrier: string };
  to: { name: string; lines: string[]; phone: string };
};
export const SAMPLE_NAME = "Sample Customer";
export const SAMPLE_EMAIL = "you@example.com";

export function useSampleAccount() {
  const products = useProducts();
  const tiers = useSoloTiers();
  return useMemo(() => {
    const by = (s: string) => products.find((p) => p.slug === s);
    const L = (pairs: [string, number][]) => pairs.map(([s, qty]) => ({ p: by(s)!, qty })).filter((l) => l.p);
    const to = { name: SAMPLE_NAME, lines: ["12 Sample Street", "Miami, FL 33101", "United States"], phone: "+1 (000) 000-0000" };
    const orders: SampleOrder[] = [
      { number: "MK20261208-0001", date: "2026-12-08T15:20:00", status: "processing", payment: "paid", lines: L([["the-answer", 2], ["pure-green", 1]]), shipping: 30, to },
      { number: "MK20261102-0001", date: "2026-11-02T10:05:00", status: "shipped", payment: "paid", lines: L([["kingly-tea-bundle", 1]]), shipping: 30, tracking: { no: "SAMPLE0000000000", carrier: "USPS" }, to },
      { number: "MK20260914-0001", date: "2026-09-14T18:40:00", status: "delivered", payment: "paid", lines: L([["colax", 1], ["tranquility", 1]]), shipping: 30, to },
    ];
    const q = soloQuote(7, tiers);
    const total = q?.total ?? 3185;
    const plan = { id: "sample", name: "Solo Deep Detox · 7 nights", started: "2026-11-20", total, paid: 1000, minPayment: 250,
      payments: [{ date: "2026-11-20", amount: 1000, kind: "Payment" as const }] };
    const booking = { name: "Solo Deep Detox", start: "2027-02-08", end: "2027-02-15", guests: 1, total, paid: 1000, status: "Pending confirmation" };
    return { orders, plan, booking };
  }, [products, tiers]);
}
export const orderTotal = (o: SampleOrder) => o.lines.reduce((s, l) => s + (l.p.price_usd ?? 0) * l.qty, 0) + o.shipping;
export const orderCount = (o: SampleOrder) => o.lines.reduce((s, l) => s + l.qty, 0);
