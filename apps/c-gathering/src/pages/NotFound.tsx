import { useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import { media, sm } from "@shared/lib/site";
import { I } from "../components/ui";
import { useTitle } from "../lib/util";

const GONE = /\/wp-content\/|\/wp-admin|\/wp-includes\/|\/wp-login\.php|\/xmlrpc\.php|\/category\/|\/tag\//;

export default function NotFound() {
  const { pathname, search } = useLocation();
  const gone = GONE.test(pathname) || /[?&]p=\d+/.test(search);
  const reduce = useReducedMotion();
  useTitle(gone ? "Page Removed — Mount Kailash Rejuvenation Centre, Saint Lucia" : "Lost in the Forest — 404 | Mount Kailash Rejuvenation Centre");
  useEffect(() => {
    const m = document.createElement("meta"); m.name = "robots"; m.content = "noindex,follow"; document.head.appendChild(m);
    return () => { m.remove(); };
  }, []);

  return (
    <section className="relative min-h-[86vh] overflow-hidden">
      <img decoding="async" src={sm(media.gardenTourAlt)} alt="" className="kb absolute inset-0 h-full w-full object-cover opacity-35" />
      <div className="absolute inset-0 bg-[radial-gradient(120%_80%_at_20%_0%,rgba(25,51,37,.5)_0%,#0f2318_60%,#0b1a12_100%)]" />
      {!reduce && Array.from({ length: 9 }).map((_, i) => (
        <motion.svg key={i} aria-hidden viewBox="0 0 24 24" className="absolute h-6 w-6 text-gold/60" fill="none" stroke="currentColor" strokeWidth="1"
          style={{ left: `${8 + i * 10}%`, top: "-5%" }}
          animate={{ y: ["0vh", "105vh"], x: [0, i % 2 ? 40 : -40, 0], rotate: [0, 180, 360] }}
          transition={{ duration: 14 + i, repeat: Infinity, delay: i * 1.3, ease: "linear" }}>
          <path d="M12 2c5 4 6 10 0 20C6 12 7 6 12 2Z" /><path d="M12 6v14" />
        </motion.svg>
      ))}
      <div className="wrap relative flex min-h-[86vh] flex-col items-start justify-center gap-6 py-20">
        <span className="eyebrow">{gone ? "Removed · old website" : "404 · off the path"}</span>
        <p className="m-0 font-serif text-[clamp(120px,22vw,320px)] italic leading-[0.8] text-gold" aria-hidden>404</p>
        <h1 className="m-0 font-serif text-[clamp(44px,5.6vw,84px)] font-normal leading-[0.95]">{gone ? <>This page is gone <i className="text-gold">for good.</i></> : <>Lost in the <i className="text-gold">forest?</i></>}</h1>
        <p className="lede m-0 max-w-[560px]">{gone
          ? "This address belonged to our old website and has been permanently removed. Everything from Mount Kailash Rejuvenation Centre in Saint Lucia now lives on the pages below."
          : "The path you're looking for may have moved, but your journey back to balance starts here."}</p>
        <div className="flex flex-wrap gap-3">
          <Link to="/" className="btn btn-gold">Return home {I.arrow({ size: 16 })}</Link>
          <Link to="/shop" className="btn btn-ghost">Shop remedies</Link>
          <Link to="/consultations" className="btn btn-ghost">Book a consultation</Link>
        </div>
        <p className="m-0 mt-4 break-all text-[12px] uppercase tracking-[0.18em] text-gold/70">Missing path: {pathname}</p>
      </div>
    </section>
  );
}
