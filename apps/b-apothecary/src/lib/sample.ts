/** Sample data for the signed-in account views. Clearly labelled "sample" wherever it's shown; never real customer data. */
import { useMemo } from "react";
import { useProducts } from "@shared/lib/data";
import type { Product } from "@shared/lib/types";

export type SampleLine = { p: Product; qty: number };
export type SampleOrder = { number: string; date: string; status: "Delivered" | "Shipped" | "Being prepared"; payment: "paid"; lines: SampleLine[]; shipping: number; tracking?: string; carrier?: string };

export function useSampleOrders(): SampleOrder[] {
  const products = useProducts();
  return useMemo(() => {
    const by = (s: string, i: number) => products.find((p) => p.slug === s) ?? products[i % Math.max(products.length, 1)];
    if (!products.length) return [];
    return [
      { number: "MK-SAMPLE-0003", date: "2026-12-08", status: "Being prepared", payment: "paid", shipping: 30, lines: [{ p: by("the-answer", 0), qty: 2 }, { p: by("restful-tea", 1), qty: 1 }] },
      { number: "MK-SAMPLE-0002", date: "2026-11-14", status: "Shipped", payment: "paid", shipping: 30, tracking: "SAMPLE123456", carrier: "DHL", lines: [{ p: by("gut-balance", 2), qty: 1 }] },
      { number: "MK-SAMPLE-0001", date: "2026-09-30", status: "Delivered", payment: "paid", shipping: 30, lines: [{ p: by("pure-green", 3), qty: 1 }, { p: by("feminine-balance", 4), qty: 1 }] },
    ] as SampleOrder[];
  }, [products]);
}
export const orderSubtotal = (o: SampleOrder) => o.lines.reduce((s, l) => s + (l.p.price_usd ?? 0) * l.qty, 0);
export const SAMPLE_EMAIL = "sample.customer@example.com";
export const STATUS_COL: Record<string, string> = { Delivered: "#2F7D3A", Shipped: "#3567B5", "Being prepared": "#A87A0C" };
