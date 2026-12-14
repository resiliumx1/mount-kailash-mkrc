import { Link, useLocation } from "react-router-dom";
import { useTitle } from "../lib/ui";
import { Icon } from "../components/Icon";

const BOTTLES = ["#E8B84B", "#2BA6C9", "#D4607A", "#4E9A4F", "#7E6BB0", "#E08A2E", "#C0392B"];
const GONE = /\/(wp-content|wp-admin|wp-includes|category|tag)\b|wp-login\.php|xmlrpc\.php/;

export default function NotFound() {
  const { pathname, search } = useLocation();
  const gone = GONE.test(pathname) || /[?&]p=\d+/.test(search);
  useTitle(gone ? "Page removed" : "Lost in the forest");
  return (
    <section className="wrap flex min-h-[72vh] flex-col items-center justify-center gap-8 py-20 text-center">
      <div className="flex items-end gap-2 sm:gap-3" aria-hidden>
        {BOTTLES.map((c, i) => (
          <span key={c} className="bob flex flex-col items-center" style={{ animationDelay: `${i * 0.25}s` }}>
            <span className="h-3 w-5 rounded-t-[4px] bg-deep/80 sm:w-6" />
            <span className="grid h-16 w-10 place-items-center rounded-[10px] bg-[#8a5a22]/85 sm:h-24 sm:w-14" style={{ opacity: i === 3 ? 0.18 : 1 }}>
              <span className="h-6 w-6 rounded-full sm:h-9 sm:w-9" style={{ background: c }} />
            </span>
          </span>
        ))}
      </div>
      <p className="m-0 font-mono text-[13px] uppercase tracking-[0.2em] text-muted">404 · one bottle missing from the shelf</p>
      <h1 className="h-xl m-0 max-w-[900px]">{gone ? "This page is gone for good." : "Lost in the forest?"}</h1>
      <p className="lede m-0 max-w-[600px]">
        {gone
          ? "This address belonged to our old website and has been permanently removed. Everything from Mount Kailash now lives on the pages below."
          : "The path you're looking for may have moved, but your journey back to balance starts here."}
      </p>
      <div className="flex flex-wrap justify-center gap-3">
        <Link to="/" className="btn btn-deep">Return home <Icon name="arrow" size={18} /></Link>
        <Link to="/shop" className="btn btn-line">Shop remedies</Link>
      </div>
      <p className="m-0 font-mono text-[12px] text-muted">Missing path: {pathname}</p>
    </section>
  );
}
