import { useEffect, useMemo, useRef, useState } from "react";
import { Link, NavLink, Outlet, useLocation, useNavigate } from "react-router-dom";
import { adminNav } from "@shared/admin/model";
import { SAMPLE_NOTICE, catName } from "@shared/admin/sample";
import { media } from "@shared/lib/site";
import { IClose, IMenu, ISearch, IArrowUpRight } from "../lib/icons";
import { custName, liveTasks, useAdmin } from "./store";

/** Sidebar badges, each with the words a screen reader (and a hover) will give. */
function useBadges() {
  const { s } = useAdmin();
  return useMemo(() => {
    const t = Object.fromEntries(liveTasks(s).map((x) => [x.id, x]));
    const b: Record<string, { n: number; words: string }> = {};
    const add = (path: string, id: string) => { if (t[id]) b[path] = { n: t[id].count, words: t[id].sentence }; };
    add("/admin/orders", "pack"); add("/admin/payment-alerts", "alerts"); add("/admin/payment-plans", "overdue");
    add("/admin/wholesale", "leads"); add("/admin/inventory", "stock"); add("/admin/reviews", "reviews"); add("/admin/school", "applications");
    return b;
  }, [s]);
}

function Nav({ onNavigate }: { onNavigate?: () => void }) {
  const badges = useBadges();
  return (
    <nav aria-label="Staff sections" className="flex flex-col gap-5 px-3 pb-24 pt-2">
      {adminNav.map((g) => (
        <div key={g.group} className="flex flex-col gap-0.5">
          <p className="m-0 px-3 pb-1 text-[12px] uppercase tracking-[0.14em] text-stone">{g.group}</p>
          {g.items.map((i) => {
            const b = badges[i.path];
            return (
              <NavLink key={i.path} to={i.path} end={i.path === "/admin"} onClick={onNavigate} title={i.hint}
                className={({ isActive }) => `group relative flex min-h-[38px] items-center justify-between gap-2 rounded-xl px-3 text-[14.5px] no-underline transition-colors ${isActive ? "bg-hover text-cream before:absolute before:inset-y-2 before:left-0 before:w-[3px] before:rounded-full before:bg-ember" : "text-body hover:bg-moss hover:text-cream"}`}>
                <span className="truncate">{i.label}</span>
                {b && <span className="shrink-0 rounded-full bg-char px-2 text-[12px] leading-5 text-flame" title={b.words}><span aria-hidden="true">{b.n}</span><span className="sr-only">{b.words}</span></span>}
              </NavLink>
            );
          })}
        </div>
      ))}
    </nav>
  );
}

function Brand() {
  return (
    <Link to="/admin" className="flex items-center gap-3 px-5 py-4 no-underline">
      <img src={media.logoCream} alt="" width={34} height={34} className="h-[34px] w-[34px]" />
      <span className="flex flex-col leading-tight"><span className="text-[15px]">Mount Kailash</span><span className="text-[12.5px] text-ash">Staff</span></span>
    </Link>
  );
}

type Hit = { label: string; detail: string; to: string; kind: string };
/** The one search: pages, orders, customers and products, from the header. Ctrl or Cmd + K focuses it. */
function CommandSearch() {
  const { s } = useAdmin();
  const nav = useNavigate();
  const [q, setQ] = useState("");
  const [open, setOpen] = useState(false);
  const [i, setI] = useState(0);
  const ref = useRef<HTMLInputElement>(null);
  useEffect(() => {
    const k = (e: KeyboardEvent) => { if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") { e.preventDefault(); ref.current?.focus(); setOpen(true); } };
    document.addEventListener("keydown", k);
    return () => document.removeEventListener("keydown", k);
  }, []);
  const hits = useMemo<Hit[]>(() => {
    const t = q.trim().toLowerCase();
    const pages = adminNav.flatMap((g) => g.items.map((x) => ({ label: x.label, detail: `${g.group} · ${x.hint}`, to: x.path, kind: "Page" })));
    if (!t) return pages.slice(0, 7);
    const m = (x: string) => x.toLowerCase().includes(t);
    return [
      ...pages.filter((p) => m(p.label) || m(p.detail)),
      ...s.orders.filter((o) => m(o.number) || m(custName(s, o.customerId))).slice(0, 5).map((o) => ({ label: o.number, detail: `Order · ${custName(s, o.customerId)}`, to: `/admin/orders/${o.number}`, kind: "Order" })),
      ...s.customers.filter((c) => m(c.name) || m(c.email)).slice(0, 5).map((c) => ({ label: c.name, detail: `Customer · ${c.city}`, to: `/admin/customers/${c.id}`, kind: "Customer" })),
      ...s.products.filter((p) => m(p.name) || m(p.sku)).slice(0, 5).map((p) => ({ label: p.name, detail: `Product · ${catName(p.categoryId)} · ${p.sku}`, to: `/admin/products/${p.product.slug}`, kind: "Product" })),
    ].slice(0, 12);
  }, [q, s]);
  const go = (h: Hit) => { nav(h.to); setOpen(false); setQ(""); ref.current?.blur(); };
  return (
    <div className="relative min-w-0 flex-1 sm:max-w-[520px]">
      <label htmlFor="admin-search" className="sr-only">Search pages, orders, customers and products</label>
      <ISearch size={17} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-ash" />
      <input id="admin-search" ref={ref} role="combobox" aria-expanded={open} aria-controls="admin-search-list" aria-autocomplete="list"
        aria-activedescendant={open && hits[i] ? `hit-${i}` : undefined} autoComplete="off" value={q} placeholder="Search everything"
        onFocus={() => setOpen(true)} onBlur={() => setTimeout(() => setOpen(false), 150)}
        onChange={(e) => { setQ(e.target.value); setI(0); setOpen(true); }}
        onKeyDown={(e) => {
          if (e.key === "ArrowDown") { e.preventDefault(); setI((x) => Math.min(x + 1, hits.length - 1)); }
          else if (e.key === "ArrowUp") { e.preventDefault(); setI((x) => Math.max(x - 1, 0)); }
          else if (e.key === "Enter" && hits[i]) { e.preventDefault(); go(hits[i]); }
          else if (e.key === "Escape") { setOpen(false); ref.current?.blur(); }
        }}
        className="h-10 w-full rounded-full border border-line2 bg-night pl-9 pr-14 text-[14px] text-cream placeholder:text-[#7d776e] focus:border-ember focus:outline-none focus:ring-2 focus:ring-ember/25" />
      <kbd className="pointer-events-none absolute right-3 top-1/2 hidden -translate-y-1/2 rounded border border-line2 px-1.5 text-[11px] text-stone sm:block">Ctrl K</kbd>
      {open && (
        <ul id="admin-search-list" role="listbox" aria-label="Search results" className="absolute left-0 right-0 top-[46px] z-[60] m-0 max-h-[60vh] list-none overflow-y-auto rounded-2xl border border-line2 bg-moss p-1.5 shadow-[0_24px_60px_-20px_rgba(0,0,0,.95)]">
          {hits.length === 0 && <li className="px-3 py-3 text-[14px] text-ash">Nothing matches “{q}”.</li>}
          {hits.map((h, k) => (
            <li key={h.kind + h.to} id={`hit-${k}`} role="option" aria-selected={k === i} onMouseDown={(e) => { e.preventDefault(); go(h); }} onMouseEnter={() => setI(k)}
              className={`flex cursor-pointer items-baseline justify-between gap-3 rounded-xl px-3 py-2 ${k === i ? "bg-hover" : ""}`}>
              <span className="min-w-0"><span className="block truncate text-[14px]">{h.label}</span><span className="block truncate text-[12.5px] text-ash">{h.detail}</span></span>
              <span className="shrink-0 text-[11.5px] uppercase tracking-[0.1em] text-stone">{h.kind}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default function AdminLayout() {
  const [drawer, setDrawer] = useState(false);
  const [menu, setMenu] = useState(false);
  const { pathname } = useLocation();
  const drawerRef = useRef<HTMLDivElement>(null);
  useEffect(() => { setDrawer(false); setMenu(false); window.scrollTo(0, 0); }, [pathname]);
  useEffect(() => {
    if (!drawer) return;
    const k = (e: KeyboardEvent) => { if (e.key === "Escape") setDrawer(false); };
    document.addEventListener("keydown", k);
    setTimeout(() => drawerRef.current?.querySelector<HTMLElement>("button, a")?.focus(), 20);
    return () => document.removeEventListener("keydown", k);
  }, [drawer]);
  return (
    <div className="min-h-screen bg-night text-cream lg:grid lg:grid-cols-[256px_minmax(0,1fr)]">
      <a href="#admin-main" className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[100] focus:rounded-full focus:bg-ember focus:px-4 focus:py-2 focus:text-coal">Skip to content</a>
      <aside className="sticky top-0 hidden h-screen flex-col overflow-y-auto border-r border-line bg-night2 lg:flex no-print">
        <Brand />
        <Nav />
      </aside>
      {drawer && (
        <div className="fixed inset-0 z-[75] bg-black/60 lg:hidden" onMouseDown={(e) => { if (e.target === e.currentTarget) setDrawer(false); }}>
          <div ref={drawerRef} role="dialog" aria-modal="true" aria-label="Staff sections" className="fadein flex h-full w-[300px] max-w-[85vw] flex-col overflow-y-auto border-r border-line bg-night2">
            <div className="flex items-center justify-between pr-3"><Brand /><button type="button" onClick={() => setDrawer(false)} aria-label="Close menu" className="grid h-10 w-10 place-items-center rounded-full text-ash hover:bg-hover"><IClose size={20} /></button></div>
            <Nav onNavigate={() => setDrawer(false)} />
          </div>
        </div>
      )}
      <div className="min-w-0">
        <header className="sticky top-0 z-[50] flex items-center gap-2 border-b border-line bg-night/95 px-3 py-2.5 backdrop-blur sm:gap-3 sm:px-6 no-print">
          <button type="button" onClick={() => setDrawer(true)} aria-label="Open menu" aria-expanded={drawer} className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-line2 lg:hidden"><IMenu size={20} /></button>
          <CommandSearch />
          <Link to="/" className="hidden shrink-0 items-center gap-1 text-[14px] text-ash no-underline hover:text-flame md:inline-flex">View site <IArrowUpRight size={15} /></Link>
          <div className="relative shrink-0">
            <button type="button" onClick={() => setMenu((x) => !x)} aria-expanded={menu} aria-haspopup="true" aria-label="Your account"
              className="grid h-10 w-10 place-items-center rounded-full bg-char text-[14px] text-flame">PK</button>
            {menu && (
              <div className="absolute right-0 top-12 z-[60] w-64 rounded-2xl border border-line2 bg-moss p-2 text-[14px] shadow-[0_24px_60px_-20px_rgba(0,0,0,.95)]">
                <p className="m-0 px-3 py-2 text-ash">Signed in as <span className="text-cream">Priest Kailash (sample login)</span>, Owner. Two-step sign-in on.</p>
                <Link to="/admin/staff" className="block rounded-xl px-3 py-2 no-underline hover:bg-hover">Staff and roles</Link>
                <Link to="/" className="block rounded-xl px-3 py-2 no-underline hover:bg-hover">View the website</Link>
                <Link to="/admin/login" className="block rounded-xl px-3 py-2 no-underline hover:bg-hover">Sign out</Link>
              </div>
            )}
          </div>
        </header>
        <p className="m-0 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-0.5 border-b border-ember/25 bg-char/70 px-4 py-1.5 text-[13px] leading-snug text-flame sm:px-6 no-print"><span>{SAMPLE_NOTICE}</span><span className="whitespace-nowrap text-ash">All dates and times in St Lucia time (AST)</span></p>
        <main id="admin-main" tabIndex={-1} className="mx-auto w-full max-w-[1400px] px-3 pb-24 pt-6 focus:outline-none sm:px-6 lg:px-8 lg:pt-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
