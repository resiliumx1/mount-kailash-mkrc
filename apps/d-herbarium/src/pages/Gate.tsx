import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { site } from "@shared/lib/site";
import { useReducedMotion, useTitle } from "@/lib/hooks";
import { Botanical, Ridge } from "@/components/Botanical";
import { Seal } from "@/components/ui";

/** A ring of drawn sprigs, split down the middle across the two gate leaves. */
function Wreath({ half }: { half: "l" | "r" }) {
  return (
    <div className="pointer-events-none absolute top-1/2 h-[min(78vw,560px)] w-[min(78vw,560px)] -translate-y-1/2" style={half === "l" ? { right: "calc(min(78vw,560px) / -2)" } : { left: "calc(min(78vw,560px) / -2)" }} aria-hidden>
      {Array.from({ length: 10 }, (_, i) => (
        <div key={i} className="absolute left-1/2 top-1/2 h-1/2 w-[18%] origin-top -translate-x-1/2" style={{ transform: `rotate(${i * 36 + 18}deg)` }}>
          <Botanical kind={i % 2 ? "sprig" : "fern"} seed={i * 5 + 2} delay={0.05 + i * 0.06} duration={1.6} className="absolute bottom-0 h-[62%] w-full text-sulfur/80" />
        </div>
      ))}
      <div className="absolute inset-[16%] rounded-full border border-dashed border-sulfur/50" />
      <div className="absolute inset-[6%] rounded-full border border-sulfur/30" />
    </div>
  );
}

export default function Gate() {
  useTitle(`${site.name} — Welcome`);
  const reduced = useReducedMotion();
  const navigate = useNavigate();
  const [stage, setStage] = useState(0);
  const [leaving, setLeaving] = useState(false);
  const [skip, setSkip] = useState(false);
  const finish = () => { setLeaving(true); try { localStorage.setItem("mkrc-gate-seen", String(Date.now())); } catch { /* */ } window.setTimeout(() => navigate("/", { replace: true }), reduced ? 0 : 450); };

  useEffect(() => {
    if (reduced) { setStage(2); return; }
    const t = [window.setTimeout(() => setStage(1), 1000), window.setTimeout(() => setStage(2), 2500), window.setTimeout(() => setSkip(true), 1000), window.setTimeout(finish, 5600)];
    return () => t.forEach(window.clearTimeout);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reduced]);

  const open = stage >= 1;
  const leaf = "absolute inset-y-0 w-1/2 overflow-hidden bg-canopy-deep transition-transform duration-[1400ms] ease-[cubic-bezier(.7,0,.2,1)]";
  return (
    <div className={`fixed inset-0 z-[90] overflow-hidden bg-ash transition-opacity duration-500 ${leaving ? "opacity-0" : "opacity-100"}`}>
      {/* revealed behind the gate */}
      <div className="absolute inset-0 grid place-items-center px-6 text-center">
        <div className={`transition-all duration-1000 ${stage >= 2 || reduced ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"}`}>
          <p className="tag-mono text-ink-soft">Welcome to</p>
          <h1 className="h-display mt-4 text-[clamp(56px,10vw,150px)]">Mount Kailash</h1>
          <p className="mt-2 font-display text-[clamp(22px,2.6vw,34px)] italic text-ink-soft">Rejuvenation Centre</p>
          <div className="mx-auto my-6 flex w-48 items-center gap-3 text-moss" aria-hidden><span className="h-px flex-1 bg-current" /><span className="h-2 w-2 rotate-45 bg-sulfur" /><span className="h-px flex-1 bg-current" /></div>
          <p className="text-[18px] text-ink-soft">Nature's answer for optimum health and well being.</p>
          <p className="mt-1 text-[16px] text-ink-mute">Ancient botanical wisdom, Caribbean roots, whole-body renewal.</p>
          {reduced && <button type="button" onClick={finish} className="btn-ink mt-8">Enter</button>}
        </div>
        <Ridge className="absolute bottom-0 left-0 w-full opacity-90" />
      </div>
      {/* gate leaves */}
      {!reduced && (
        <>
          <div className={`${leaf} left-0 border-r border-sulfur/30 ${open ? "-translate-x-full" : ""}`}><Wreath half="l" /></div>
          <div className={`${leaf} right-0 border-l border-sulfur/30 ${open ? "translate-x-full" : ""}`}><Wreath half="r" /></div>
          <div className={`pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 transition-all duration-700 ${open ? "scale-75 opacity-0" : "opacity-100"}`}>
            <div className="grid h-[132px] w-[132px] place-items-center rounded-full bg-canopy-deep"><Seal text="MOUNT KAILASH · SAINT LUCIA · " center={<span className="text-sulfur">MK</span>} size={120} /></div>
          </div>
        </>
      )}
      {!reduced && <button type="button" onClick={finish} aria-label="Skip intro" className={`absolute bottom-6 right-6 z-[2] min-h-[44px] rounded-full border px-5 font-mono text-[13px] transition-opacity duration-500 ${stage >= 1 ? "border-ink/40 text-ink" : "border-paper/40 text-paper"} ${skip ? "opacity-100" : "pointer-events-none opacity-0"}`}>Skip intro</button>}
    </div>
  );
}
