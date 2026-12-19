import { useEffect, useId, useMemo, useRef, useState } from "react";
import { Link, NavLink, Outlet, useLocation, useNavigate } from "react-router-dom";
import { adminNav } from "@shared/admin/model";
import { SAMPLE_NOTICE, customerById, planBalance } from "@shared/admin/sample";
import { Icon, Logo } from "../components/Icon";
import { useAdmin, type Data } from "./store";
import { cx } from "./ui";

/** Each sidebar group wears one label colour, like the shop's formula labels. */
export const GROUP_COLOUR: Record<string, string> = {
  Dashboard: "#193325", Commerce: "#2F7D3A", Finance: "#A87A0C", "Bookings & Education": "#0F7F93",
  Customers: "#B83A6F", Website: "#3567B5", Administration: "#536b5d",
};
const NAV_ICON: Record<string, string> = {
  "/admin": "M12 17a5 5 0 1 0 0-10 5 5 0 0 0 0 10Zm0-15v2m0 16v2M4.2 4.2l1.4 1.4m12.8 12.8 1.4 1.4M2 12h2m16 0h2M4.2 19.8l1.4-1.4M18.4 5.6l1.4-1.4",
  "/admin/orders": "M5 8h14l-1 12H6L5 8Zm4 0V6a3 3 0 0 1 6 0v2",
  "/admin/products": "M9 3h6M10 3v6l-5 9a2 2 0 0 0 1.7 3h10.6A2 2 0 0 0 19 18l-5-9V3",
  "/admin/inventory": "M4 7l8-4 8 4v10l-8 4-8-4V7Zm0 0 8 4 8-4m-8 4v10",
  "/admin/discounts": "M4 12V4h8l8 8-8 8-8-8Zm4.5-3.5h.01",
  "/admin/abandoned-carts": "M3 4h2l2.4 11h10.2L20 7H6.2M9 20h.01M17 20h.01",
  "/admin/wholesale": "M3 6h11v10H3V6Zm11 4h4l3 3v3h-7v-6ZM7 19a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3Zm10 0a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3Z",
  "/admin/payment-plans": "M3 7h18v11H3V7Zm0 4h18M7 15h3",
  "/admin/payment-alerts": "M12 4 2.5 20h19L12 4Zm0 6v4m0 3h.01",
  "/admin/reports": "M4 20V10m6 10V4m6 16v-7m4 7H3",
  "/admin/calendar": "M4 6h16v14H4V6Zm0 4h16M8 3v5m8-5v5",
  "/admin/consultations": "M4 5h16v11H9l-5 4V5Z",
  "/admin/retreats": "M3 19 10 7l4 6 2-3 5 9H3Z",
  "/admin/school": "M3 9l9-5 9 5-9 5-9-5Zm4 2.5V16c2.5 2 7.5 2 10 0v-4.5",
  "/admin/webinars": "M8 5.5v13l11-6.5-11-6.5Z",
  "/admin/customers": "M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm-6 9c.8-3.2 3.2-5 6-5s5.2 1.8 6 5m1-9a3 3 0 1 0 0-6m2 15c-.3-2-1.3-3.5-3-4.3",
  "/admin/content": "M6 3h9l4 4v14H6V3Zm9 0v4h4M9 12h7M9 16h7",
  "/admin/media": "M4 5h16v14H4V5Zm0 10 4-4 4 4 3-3 5 5M15 9h.01",
  "/admin/reviews": "M12 3.5l2.6 5.4 5.9.8-4.3 4.1 1 5.8L12 16.9 6.8 19.6l1-5.8L3.5 9.7l5.9-.8L12 3.5Z",
  "/admin/settings": "M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6Zm7.4-3a7.4 7.4 0 0 0-.1-1.3l2-1.6-2-3.4-2.4 1a7.5 7.5 0 0 0-2.2-1.3L14.4 3h-4l-.4 2.4a7.5 7.5 0 0 0-2.2 1.3l-2.4-1-2 3.4 2 1.6a7.4 7.4 0 0 0 0 2.6l-2 1.6 2 3.4 2.4-1a7.5 7.5 0 0 0 2.2 1.3l.4 2.4h4l.4-2.4a7.5 7.5 0 0 0 2.2-1.3l2.4 1 2-3.4-2-1.6c.1-.4.1-.9.1-1.3Z",
  "/admin/staff": "M12 3 4 6v6c0 4.5 3.4 8.3 8 9 4.6-.7 8-4.5 8-9V6l-8-3Zm-3 9 2 2 4-4",
  "/admin/activity": "M8 6h12M8 12h12M8 18h12M4 6h.01M4 12h.01M4 18h.01",
};
function NavIcon({ path }: { path: string }) {
  return <svg width={18} height={18} viewBox="0 0 24 24" aria-hidden fill="none" stroke="currentColor" strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round"><path d={NAV_ICON[path] ?? ""} /></svg>;
}

/** Live counts for the sidebar, each with the sentence that explains it. */
export function useBadges(d: Data): Record<string, { n: number; why: string }> {
  return useMemo(() => {
    const real = d.orders.filter((o) => !o.isTest);
    const toPack = real.filter((o) => o.payment === "paid" && o.stage >= 1 && o.stage < 4).length;
    return {
      "/admin/orders": { n: toPack, why: `${toPack} paid orders waiting to be packed` },
      "/admin/payment-alerts": { n: d.alerts.filter((a) => a.status !== "resolved").length, why: "payment alerts not yet resolved" },
      "/admin/payment-plans": { n: d.plans.filter((p) => !p.isTest && p.status === "overdue").length, why: "payment plans overdue" },
      "/admin/wholesale": { n: d.leads.filter((l) => !l.owner).length, why: "wholesale leads without an owner" },
      "/admin/reviews": { n: d.reviews.filter((r) => r.status === "pending").length, why: "reviews waiting for moderation" },
      "/admin/school": { n: d.students.filter((s) => s.status === "applied").length, why: "school applications to review" },
    };
  }, [d]);
}

function Sidebar({ onNavigate }: { onNavigate?: () => void }) {
  const { data } = useAdmin();
  const badges = useBadges(data);
  return (
    <div className="flex h-full flex-col">
      <Link to="/admin" onClick={onNavigate} className="flex items-center gap-3 px-5 pb-4 pt-5 no-underline">
        <Logo size={36} />
        <span className="leading-tight"><span className="block text-[15px] font-semibold tracking-[0.04em]">MOUNT KAILASH</span><span className="block text-[12px] uppercase tracking-[0.12em] text-muted">Staff portal</span></span>
      </Link>
      <nav aria-label="Admin sections" className="flex-1 overflow-y-auto px-3 pb-4">
        {adminNav.map((g) => (
          <div key={g.group} className="mt-2.5">
            <p className="m-0 flex items-center gap-2 px-2 pb-1 text-[12px] font-semibold uppercase tracking-[0.12em] text-muted">
              <span aria-hidden className="inline-block h-2 w-2 rounded-full" style={{ background: GROUP_COLOUR[g.group] }} />{g.group}
            </p>
            <ul className="m-0 list-none p-0">
              {g.items.map((it) => {
                const b = badges[it.path];
                return (
                  <li key={it.path}>
                    <NavLink to={it.path} end={it.path === "/admin"} onClick={onNavigate} title={it.hint}
                      className={({ isActive }) => cx("group relative flex min-h-[36px] items-center gap-2.5 rounded-xl px-2.5 text-[15px] no-underline transition-colors", isActive ? "bg-cream font-medium text-deep" : "text-moss hover:bg-[#f7f3ee] hover:text-deep")}
                      style={({ isActive }) => (isActive ? { boxShadow: `inset 3px 0 0 ${GROUP_COLOUR[g.group]}` } : undefined)}>
                      <span style={{ color: GROUP_COLOUR[g.group] }}><NavIcon path={it.path} /></span>
                      <span className="flex-1">{it.label}</span>
                      {b && b.n > 0 && <span title={`${b.n} ${b.why}`} className="rounded-full bg-[#fcf3df] px-1.5 text-[12px] font-semibold text-[#7f5300]"><span aria-hidden>{b.n}</span><span className="sr-only">: {b.n} {b.why}</span></span>}
                    </NavLink>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </nav>
      <div className="border-t border-line px-5 py-4 text-[13px] text-muted">
        Signed in as <span className="text-deep">Priest Kailash (sample login)</span><br />Owner · two-step sign-in on
      </div>
    </div>
  );
}

/* ---------- the one search: pages and records ---------- */
type Hit = { id: string; group: string; label: string; sub: string; to: string };
function CommandSearch() {
  const { data } = useAdmin();
  const nav = useNavigate();
  const [q, setQ] = useState("");
  const [open, setOpen] = useState(false);
  const [i, setI] = useState(0);
  const ref = useRef<HTMLInputElement>(null);
  const lid = useId();
  useEffect(() => {
    const k = (e: KeyboardEvent) => { if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") { e.preventDefault(); ref.current?.focus(); setOpen(true); } };
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, []);
  const hits = useMemo<Hit[]>(() => {
    const s = q.trim().toLowerCase();
    const pages: Hit[] = adminNav.flatMap((g) => g.items.map((it) => ({ id: it.path, group: "Pages", label: it.label, sub: `${g.group} · ${it.hint}`, to: it.path })));
    if (!s) return pages.slice(0, 7);
    const m = (x: string) => x.toLowerCase().includes(s);
    return [
      ...pages.filter((p) => m(p.label) || m(p.sub)).slice(0, 5),
      ...data.orders.filter((o) => m(o.number) || m(customerById(o.customerId).name) || (o.tracking && m(o.tracking))).slice(0, 5)
        .map((o) => ({ id: o.id, group: "Orders", label: o.number, sub: `${customerById(o.customerId).name}${o.isTest ? " · test" : ""}`, to: `/admin/orders/${o.number}` })),
      ...data.inventory.filter((r) => m(r.name) || m(r.sku)).slice(0, 5).map((r) => ({ id: r.product.id, group: "Products", label: r.name, sub: r.sku, to: `/admin/products/${r.slug}` })),
      ...data.customers.filter((c) => m(c.name) || m(c.email)).slice(0, 5).map((c) => ({ id: c.id, group: "Customers", label: c.name, sub: `${c.city} · ${c.email}`, to: `/admin/customers/${c.id}` })),
      ...data.plans.filter((p) => m(p.id) || m(p.item)).slice(0, 3).map((p) => ({ id: p.id, group: "Payment plans", label: `${customerById(p.customerId).name}: ${p.item}`, sub: `Balance US$${planBalance(p).toFixed(2)}`, to: `/admin/payment-plans?plan=${p.id}` })),
    ];
  }, [q, data]);
  useEffect(() => setI(0), [q]);
  const go = (h: Hit) => { nav(h.to); setOpen(false); setQ(""); ref.current?.blur(); };
  return (
    <div className="relative min-w-0 flex-1 lg:max-w-[560px]">
      <label htmlFor={lid + "in"} className="sr-only">Search the admin: pages, orders, products, customers</label>
      <Icon name="search" size={18} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted" />
      <input ref={ref} id={lid + "in"} type="text" role="combobox" aria-expanded={open && hits.length > 0} aria-controls={lid} aria-autocomplete="list"
        aria-activedescendant={open && hits[i] ? `${lid}-${i}` : undefined} autoComplete="off"
        value={q} onChange={(e) => { setQ(e.target.value); setOpen(true); }} onFocus={() => setOpen(true)} onBlur={() => window.setTimeout(() => setOpen(false), 150)}
        onKeyDown={(e) => {
          if (e.key === "ArrowDown") { e.preventDefault(); setOpen(true); setI((x) => Math.min(x + 1, hits.length - 1)); }
          else if (e.key === "ArrowUp") { e.preventDefault(); setI((x) => Math.max(x - 1, 0)); }
          else if (e.key === "Enter" && hits[i]) { e.preventDefault(); go(hits[i]); }
          else if (e.key === "Escape") { setOpen(false); }
        }}
        placeholder={window.innerWidth < 640 ? "Search the admin…" : "Search orders, products, customers…"} className="min-h-[42px] w-full rounded-full border border-[#d6cfc4] bg-white pl-10 pr-4 sm:pr-14 text-[15px] text-deep outline-none placeholder:text-[#8d9a92] focus:border-leaf focus:ring-2 focus:ring-leaf/25" />
      <kbd className="pointer-events-none absolute right-3 top-1/2 hidden -translate-y-1/2 rounded border border-line bg-cream px-1.5 font-mono text-[11px] text-muted sm:block">Ctrl K</kbd>
      {open && hits.length > 0 && (
        <ul id={lid} role="listbox" aria-label="Search results" className="absolute left-0 right-0 top-[calc(100%+6px)] z-50 m-0 max-h-[60vh] list-none overflow-y-auto rounded-2xl border border-line bg-white p-1.5 shadow-xl">
          {hits.map((h, k) => (
            <li key={h.group + h.id} id={`${lid}-${k}`} role="option" aria-selected={k === i} onMouseDown={(e) => { e.preventDefault(); go(h); }} onMouseEnter={() => setI(k)}
              className={cx("flex cursor-pointer items-center justify-between gap-3 rounded-xl px-3 py-2", k === i ? "bg-cream" : "")}>
              <span className="min-w-0"><span className="block truncate text-[15px] text-deep">{h.label}</span><span className="block truncate text-[12px] text-muted">{h.sub}</span></span>
              <span className="shrink-0 text-[11px] font-medium uppercase tracking-wide text-muted">{h.group}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

function ToastHost() {
  const { toast, dismiss } = useAdmin();
  return (
    <div role="status" aria-live="polite" className="pointer-events-none fixed bottom-[72px] left-4 right-4 z-[90] flex justify-center sm:left-auto sm:right-6 sm:justify-end">
      {toast && (
        <div key={toast.id} className="toast-in pointer-events-auto flex max-w-[420px] items-start gap-3 rounded-2xl bg-deep px-4 py-3 text-white shadow-2xl">
          <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-white/15"><Icon name="check" size={15} /></span>
          <div className="min-w-0 text-[14px]"><p className="m-0 font-medium">{toast.msg}</p>{toast.detail && <p className="m-0 mt-0.5 text-[#c9d6ce]">{toast.detail}</p>}</div>
          <button type="button" onClick={dismiss} aria-label="Dismiss" className="-mr-1 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full hover:bg-white/10"><Icon name="close" size={15} /></button>
        </div>
      )}
    </div>
  );
}

export function AdminLayout() {
  const [drawer, setDrawer] = useState(false);
  const { pathname, search } = useLocation();
  const nav = useNavigate();
  const drawerRef = useRef<HTMLDivElement>(null);
  useEffect(() => { setDrawer(false); window.scrollTo(0, 0); }, [pathname, search]);
  useEffect(() => {
    if (!drawer) return;
    const k = (e: KeyboardEvent) => { if (e.key === "Escape") setDrawer(false); };
    window.addEventListener("keydown", k);
    window.setTimeout(() => drawerRef.current?.querySelector<HTMLElement>("a,button")?.focus(), 30);
    return () => window.removeEventListener("keydown", k);
  }, [drawer]);
  return (
    <div className="min-h-screen bg-paper font-sans text-deep lg:grid lg:grid-cols-[264px_minmax(0,1fr)]">
      <a href="#admin-main" onClick={(e) => { e.preventDefault(); document.getElementById("admin-main")?.focus(); }} className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[100] focus:rounded-full focus:bg-deep focus:px-4 focus:py-2 focus:text-white">Skip to content</a>
      <aside className="no-print sticky top-0 hidden h-screen border-r border-line bg-white lg:block">
        <Sidebar />
      </aside>
      {drawer && (
        <div className="no-print fixed inset-0 z-[75] bg-deep/40 lg:hidden" onMouseDown={(e) => { if (e.target === e.currentTarget) setDrawer(false); }}>
          <div ref={drawerRef} role="dialog" aria-modal="true" aria-label="Admin menu" className="fade relative h-full w-[300px] max-w-[85vw] bg-white shadow-2xl">
            <button type="button" onClick={() => setDrawer(false)} aria-label="Close menu" className="absolute right-3 top-4 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full hover:bg-cream"><Icon name="close" size={20} /></button>
            <Sidebar onNavigate={() => setDrawer(false)} />
          </div>
        </div>
      )}
      <div className="flex min-w-0 flex-col">
        <header className="no-print sticky top-0 z-40 border-b border-line bg-paper/95 backdrop-blur">
          <div className="flex items-center gap-2 px-3 py-2.5 sm:gap-3 sm:px-6 lg:px-8">
            <button type="button" onClick={() => setDrawer(true)} aria-label="Open admin menu" aria-expanded={drawer} className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-line bg-white lg:hidden"><Icon name="menu" size={20} /></button>
            <CommandSearch />
            <div className="ml-auto flex shrink-0 items-center gap-1 sm:gap-2">
              <a href={import.meta.env.BASE_URL} target="_blank" rel="noreferrer" className="hidden min-h-[40px] items-center gap-1.5 rounded-full px-3 text-[14px] text-moss no-underline hover:bg-cream hover:text-deep md:inline-flex"><Icon name="external" size={16} />View shop</a>
              <button type="button" onClick={() => nav("/admin/login")} className="inline-flex min-h-[40px] items-center gap-2 rounded-full border border-line bg-white px-2 text-[14px] text-deep hover:border-deep sm:px-3" aria-label="Sign out (Priest Kailash, sample login)">
                <span aria-hidden className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-deep text-[12px] font-semibold text-white">PK</span>
                <span className="hidden sm:inline">Sign out</span>
              </button>
            </div>
          </div>
        </header>
        <div className="no-print border-b border-[#efdcae] bg-[#fcf3df] px-4 py-1.5 text-[13px] text-[#6b4700] sm:px-6 lg:px-8">
          <span className="font-semibold">Preview.</span> {SAMPLE_NOTICE} <span className="whitespace-nowrap">All dates and times are St Lucia time.</span>
        </div>
        <main id="admin-main" tabIndex={-1} className="mx-auto w-full max-w-[1400px] flex-1 px-4 pb-28 pt-6 outline-none sm:px-6 lg:px-8 lg:pt-8">
          <Outlet />
        </main>
      </div>
      <ToastHost />
    </div>
  );
}
export { ToastHost };
