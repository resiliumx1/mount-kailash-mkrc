import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";
import { useStore } from "@shared/lib/store";
import { media, site } from "@shared/lib/site";
import { useProducts } from "@shared/lib/data";
import { IArrow, IBag, IChevron, IClose, IMenu, ISearch, IUser, IWhatsApp } from "../lib/icons";

export const NAV = [
  { to: "/shop", label: "Remedies" },
  { to: "/the-answer", label: "The Answer" },
  { to: "/retreats", label: "Retreats" },
  { to: "/consultations", label: "Consultations" },
  { to: "/school", label: "School" },
];
export const MORE = [
  { to: "/webinars", label: "Webinars", blurb: "Free replays with Priest Kailash" },
  { to: "/wholesale", label: "Wholesale", blurb: "For clinics and retailers" },
  { to: "/learn", label: "Learn", blurb: "Articles and notes" },
  { to: "/story", label: "Our story", blurb: "The hillside and the people" },
];

function Currency({ compact = false }: { compact?: boolean }) {
  const { currency, setCurrency } = useStore();
  return (
    <div role="group" aria-label="Currency" className={`flex items-center rounded-full border border-line2 p-1 ${compact ? "text-[14px]" : "text-[14px]"}`}>
      {(["USD", "XCD"] as const).map((c) => (
        <button key={c} type="button" onClick={() => setCurrency(c)} aria-pressed={currency === c}
          className={`min-h-[34px] min-w-[52px] rounded-full px-2.5 transition-colors ${currency === c ? "bg-cream text-night" : "text-ash hover:text-cream"}`}>
          {c === "USD" ? "US$" : "EC$"}
        </button>
      ))}
    </div>
  );
}

function CartLink() {
  const { count, addedTick } = useStore();
  const [k, setK] = useState(0);
  useEffect(() => { if (addedTick) setK((x) => x + 1); }, [addedTick]);
  return (
    <Link to="/cart" aria-label={`Cart, ${count} item${count === 1 ? "" : "s"}`} className="relative flex min-h-[44px] items-center gap-2 rounded-full px-2 text-[16px] no-underline hover:text-ember">
      <IBag size={22} />
      <span className="hidden sm:inline">Cart</span>
      <span key={k} className={`grid h-6 min-w-[24px] place-items-center rounded-full px-1.5 text-[13px] font-medium ${count ? "bg-ember text-coal" : "bg-line text-ash"} ${k ? "bump" : ""}`}>{count}</span>
    </Link>
  );
}

function Search({ onClose }: { onClose: () => void }) {
  const [q, setQ] = useState("");
  const products = useProducts();
  const nav = useNavigate();
  const input = useRef<HTMLInputElement>(null);
  useEffect(() => { input.current?.focus(); const k = (e: KeyboardEvent) => e.key === "Escape" && onClose(); addEventListener("keydown", k); return () => removeEventListener("keydown", k); }, [onClose]);
  const s = q.trim().toLowerCase();
  const pages = [...NAV, ...MORE, { to: "/wholesale", label: "Wholesale" }].filter((p, i, a) => a.findIndex((x) => x.to === p.to) === i);
  const hitsP = s ? products.filter((p) => `${p.name} ${p.short_description ?? ""} ${p.description ?? ""} ${p.product_type ?? ""}`.toLowerCase().includes(s)).slice(0, 6) : products.filter((p) => p.is_featured).slice(0, 4);
  const hitsPg = s ? pages.filter((p) => p.label.toLowerCase().includes(s)) : [];
  const go = (to: string) => { onClose(); nav(to); };
  return (
    <div role="dialog" aria-modal="true" aria-label="Search" className="fadein fixed inset-0 z-[90] bg-night/95 backdrop-blur-md">
      <div className="wrap pt-6">
        <div className="flex items-center justify-end"><button type="button" onClick={onClose} aria-label="Close search" className="grid h-12 w-12 place-items-center rounded-full border border-line2 hover:border-ember"><IClose /></button></div>
        <form onSubmit={(e) => { e.preventDefault(); go(`/shop?q=${encodeURIComponent(q)}`); }} className="mx-auto mt-6 max-w-3xl">
          <label htmlFor="site-search" className="mb-3 block text-[17px] text-ember">Search remedies and pages</label>
          <div className="flex items-center gap-4 border-b border-line2 pb-3 focus-within:border-ember">
            <ISearch size={28} className="text-ash" />
            <input id="site-search" ref={input} value={q} onChange={(e) => setQ(e.target.value)} placeholder="Try sleep, prostate, soursop…" className="w-full bg-transparent text-[clamp(28px,4vw,48px)] font-light text-cream outline-none placeholder:text-[#5f5a53]" />
          </div>
        </form>
        <div className="mx-auto mt-8 grid max-w-3xl gap-10 sm:grid-cols-[1.4fr_1fr]">
          <div>
            <p className="m-0 mb-3 text-[14px] uppercase tracking-[0.14em] text-stone">{s ? `Remedies (${hitsP.length})` : "Often asked for"}</p>
            {hitsP.length === 0 && <p className="text-[17px] text-ash">Nothing matched “{q}”. Try another word, or ask the herbalist on WhatsApp.</p>}
            <ul className="m-0 list-none p-0">
              {hitsP.map((p) => (
                <li key={p.id}><button type="button" onClick={() => go(`/shop/${p.slug}`)} className="row flex min-h-[56px] w-full items-center justify-between gap-4 border-b border-line py-3 text-left">
                  <span className="t text-[22px] font-light">{p.name}</span><IArrow className="arrow text-ember" />
                </button></li>
              ))}
            </ul>
          </div>
          <div>
            <p className="m-0 mb-3 text-[14px] uppercase tracking-[0.14em] text-stone">Pages</p>
            <ul className="m-0 list-none p-0">
              {(hitsPg.length ? hitsPg : pages).map((p) => (
                <li key={p.to}><button type="button" onClick={() => go(p.to)} className="row flex min-h-[48px] w-full items-center justify-between border-b border-line py-2 text-left"><span className="t text-[18px]">{p.label}</span></button></li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Header({ overHero }: { overHero: boolean }) {
  const [scrolled, setScrolled] = useState(false);
  const [menu, setMenu] = useState(false);
  const [more, setMore] = useState(false);
  const [search, setSearch] = useState(false);
  const loc = useLocation();
  useEffect(() => { const f = () => setScrolled(scrollY > 40); f(); addEventListener("scroll", f, { passive: true }); return () => removeEventListener("scroll", f); }, []);
  useEffect(() => { setMenu(false); setMore(false); }, [loc.pathname]);
  useEffect(() => { document.body.style.overflow = menu || search ? "hidden" : ""; document.body.classList.toggle("mk-overlay-open", menu || search); }, [menu, search]);
  const solid = scrolled || !overHero || menu;
  const moreActive = MORE.some((m) => loc.pathname.startsWith(m.to));

  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-cream focus:px-4 focus:py-2 focus:text-night">Skip to content</a>
      <header className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,padding] duration-500 ${solid ? "border-b border-line/80 bg-night/85 backdrop-blur-md" : "border-b border-transparent"}`}>
        <nav aria-label="Main" className={`px-site flex items-center justify-between gap-6 transition-[padding] duration-500 ${scrolled ? "py-3" : "py-4 lg:py-6"}`}>
          <Link to="/" className="flex items-center gap-3 no-underline" aria-label="Mount Kailash, home">
            <img src={media.logoCream} alt="" width={44} height={44} className={`transition-all duration-500 ${scrolled ? "h-9 w-9" : "h-10 w-10 lg:h-11 lg:w-11"}`} />
            <span className="text-[15px] font-medium tracking-[0.04em] sm:text-[16px]">MOUNT KAILASH</span>
          </Link>

          <div className="hidden items-center gap-7 text-[16px] xl:flex">
            {NAV.map((n) => (
              <NavLink key={n.to} to={n.to} className={({ isActive }) => `relative py-2 no-underline transition-colors hover:text-ember ${isActive ? "text-ember" : ""}`}>{n.label}</NavLink>
            ))}
            <div className="relative" onMouseLeave={() => setMore(false)}>
              <button type="button" aria-expanded={more} onClick={() => setMore((m) => !m)} onMouseEnter={() => setMore(true)} className={`flex items-center gap-1 py-2 hover:text-ember ${moreActive ? "text-ember" : ""}`}>More <IChevron size={16} /></button>
              {more && (
                <div className="fade absolute right-0 top-full w-[300px] pt-3">
                  <ul className="m-0 list-none rounded-[20px] border border-line2 bg-[#141b15]/95 p-2 shadow-[0_30px_60px_-30px_rgba(0,0,0,.9)] backdrop-blur">
                    {MORE.map((m) => (
                      <li key={m.to}><Link to={m.to} className="row flex flex-col rounded-[14px] px-4 py-3 no-underline hover:bg-moss">
                        <span className="t text-[18px]">{m.label}</span><span className="text-[14px] text-stone">{m.blurb}</span>
                      </Link></li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>

          <div className="flex items-center gap-1 sm:gap-2">
            <button type="button" onClick={() => setSearch(true)} aria-label="Search" className="grid h-11 w-11 place-items-center rounded-full hover:text-ember"><ISearch size={21} /></button>
            <div className="hidden xl:block"><Currency /></div>
            <Link to="/account" aria-label="Your account" className="hidden h-11 w-11 place-items-center rounded-full hover:text-ember xl:grid"><IUser size={21} /></Link>
            <CartLink />
            <button type="button" onClick={() => setMenu((m) => !m)} aria-expanded={menu} aria-controls="mobile-menu" aria-label={menu ? "Close menu" : "Open menu"} className="grid h-11 w-11 place-items-center rounded-full border border-line2 xl:hidden">{menu ? <IClose /> : <IMenu />}</button>
          </div>
        </nav>
      </header>

      {menu && (
        <div id="mobile-menu" className="fadein fixed inset-0 z-40 overflow-y-auto bg-night pt-[76px] xl:hidden">
          <div className="px-site flex min-h-full flex-col pb-24">
            <ul className="m-0 list-none border-t border-line p-0">
              {[{ to: "/", label: "Home" }, ...NAV, ...MORE].map((n, i) => (
                <li key={n.to} className="fade border-b border-line" style={{ animationDelay: `${i * 0.035}s` }}>
                  <Link to={n.to} className="row flex min-h-[58px] items-center justify-between no-underline">
                    <span className={`t text-[30px] font-light tracking-[-0.01em] ${loc.pathname === n.to ? "text-ember" : ""}`}>{n.label}</span><IArrow className="arrow text-ember" />
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
              <Currency compact />
              <Link to="/account" className="flex min-h-[44px] items-center gap-2 text-[17px] no-underline"><IUser /> My account</Link>
            </div>
            <a href={site.whatsappLink()} target="_blank" rel="noreferrer" className="btn-ember mt-8 flex min-h-[54px] items-center justify-center gap-2 rounded-full text-[17px] font-medium no-underline"><IWhatsApp /> Chat with the herbalist</a>
          </div>
        </div>
      )}
      {search && <Search onClose={() => setSearch(false)} />}
    </>
  );
}
