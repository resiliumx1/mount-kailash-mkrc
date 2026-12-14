import { createContext, useCallback, useContext, useRef, useState, type ReactNode } from "react";
import { Link } from "react-router-dom";
import { ICheck } from "./icons";

type T = { id: number; title: string; body?: string; to?: string; action?: string };
const Ctx = createContext<(t: Omit<T, "id">) => void>(() => {});

export function ToastProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<T[]>([]);
  const n = useRef(0);
  const push = useCallback((t: Omit<T, "id">) => {
    const id = ++n.current;
    setItems((x) => [...x.slice(-2), { ...t, id }]);
    setTimeout(() => setItems((x) => x.filter((i) => i.id !== id)), 4200);
  }, []);
  return (
    <Ctx.Provider value={push}>
      {children}
      <div aria-live="polite" className="pointer-events-none fixed inset-x-0 top-[84px] z-[80] flex flex-col items-center gap-2 px-4 sm:items-end sm:pr-8">
        {items.map((t) => (
          <div key={t.id} className="fade pointer-events-auto flex w-full max-w-sm items-start gap-3 rounded-2xl border border-line2 bg-[#1b231c]/95 p-4 shadow-[0_20px_50px_-20px_rgba(0,0,0,.9)] backdrop-blur">
            <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-ember text-coal"><ICheck size={16} /></span>
            <div className="flex flex-1 flex-col gap-0.5">
              <span className="text-[16px]">{t.title}</span>
              {t.body && <span className="text-[14px] text-ash">{t.body}</span>}
            </div>
            {t.to && <Link to={t.to} className="link-u shrink-0 self-center text-[15px]">{t.action ?? "View"}</Link>}
          </div>
        ))}
      </div>
    </Ctx.Provider>
  );
}
export const useToast = () => useContext(Ctx);
