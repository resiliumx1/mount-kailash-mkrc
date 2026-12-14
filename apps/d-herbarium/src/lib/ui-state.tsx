import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from "react";

type Toast = { id: number; title: string; body?: string; action?: { label: string; to: string } };
type UI = {
  compare: string[];
  toggleCompare: (id: string) => void;
  removeCompare: (id: string) => void;
  clearCompare: () => void;
  setCompare: (ids: string[]) => void;
  toasts: Toast[];
  toast: (t: Omit<Toast, "id">) => void;
  dismiss: (id: number) => void;
  chatOpen: boolean;
  setChatOpen: (b: boolean) => void;
};
const Ctx = createContext<UI | null>(null);
const KEY = "mk-d-compare";

export function UIProvider({ children }: { children: ReactNode }) {
  const [compare, setCmp] = useState<string[]>(() => { try { return JSON.parse(localStorage.getItem(KEY) || "[]"); } catch { return []; } });
  const [toasts, setToasts] = useState<Toast[]>([]);
  const [chatOpen, setChatOpen] = useState(false);
  const n = useRef(0);
  useEffect(() => { try { localStorage.setItem(KEY, JSON.stringify(compare)); } catch { /* */ } }, [compare]);
  const dismiss = useCallback((id: number) => setToasts((t) => t.filter((x) => x.id !== id)), []);
  const toast = useCallback((t: Omit<Toast, "id">) => {
    const id = ++n.current;
    setToasts((all) => [...all.slice(-2), { ...t, id }]);
    setTimeout(() => dismiss(id), 4200);
  }, [dismiss]);
  const value = useMemo<UI>(() => ({
    compare,
    toggleCompare: (id) => {
      if (compare.includes(id)) { setCmp(compare.filter((x) => x !== id)); return; }
      if (compare.length >= 3) { toast({ title: "Three specimens at most", body: "Remove one from the tray to add another." }); return; }
      setCmp([...compare, id]);
      toast({ title: "Laid on the comparison tray", action: { label: "Compare", to: "/compare" } });
    },
    removeCompare: (id) => setCmp((c) => c.filter((x) => x !== id)),
    clearCompare: () => setCmp([]),
    setCompare: (ids) => setCmp(ids.slice(0, 3)),
    toasts, toast, dismiss, chatOpen, setChatOpen,
  }), [compare, toasts, toast, dismiss, chatOpen]);
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}
export function useUI() {
  const c = useContext(Ctx);
  if (!c) throw new Error("useUI outside provider");
  return c;
}
