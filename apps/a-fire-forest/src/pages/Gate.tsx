import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { media } from "@shared/lib/site";
import { Embers, useTitle } from "../lib/ui";

const KEY = "mkrc-gate-seen";
const BOT = /googlebot|bingbot|lighthouse|pagespeed|headlesschrome|prerender/i;

/** Splash intro: the doors part on the fire, the name rises, then home. */
export default function Gate() {
  useTitle("Welcome | Mount Kailash Rejuvenation Centre");
  const nav = useNavigate();
  const [phase, setPhase] = useState(0); // 0 closed, 1 open, 2 text, 3 leaving
  const [skip, setSkip] = useState(false);
  const timers = useRef<number[]>([]);
  const finish = () => {
    timers.current.forEach(clearTimeout);
    try { localStorage.setItem(KEY, String(Date.now())); } catch { /* ignore */ }
    setPhase(3);
    window.setTimeout(() => nav("/", { replace: true }), 450);
  };
  useEffect(() => {
    let seen = 0;
    try { seen = Number(localStorage.getItem(KEY) || 0); } catch { /* ignore */ }
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const repeat = new URLSearchParams(window.location.search).has("replay") || window.location.hash.includes("replay");
    if (!repeat && (BOT.test(navigator.userAgent) || Date.now() - seen < 7 * 864e5)) { nav("/", { replace: true }); return; }
    const t = (ms: number, f: () => void) => timers.current.push(window.setTimeout(f, reduce ? Math.min(ms, 300) : ms));
    t(800, () => setPhase(1));
    t(1000, () => setSkip(true));
    t(2300, () => setPhase(2));
    t(reduce ? 2500 : 5200, finish);
    return () => timers.current.forEach(clearTimeout);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className={`fixed inset-0 z-[100] overflow-hidden bg-night transition-opacity duration-500 ${phase === 3 ? "opacity-0" : "opacity-100"}`}>
      <img src={media.coconutMilkWoodfire} alt="" className="kb absolute inset-0 h-full w-full object-cover" />
      <div className="heat absolute inset-0" style={{ background: "radial-gradient(ellipse at 50% 80%, rgba(255,120,40,.35), transparent 60%)" }} />
      <div className="absolute inset-0 bg-night/55" />
      <Embers count={24} />
      {/* doors */}
      <div aria-hidden="true" className="absolute inset-y-0 left-0 w-1/2 bg-[#0b100c] transition-transform duration-[1400ms] ease-[cubic-bezier(.7,0,.3,1)]" style={{ transform: phase >= 1 ? "translateX(-100%)" : "none", boxShadow: "inset -1px 0 0 #2b332c" }} />
      <div aria-hidden="true" className="absolute inset-y-0 right-0 w-1/2 bg-[#0b100c] transition-transform duration-[1400ms] ease-[cubic-bezier(.7,0,.3,1)]" style={{ transform: phase >= 1 ? "translateX(100%)" : "none", boxShadow: "inset 1px 0 0 #2b332c" }} />
      <img aria-hidden="true" src={media.logoCream} alt="" className="absolute left-1/2 top-1/2 h-32 w-32 -translate-x-1/2 -translate-y-1/2 transition-all duration-700" style={{ opacity: phase >= 1 ? 0 : 1, transform: `translate(-50%,-50%) scale(${phase >= 1 ? 0.7 : 1})`, filter: "drop-shadow(0 0 24px rgba(232,163,107,.6))" }} />
      <div className={`absolute inset-0 flex flex-col items-center justify-center gap-3 px-6 text-center transition-all duration-[900ms] ${phase >= 2 ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"}`}>
        <span className="text-[18px] text-ember">Welcome to</span>
        <h1 className="m-0 text-[clamp(56px,10vw,140px)] font-light leading-[0.9] tracking-[-0.03em]">Mount Kailash</h1>
        <span className="text-[clamp(20px,2.4vw,30px)] font-light text-soft">Rejuvenation Centre</span>
        <span aria-hidden="true" className="my-3 flex items-center gap-3 text-ember"><span className="h-px w-16 bg-ember/60" />◆<span className="h-px w-16 bg-ember/60" /></span>
        <p className="m-0 max-w-xl text-[18px] leading-relaxed text-body">Nature's answer for optimum health and well being.<br />Ancient botanical wisdom, Caribbean roots, whole-body renewal.</p>
      </div>
      {skip && phase < 3 && <button type="button" onClick={finish} aria-label="Skip intro" className="fadein absolute bottom-8 right-8 min-h-[48px] rounded-full border border-line2 bg-night/60 px-6 text-[15px] backdrop-blur hover:border-ember">Skip intro</button>}
    </div>
  );
}
