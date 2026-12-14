import { useEffect, useRef, useState } from "react";

/** Adds `is-in` once the element scrolls into view (used for draw, stamp and reveal). */
export function useInView<T extends Element>(opts: { once?: boolean; margin?: string; threshold?: number } = {}) {
  const ref = useRef<T | null>(null);
  const [inView, setIn] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") { setIn(true); return; }
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setIn(true); if (opts.once !== false) io.disconnect(); }
      else if (opts.once === false) setIn(false);
    }, { rootMargin: opts.margin ?? "0px 0px -8% 0px", threshold: opts.threshold ?? 0.12 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return [ref, inView] as const;
}

export function useTitle(title: string, noindex = false) {
  useEffect(() => {
    document.title = title;
    let m = document.querySelector('meta[name="robots"]') as HTMLMetaElement | null;
    if (m) m.content = "noindex";
    void noindex;
  }, [title]);
}

export function useReducedMotion() {
  const [r, setR] = useState(() => typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches);
  useEffect(() => {
    const mq = window.matchMedia?.("(prefers-reduced-motion: reduce)");
    if (!mq) return;
    const f = () => setR(mq.matches);
    mq.addEventListener?.("change", f);
    return () => mq.removeEventListener?.("change", f);
  }, []);
  return r;
}

export function useLocalState<T>(key: string, init: T) {
  const [v, setV] = useState<T>(() => {
    try { const s = localStorage.getItem(key); return s ? (JSON.parse(s) as T) : init; } catch { return init; }
  });
  useEffect(() => { try { localStorage.setItem(key, JSON.stringify(v)); } catch { /* ignore */ } }, [key, v]);
  return [v, setV] as const;
}

export const fmtDate = (iso: string, o: Intl.DateTimeFormatOptions = { day: "numeric", month: "short", year: "numeric" }) =>
  new Date(iso.length === 10 ? iso + "T12:00:00" : iso).toLocaleDateString("en-GB", o);
export const usd = (n: number) => "US$" + n.toLocaleString("en-US", { minimumFractionDigits: n % 1 ? 2 : 0, maximumFractionDigits: 2 });
