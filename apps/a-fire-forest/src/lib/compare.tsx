import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

/** Compare list (max 3), kept in localStorage like the live site. */
type C = { ids: string[]; toggle: (id: string) => "added" | "removed" | "full"; remove: (id: string) => void; clear: () => void; has: (id: string) => boolean; dismissed: boolean; dismiss: () => void };
const Ctx = createContext<C | null>(null);
const KEY = "mk-a-compare";

export function CompareProvider({ children }: { children: ReactNode }) {
  const [ids, setIds] = useState<string[]>(() => { try { return JSON.parse(localStorage.getItem(KEY) || "[]"); } catch { return []; } });
  const [dismissed, setDismissed] = useState(false);
  useEffect(() => { try { localStorage.setItem(KEY, JSON.stringify(ids)); } catch { /* ignore */ } }, [ids]);
  const value: C = {
    ids,
    has: (id) => ids.includes(id),
    toggle: (id) => {
      if (ids.includes(id)) { setIds(ids.filter((x) => x !== id)); return "removed"; }
      if (ids.length >= 3) return "full";
      setIds([...ids, id]); setDismissed(false); return "added";
    },
    remove: (id) => setIds(ids.filter((x) => x !== id)),
    clear: () => setIds([]),
    dismissed, dismiss: () => setDismissed(true),
  };
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}
export function useCompare() { const c = useContext(Ctx); if (!c) throw new Error("CompareProvider missing"); return c; }
