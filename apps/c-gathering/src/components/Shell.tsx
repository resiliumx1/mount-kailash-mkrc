import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";
import { media, site } from "@shared/lib/site";
import { useStore } from "@shared/lib/store";
import { useProducts } from "@shared/lib/data";
import { useCompare } from "../lib/compare";
import { useRhythm } from "../lib/rhythm";
import { fmtFull, fmtDay, d, SCHOOL_ENROL } from "../lib/util";
import { I, PulseDot, cx } from "./ui";

/* ---------- navigation model ---------- */
export const NAV = [
  { to: "/consultations", label: "Consultations" },
  { to: "/retreats", label: "Retreats" },
  { to: "/school", label: "School" },
  { to: "/", label: "Symposium", anchor: "symposium" },
  { to: "/shop", label: "Shop" },
];
const INDEX: { to: string; label: string; note: string; anchor?: string }[] = [
  { to: "/", label: "Home", note: "The gathering" },
  { to: "/consultations", label: "Consultations", note: "Tuesdays and Thursdays, online" },
  { to: "/retreats", label: "Retreats", note: "Cabins, kitchen, the group" },
  { to: "/school", label: "The School", note: "Herbal Physician, Level 1" },
  { to: "/", label: "Symposium", note: "Caribbean Wellness 2026, the archive", anchor: "symposium" },
  { to: "/shop", label: "Apothecary", note: "What we make together" },
  { to: "/the-answer", label: "The Answer", note: "The flagship tincture" },
  { to: "/webinars", label: "Webinars", note: "Free teachings on YouTube" },
  { to: "/learn", label: "Learn", note: "Notes from the mountain" },
  { to: "/wholesale", label: "Wholesale", note: "For practitioners and shops" },
];

/** Link that can land on a section id, under both browser and hash routing. */
export function To({ to, anchor, children, className, onClick, ...rest }: { to: string; anchor?: string; children: ReactNode; className?: string; onClick?: () => void; "aria-label"?: string }) {
  return <Link to={to} state={anchor ? { anchor } : undefined} className={className} onClick={onClick} {...rest}>{children}</Link>;
}

export function ScrollManager() {
  const loc = useLocation();
  useEffect(() => {
    const anchor = (loc.state as { anchor?: string } | null)?.anchor;
    if (anchor) {
      let tries = 0;
      const t = window.setInterval(() => {
        const el = document.getElementById(anchor);
        if (el || tries++ > 30) {
          window.clearInterval(t);
          el?.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      }, 60);
      return () => window.clearInterval(t);
    }
    window.scrollTo({ top: 0, left: 0, behavior: "instant" as ScrollBehavior });
  }, [loc.pathname, loc.state]);
  return null;
}

/* ---------- header ---------- */
function CurrencySwitch({ compact }: { compact?: boolean }) {
  const { currency, setCurrency } = useStore();
  return (
    <div role="group" aria-label="Currency" className={cx("flex rounded-full border border-cream/25 p-0.5 text-[13px]", compact && "text-[12px]")}>
      {(["USD", "XCD"] as const).map((c) => (
        <button key={c} type="button" aria-pressed={currency === c} onClick={() => setCurrency(c)}
          className={cx("min-h-[36px] rounded-full px-3 transition-colors", currency === c ? "bg-cream text-green" : "text-cream/80 hover:text-gold")}>
          {c === "USD" ? "US$" : "EC$"}
        </button>
      ))}
    </div>
  );
}

function CartButton() {
  const { count, addedTick } = useStore();
  const [bump, setBump] = useState(false);
  useEffect(() => {
    if (!addedTick) return;
    setBump(true);
    const t = window.setTimeout(() => setBump(false), 520);
    return () => window.clearTimeout(t);
  }, [addedTick]);
  return (
    <Link to="/cart" aria-label={`Cart, ${count} item${count === 1 ? "" : "s"}`} className="relative grid h-11 w-11 place-items-center rounded-full text-cream transition-colors hover:text-gold">
      {I.bag()}
      {count > 0 && (
        <span className={cx("absolute right-0.5 top-0.5 grid h-5 min-w-5 place-items-center rounded-full bg-gold px-1 text-[11px] font-medium text-ink", bump && "bump")}>{count}</span>
      )}
    </Link>
  );
}

export function Header() {
  const loc = useLocation();
  const home = loc.pathname === "/";
  const [scrolled, setScrolled] = useState(false);
  const [menu, setMenu] = useState(false);
  const [search, setSearch] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > (home ? 260 : 24));
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, [home]);
  useEffect(() => { setMenu(false); setSearch(false); }, [loc.pathname]);
  const showBrand = !home || scrolled;

  return (
    <>
      <button type="button" onClick={() => { const m = document.getElementById("main"); m?.setAttribute("tabindex", "-1"); m?.focus(); }} className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-gold focus:px-4 focus:py-2 focus:text-ink">Skip to content</button>
      <header className={cx("sticky top-0 z-50 transition-[background-color,box-shadow] duration-300", scrolled ? "bg-green/95 shadow-[0_1px_0_rgba(244,239,234,.12)] backdrop-blur-md" : "bg-green")}>
        <div className="wrap flex h-[68px] items-center justify-between gap-4">
          <div className="flex min-w-0 items-center gap-3">
            <AnimatePresence mode="wait" initial={false}>
              {showBrand ? (
                <motion.div key="brand" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.3 }}>
                  <Link to="/" className="flex items-center gap-2.5" aria-label="Mount Kailash, home">
                    <img src={media.logoCream} alt="" className="h-8 w-8 sm:h-9 sm:w-9" />
                    <span className="whitespace-nowrap font-serif text-[21px] leading-none min-[400px]:text-[24px] sm:text-[26px]">Mount Kailash</span>
                  </Link>
                </motion.div>
              ) : (
                <motion.span key="place" className="text-[15px]" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>Saint Lucia</motion.span>
              )}
            </AnimatePresence>
          </div>
          <nav aria-label="Primary" className="hidden items-center gap-7 text-[15px] lg:flex">
            {NAV.map((n) =>
              n.anchor ? (
                <To key={n.label} to={n.to} anchor={n.anchor} className="link-u-none py-2 transition-colors hover:text-gold">{n.label}</To>
              ) : (
                <NavLink key={n.label} to={n.to} className={({ isActive }) => cx("py-2 transition-colors hover:text-gold", isActive && "text-gold")}>{n.label}</NavLink>
              ),
            )}
          </nav>
          <div className="flex items-center gap-1 sm:gap-2">
            <button type="button" onClick={() => setSearch(true)} aria-label="Search" className="grid h-11 w-11 place-items-center rounded-full hover:text-gold">{I.search()}</button>
            <div className="hidden sm:block"><CurrencySwitch /></div>
            <Link to="/account" aria-label="Account" className="hidden h-11 w-11 place-items-center rounded-full hover:text-gold sm:grid">{I.user()}</Link>
            <CartButton />
            <button type="button" onClick={() => setMenu(true)} aria-expanded={menu} aria-controls="mk-menu"
              className="ml-1 flex h-11 min-w-[44px] items-center justify-center gap-2 rounded-full border border-cream/25 px-3 text-[15px] hover:border-gold hover:text-gold sm:pl-3.5 sm:pr-4">
              {I.menu({ size: 18 })}<span className="sr-only sm:not-sr-only">Index</span>
            </button>
          </div>
        </div>
        <div className="wrap"><div className="h-px bg-cream/20" /></div>
      </header>
      <AnimatePresence>{menu && <MenuOverlay onClose={() => setMenu(false)} />}</AnimatePresence>
      <AnimatePresence>{search && <SearchOverlay onClose={() => setSearch(false)} />}</AnimatePresence>
    </>
  );
}

function useEscape(fn: () => void) {
  useEffect(() => {
    const on = (e: KeyboardEvent) => e.key === "Escape" && fn();
    window.addEventListener("keydown", on);
    document.body.style.overflow = "hidden";
    return () => { window.removeEventListener("keydown", on); document.body.style.overflow = ""; };
  }, [fn]);
}

function MenuOverlay({ onClose }: { onClose: () => void }) {
  useEscape(onClose);
  const reduce = useReducedMotion();
  const { nextRetreat, nextConsult } = useRhythm();
  const closeRef = useRef<HTMLButtonElement>(null);
  useEffect(() => closeRef.current?.focus(), []);
  return (
    <motion.div id="mk-menu" role="dialog" aria-modal="true" aria-label="Site index"
      className="fixed inset-0 z-[60] overflow-y-auto bg-green-deep text-cream"
      initial={reduce ? false : { clipPath: "inset(0 0 100% 0)" }} animate={{ clipPath: "inset(0 0 0% 0)" }} exit={reduce ? undefined : { clipPath: "inset(0 0 100% 0)" }}
      transition={{ duration: 0.6, ease: [0.7, 0, 0.2, 1] }}>
      <div className="wrap flex h-[68px] items-center justify-between">
        <Link to="/" onClick={onClose} className="flex items-center gap-2.5"><img src={media.logoCream} alt="" className="h-9 w-9" /><span className="font-serif text-[26px]">Mount Kailash</span></Link>
        <button ref={closeRef} type="button" onClick={onClose} className="flex h-11 items-center gap-2 rounded-full border border-cream/25 px-4 text-[15px] hover:border-gold hover:text-gold">{I.close({ size: 18 })} Close</button>
      </div>
      <div className="wrap grid gap-12 pb-16 pt-6 lg:grid-cols-[1.4fr_1fr] lg:gap-20 lg:pt-12">
        <nav aria-label="Site index">
          <ol className="m-0 list-none p-0">
            {INDEX.map((n, i) => (
              <motion.li key={n.label} initial={reduce ? false : { opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 + i * 0.04, duration: 0.6 }} className="border-b border-cream/15">
                <To to={n.to} anchor={n.anchor} onClick={onClose} className="group flex items-baseline gap-4 py-3 sm:gap-6 sm:py-4">
                  <span className="w-7 text-[13px] text-gold">{String(i + 1).padStart(2, "0")}</span>
                  <span className="font-serif text-[clamp(34px,5vw,64px)] leading-[0.95] transition-transform duration-500 group-hover:translate-x-2 group-hover:italic group-hover:text-gold">{n.label}</span>
                  <span className="ml-auto hidden text-right text-[15px] text-mist md:block">{n.note}</span>
                </To>
              </motion.li>
            ))}
          </ol>
        </nav>
        <aside className="flex flex-col gap-8">
          <div className="sm:hidden"><span className="mb-2 block text-[14px] text-mist">Currency</span><CurrencySwitch /></div>
          <div>
            <span className="eyebrow">On the mountain</span>
            <ul className="mt-5 flex list-none flex-col gap-4 p-0 text-[17px]">
              <li className="flex items-center gap-3"><PulseDot /> Next consultation day: {fmtFull(nextConsult)}</li>
              <li className="flex items-center gap-3">{nextRetreat ? <PulseDot /> : <PulseDot off />} {nextRetreat ? `Next retreat: ${fmtDay(d(nextRetreat.start_date))}` : "Retreat dates for the new season on enquiry"}</li>
              <li className="flex items-center gap-3"><PulseDot off /> School: next cohort, dates on enquiry</li>
            </ul>
          </div>
          <div className="flex flex-col gap-2 text-[16px] text-mist">
            <span className="eyebrow mb-2">Reach us</span>
            <a className="hover:text-gold" href={`mailto:${site.email}`}>{site.email}</a>
            {site.phones.map((p) => <a key={p.tel} className="hover:text-gold" href={`tel:${p.tel}`}>{p.label} {p.display}</a>)}
            <a className="mt-2 inline-flex items-center gap-2 text-gold" href={site.whatsappLink()} target="_blank" rel="noreferrer">{I.whatsapp({ size: 18 })} WhatsApp the team</a>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link to="/account" onClick={onClose} className="btn-ghost">My account</Link>
            <a href={SCHOOL_ENROL} target="_blank" rel="noreferrer" className="btn-gold">Enrol at the school</a>
          </div>
        </aside>
      </div>
    </motion.div>
  );
}

const PAGES = [
  { to: "/consultations", label: "Book a consultation" },
  { to: "/retreats", label: "Retreats and dates" },
  { to: "/school", label: "Herbal Physician School" },
  { to: "/the-answer", label: "The Answer tincture" },
  { to: "/webinars", label: "Webinars" },
  { to: "/wholesale", label: "Wholesale" },
  { to: "/learn", label: "Learn" },
  { to: "/account", label: "My account" },
];

function SearchOverlay({ onClose }: { onClose: () => void }) {
  useEscape(onClose);
  const products = useProducts();
  const nav = useNavigate();
  const [q, setQ] = useState("");
  const ref = useRef<HTMLInputElement>(null);
  useEffect(() => ref.current?.focus(), []);
  const term = q.trim().toLowerCase();
  const hits = useMemo(() => (term.length < 2 ? [] : products.filter((p) => `${p.name} ${p.short_description ?? ""} ${p.product_categories?.name ?? ""}`.toLowerCase().includes(term)).slice(0, 8)), [term, products]);
  const pages = term.length < 2 ? PAGES : PAGES.filter((p) => p.label.toLowerCase().includes(term));
  return (
    <motion.div role="dialog" aria-modal="true" aria-label="Search" className="fixed inset-0 z-[60] overflow-y-auto bg-green-deep/[.97] backdrop-blur" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      <div className="wrap pb-16 pt-6">
        <div className="flex justify-end"><button type="button" onClick={onClose} className="flex h-11 items-center gap-2 rounded-full border border-cream/25 px-4 hover:text-gold">{I.close({ size: 18 })} Close</button></div>
        <form onSubmit={(e) => { e.preventDefault(); if (term) { nav(`/shop?q=${encodeURIComponent(q.trim())}`); onClose(); } }} className="mt-8 border-b border-cream/30 pb-3">
          <label htmlFor="mk-q" className="eyebrow">Search the apothecary and the site</label>
          <input id="mk-q" ref={ref} value={q} onChange={(e) => setQ(e.target.value)} placeholder="Sleep, The Answer, retreat..." autoComplete="off"
            className="mt-3 w-full bg-transparent font-serif text-[clamp(40px,6vw,88px)] italic leading-none text-cream placeholder:text-cream/30 focus:outline-none" />
        </form>
        <div className="mt-10 grid gap-12 lg:grid-cols-[1.6fr_1fr]">
          <div>
            <h2 className="mb-4 text-[14px] uppercase tracking-[0.2em] text-mist">{term.length < 2 ? "Type to search remedies" : `${hits.length} remed${hits.length === 1 ? "y" : "ies"}`}</h2>
            <ul className="m-0 grid list-none gap-2 p-0 sm:grid-cols-2">
              {hits.map((p) => (
                <li key={p.id}>
                  <Link to={`/shop/${p.slug}`} onClick={onClose} className="flex items-center gap-4 rounded-2xl p-2 hover:bg-cream/5">
                    <span className="h-16 w-16 flex-none overflow-hidden rounded-full bg-cream">{p.image_url && <img src={p.image_url} alt="" className="h-full w-full object-contain p-1.5 mix-blend-multiply" loading="lazy" />}</span>
                    <span className="flex flex-col"><span className="font-serif text-[22px] leading-tight">{p.name}</span><span className="text-[14px] text-mist">{p.product_categories?.name}</span></span>
                  </Link>
                </li>
              ))}
            </ul>
            {term.length >= 2 && hits.length === 0 && <p className="text-[18px] text-mist">Nothing in the apothecary by that name. Try a need such as “sleep” or “digestion”, or <a className="link-u text-gold" href={site.whatsappLink(`Hello, I'm looking for something for: ${q}`)} target="_blank" rel="noreferrer">ask the team on WhatsApp</a>.</p>}
          </div>
          <div>
            <h2 className="mb-4 text-[14px] uppercase tracking-[0.2em] text-mist">Pages</h2>
            <ul className="m-0 flex list-none flex-col p-0">
              {pages.map((p) => <li key={p.to}><Link to={p.to} onClick={onClose} className="flex min-h-[48px] items-center justify-between border-b border-cream/15 font-serif text-[24px] hover:text-gold">{p.label}{I.arrow({ size: 18 })}</Link></li>)}
            </ul>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

/* ---------- footer ---------- */
export function Footer() {
  const { nextRetreat, nextConsult } = useRhythm();
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState<"idle" | "bad" | "ok">("idle");
  return (
    <footer className="relative bg-green-deep text-cream">
      <div className="wrap pb-10 pt-20 sm:pt-28">
        <div className="grid gap-12 lg:grid-cols-[1.2fr_1fr] lg:gap-20">
          <div>
            <p className="m-0 font-serif text-[clamp(44px,6vw,96px)] leading-[0.95]">Come and sit<br /><i className="text-gold">with us.</i></p>
            <p className="mt-6 max-w-md text-[18px] leading-relaxed text-mist">The mountain keeps a calendar. Here is what is next.</p>
          </div>
          <ul className="m-0 grid list-none gap-0 self-end p-0">
            {[
              { k: "Consultations", v: `Tuesdays and Thursdays · next ${fmtDay(nextConsult)}`, to: "/consultations", live: true },
              { k: "Retreats", v: nextRetreat ? `Next group: ${fmtDay(d(nextRetreat.start_date))}` : "New season dates on enquiry", to: "/retreats", live: !!nextRetreat },
              { k: "School", v: "Next cohort: dates on enquiry", to: "/school", live: false },
              { k: "Symposium", v: "Caribbean Wellness 2026 · the archive", to: "/", anchor: "symposium", live: false },
            ].map((r) => (
              <li key={r.k} className="border-t border-cream/15 last:border-b">
                <To to={r.to} anchor={r.anchor} className="group flex min-h-[64px] items-center gap-4 py-3">
                  <PulseDot off={!r.live} />
                  <span className="w-32 flex-none font-serif text-[24px]">{r.k}</span>
                  <span className="text-[15px] text-mist group-hover:text-gold">{r.v}</span>
                  <span className="ml-auto text-gold opacity-0 transition-opacity group-hover:opacity-100">{I.arrow({ size: 18 })}</span>
                </To>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-20 grid grid-cols-2 gap-10 border-t border-cream/15 pt-12 lg:grid-cols-[1.3fr_1fr_1fr_1fr]">
          <div className="col-span-2 flex flex-col gap-4 lg:col-span-1">
            <img src={media.logoCream} alt="Mount Kailash" className="h-20 w-20" />
            <p className="m-0 max-w-xs text-[15px] leading-relaxed text-mist">Traditional St. Lucian wellness medicine, wildcrafted remedies and teaching under the guidance of {site.founder}.</p>
            <form noValidate onSubmit={(e) => { e.preventDefault(); setSent(/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email) ? "ok" : "bad"); }} className="mt-2 max-w-sm">
              <label htmlFor="ft-email" className="text-[14px] text-mist">Letters from the mountain</label>
              {sent === "ok" ? (
                <p role="status" className="mt-2 rounded-2xl border border-gold/40 p-4 text-[15px]"><span className="text-gold">Preview:</span> on the live site {email} would be added to the list.</p>
              ) : (
                <div className="mt-2 flex gap-2">
                  <input id="ft-email" type="email" value={email} onChange={(e) => { setEmail(e.target.value); setSent("idle"); }} placeholder="you@example.com" aria-invalid={sent === "bad"} className="input" />
                  <button className="btn-gold px-5" type="submit">Join</button>
                </div>
              )}
              {sent === "bad" && <p className="err mt-1">Please enter a valid email.</p>}
            </form>
          </div>
          <FooterCol title="Gather" links={[["/consultations", "Consultations"], ["/retreats", "Retreats"], ["/school", "The School"], ["/webinars", "Webinars"], ["/learn", "Learn"]]} />
          <FooterCol title="Apothecary" links={[["/shop", "Shop all remedies"], ["/the-answer", "The Answer"], ["/compare", "Compare"], ["/wholesale", "Wholesale"], ["/account", "My account"]]} />
          <div className="col-span-2 flex flex-col gap-2.5 text-[15px] lg:col-span-1">
            <span className="eyebrow mb-2">Contact</span>
            <a className="text-mist hover:text-gold" href={`mailto:${site.email}`}>{site.email}</a>
            {site.phones.map((p) => <a key={p.tel} className="text-mist hover:text-gold" href={`tel:${p.tel}`}>{p.label} · {p.display}</a>)}
            <span className="text-mist">{site.address}</span>
            <div className="mt-2 flex gap-2">
              <a href={site.whatsappLink("Hello, I'd like to learn more about Mount Kailash products and services.")} target="_blank" rel="noreferrer" aria-label="WhatsApp" className="grid h-11 w-11 place-items-center rounded-full border border-cream/25 hover:border-gold hover:text-gold">{I.whatsapp({ size: 18 })}</a>
              <a href={site.instagram} target="_blank" rel="noreferrer" aria-label="Instagram" className="grid h-11 w-11 place-items-center rounded-full border border-cream/25 hover:border-gold hover:text-gold">{I.instagram({ size: 18 })}</a>
              <a href={site.youtube} target="_blank" rel="noreferrer" aria-label="YouTube" className="grid h-11 w-11 place-items-center rounded-full border border-cream/25 hover:border-gold hover:text-gold">{I.youtube({ size: 18 })}</a>
            </div>
          </div>
        </div>
        <div className="mt-14 flex flex-wrap items-center justify-between gap-4 border-t border-cream/15 pt-8 text-[14px] text-mist-dim">
          <span className="font-serif text-[20px] italic text-cream">{site.tagline}</span>
          <span className="flex flex-wrap gap-x-6 gap-y-2">
            <span>© {new Date().getFullYear()} {site.name}</span>
            <Link to="/privacy-policy" className="hover:text-gold">Privacy</Link>
            <Link to="/terms-and-conditions" className="hover:text-gold">Terms</Link>
            <Link to="/gate" className="hover:text-gold">Replay the gate</Link>
          </span>
        </div>
      </div>
    </footer>
  );
}
function FooterCol({ title, links }: { title: string; links: [string, string][] }) {
  return (
    <div className="flex flex-col gap-2.5 text-[15px]">
      <span className="eyebrow mb-2">{title}</span>
      {links.map(([to, l]) => <Link key={l} to={to} className="w-fit text-mist hover:text-gold">{l}</Link>)}
    </div>
  );
}

/* ---------- floating bits ---------- */
export function CookieBanner() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    let v: string | null = null;
    try { v = localStorage.getItem("mk-c-cookies"); } catch { /* ignore */ }
    if (!v) { const t = window.setTimeout(() => setShow(true), 1200); return () => window.clearTimeout(t); }
  }, []);
  const set = (v: string) => { try { localStorage.setItem("mk-c-cookies", v); } catch { /* ignore */ } setShow(false); };
  return (
    <AnimatePresence>
      {show && (
        <motion.div role="region" aria-label="Cookie notice" initial={{ y: 40, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 40, opacity: 0 }}
          className="fixed bottom-4 left-4 right-4 z-40 mx-auto flex max-w-[640px] flex-col gap-4 rounded-[22px] bg-cream p-5 text-green shadow-2xl sm:right-auto sm:flex-row sm:items-center">
          <p className="m-0 text-[15px] leading-snug">We use cookies to improve your experience. See our <Link to="/privacy-policy" className="underline underline-offset-2">Privacy Policy</Link> for details.</p>
          <div className="flex flex-none gap-2">
            <button type="button" onClick={() => set("declined")} className="btn-ghost-dark min-h-[44px] px-4 text-[15px]">Decline</button>
            <button type="button" onClick={() => set("accepted")} className="btn-green min-h-[44px] px-5 text-[15px]">Accept</button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

const PROMPTS = ["I can't sleep well", "I need immune support", "I want a detox", "I have low energy", "Which tea for women's health?", "Help me choose for men's vitality"];

export function ChatFab() {
  const [open, setOpen] = useState(false);
  const { ids } = useCompare();
  const loc = useLocation();
  useEffect(() => setOpen(false), [loc.pathname]);
  const lift = ids.length > 0 ? "bottom-[104px]" : "bottom-5";
  return (
    <div className={cx("fixed right-4 z-40 flex flex-col items-end gap-3 transition-[bottom] sm:right-6", lift)}>
      <AnimatePresence>
        {open && (
          <motion.div role="dialog" aria-label="Talk to the herbalist" initial={{ opacity: 0, y: 16, scale: 0.97 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 16 }}
            className="w-[min(360px,calc(100vw-32px))] overflow-hidden rounded-[24px] bg-cream text-green shadow-2xl">
            <div className="bg-green px-5 py-4 text-cream">
              <p className="m-0 font-serif text-[26px] leading-tight">Blessed love.</p>
              <p className="m-0 mt-1 text-[14px] text-mist">Tell the team what brings you here. A real person answers on WhatsApp.</p>
            </div>
            <div className="flex flex-col gap-2 p-4">
              {PROMPTS.map((p) => (
                <a key={p} href={site.whatsappLink(`Hello, ${p.charAt(0).toLowerCase() + p.slice(1)}. Which products are right for me?`)} target="_blank" rel="noreferrer"
                  className="flex min-h-[44px] items-center justify-between rounded-2xl border border-green/15 px-4 text-[15px] hover:border-green hover:bg-white/60">
                  {p}<span className="text-green-leaf">{I.arrow({ size: 16 })}</span>
                </a>
              ))}
              <div className="mt-2 flex gap-2">
                <a href={site.whatsappLink()} target="_blank" rel="noreferrer" className="btn-green flex-1 text-[15px]">{I.whatsapp({ size: 18 })} WhatsApp</a>
                <a href={`mailto:${site.email}`} className="btn-ghost-dark flex-1 text-[15px]">{I.mail({ size: 18 })} Email</a>
              </div>
              <p className="m-0 mt-1 text-center text-[12px] text-ink-mute">{site.salesManager}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      <button type="button" onClick={() => setOpen((o) => !o)} aria-expanded={open} aria-label={open ? "Close chat" : "Talk to the herbalist"}
        className="pulse grid h-14 w-14 place-items-center rounded-full bg-gold text-ink shadow-lg transition-transform hover:scale-105">
        {open ? I.close() : I.chat()}
      </button>
    </div>
  );
}

export function CompareBar() {
  const { ids, remove, clear } = useCompare();
  const products = useProducts();
  const loc = useLocation();
  const items = ids.map((id) => products.find((p) => p.id === id)).filter(Boolean) as ReturnType<typeof useProducts>;
  if (!items.length || loc.pathname === "/compare") return null;
  return (
    <div className="fixed inset-x-0 bottom-0 z-30 border-t border-green/10 bg-cream text-green shadow-[0_-10px_40px_rgba(0,0,0,.25)]">
      <div className="wrap flex flex-wrap items-center gap-3 py-3 sm:gap-5">
        <span className="font-serif text-[22px]">Compare</span>
        <ul className="m-0 flex list-none gap-2 p-0">
          {items.map((p) => (
            <li key={p.id} className="relative">
              <span className="block h-12 w-12 overflow-hidden rounded-full bg-white">{p.image_url && <img src={p.image_url} alt={p.name} className="h-full w-full object-contain p-1" />}</span>
              <button type="button" onClick={() => remove(p.id)} aria-label={`Remove ${p.name} from compare`} className="absolute -right-1 -top-1 grid h-6 w-6 place-items-center rounded-full bg-green text-cream">{I.close({ size: 12 })}</button>
            </li>
          ))}
        </ul>
        <span className="text-[14px] text-ink-soft">{items.length}/3 selected</span>
        <div className="ml-auto flex gap-2">
          <button type="button" onClick={clear} className="btn-ghost-dark min-h-[44px] px-4 text-[15px]">Clear</button>
          <Link to="/compare" className="btn-green min-h-[44px] px-5 text-[15px]">Compare now</Link>
        </div>
      </div>
    </div>
  );
}
