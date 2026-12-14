import { Link, useLocation } from "react-router-dom";
import { useTitle } from "@/lib/hooks";
import { Botanical } from "@/components/Botanical";
import { Stamp } from "@/components/ui";

const GONE = /\/(wp-content|wp-admin|wp-includes|category|tag)\/|\/wp-login\.php|\/xmlrpc\.php/;

export default function NotFound() {
  const { pathname, search } = useLocation();
  const gone = GONE.test(pathname + "/") || /[?&]p=\d+/.test(search);
  useTitle(gone ? "Page Removed — Mount Kailash Rejuvenation Centre, Saint Lucia" : "Lost in the Forest — 404 | Mount Kailash Rejuvenation Centre", true);
  return (
    <section className="relative overflow-hidden">
      <div className="wrap grid min-h-[72vh] items-center gap-10 py-16 lg:grid-cols-[1.2fr_1fr]">
        <div>
          <p className="font-mono text-[13px] text-seal">Specimen not found · No. 404</p>
          <h1 className="h-display mt-4 text-[clamp(56px,8vw,128px)]">{gone ? "This page is gone for good." : "Lost in the forest?"}</h1>
          <p className="lede mt-6 max-w-[560px]">{gone ? "This address belonged to our old website and has been permanently removed. Everything from Mount Kailash Rejuvenation Centre now lives on the pages below." : "The path you're looking for may have moved, but your journey back to balance starts here."}</p>
          <div className="mt-9 flex flex-wrap gap-3"><Link to="/" className="btn-ink">Return home</Link><Link to="/shop" className="btn-line">Shop remedies</Link></div>
          <p className="mt-8 break-all font-mono text-[11px] uppercase tracking-[0.1em] text-ink-mute">Missing path: {pathname}</p>
        </div>
        <div className="relative mx-auto w-full max-w-[420px]">
          <div className="relative bg-card p-6 pb-16 shadow-[0_24px_50px_rgba(29,42,34,.14)]" style={{ transform: "rotate(-2deg)" }}>
            <div className="flex justify-between font-mono text-[11px] text-ink-mute"><span>Herbarium sheet</span><span>404</span></div>
            <div className="mt-4 grid aspect-[3/4] place-items-center border border-dashed border-ink/30">
              <Botanical kind="leaf" seed={404} sway className="h-[78%] w-[60%] text-ink/40" label="An empty herbarium sheet with a faint outline of a leaf" />
            </div>
            <p className="absolute bottom-5 left-6 font-display text-[20px] italic text-ink-soft">Specimen missing</p>
            <span className="tape absolute -top-3 left-10 h-7 w-24 rotate-[-6deg]" aria-hidden />
          </div>
          <Stamp className="absolute -bottom-3 -right-2" rotate={8}>{gone ? "Removed" : "Not on file"}</Stamp>
        </div>
      </div>
    </section>
  );
}
