import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useReducedMotion } from "framer-motion";
import { site } from "@shared/lib/site";
import { Logo } from "../components/Icon";

const RING = ["#E8B84B", "#2BA6C9", "#C9A27A", "#D4607A", "#4E9A4F", "#E2B52C", "#E08A2E", "#1E9C93", "#C0392B", "#8E44AD", "#7E6BB0", "#E2553F"];

/** Intro: two cabinet doors, each studded with the formula label colours, swing open onto the lockup, then home. */
export default function Gate() {
  const nav = useNavigate();
  const reduce = useReducedMotion();
  const [stage, setStage] = useState(0); // 0 closed, 1 open, 2 text, 3 leaving
  useEffect(() => { document.title = site.name; }, []);
  useEffect(() => {
    const t = reduce
      ? [setTimeout(() => setStage(2), 50), setTimeout(() => setStage(3), 1600), setTimeout(() => nav("/", { replace: true }), 2000)]
      : [setTimeout(() => setStage(1), 800), setTimeout(() => setStage(2), 2200), setTimeout(() => setStage(3), 4400), setTimeout(() => nav("/", { replace: true }), 5200)];
    try { localStorage.setItem("mk-b-gate-seen", String(Date.now())); } catch { /* */ }
    return () => t.forEach(clearTimeout);
  }, [nav, reduce]);
  const skip = () => { setStage(3); setTimeout(() => nav("/", { replace: true }), 400); };
  const door = (side: "l" | "r") => (
    <div className="absolute inset-y-0 w-1/2 overflow-hidden bg-deep transition-transform duration-[1400ms] ease-[cubic-bezier(.65,0,.35,1)]"
      style={{ [side === "l" ? "left" : "right"]: 0, transform: stage >= 1 ? `translateX(${side === "l" ? "-100%" : "100%"})` : "none" }}>
      <div className="absolute inset-0 grid grid-cols-3 content-center gap-5 p-[8vw] opacity-90 sm:grid-cols-4">
        {RING.slice(side === "l" ? 0 : 6, side === "l" ? 6 : 12).concat(RING.slice(side === "l" ? 6 : 0, side === "l" ? 12 : 6)).map((c, i) => (
          <span key={i} className="mx-auto aspect-square w-full max-w-[90px] rounded-full" style={{ background: c, opacity: 0.85 }} />
        ))}
      </div>
      <div className={`absolute inset-y-0 ${side === "l" ? "right-0" : "left-0"} w-[3px] bg-[#E9C27A]/60`} />
    </div>
  );
  return (
    <div className={`fixed inset-0 z-[100] overflow-hidden bg-paper transition-opacity duration-700 ${stage === 3 ? "opacity-0" : "opacity-100"}`} role="dialog" aria-label="Welcome to Mount Kailash">
      <div className="absolute inset-0 flex flex-col items-center justify-center gap-5 px-6 text-center">
        <div className={`transition-all duration-700 ${stage >= 2 ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"}`}>
          <div className="flex flex-col items-center gap-4">
            <span className="flex gap-1.5" aria-hidden>{RING.map((c) => <span key={c} className="h-2.5 w-2.5 rounded-full" style={{ background: c }} />)}</span>
            <Logo size={84} />
            <span className="font-mono text-[12px] uppercase tracking-[0.3em] text-muted">Welcome to</span>
            <h1 className="display m-0 text-[clamp(48px,9vw,120px)] leading-[0.9] tracking-[-0.03em]">Mount Kailash</h1>
            <span className="text-[20px] text-moss">Rejuvenation Centre</span>
            <span className="mt-2 max-w-[520px] text-[17px] text-moss">Nature's answer for optimum health and well being. Ancient botanical wisdom, Caribbean roots, whole-body renewal.</span>
          </div>
        </div>
      </div>
      {!reduce && door("l")}
      {!reduce && door("r")}
      <button type="button" onClick={skip} className="absolute bottom-6 right-6 z-10 min-h-[44px] rounded-full bg-white/90 px-5 text-[15px] text-deep shadow" aria-label="Skip intro">Skip intro</button>
    </div>
  );
}
