import { useEffect, useMemo, useRef, useState } from "react";
import { Link, NavLink, Outlet, useLocation, useNavigate } from "react-router-dom";
import { adminNav } from "@shared/admin/model";
import { SAMPLE_NOTICE, customerById, products } from "@shared/admin/sample";
import { media } from "@shared/lib/site";
import { Icon } from "@/components/ui";
import { useAdmin } from "./store";
import { liveCounts } from "./derive";

/** Catalogue number per nav item, in the herbarium's specimen-label language. */
export const NAV_FLAT = adminNav.flatMap((g) => g.items.map((i) => ({ ...i, group: g.group }))).map((i, n) => ({ ...i, code: `No. ${String(n).padStart(2, "0")}` }));
export function navMeta(pathname: string) {
  const exact = NAV_FLAT.find((n) => n.path === pathname);
  if (exact) return exact;
  return NAV_FLAT.filter((n) => n.path !== "/admin" && pathname.startsWith(n.path + "/")).sort((a, b) => b.path.length - a.path.length)[0] ?? NAV_FLAT[0];
}

function Sidebar({ onNavigate }: { onNavigate?: () => void }) {
  const { s } = useAdmin();
  const counts = liveCounts(s);
  const badge: Record<string, { n: number; words: string }> = {
    "/admin/orders": { n: counts.pack + counts.pickup, words: "orders to pack or hand over" },
    "/admin/inventory": { n: counts.stock, words: "products low or untracked" },
    "/admin/abandoned-carts": { n: counts.carts, words: "carts you may remind" },
    "/admin/wholesale": { n: counts.leads, words: "leads without an owner" },
    "/admin/payment-plans": { n: counts.overdue, words: "overdue plans" },
    "/admin/payment-alerts": { n: counts.alerts, words: "payment alerts open" },
    "/admin/consultations": { n: counts.followups, words: "follow-ups to book" },
    "/admin/retreats": { n: counts.deposits, words: "deposits unpaid" },
    "/admin/school": { n: counts.applications, words: "applications to review" },
    "/admin/reviews": { n: counts.reviews, words: "reviews to moderate" },
  };
  let i = 0;
  return (
    <nav aria-label="Admin sections" className="flex-1 overflow-y-auto px-3 pb-6 pt-2">
      {adminNav.map((g) => (
        <div key={g.group} className="mt-4 first:mt-1">
          <p className="px-2 pb-1.5 font-mono text-[10.5px] uppercase tracking-[.12em] text-paper/60">{g.group}</p>
          <ul>
            {g.items.map((it) => {
              const code = String(i++).padStart(2, "0");
              const b = badge[it.path];
              return (
                <li key={it.path}>
                  <NavLink to={it.path} end={it.path === "/admin"} onClick={onNavigate} title={it.hint}
                    className={({ isActive }) => `group relative flex min-h-[38px] items-center gap-2.5 rounded-tag px-2 text-[14.5px] transition-colors ${isActive ? "bg-paper/[.12] text-paper before:absolute before:inset-y-1.5 before:left-0 before:w-[3px] before:rounded-full before:bg-sulfur" : "text-paper/85 hover:bg-paper/[.07] hover:text-paper"}`}>
                    <span className="w-5 font-mono text-[10.5px] text-paper/50">{code}</span>
                    <span className="flex-1 truncate">{it.label}</span>
                    {b && b.n > 0 && <span className="rounded-full bg-sulfur px-1.5 font-mono text-[11px] leading-[18px] text-ink" aria-label={`${b.n} ${b.words}`}>{b.n}</span>}
                  </NavLink>
                </li>
              );
            })}
          </ul>
        </div>
      ))}
    </nav>
  );
}

function Brand() {
  return (
    <Link to="/admin" className="flex items-center gap-2.5 px-5 pb-3 pt-5">
      <img src={media.logoCream} alt="" width={34} height={34} className="h-[34px] w-[34px]" />
      <span className="leading-none"><span className="block font-display text-[19px]">Mount Kailash</span><span className="mt-1 block font-mono text-[10.5px] uppercase tracking-[.1em] text-sulfur">Staff herbarium</span></span>
    </Link>
  );
}

type Hit = { to: string; label: string; note: string; kind: string };
function CommandSearch() {
  const { s } = useAdmin();
  const nav = useNavigate();
  const [q, setQ] = useState("");
  const [open, setOpen] = useState(false);
  const [act, setAct] = useState(0);
  const input = useRef<HTMLInputElement>(null);
  useEffect(() => {
    const k = (e: KeyboardEvent) => {
      const typing = /INPUT|TEXTAREA|SELECT/.test((e.target as HTMLElement)?.tagName ?? "");
      if ((e.key === "k" && (e.metaKey || e.ctrlKey)) || (e.key === "/" && !typing)) { e.preventDefault(); input.current?.focus(); setOpen(true); }
    };
    window.addEventListener("keydown", k); return () => window.removeEventListener("keydown", k);
  }, []);
  const hits = useMemo<Hit[]>(() => {
    const t = q.trim().toLowerCase();
    if (t.length < 2) return NAV_FLAT.slice(0, 6).map((n) => ({ to: n.path, label: n.label, note: n.hint, kind: n.group }));
    const out: Hit[] = [];
    NAV_FLAT.forEach((n) => `${n.label} ${n.hint} ${n.group}`.toLowerCase().includes(t) && out.push({ to: n.path, label: n.label, note: n.hint, kind: "Page" }));
    s.orders.forEach((o) => { const c = customerById(o.customerId); `${o.number} ${c.name} ${o.tracking ?? ""}`.toLowerCase().includes(t) && out.push({ to: `/admin/orders/${o.number}`, label: o.number, note: `${c.name}${o.isTest ? " · test" : ""}`, kind: "Order" }); });
    const seen = new Set<string>();
    s.orders.forEach((o) => { const c = customerById(o.customerId); if (!seen.has(c.id) && `${c.name} ${c.email}`.toLowerCase().includes(t)) { seen.add(c.id); out.push({ to: `/admin/customers/${c.id}`, label: c.name, note: `${c.city} · ${c.email}`, kind: "Customer" }); } });
    products.forEach((p) => `${p.name} ${p.slug}`.toLowerCase().includes(t) && out.push({ to: `/admin/products/${p.slug}`, label: p.name, note: p.slug, kind: "Product" }));
    return out.slice(0, 9);
  }, [q, s.orders]);
  useEffect(() => setAct(0), [q]);
  const go = (h: Hit) => { nav(h.to); setQ(""); setOpen(false); input.current?.blur(); };
  return (
    <div className="relative w-full max-w-[460px]">
      <label htmlFor="admin-search" className="sr-only">Search orders, customers, products and pages</label>
      <Icon.search className="pointer-events-none absolute left-3 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-ink-soft" />
      <input ref={input} id="admin-search" type="search" role="combobox" aria-expanded={open} aria-controls="admin-search-list" aria-autocomplete="list"
        aria-activedescendant={open && hits[act] ? `sr-${act}` : undefined} autoComplete="off"
        value={q} onChange={(e) => { setQ(e.target.value); setOpen(true); }} onFocus={() => setOpen(true)} onBlur={() => window.setTimeout(() => setOpen(false), 150)}
        onKeyDown={(e) => {
          if (e.key === "ArrowDown") { e.preventDefault(); setAct((a) => Math.min(a + 1, hits.length - 1)); }
          if (e.key === "ArrowUp") { e.preventDefault(); setAct((a) => Math.max(a - 1, 0)); }
          if (e.key === "Enter" && hits[act]) { e.preventDefault(); go(hits[act]); }
          if (e.key === "Escape") { setOpen(false); input.current?.blur(); }
        }}
        placeholder="Search orders, customers, products…"
        className="min-h-[40px] w-full rounded-tag border border-ink/35 bg-paper pl-9 pr-14 text-[14.5px] placeholder:text-ink-mute/80 focus:border-ink focus:outline-none focus:ring-2 focus:ring-sulfur" />
      <kbd className="pointer-events-none absolute right-2.5 top-1/2 hidden -translate-y-1/2 rounded-[3px] border border-ink/30 px-1.5 font-mono text-[11px] text-ink-mute sm:block">Ctrl K</kbd>
      {open && (
        <ul id="admin-search-list" role="listbox" aria-label="Search results" className="absolute left-0 right-0 top-[calc(100%+4px)] z-[70] max-h-[60vh] overflow-y-auto rounded-tag border border-ink bg-card py-1 shadow-xl">
          {q.trim().length < 2 && <li className="px-3 pb-1 pt-1.5 font-mono text-[11px] uppercase tracking-[.07em] text-ink-mute" role="presentation">Jump to</li>}
          {hits.length === 0 && <li className="px-3 py-3 text-[14px] text-ink-soft" role="presentation">No match for “{q}”. Try an order number such as MK-26470, a name or a product.</li>}
          {hits.map((h, n) => (
            <li key={h.kind + h.to} id={`sr-${n}`} role="option" aria-selected={n === act}
              onMouseDown={(e) => { e.preventDefault(); go(h); }} onMouseEnter={() => setAct(n)}
              className={`flex cursor-pointer items-center gap-3 px-3 py-2 ${n === act ? "bg-sulfur-soft/60" : ""}`}>
              <span className="w-[68px] shrink-0 font-mono text-[10.5px] uppercase tracking-[.06em] text-ink-mute">{h.kind}</span>
              <span className="min-w-0 flex-1"><span className="block truncate text-[14.5px]">{h.label}</span><span className="block truncate text-[12.5px] text-ink-soft">{h.note}</span></span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

function Toasts() {
  const { toasts, dismiss } = useAdmin();
  return (
    <div className="pointer-events-none fixed bottom-4 right-4 z-[140] flex w-[min(380px,calc(100vw-32px))] flex-col gap-2" role="status" aria-live="polite">
      {toasts.map((t) => (
        <div key={t.id} className="pointer-events-auto flex items-start gap-3 rounded-tag border border-ink bg-card p-3.5 shadow-[0_14px_30px_rgba(29,42,34,.2)]">
          <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-sulfur"><Icon.check className="h-4 w-4" /></span>
          <div className="min-w-0 flex-1"><p className="text-[14.5px] font-medium leading-snug">{t.title}</p>{t.body && <p className="mt-0.5 text-[13px] text-ink-soft">{t.body}</p>}</div>
          <button type="button" onClick={() => dismiss(t.id)} className="grid h-8 w-8 shrink-0 place-items-center rounded-full hover:bg-ink/10" aria-label="Dismiss message"><Icon.close className="h-4 w-4" /></button>
        </div>
      ))}
    </div>
  );
}

export default function AdminLayout() {
  const [drawer, setDrawer] = useState(false);
  const [account, setAccount] = useState(false);
  const loc = useLocation();
  const meta = navMeta(loc.pathname);
  const main = useRef<HTMLElement>(null);
  useEffect(() => { setDrawer(false); setAccount(false); window.scrollTo(0, 0); }, [loc.pathname]);
  useEffect(() => { document.title = `${meta.label} · Mount Kailash staff`; }, [meta.label]);
  useEffect(() => {
    if (!drawer) return;
    const k = (e: KeyboardEvent) => e.key === "Escape" && setDrawer(false);
    window.addEventListener("keydown", k); document.body.style.overflow = "hidden";
    return () => { window.removeEventListener("keydown", k); document.body.style.overflow = ""; };
  }, [drawer]);
  return (
    <div className="min-h-screen bg-ash text-ink">
      <a href="#admin-main" onClick={(e) => { e.preventDefault(); main.current?.focus(); }} className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[200] focus:rounded-tag focus:bg-sulfur focus:px-4 focus:py-3">Skip to content</a>
      {/* desktop sidebar */}
      <aside className="on-dark fixed inset-y-0 left-0 z-40 hidden w-[232px] flex-col bg-canopy-deep text-paper lg:flex">
        <Brand />
        <Sidebar />
        <p className="border-t border-paper/15 px-5 py-3 font-mono text-[11px] leading-[1.5] text-paper/70">Signed in as the sample owner<br />Preview build · no live data</p>
      </aside>
      {/* drawer below 1024px */}
      {drawer && (
        <div className="fixed inset-0 z-[100] lg:hidden">
          <div className="absolute inset-0 bg-ink/50" onClick={() => setDrawer(false)} aria-hidden />
          <aside id="admin-drawer" role="dialog" aria-modal="true" aria-label="Admin sections" className="on-dark absolute inset-y-0 left-0 flex w-[min(300px,86vw)] flex-col bg-canopy-deep text-paper shadow-2xl">
            <div className="flex items-start justify-between pr-2"><Brand /><button type="button" onClick={() => setDrawer(false)} className="mt-4 grid h-10 w-10 place-items-center rounded-full hover:bg-paper/10" aria-label="Close menu"><Icon.close className="h-5 w-5" /></button></div>
            <Sidebar onNavigate={() => setDrawer(false)} />
            <div className="flex gap-2 border-t border-paper/15 px-4 py-3 text-[14px]"><Link to="/" className="underline underline-offset-4">Back to site</Link><span aria-hidden>·</span><Link to="/admin/login" className="underline underline-offset-4">Sign out</Link></div>
          </aside>
        </div>
      )}
      <div className="lg:pl-[232px]">
        <div className="border-b border-[#9a8a12]/40 bg-sulfur-soft/70 px-4 py-1.5 text-center font-mono text-[11.5px] leading-[1.5] text-ink sm:px-6" role="note">{SAMPLE_NOTICE} <span className="whitespace-nowrap">All dates and times are St Lucia time.</span></div>
        <header className="sticky top-0 z-50 border-b border-ink/20 bg-ash/95 backdrop-blur">
          <div className="flex min-h-[60px] items-center gap-3 px-4 sm:px-6">
            <button type="button" onClick={() => setDrawer(true)} className="grid h-10 w-10 shrink-0 place-items-center rounded-tag border border-ink/30 lg:hidden" aria-label="Open menu" aria-expanded={drawer} aria-controls="admin-drawer"><Icon.menu className="h-5 w-5" /></button>
            <p className="hidden min-w-0 shrink-0 font-mono text-[12px] uppercase tracking-[.07em] text-ink-soft xl:block">{meta.group} <span aria-hidden>›</span> <span className="text-ink">{meta.label}</span></p>
            <div className="flex min-w-0 flex-1 justify-end xl:justify-center"><CommandSearch /></div>
            <div className="relative shrink-0">
              <button type="button" onClick={() => setAccount((a) => !a)} aria-expanded={account} aria-haspopup="menu" aria-label="Account menu" className="flex h-10 items-center gap-2 rounded-tag border border-ink/30 px-1.5 sm:px-2.5">
                <span className="grid h-7 w-7 place-items-center rounded-full bg-canopy font-mono text-[12px] text-paper">PK</span>
                <span className="hidden text-[14px] md:inline">Sample owner</span>
              </button>
              {account && (
                <div role="menu" className="absolute right-0 top-[calc(100%+6px)] z-[70] w-[220px] rounded-tag border border-ink bg-card py-1 shadow-xl">
                  <Link role="menuitem" to="/admin/staff" className="block px-3 py-2 text-[14.5px] hover:bg-ink/[.06]">Staff and roles</Link>
                  <Link role="menuitem" to="/" className="block px-3 py-2 text-[14.5px] hover:bg-ink/[.06]">Back to the public site</Link>
                  <Link role="menuitem" to="/admin/login" className="block border-t border-ink/15 px-3 py-2 text-[14.5px] hover:bg-ink/[.06]">Sign out</Link>
                </div>
              )}
            </div>
          </div>
        </header>
        <main id="admin-main" ref={main} tabIndex={-1} className="mx-auto w-full max-w-[1400px] px-4 pb-24 pt-6 outline-none sm:px-6 lg:pt-8">
          <Outlet />
        </main>
      </div>
      <Toasts />
    </div>
  );
}
