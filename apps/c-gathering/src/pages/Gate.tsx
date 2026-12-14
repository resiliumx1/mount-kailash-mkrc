import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { media, sm } from "@shared/lib/site";
import { useTitle } from "../lib/util";

function Wreath({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 520 520" className={className} aria-hidden fill="none" stroke="#E9C27A" strokeWidth="1.4">
      <circle cx="260" cy="260" r="236" strokeDasharray="2 7" opacity=".7" />
      <circle cx="260" cy="260" r="200" strokeDasharray="1 5" opacity=".5" />
      {Array.from({ length: 10 }).map((_, i) => (
        <g key={i} transform={`rotate(${i * 36} 260 260)`}>
          <path d="M260 40 C 252 70, 252 100, 260 128 C 268 100, 268 70, 260 40 Z" />
          <path d="M260 84 C 238 78, 226 88, 222 102 C 240 104, 252 98, 260 84 Z" />
          <path d="M260 84 C 282 78, 294 88, 298 102 C 280 104, 268 98, 260 84 Z" />
          <line x1="260" y1="128" x2="260" y2="150" />
        </g>
      ))}
    </svg>
  );
}

export default function Gate() {
  useTitle("Welcome · Mount Kailash Rejuvenation Centre");
  const nav = useNavigate();
  const reduce = useReducedMotion();
  const [open, setOpen] = useState(false);
  const [text, setText] = useState(false);
  const [leaving, setLeaving] = useState(false);
  const [skip, setSkip] = useState(false);
  const done = useRef(false);

  const finish = (fast = false) => {
    if (done.current) return;
    done.current = true;
    try { localStorage.setItem("mkrc-gate-seen", String(Date.now())); } catch { /* ignore */ }
    setLeaving(true);
    setTimeout(() => nav("/", { replace: true }), fast ? 400 : 800);
  };

  useEffect(() => {
    if (reduce) { setOpen(true); setText(true); const t = setTimeout(() => finish(), 2600); return () => clearTimeout(t); }
    const ts = [
      setTimeout(() => setSkip(true), 1000),
      setTimeout(() => setOpen(true), 800),
      setTimeout(() => setText(true), 2300),
      setTimeout(() => finish(), 4400),
    ];
    return () => ts.forEach(clearTimeout);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reduce]);

  const ease = [0.65, 0, 0.35, 1] as const;
  return (
    <motion.main id="main" className="fixed inset-0 z-[100] overflow-hidden bg-green-night text-cream" animate={{ opacity: leaving ? 0 : 1 }} transition={{ duration: 0.8 }}>
      <img src={sm(media.gardenTourWide)} alt="" className="kb absolute inset-0 h-full w-full object-cover opacity-50" />
      <div className="absolute inset-0 bg-gradient-to-b from-green-night/70 via-green/40 to-green-night/90" />
      {!reduce && Array.from({ length: 15 }).map((_, i) => (
        <motion.span key={i} aria-hidden className="absolute h-1 w-1 rounded-full bg-gold"
          style={{ left: `${(i * 67) % 100}%`, top: `${(i * 41) % 100}%` }}
          animate={{ y: [0, -30, 0], opacity: [0.2, 0.9, 0.2] }} transition={{ duration: 4 + (i % 5), repeat: Infinity, delay: i * 0.2 }} />
      ))}

      {/* the lockup, revealed behind the gates */}
      <div className="relative grid h-full place-items-center px-6 text-center">
        <AnimatePresence>
          {text && (
            <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, ease }} className="flex flex-col items-center gap-4">
              <span className="eyebrow">Welcome to</span>
              <h1 className="m-0 font-serif text-[clamp(64px,11vw,180px)] font-normal leading-[0.88]">Mount <i className="text-gold">Kailash</i></h1>
              <p className="m-0 text-[clamp(16px,1.6vw,20px)] uppercase tracking-[0.3em] text-mist">Rejuvenation Centre</p>
              <span className="my-2 flex items-center gap-3 text-gold" aria-hidden><span className="h-px w-16 bg-gold/60" />◆<span className="h-px w-16 bg-gold/60" /></span>
              <p className="m-0 max-w-md font-serif text-[22px] italic leading-snug">Nature's answer for optimum health and well being.</p>
              <p className="m-0 max-w-md text-[15px] text-mist">Ancient botanical wisdom, Caribbean roots, whole-body renewal.</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* gates */}
      {[-1, 1].map((side) => (
        <motion.div key={side} aria-hidden className={`absolute inset-y-0 w-1/2 overflow-hidden border-gold/40 bg-green ${side < 0 ? "left-0 border-r" : "right-0 border-l"}`}
          initial={{ x: "0%" }} animate={{ x: open ? `${side * 100}%` : "0%" }} transition={{ duration: reduce ? 0 : 1.4, ease }}>
          <div className="grain absolute inset-0" />
          <Wreath className={`absolute top-1/2 h-[min(80vh,520px)] w-[min(80vh,520px)] -translate-y-1/2 opacity-80 ${side < 0 ? "right-0 translate-x-1/2" : "left-0 -translate-x-1/2"}`} />
        </motion.div>
      ))}
      <div className="pointer-events-none absolute inset-0 grid place-items-center">
        <motion.img src={media.logoCream} alt="" aria-hidden className="h-40 w-40 drop-shadow-[0_0_24px_rgba(233,194,122,.5)]"
          animate={{ opacity: open ? 0 : 1, scale: open ? 0.7 : 1 }} transition={{ duration: 1.2 }} />
      </div>

      <AnimatePresence>
        {(skip || reduce) && !leaving && (
          <motion.button type="button" aria-label="Skip intro" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="absolute bottom-8 right-6 z-10 min-h-[44px] rounded-full border border-cream/40 px-5 text-[14px] uppercase tracking-[0.18em] text-cream hover:border-gold hover:text-gold"
            onClick={() => finish(true)}>
            {reduce ? "Enter" : "Skip intro"}
          </motion.button>
        )}
      </AnimatePresence>
    </motion.main>
  );
}
