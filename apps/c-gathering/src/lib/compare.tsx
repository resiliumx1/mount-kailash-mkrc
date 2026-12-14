import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

type Compare = { ids: string[]; toggle: (id: string) => void; has: (id: string) => boolean; clear: () => void; remove: (id: string) => void; full: boolean };
const Ctx = createContext<Compare | null>(null);
const KEY = "mk-c-compare";

export function CompareProvider({ children }: { children: ReactNode }) {
  const [ids, setIds] = useState<string[]>(() => {
    try { return JSON.parse(sessionStorage.getItem(KEY) || "[]"); } catch { return []; }
  });
  useEffect(() => {
    try { sessionStorage.setItem(KEY, JSON.stringify(ids)); } catch { /* ignore */ }
  }, [ids]);
  const value: Compare = {
    ids,
    full: ids.length >= 3,
    has: (id) => ids.includes(id),
    toggle: (id) => setIds((s) => (s.includes(id) ? s.filter((x) => x !== id) : s.length >= 3 ? s : [...s, id])),
    remove: (id) => setIds((s) => s.filter((x) => x !== id)),
    clear: () => setIds([]),
  };
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useCompare() {
  const c = useContext(Ctx);
  if (!c) throw new Error("useCompare outside provider");
  return c;
}
