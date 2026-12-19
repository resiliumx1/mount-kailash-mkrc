import { useEffect, useMemo, useRef, useState } from "react";
import { Link, NavLink, Outlet, useLocation, useNavigate } from "react-router-dom";
import { adminNav } from "@shared/admin/model";
import { SAMPLE_NOTICE, customers, products } from "@shared/admin/sample";
import { media } from "@shared/lib/site";
import { useAdmin, ME } from "./store";
import { navBadges } from "./derive";
import { Ico, Toasts, cx } from "./ui";

function Nav({ onNavigate }: { onNavigate?: () => void }) {
  const { s } = useAdmin();
  const badges = navBadges(s);
  return (
    <nav aria-label="Admin sections" className="space-y-5">
      {adminNav.map((g) => (
        <div key={g.group}>
          <p className="px-3 pb-1.5 text-[11.5px] uppercase tracking-[0.2em] text-gold/80">{g.group}</p>
          <ul className="space-y-0.5">
            {g.items.map((it) => (
              <li key={it.path}>
                <NavLink to={it.path} end={it.path === "/admin"} onClick={onNavigate}
                  className={({ isActive }) => cx("group relative flex min-h-[38px] items-center justify-between gap-2 rounded-lg px-3 text-[14.5px] transition-colors",
                    isActive ? "bg-cream/10 text-cream before:absolute before:left-0 before:top-2 before:bottom-2 before:w-[3px] before:rounded-full before:bg-gold" : "text-mist/85 hover:bg-cream/5 hover:text-cream")}>
                  <span>{it.label}</span>
                  {badges[it.path] ? <span className="rounded-full bg-gold/90 px-1.5 text-[11.5px] font-medium tabular-nums text-ink" aria-label={`${badges[it.path]} need attention`}>{badges[it.path]}</span> : null}
                </NavLink>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </nav>
  );
}

function SideFooter() {
  return (
    <div className="space-y-2 border-t border-cream/10 px-3 pt-4 text-[13px] text-mist/80">
      <p>Signed in as <span className="text-cream">{ME.replace(" (sample login)", "")}</span><br /><span className="text-mist/60">Owner · sample login</span></p>
      <div className="flex flex-wrap gap-x-4 gap-y-1">
        <Link to="/" className="hover:text-gold">Back to site</Link>
        <Link to="/admin/login" className="hover:text-gold">Sign out</Link>
      </div>
    </div>
  );
}

function Brand() {
  return (
    <Link to="/admin" className="flex items-center gap-3 px-3">
      <img src={media.logoCream} alt="" width={34} height={34} className="h-[34px] w-[34px]" />
      <span className="leading-tight"><span className="display block text-[21px] text-cream">Mount Kailash</span><span className="text-[11.5px] uppercase tracking-[0.2em] text-gold/85">Staff admin</span></span>
    </Link>
  );
}

type Hit = { group: string; label: string; sub: string; to: string };
function Palette({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { s } = useAdmin();
  const nav = useNavigate();
  const [q, setQ] = useState("");
  const [i, setI] = useState(0);
  const input = useRef<HTMLInputElement>(null);
  useEffect(() => { if (open) { setQ(""); setI(0); window.setTimeout(() => input.current?.focus(), 10); } }, [open]);
  const hits = useMemo<Hit[]>(() => {
    const t = q.trim().toLowerCase();
    const pages = adminNav.flatMap((g) => g.items.map((x) => ({ group: "Pages", label: x.label, sub: x.hint, to: x.path })));
    if (!t) return pages;
    const m = (x: string) => x.toLowerCase().includes(t);
    return [
      ...pages.filter((p) => m(p.label) || m(p.sub)),
      ...s.orders.filter((o) => m(o.number) || m(customers.find((c) => c.id === o.customerId)?.name ?? "")).slice(0, 6)
        .map((o) => ({ group: "Orders", label: o.number + (o.isTest ? " (test)" : ""), sub: customers.find((c) => c.id === o.customerId)?.name ?? "", to: `/admin/orders/${o.number}` })),
      ...customers.filter((c) => m(c.name) || m(c.email)).slice(0, 6).map((c) => ({ group: "Customers", label: c.name, sub: `${c.city} · ${c.email}`, to: `/admin/customers/${c.id}` })),
      ...products.filter((p) => m(p.name)).slice(0, 6).map((p) => ({ group: "Products", label: p.name, sub: p.product_type ?? "", to: `/admin/products/${p.slug}` })),
    ];
  }, [q, s.orders]);
  useEffect(() => {
    if (!open) return;
    const k = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    document.addEventListener("keydown", k);
    return () => document.removeEventListener("keydown", k);
  }, [open, onClose]);
  if (!open) return null;
  const go = (h: Hit) => { onClose(); nav(h.to); };
  return (
    <div className="fixed inset-0 z-[85] flex items-start justify-center bg-green-night/55 p-3 pt-[10vh]" onMouseDown={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <div role="dialog" aria-modal="true" aria-label="Search the admin" className="adm on-cream w-full max-w-[620px] overflow-hidden rounded-2xl bg-[#fdfbf8] shadow-2xl">
        <div className="flex items-center gap-3 border-b border-[#ebe3d6] px-4">
          <span className="text-ink-mute">{Ico.search()}</span>
          <label htmlFor="adm-pal" className="sr-only">Search pages, orders, customers and products</label>
          <input id="adm-pal" ref={input} value={q} onChange={(e) => { setQ(e.target.value); setI(0); }} placeholder="Search pages, orders, customers, products"
            role="combobox" aria-expanded="true" aria-controls="adm-pal-list" aria-activedescendant={hits[i] ? `pal-${i}` : undefined}
            onKeyDown={(e) => {
              if (e.key === "ArrowDown") { e.preventDefault(); setI((x) => Math.min(x + 1, hits.length - 1)); }
              if (e.key === "ArrowUp") { e.preventDefault(); setI((x) => Math.max(x - 1, 0)); }
              if (e.key === "Enter" && hits[i]) go(hits[i]);
            }}
            className="min-h-[54px] flex-1 bg-transparent text-[16px] text-ink placeholder:text-ink-mute/70 focus:outline-none" />
          <kbd className="hidden rounded border border-green/20 px-1.5 text-[12px] text-ink-mute sm:inline">Esc</kbd>
        </div>
        <ul id="adm-pal-list" role="listbox" aria-label="Results" className="max-h-[60vh] overflow-y-auto py-2">
          {hits.length === 0 && <li className="px-4 py-6 text-center text-[14px] text-ink-mute">Nothing matches “{q}”.</li>}
          {hits.map((h, k) => (
            <li key={h.group + h.to} id={`pal-${k}`} role="option" aria-selected={k === i}>
              {(k === 0 || hits[k - 1].group !== h.group) && <p className="px-4 pb-1 pt-2 text-[11.5px] uppercase tracking-[0.18em] text-ink-mute">{h.group}</p>}
              <button type="button" onMouseEnter={() => setI(k)} onClick={() => go(h)} tabIndex={-1}
                className={cx("flex w-full items-baseline justify-between gap-3 px-4 py-2 text-left", k === i && "bg-green/[.06]")}>
                <span className="text-[14.5px] text-ink">{h.label}</span><span className="truncate text-[13px] text-ink-mute">{h.sub}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default function AdminLayout() {
  const [drawer, setDrawer] = useState(false);
  const [pal, setPal] = useState(false);
  const loc = useLocation();
  useEffect(() => { setDrawer(false); }, [loc.pathname]);
  useEffect(() => {
    const k = (e: KeyboardEvent) => { if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") { e.preventDefault(); setPal((v) => !v); } };
    document.addEventListener("keydown", k);
    return () => document.removeEventListener("keydown", k);
  }, []);
  useEffect(() => {
    if (!drawer) return;
    const k = (e: KeyboardEvent) => { if (e.key === "Escape") setDrawer(false); };
    document.addEventListener("keydown", k);
    return () => document.removeEventListener("keydown", k);
  }, [drawer]);
  const group = adminNav.find((g) => g.items.some((x) => (x.path === "/admin" ? loc.pathname === "/admin" : loc.pathname.startsWith(x.path))));
  return (
    <div className="adm on-cream min-h-screen bg-[#f3eee6] text-ink">
      <a href="#adm-main" className="sr-only z-[95] rounded bg-gold px-3 py-2 text-ink focus:not-sr-only focus:fixed focus:left-3 focus:top-3">Skip to content</a>
      <aside className="adm-side fixed inset-y-0 left-0 z-40 hidden w-[264px] flex-col gap-6 overflow-y-auto bg-green-deep px-3 py-5 lg:flex" aria-label="Sidebar">
        <Brand />
        <div className="flex-1"><Nav /></div>
        <SideFooter />
      </aside>

      {drawer && (
        <div className="fixed inset-0 z-[70] lg:hidden">
          <div className="absolute inset-0 bg-green-night/60" onClick={() => setDrawer(false)} aria-hidden="true" />
          <aside role="dialog" aria-modal="true" aria-label="Admin menu" className="adm-side absolute inset-y-0 left-0 flex w-[min(300px,86vw)] flex-col gap-6 overflow-y-auto bg-green-deep px-3 py-5">
            <div className="flex items-center justify-between"><Brand /><button type="button" onClick={() => setDrawer(false)} aria-label="Close menu" className="grid h-10 w-10 place-items-center rounded-full text-cream hover:text-gold">{Ico.close()}</button></div>
            <div className="flex-1"><Nav onNavigate={() => setDrawer(false)} /></div>
            <SideFooter />
          </aside>
        </div>
      )}

      <div className="lg:pl-[264px]">
        <header className="no-print sticky top-0 z-30 border-b border-[#e2d9cb] bg-[#f3eee6]/95 backdrop-blur">
          <div className="mx-auto flex h-[60px] max-w-[1400px] items-center gap-3 px-4 sm:px-6 lg:px-8">
            <button type="button" onClick={() => setDrawer(true)} aria-label="Open menu" aria-expanded={drawer} className="grid h-10 w-10 shrink-0 place-items-center rounded-full text-green hover:bg-green/5 lg:hidden">{Ico.menu()}</button>
            <p className="hidden min-w-0 truncate text-[13.5px] text-ink-mute md:block">{group?.group ?? "Admin"}</p>
            <button type="button" onClick={() => setPal(true)} aria-haspopup="dialog"
              className="ml-auto flex min-h-[40px] w-full max-w-[420px] items-center gap-2 rounded-full border border-green/15 bg-white/70 px-3.5 text-left text-[14px] text-ink-mute hover:border-green/40">
              {Ico.search()}<span className="flex-1 truncate">Search orders, customers, products…</span>
              <kbd className="hidden rounded border border-green/15 px-1.5 text-[11.5px] sm:inline">Ctrl K</kbd>
            </button>
            <span className="hidden shrink-0 rounded-full bg-gold/25 px-2.5 py-1 text-[12px] font-medium text-[#7a5415] sm:inline">Preview</span>
          </div>
          <p className="border-t border-[#e9dfcf] bg-[#efe6d6] px-4 py-1.5 text-center text-[12.5px] leading-snug text-ink-soft">{SAMPLE_NOTICE} <span className="whitespace-nowrap">Dates and times are St Lucia time.</span></p>
        </header>
        <main id="adm-main" tabIndex={-1} className="mx-auto max-w-[1400px] px-4 pb-28 pt-6 focus:outline-none sm:px-6 lg:px-8 lg:pt-8">
          <Outlet />
        </main>
      </div>
      <Palette open={pal} onClose={() => setPal(false)} />
      <Toasts />
    </div>
  );
}
