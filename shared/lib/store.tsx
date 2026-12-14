/** Cart + currency shared by all four directions. Cart lives in localStorage only. */
import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import type { Product } from "./types";
import { useProducts } from "./data";

export type Currency = "USD" | "XCD";
export const USD_TO_XCD = 2.7;
type Line = { productId: string; quantity: number };

type Store = {
  currency: Currency;
  setCurrency: (c: Currency) => void;
  price: (p: Pick<Product, "price_usd" | "price_xcd"> | null | undefined) => number;
  format: (amount: number) => string;
  formatPrice: (p: Pick<Product, "price_usd" | "price_xcd"> | null | undefined) => string;
  lines: (Line & { product: Product })[];
  count: number;
  subtotal: number;
  add: (productId: string, qty?: number) => void;
  setQty: (productId: string, qty: number) => void;
  remove: (productId: string) => void;
  clear: () => void;
  /** Bumps each time something is added, for "cart pulse" animations. */
  addedTick: number;
};

const Ctx = createContext<Store | null>(null);
const read = <T,>(k: string, d: T): T => { try { const v = localStorage.getItem(k); return v ? (JSON.parse(v) as T) : d; } catch { return d; } };
const write = (k: string, v: unknown) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* private mode */ } };

export function StoreProvider({ children, storageKey = "mk-cart" }: { children: ReactNode; storageKey?: string }) {
  const products = useProducts();
  const [currency, setCurrencyState] = useState<Currency>(() => read<Currency>("mk-currency", "USD"));
  const [raw, setRaw] = useState<Line[]>(() => read<Line[]>(storageKey, []));
  const [addedTick, setTick] = useState(0);

  useEffect(() => write(storageKey, raw), [raw, storageKey]);
  const setCurrency = (c: Currency) => { setCurrencyState(c); write("mk-currency", c); };

  const value = useMemo<Store>(() => {
    const price = (p: Pick<Product, "price_usd" | "price_xcd"> | null | undefined) => {
      if (!p) return 0;
      if (currency === "XCD") return Number(p.price_xcd ?? (p.price_usd ?? 0) * USD_TO_XCD);
      return Number(p.price_usd ?? 0);
    };
    const format = (n: number) => `${currency === "XCD" ? "EC$" : "US$"}${n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
    const lines = raw
      .map((l) => ({ ...l, product: products.find((p) => p.id === l.productId)! }))
      .filter((l) => l.product);
    return {
      currency, setCurrency, price, format,
      formatPrice: (p) => format(price(p)),
      lines,
      count: lines.reduce((s, l) => s + l.quantity, 0),
      subtotal: lines.reduce((s, l) => s + price(l.product) * l.quantity, 0),
      add: (id, q = 1) => { setRaw((r) => r.some((l) => l.productId === id) ? r.map((l) => l.productId === id ? { ...l, quantity: l.quantity + q } : l) : [...r, { productId: id, quantity: q }]); setTick((t) => t + 1); },
      setQty: (id, q) => setRaw((r) => q <= 0 ? r.filter((l) => l.productId !== id) : r.map((l) => l.productId === id ? { ...l, quantity: q } : l)),
      remove: (id) => setRaw((r) => r.filter((l) => l.productId !== id)),
      clear: () => setRaw([]),
      addedTick,
    };
  }, [currency, raw, products, addedTick]);

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useStore() {
  const s = useContext(Ctx);
  if (!s) throw new Error("useStore must be used inside <StoreProvider>");
  return s;
}
