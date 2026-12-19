import { useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";
import { useStore } from "@shared/lib/store";
import { useProducts } from "@shared/lib/data";
import { site } from "@shared/lib/site";
import { Icon, Logo, WhatsAppIcon } from "./Icon";
import { Dot, Plate } from "./bits";
import { SECTION } from "../lib/colour";
import { useProductMeta } from "../lib/ui";

/** Primary header links: kept to five so the header stays calm. The rest live in the menu and the footer. */
export const NAV = [
  { to: "/shop", label: "Shop", c: SECTION.shop },
  { to: "/the-answer", label: "The Answer", c: SECTION.answer },
  { to: "/retreats", label: "Retreats", c: SECTION.retreats },
  { to: "/consultations", label: "Consultations", c: SECTION.consult },
  { to: "/school", label: "School", c: SECTION.school },
];
const MORE = [
  { to: "/webinars", label: "Webinars", c: SECTION.webinars },
  { to: "/learn", label: "Articles", c: SECTION.learn },
  { to: "/wholesale", label: "Wholesale", c: SECTION.wholesale },
];

export const PAGES = [
  ...[...NAV, ...MORE].map((n) => ({ to: n.to, label: n.label })),
  { to: "/school/herbal-physician", label: "Herbal Physician programme" },
  { to: "/terms-and-conditions#shipping", label: "Shipping and delivery" },
  { to: "/terms-and-conditions#returns", label: "Returns" },
  { to: "/account", label: "Your account" },
  { to: "/cart", label: "Cart" },
  { to: "/compare", label: "Compare products" },
  { to: "/privacy-policy", label: "Privacy policy" },
  { to: "/terms-and-conditions", label: "Terms and conditions" },
];

export function CurrencySwitch({ className = "" }: { className?: string }) {
  const { currency, setCurrency } = useStore();
  return (
    <div role="group" aria-label="Currency" className={`flex items-center rounded-full border border-line bg-white p-1 text-[13px] ${className}`}>
      {(["USD", "XCD"] as const).map((c) => (
        <button key={c} type="button" aria-pressed={currency === c} onClick={() => setCurrency(c)}
          className={`min-h-[36px] min-w-[48px] rounded-full px-2.5 font-medium transition-colors ${currency === c ? "bg-deep text-white" : "text-deep hover:bg-sand"}`}>
          {c === "USD" ? "US$" : "EC$"}
        </button>
      ))}
    </div>
  );
}

function CartPill() {
  const { count, addedTick } = useStore();
  const [pulse, setPulse] = useState(false);
  useEffect(() => { if (!addedTick) return; setPulse(true); const t = setTimeout(() => setPulse(false), 650); return () => clearTimeout(t); }, [addedTick]);
  return (
    <Link to="/cart" className={`inline-flex min-h-[44px] items-center gap-2 whitespace-nowrap rounded-full bg-deep px-3.5 text-[15px] text-white no-underline transition-colors hover:bg-leaf sm:px-[18px] sm:text-[16px] ${pulse ? "cart-pulse" : ""}`}
      aria-label={`Cart, ${count} item${count === 1 ? "" : "s"}`}>
      <Icon name="bag" size={18} className="hidden min-[400px]:block" />
      <span aria-hidden>Cart ({count})</span>
    </Link>
  );
}

function Search({ onClose }: { onClose: () => void }) {
  const products = useProducts();
  const { pal } = useProductMeta();
  const { formatPrice } = useStore();
  const [q, setQ] = useState("");
  const nav = useNavigate();
  const ref = useRef<HTMLInputElement>(null);
  useEffect(() => { ref.current?.focus(); const k = (e: KeyboardEvent) => e.key === "Escape" && onClose(); window.addEventListener("keydown", k); return () => window.removeEventListener("keydown", k); }, [onClose]);
  const s = q.trim().toLowerCase();
  const hits = useMemo(() => !s ? [] : products.filter((p) => `${p.name} ${p.short_description ?? ""} ${p.slug} ${p.product_type ?? ""}`.toLowerCase().includes(s)).slice(0, 6), [s, products]);
  const pages = useMemo(() => !s ? [] : PAGES.filter((p) => p.label.toLowerCase().includes(s)).slice(0, 4), [s]);
  return (
    <div className="fade absolute inset-x-0 top-full z-50 border-b border-line bg-paper/[.98] shadow-[0_30px_60px_rgba(25,51,37,.12)] backdrop-blur" role="dialog" aria-label="Search">
      <form className="wrap flex items-center gap-3 py-5" onSubmit={(e) => { e.preventDefault(); nav(`/shop?q=${encodeURIComponent(q)}`); onClose(); }}>
        <Icon name="search" size={22} className="flex-none text-muted" />
        <label htmlFor="site-search" className="sr-only">Search remedies and pages</label>
        <input id="site-search" ref={ref} value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search remedies, herbs, pages…"
          className="min-h-[52px] flex-1 border-0 bg-transparent text-[22px] text-deep outline-none placeholder:text-[#9aa69e] focus-visible:outline-none" />
        <button type="button" onClick={onClose} className="grid h-11 w-11 place-items-center rounded-full hover:bg-sand" aria-label="Close search"><Icon name="close" /></button>
      </form>
      {s && (
        <div className="wrap grid gap-6 pb-8 md:grid-cols-[2fr_1fr]">
          <div>
            <p className="eyebrow mb-3 text-muted">Remedies</p>
            {hits.length === 0 ? <p className="text-[17px] text-moss">No remedy matches “{q}”. Try a herb like vervain or soursop.</p> : (
              <ul className="m-0 grid list-none gap-2 p-0 sm:grid-cols-2">
                {hits.map((p) => (
                  <li key={p.id}>
                    <Link to={`/shop/${p.slug}`} onClick={onClose} className="flex items-center gap-3 rounded-2xl p-2 no-underline hover:bg-white">
                      <Plate src={p.image_url} alt="" tint={pal(p).tint} ratio="1" className="w-14 flex-none rounded-xl" imgClass="w-[86%]" round="rounded-lg" />
                      <span className="flex flex-1 flex-col"><span className="font-medium">{p.name}</span><span className="text-[14px] text-muted">{formatPrice(p)}</span></span>
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </div>
          <div>
            <p className="eyebrow mb-3 text-muted">Pages</p>
            {pages.length === 0 ? <p className="text-[15px] text-muted">No page titles match.</p> : (
              <ul className="m-0 flex list-none flex-col gap-1 p-0">{pages.map((p) => <li key={p.to}><Link to={p.to} onClick={onClose} className="flex min-h-[44px] items-center gap-2 no-underline hover:text-leaf"><Icon name="arrow" size={16} />{p.label}</Link></li>)}</ul>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export function Header() {
  const [menu, setMenu] = useState(false);
  const [search, setSearch] = useState(false);
  const loc = useLocation();
  useEffect(() => { setMenu(false); setSearch(false); }, [loc.pathname]);
  useEffect(() => { document.body.style.overflow = menu ? "hidden" : ""; }, [menu]);

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-paper/[.92] backdrop-blur-md">
      <a href="#main" onClick={(e) => { e.preventDefault(); document.getElementById("main")?.focus(); }} className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:rounded-full focus:bg-deep focus:px-4 focus:py-2 focus:text-white">Skip to content</a>
      <div className="mx-auto flex h-[72px] max-w-[1440px] items-center justify-between gap-2 px-4 sm:px-8 lg:px-12">
        <Link to="/" className="flex min-w-0 items-center gap-2 no-underline" aria-label="Mount Kailash, home">
          <Logo size={36} />
          <span className="flex flex-col leading-none">
            <span className="whitespace-nowrap text-[14px] font-semibold tracking-[0.04em] sm:text-[15px]">MOUNT KAILASH</span>
            <span className="mt-1 hidden text-[11px] tracking-[0.08em] text-muted sm:block">REJUVENATION CENTRE</span>
          </span>
        </Link>
        <nav aria-label="Main" className="hidden xl:block">
          <ul className="m-0 flex list-none items-center gap-1 p-0 text-[16px]">
            {NAV.map((n) => (
              <li key={n.to}>
                <NavLink to={n.to} className={({ isActive }) => `group flex min-h-[44px] items-center gap-2 rounded-full px-3 no-underline transition-colors ${isActive ? "font-medium" : "hover:bg-sand/70"}`}
                  style={({ isActive }) => (isActive ? { background: n.c.tint, color: n.c.ink } : undefined)}>
                  <Dot color={n.c.base} size={8} className="transition-transform duration-300 group-hover:scale-150" />
                  {n.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex items-center gap-1.5 sm:gap-2">
          <button type="button" onClick={() => setSearch((v) => !v)} aria-expanded={search} className="grid h-11 w-11 place-items-center rounded-full hover:bg-sand" aria-label="Search">
            <Icon name="search" />
          </button>
          <CurrencySwitch className="hidden md:flex" />
          <Link to="/account" className="hidden h-11 w-11 place-items-center rounded-full hover:bg-sand sm:grid" aria-label="Your account"><Icon name="user" /></Link>
          <CartPill />
          <button type="button" onClick={() => setMenu(true)} className="grid h-11 w-11 place-items-center rounded-full hover:bg-sand" aria-label="Open menu" aria-expanded={menu}>
            <Icon name="menu" />
          </button>
        </div>
      </div>
      {search && <Search onClose={() => setSearch(false)} />}
      {/* Portalled to <body>: the header's backdrop blur would otherwise trap this full-screen layer inside its 72px. */}
      {menu && createPortal(<MobileMenu onClose={() => setMenu(false)} />, document.body)}
    </header>
  );
}

function MobileMenu({ onClose }: { onClose: () => void }) {
  useEffect(() => { const k = (e: KeyboardEvent) => e.key === "Escape" && onClose(); window.addEventListener("keydown", k); return () => window.removeEventListener("keydown", k); }, [onClose]);
  return (
    <div className="fixed inset-0 z-[60] flex flex-col overflow-y-auto bg-paper pb-24" role="dialog" aria-modal="true" aria-label="Menu">
      <div className="flex h-[72px] flex-none items-center justify-between border-b border-line px-5 sm:px-8">
        <Link to="/" onClick={onClose} className="flex items-center gap-2.5 no-underline"><Logo size={36} /><span className="text-[15px] font-semibold tracking-[0.04em]">MOUNT KAILASH</span></Link>
        <button type="button" onClick={onClose} className="grid h-11 w-11 place-items-center rounded-full hover:bg-sand" aria-label="Close menu"><Icon name="close" /></button>
      </div>
      <nav aria-label="Mobile" className="flex flex-col gap-2 p-5 sm:p-8">
        <Link to="/" onClick={onClose} className="mb-1 flex min-h-[52px] items-center px-1 text-[20px] no-underline">Home</Link>
        {NAV.map((n, i) => (
          <NavLink key={n.to} to={n.to} onClick={onClose} className="pop flex min-h-[64px] items-center justify-between rounded-[20px] px-5 text-[24px] no-underline"
            style={{ background: n.c.tint, color: n.c.ink, animationDelay: `${i * 40}ms` }}>
            {n.label}<Icon name="arrow" size={22} />
          </NavLink>
        ))}
        <ul className="m-0 mt-2 flex list-none flex-col p-0">
          {MORE.map((n) => (
            <li key={n.to}><NavLink to={n.to} onClick={onClose} className="flex min-h-[52px] items-center gap-3 px-1 text-[20px] no-underline"><Dot color={n.c.base} size={10} />{n.label}</NavLink></li>
          ))}
        </ul>
        <div className="mt-4 flex flex-wrap items-center gap-3">
          <CurrencySwitch />
          <Link to="/account" onClick={onClose} className="btn-line min-h-[44px]"><Icon name="user" size={18} />Account</Link>
        </div>
        <a href={site.whatsappLink()} target="_blank" rel="noreferrer" className="btn mt-3 bg-[#1f7a4a] text-white hover:bg-[#17633b]"><WhatsAppIcon />Chat with an herbalist</a>
      </nav>
    </div>
  );
}
