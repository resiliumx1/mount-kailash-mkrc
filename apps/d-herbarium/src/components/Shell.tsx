import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";
import { useStore } from "@shared/lib/store";
import { useProducts } from "@shared/lib/data";
import { media, site } from "@shared/lib/site";
import { useCatalogue } from "@/lib/catalog";
import { useUI } from "@/lib/ui-state";
import { Icon } from "./ui";
import { MiniPlate } from "./Specimen";
import { Ridge } from "./Botanical";

export const NAV = [
  { to: "/shop", label: "Collection", note: "The apothecary, by drawer" },
  { to: "/the-answer", label: "The Answer", note: "The flagship tincture" },
  { to: "/retreats", label: "Retreats", note: "Stays on the mountain" },
  { to: "/consultations", label: "Consult", note: "One to one with Priest Kailash" },
  { to: "/school", label: "School", note: "Herbal Physician certification" },
  { to: "/webinars", label: "Webinars", note: "Free teachings on film" },
  { to: "/wholesale", label: "Wholesale", note: "For practitioners and retailers" },
];

const PAGES = [
  ...NAV,
  { to: "/learn", label: "Learn", note: "Articles" },
  { to: "/compare", label: "Compare", note: "Specimens side by side" },
  { to: "/account", label: "Account", note: "Orders and details" },
  { to: "/goddess", label: "Goddess Itopia", note: "Global sales manager" },
  { to: "/privacy-policy", label: "Privacy policy", note: "Legal" },
  { to: "/terms-and-conditions", label: "Terms and conditions", note: "Legal" },
];

/* ---------------- header ---------------- */
function Currency({ className = "" }: { className?: string }) {
  const { currency, setCurrency } = useStore();
  return (
    <div role="group" aria-label="Currency" className={`inline-flex rounded-tag border border-ink/50 p-0.5 font-mono text-[12px] ${className}`}>
      {(["USD", "XCD"] as const).map((c) => (
        <button key={c} type="button" aria-pressed={currency === c} onClick={() => setCurrency(c)}
          className={`min-h-[36px] min-w-[46px] rounded-[2px] px-2 transition-colors ${currency === c ? "bg-ink text-paper" : "hover:bg-ink/10"}`}>{c}</button>
      ))}
    </div>
  );
}

function Search({ onClose }: { onClose: () => void }) {
  const [q, setQ] = useState("");
  const { no } = useCatalogue();
  const products = useProducts();
  const nav = useNavigate();
  const input = useRef<HTMLInputElement>(null);
  const { formatPrice } = useStore();
  useEffect(() => { input.current?.focus(); const k = (e: KeyboardEvent) => e.key === "Escape" && onClose(); window.addEventListener("keydown", k); return () => window.removeEventListener("keydown", k); }, [onClose]);
  const term = q.trim().toLowerCase();
  const hits = useMemo(() => term.length < 2 ? [] : products.filter((p) => `${p.name} ${p.short_description ?? ""} ${p.ingredients ?? ""} ${p.slug}`.toLowerCase().includes(term)).slice(0, 6), [term, products]);
  const pages = term.length < 2 ? [] : PAGES.filter((p) => `${p.label} ${p.note}`.toLowerCase().includes(term)).slice(0, 4);
  return (
    <div className="fixed inset-0 z-[80] bg-ink/40 backdrop-blur-[2px]" onClick={onClose}>
      <div role="dialog" aria-modal="true" aria-label="Search the herbarium" className="mx-auto mt-3 w-[min(760px,calc(100%-24px))] rounded-tag bg-paper p-5 shadow-2xl sm:mt-16 sm:p-7" onClick={(e) => e.stopPropagation()}>
        <form onSubmit={(e) => { e.preventDefault(); nav(`/shop?q=${encodeURIComponent(q)}`); onClose(); }} className="flex items-center gap-3 border-b border-ink pb-3">
          <Icon.search className="h-6 w-6 shrink-0" />
          <label htmlFor="site-search" className="sr-only">Search remedies, herbs and pages</label>
          <input ref={input} id="site-search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search a remedy, a plant, a need…" className="min-h-[48px] w-full bg-transparent font-display text-[24px] placeholder:text-ink-mute/60 focus:outline-none sm:text-[30px]" />
          <button type="button" onClick={onClose} className="grid h-11 w-11 shrink-0 place-items-center rounded-full hover:bg-ink/10" aria-label="Close search"><Icon.close className="h-5 w-5" /></button>
        </form>
        {term.length < 2 ? (
          <div className="pt-5">
            <p className="tag-mono mb-3 text-ink-soft">Often looked for</p>
            <div className="flex flex-wrap gap-2">
              {["The Answer", "Soursop", "Sleep", "Detox", "Prostate", "Tea", "Anamu"].map((s) => (
                <button key={s} type="button" onClick={() => setQ(s)} className="min-h-[40px] rounded-full border border-ink/40 px-4 text-[15px] hover:bg-ink hover:text-paper">{s}</button>
              ))}
            </div>
          </div>
        ) : (
          <div className="max-h-[60vh] overflow-y-auto pt-4">
            {hits.length === 0 && pages.length === 0 && <p className="py-6 text-ink-soft">Nothing in the cabinet for “{q}”. Try a plant name or a need such as “sleep”.</p>}
            <ul className="divide-y divide-ink/15">
              {hits.map((p) => (
                <li key={p.id}>
                  <Link to={`/shop/${p.slug}`} onClick={onClose} className="flex items-center gap-4 py-3 hover:bg-ink/5">
                    <MiniPlate p={p} size={56} />
                    <span className="flex-1"><span className="block font-display text-[19px] leading-tight">{p.name}</span><span className="font-mono text-[12px] text-ink-soft">No. {no(p)} · {formatPrice(p)}</span></span>
                    <Icon.arrow className="h-5 w-5" />
                  </Link>
                </li>
              ))}
              {pages.map((p) => (
                <li key={p.to}><Link to={p.to} onClick={onClose} className="flex items-center justify-between gap-4 py-3.5 hover:bg-ink/5"><span><span className="block text-[17px]">{p.label}</span><span className="font-mono text-[12px] text-ink-soft">{p.note}</span></span><Icon.arrow className="h-5 w-5" /></Link></li>
              ))}
            </ul>
            {hits.length > 0 && <Link to={`/shop?q=${encodeURIComponent(q)}`} onClick={onClose} className="mt-4 inline-flex min-h-[44px] items-center gap-2 font-medium underline underline-offset-4">See every match in the collection <Icon.arrow className="h-4 w-4" /></Link>}
          </div>
        )}
      </div>
    </div>
  );
}

function Header() {
  const { count, addedTick } = useStore();
  const [scrolled, setScrolled] = useState(false);
  const [menu, setMenu] = useState(false);
  const [search, setSearch] = useState(false);
  const [bump, setBump] = useState(false);
  const loc = useLocation();
  useEffect(() => { const f = () => setScrolled(window.scrollY > 12); f(); window.addEventListener("scroll", f, { passive: true }); return () => window.removeEventListener("scroll", f); }, []);
  useEffect(() => { setMenu(false); }, [loc.pathname]);
  useEffect(() => { if (!addedTick) return; setBump(true); const t = setTimeout(() => setBump(false), 650); return () => clearTimeout(t); }, [addedTick]);
  useEffect(() => { document.body.style.overflow = menu ? "hidden" : ""; }, [menu]);

  return (
    <>
      <a href="#main" onClick={(e) => { e.preventDefault(); document.getElementById("main")?.focus(); }} className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[100] focus:rounded-tag focus:bg-sulfur focus:px-4 focus:py-3">Skip to content</a>
      <header className={`sticky top-0 z-50 transition-[background-color,box-shadow] duration-300 ${scrolled || menu ? "bg-ash/90 shadow-[0_1px_0_#c9c4b9] backdrop-blur-md" : "bg-transparent"}`}>
        <div className="wrap flex min-h-[72px] items-center justify-between gap-4 py-2.5">
          <Link to="/" className="flex items-center gap-2.5" aria-label="Mount Kailash, home">
            <img src={media.logoGreen} alt="" className="h-10 w-10" width={40} height={40} />
            <span className="font-display text-[21px] leading-none sm:text-[22px]">Mount Kailash</span>
          </Link>
          <nav aria-label="Main" className="hidden items-center gap-6 text-[15.5px] xl:flex">
            {NAV.map((n) => (
              <NavLink key={n.to} to={n.to} className={({ isActive }) => `relative py-2 transition-colors hover:text-moss ${isActive ? "after:absolute after:inset-x-0 after:bottom-0.5 after:h-[2px] after:bg-sulfur" : ""}`}>{n.label}</NavLink>
            ))}
          </nav>
          <div className="flex items-center gap-1 sm:gap-2">
            <button type="button" onClick={() => setSearch(true)} className="grid h-11 w-11 place-items-center rounded-full hover:bg-ink/10" aria-label="Search"><Icon.search className="h-[22px] w-[22px]" /></button>
            <Currency className="hidden sm:inline-flex" />
            <Link to="/account" className="hidden h-11 w-11 place-items-center rounded-full hover:bg-ink/10 sm:grid" aria-label="Your account"><Icon.user className="h-[22px] w-[22px]" /></Link>
            <Link to="/cart" className="relative flex h-11 items-center gap-2 rounded-full px-2.5 hover:bg-ink/10" aria-label={`Basket, ${count} item${count === 1 ? "" : "s"}`}>
              <Icon.basket className={`h-[22px] w-[22px] ${bump ? "bump" : ""}`} />
              <span className="hidden text-[15px] md:inline">Basket</span>
              <span className={`grid h-[22px] min-w-[22px] place-items-center rounded-full px-1 font-mono text-[12px] ${count ? "bg-sulfur text-ink" : "bg-ink/10"} ${bump ? "bump" : ""}`}>{count}</span>
            </Link>
            <button type="button" onClick={() => setMenu((m) => !m)} className="grid h-11 w-11 place-items-center rounded-full hover:bg-ink/10 xl:hidden" aria-expanded={menu} aria-controls="mobile-menu" aria-label={menu ? "Close menu" : "Open menu"}>
              {menu ? <Icon.close className="h-6 w-6" /> : <Icon.menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </header>
      {menu && (
        <div id="mobile-menu" className="fixed inset-x-0 bottom-0 top-[72px] z-40 overflow-y-auto bg-ash xl:hidden">
          <nav aria-label="Main" className="wrap pb-10 pt-4">
            <p className="tag-mono mb-2 text-ink-soft">Index of the herbarium</p>
            <ol>
              {NAV.map((n, i) => (
                <li key={n.to} className="reveal is-in border-b border-ink/20" style={{ ["--delay" as string]: `${i * 0.04}s` }}>
                  <NavLink to={n.to} className={({ isActive }) => `flex min-h-[64px] items-baseline gap-4 py-3 ${isActive ? "text-moss" : ""}`}>
                    <span className="w-7 font-mono text-[12px] text-ink-soft">{String(i + 1).padStart(2, "0")}</span>
                    <span className="flex-1"><span className="block font-display text-[32px] leading-none">{n.label}</span><span className="mt-1 block font-mono text-[12px] text-ink-soft">{n.note}</span></span>
                  </NavLink>
                </li>
              ))}
            </ol>
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Currency />
              <Link to="/account" className="btn-line">My account</Link>
              <a href={site.whatsappLink()} target="_blank" rel="noreferrer" className="btn-sulfur"><Icon.whatsapp className="h-5 w-5" />Chat with the herbalist</a>
            </div>
          </nav>
        </div>
      )}
      {search && <Search onClose={() => setSearch(false)} />}
    </>
  );
}

/* ---------------- footer ---------------- */
function Footer() {
  const year = new Date().getFullYear();
  const col = "flex flex-col gap-2.5 text-[15px]";
  const h = "tag-mono mb-2 text-sulfur";
  return (
    <footer className="on-dark relative mt-0 bg-canopy text-paper">
      <Ridge className="-mb-px h-[70px] bg-ash" fill="#1F3A2B" />
      <div className="wrap grid gap-12 pb-10 pt-12 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr_1.2fr]">
        <div className="flex flex-col gap-5">
          <Link to="/" className="flex items-center gap-3"><img src={media.logoCream} alt="" className="h-14 w-14" /><span className="font-display text-[28px] leading-none">Mount Kailash<span className="mt-1 block font-mono text-[12px] tracking-[.04em] text-paper/70">Rejuvenation Centre</span></span></Link>
          <p className="max-w-[340px] text-[15px] leading-[1.6] text-paper/80">100% natural herbal remedies from the rainforests of St. Lucia. Non-GMO, vegan formulations. 21+ years of wellness medicine tradition.</p>
          <a href={site.whatsappLink("Hello, I'd like to learn more about Mount Kailash products and services.")} target="_blank" rel="noreferrer" className="btn-sulfur self-start"><Icon.whatsapp className="h-5 w-5" />Chat on WhatsApp</a>
        </div>
        <div className={col}>
          <p className={h}>The collection</p>
          <Link to="/shop" className="hover:text-sulfur">All specimens</Link>
          <Link to="/shop?form=tincture" className="hover:text-sulfur">Tinctures and tonics</Link>
          <Link to="/shop?form=tea" className="hover:text-sulfur">Traditional teas</Link>
          <Link to="/shop?form=capsule" className="hover:text-sulfur">Capsules and powders</Link>
          <Link to="/shop?form=raw" className="hover:text-sulfur">Raw herbs</Link>
          <Link to="/shop?form=bundle" className="hover:text-sulfur">Bundles</Link>
          <Link to="/the-answer" className="hover:text-sulfur">The Answer</Link>
        </div>
        <div className={col}>
          <p className={h}>Expeditions</p>
          <Link to="/retreats" className="hover:text-sulfur">Retreats in Saint Lucia</Link>
          <Link to="/consultations" className="hover:text-sulfur">Consultations</Link>
          <Link to="/school" className="hover:text-sulfur">Herbal Physician School</Link>
          <Link to="/webinars" className="hover:text-sulfur">Webinars</Link>
          <Link to="/learn" className="hover:text-sulfur">Learn</Link>
        </div>
        <div className={col}>
          <p className={h}>Practitioners</p>
          <Link to="/wholesale" className="hover:text-sulfur">Wholesale portal</Link>
          <Link to="/wholesale#pricing" className="hover:text-sulfur">Volume pricing</Link>
          <Link to="/wholesale#coa" className="hover:text-sulfur">COA documentation</Link>
          <Link to="/wholesale#private-label" className="hover:text-sulfur">Private labelling</Link>
          <Link to="/goddess" className="hover:text-sulfur">Goddess Itopia, sales</Link>
        </div>
        <address className={`${col} not-italic`}>
          <p className={h}>Write or call</p>
          <a href={`mailto:${site.email}`} className="break-all hover:text-sulfur">{site.email}</a>
          {site.phones.map((p) => <a key={p.tel} href={`tel:${p.tel}`} className="font-mono text-[14px] hover:text-sulfur">{p.label} {p.display}</a>)}
          <span className="mt-1 text-paper/80">{site.address}</span>
          <div className="mt-2 flex gap-4">
            <a href={site.instagram} target="_blank" rel="noreferrer" className="link-u">Instagram</a>
            <a href={site.youtube} target="_blank" rel="noreferrer" className="link-u">YouTube</a>
          </div>
        </address>
      </div>
      <div className="wrap flex flex-col gap-4 border-t border-paper/20 py-7 font-mono text-[12px] leading-[1.6] text-paper/70 lg:flex-row lg:items-center lg:justify-between">
        <span>© {year} {site.name}. All rights reserved. · {site.tagline}</span>
        <span className="flex flex-wrap gap-x-5 gap-y-2">
          <Link to="/privacy-policy" className="hover:text-sulfur">Privacy policy</Link>
          <Link to="/terms-and-conditions" className="hover:text-sulfur">Terms and conditions</Link>
          <Link to="/gate" className="hover:text-sulfur">Replay the intro</Link>
        </span>
      </div>
      <p className="wrap pb-8 font-mono text-[11px] leading-[1.6] text-paper/55">Traditional use based on St. Lucian wellness medicine practices under the guidance of Rt Hon Priest Kailash K Leonce. {site.fdaDisclaimer}</p>
    </footer>
  );
}

/* ---------------- floating: chat, compare tray, cookies, toasts ---------------- */
const PROMPTS = ["I can't sleep well", "I need immune support", "I want a detox", "I have low energy", "I have prostate issues", "I have irregular periods"];
function Chat() {
  const { chatOpen: open, setChatOpen: setOpen, compare } = useUI();
  const raise = compare.length > 0;
  return (
    <div className={`fixed right-4 z-[60] flex flex-col items-end gap-3 sm:right-6 ${raise ? "bottom-[104px]" : "bottom-4 sm:bottom-6"}`}>
      {open && (
        <div role="dialog" aria-label="Ask the herbalist" className="flip w-[min(360px,calc(100vw-32px))] overflow-hidden rounded-tag bg-card text-ink shadow-[0_24px_60px_rgba(29,42,34,.28)]">
          <div className="on-dark flex items-start justify-between gap-3 bg-canopy p-5 text-paper">
            <div><p className="tag-mono text-sulfur">Field desk</p><p className="mt-1 font-display text-[26px] leading-none">Ask the herbalist</p></div>
            <button type="button" onClick={() => setOpen(false)} className="grid h-10 w-10 place-items-center rounded-full hover:bg-paper/10" aria-label="Close"><Icon.close className="h-5 w-5" /></button>
          </div>
          <div className="flex flex-col gap-4 p-5">
            <p className="text-[15px] leading-[1.55] text-ink-soft">Blessed love. Tell the team what brings you here and they will guide you to the right remedy. Messages open in WhatsApp with {site.salesManager.split(",")[0].replace("Honourable ", "")}.</p>
            <div className="flex flex-wrap gap-2">
              {PROMPTS.map((p) => (
                <a key={p} href={site.whatsappLink(`Hello Mount Kailash. ${p}. Which remedy would you suggest?`)} target="_blank" rel="noreferrer" className="min-h-[40px] rounded-full border border-ink/40 px-3.5 py-2 text-[14px] hover:bg-ink hover:text-paper">{p}</a>
              ))}
            </div>
            <div className="flex flex-col gap-2 border-t border-ink/15 pt-4">
              <a href={site.whatsappLink()} target="_blank" rel="noreferrer" className="btn-ink"><Icon.whatsapp className="h-5 w-5" />Open WhatsApp</a>
              <a href={`mailto:${site.email}`} className="btn-line"><Icon.mail className="h-5 w-5" />Email the team</a>
            </div>
          </div>
        </div>
      )}
      <button type="button" onClick={() => setOpen(!open)} aria-expanded={open} aria-label={open ? "Close the herbalist desk" : "Ask the herbalist"}
        className="group flex h-14 items-center gap-2 rounded-full bg-canopy pl-4 pr-5 text-paper shadow-[0_12px_30px_rgba(29,42,34,.3)] transition-transform hover:-translate-y-0.5">
        <span className="relative"><Icon.chat className="h-6 w-6" /><span className="absolute -right-0.5 -top-0.5 h-2.5 w-2.5 rounded-full bg-sulfur live-dot" /></span>
        <span className="text-[15px] font-medium">Ask the herbalist</span>
      </button>
    </div>
  );
}

function CompareTray() {
  const { compare, removeCompare, clearCompare } = useUI();
  const products = useProducts();
  const loc = useLocation();
  const items = compare.map((id) => products.find((p) => p.id === id)).filter(Boolean) as ReturnType<typeof useProducts>;
  if (!items.length || loc.pathname === "/compare") return null;
  return (
    <div className="fixed inset-x-0 bottom-0 z-[55] border-t border-ink bg-paper/95 backdrop-blur" role="region" aria-label="Comparison tray">
      <div className="wrap flex min-h-[88px] items-center gap-3 py-3">
        <span className="hidden font-mono text-[12px] uppercase tracking-[.06em] text-ink-soft sm:block">Tray<br />{items.length}/3</span>
        <ul className="flex flex-1 gap-2 overflow-x-auto no-bar">
          {items.map((p) => (
            <li key={p.id} className="relative">
              <MiniPlate p={p} size={60} />
              <button type="button" onClick={() => removeCompare(p.id)} className="absolute -right-1.5 -top-1.5 grid h-6 w-6 place-items-center rounded-full bg-seal text-paper" aria-label={`Remove ${p.name} from the tray`}><Icon.close className="h-3.5 w-3.5" /></button>
            </li>
          ))}
        </ul>
        <button type="button" onClick={clearCompare} className="min-h-[44px] px-2 text-[14px] underline underline-offset-4">Clear</button>
        <Link to="/compare" className="btn-ink !min-h-[44px] !px-4">Compare<span className="hidden sm:inline">&nbsp;specimens</span></Link>
      </div>
    </div>
  );
}

function Cookies() {
  const [show, setShow] = useState(false);
  useEffect(() => { let t: number | undefined; try { if (!localStorage.getItem("mk-d-cookies")) t = window.setTimeout(() => setShow(true), 1200); } catch { /* */ } return () => clearTimeout(t); }, []);
  if (!show) return null;
  const set = (v: string) => { try { localStorage.setItem("mk-d-cookies", v); } catch { /* */ } setShow(false); };
  return (
    <div role="region" aria-label="Cookie notice" className="flip fixed bottom-4 left-4 z-[70] w-[min(420px,calc(100vw-32px))] rounded-tag border border-ink bg-card p-5 shadow-[0_18px_40px_rgba(29,42,34,.2)]">
      <p className="tag-mono mb-2 text-seal">Notice</p>
      <p className="text-[15px] leading-[1.55]">We use cookies to improve your experience. See our <Link to="/privacy-policy" className="link-u">Privacy Policy</Link> for details.</p>
      <div className="mt-4 flex gap-2">
        <button type="button" onClick={() => set("accepted")} className="btn-ink !min-h-[44px] flex-1">Accept</button>
        <button type="button" onClick={() => set("declined")} className="btn-line !min-h-[44px] flex-1">Only essential</button>
      </div>
    </div>
  );
}

function Toasts() {
  const { toasts, dismiss } = useUI();
  return (
    <div className="pointer-events-none fixed right-4 top-[84px] z-[90] flex w-[min(360px,calc(100vw-32px))] flex-col gap-2" aria-live="polite">
      {toasts.map((t) => (
        <div key={t.id} className="flip pointer-events-auto flex items-start gap-3 rounded-tag border border-ink bg-card p-4 shadow-[0_14px_30px_rgba(29,42,34,.2)]">
          <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-sulfur"><Icon.check className="h-4 w-4" /></span>
          <div className="flex-1">
            <p className="text-[15px] font-medium leading-snug">{t.title}</p>
            {t.body && <p className="mt-0.5 text-[14px] text-ink-soft">{t.body}</p>}
            {t.action && <Link to={t.action.to} onClick={() => dismiss(t.id)} className="mt-1 inline-block font-mono text-[12px] uppercase tracking-[.06em] underline underline-offset-4">{t.action.label}</Link>}
          </div>
          <button type="button" onClick={() => dismiss(t.id)} className="grid h-8 w-8 place-items-center rounded-full hover:bg-ink/10" aria-label="Dismiss"><Icon.close className="h-4 w-4" /></button>
        </div>
      ))}
    </div>
  );
}

function ScrollTop() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (!hash) { window.scrollTo(0, 0); return; }
    let n = 0;
    const t = window.setInterval(() => {
      const el = document.getElementById(hash.slice(1));
      if (el || ++n > 30) { window.clearInterval(t); el ? el.scrollIntoView() : window.scrollTo(0, 0); }
    }, 100);
    return () => window.clearInterval(t);
  }, [pathname, hash]);
  return null;
}

export function Shell({ children, bare = false }: { children: ReactNode; bare?: boolean }) {
  return (
    <>
      <ScrollTop />
      {!bare && <Header />}
      <main id="main" tabIndex={-1} className="outline-none">{children}</main>
      {!bare && <Footer />}
      {!bare && <CompareTray />}
      {!bare && <Chat />}
      <Cookies />
      <Toasts />
    </>
  );
}
