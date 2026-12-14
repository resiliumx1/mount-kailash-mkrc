import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { useProducts } from "@shared/lib/data";
import { site } from "@shared/lib/site";
import { Icon, Logo, WhatsAppIcon } from "./Icon";
import { Dot, Plate } from "./bits";
import { SECTION } from "../lib/colour";
import { useProductMeta, useUI } from "../lib/ui";

const SCHOOL_URL = "https://herbalphysicianschoolmountkailash.netlify.app/mount-kailash-enrollment";
export { SCHOOL_URL };

/* ---------- Footer ---------- */
export function Footer() {
  const cols = [
    { title: "Shop", c: SECTION.shop, links: [["All remedies", "/shop"], ["Shop by need", "/shop#needs"], ["The Answer", "/the-answer"], ["Compare", "/compare"], ["Your cart", "/cart"]] },
    { title: "Heal and learn", c: SECTION.retreats, links: [["Retreats", "/retreats"], ["Consultations", "/consultations"], ["Webinars", "/webinars"], ["Articles", "/learn"]] },
    { title: "School", c: SECTION.school, links: [["The school", "/school"], ["Herbal Physician Certification", "/school/herbal-physician"], ["The ascent", "/school/variant-b"]] },
    { title: "Practitioners", c: SECTION.wholesale, links: [["Wholesale", "/wholesale"], ["Your account", "/account"], ["Privacy policy", "/privacy-policy"], ["Terms and conditions", "/terms-and-conditions"]] },
  ];
  return (
    <footer className="mt-auto bg-deep text-cream">
      <div className="wrap grid gap-12 py-16 lg:grid-cols-[1.3fr_2fr] lg:py-20">
        <div className="flex flex-col gap-6">
          <Link to="/" className="flex items-center gap-3 no-underline"><Logo size={56} light /><span className="text-[17px] font-semibold tracking-[0.04em]">MOUNT KAILASH<span className="block text-[12px] font-normal tracking-[0.1em] text-cream/70">REJUVENATION CENTRE</span></span></Link>
          <p className="m-0 max-w-[420px] text-[clamp(26px,2.6vw,34px)] font-normal leading-[1.1] tracking-[-0.01em]">{site.tagline}</p>
          <p className="m-0 max-w-[420px] text-[16px] leading-relaxed text-[#c9d6ce]">100% natural herbal remedies from the rainforests of St. Lucia. Non-GMO, vegan formulations.</p>
          <div className="flex flex-wrap gap-3">
            <a href={site.whatsappLink("Hello, I'd like to learn more about Mount Kailash products and services.")} target="_blank" rel="noreferrer" className="btn bg-cream text-deep hover:bg-white"><WhatsAppIcon />Chat on WhatsApp</a>
            <a href={site.instagram} target="_blank" rel="noreferrer" className="btn border border-cream/30 text-cream hover:bg-cream/10">Instagram</a>
            <a href={site.youtube} target="_blank" rel="noreferrer" className="btn border border-cream/30 text-cream hover:bg-cream/10">YouTube</a>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-4">
          {cols.map((col) => (
            <nav key={col.title} aria-label={col.title}>
              <p className="mb-4 flex items-center gap-2 text-[14px] font-medium uppercase tracking-[0.12em] text-cream/80"><Dot color={col.c.base} size={10} />{col.title}</p>
              <ul className="m-0 flex list-none flex-col gap-1 p-0">
                {col.links.map(([l, to]) => <li key={to + l}><Link to={to} className="inline-flex min-h-[36px] items-center text-[16px] text-cream no-underline hover:text-white hover:underline">{l}</Link></li>)}
              </ul>
            </nav>
          ))}
        </div>
      </div>
      <div className="wrap grid gap-6 border-t border-cream/15 py-10 text-[15px] text-[#c9d6ce] md:grid-cols-3">
        <div className="flex flex-col gap-1.5">
          <span className="text-cream">Visit</span>
          <span>{site.name}</span><span>{site.address}</span>
        </div>
        <div className="flex flex-col gap-1.5">
          <span className="text-cream">Call</span>
          {site.phones.map((p) => <a key={p.tel} href={`tel:${p.tel}`} className="no-underline hover:text-white">{p.label} {p.display}</a>)}
        </div>
        <div className="flex flex-col gap-1.5">
          <span className="text-cream">Write</span>
          <a href={`mailto:${site.email}`} className="break-all no-underline hover:text-white">{site.email}</a>
          <a href={`mailto:${site.infoEmail}`} className="break-all no-underline hover:text-white">{site.infoEmail}</a>
        </div>
      </div>
      <div className="wrap flex flex-col gap-3 border-t border-cream/15 py-8 text-[13px] leading-relaxed text-[#b6c6bc] md:flex-row md:justify-between">
        <span>© {new Date().getFullYear()} {site.name}. All rights reserved.</span>
        <span className="max-w-[720px] md:text-right">Traditional use based on St. Lucian wellness medicine practices under the guidance of {site.founder}. {site.fdaDisclaimer}</span>
      </div>
    </footer>
  );
}

/* ---------- Cookie banner (decline is as easy as accept) ---------- */
export function CookieBanner() {
  const [show, setShow] = useState(false);
  useEffect(() => { try { if (!localStorage.getItem("mk-b-cookies")) { const t = setTimeout(() => setShow(true), 1200); return () => clearTimeout(t); } } catch { /* */ } }, []);
  if (!show) return null;
  const set = (v: string) => { try { localStorage.setItem("mk-b-cookies", v); } catch { /* */ } setShow(false); };
  return (
    <div className="toast-in fixed inset-x-3 bottom-3 z-[60] mx-auto flex max-w-[720px] flex-col gap-4 rounded-[22px] bg-deep p-5 text-cream shadow-[0_20px_50px_rgba(0,0,0,.25)] sm:flex-row sm:items-center sm:p-6 no-print" role="region" aria-label="Cookies">
      <p className="m-0 flex-1 text-[15px] leading-relaxed">We use cookies to improve your experience. See our <Link to="/privacy-policy" className="underline">Privacy Policy</Link> for details.</p>
      <div className="flex gap-2">
        <button type="button" onClick={() => set("declined")} className="btn min-h-[44px] border border-cream/40 px-5 text-cream hover:bg-cream/10">Decline</button>
        <button type="button" onClick={() => set("accepted")} className="btn min-h-[44px] bg-cream px-5 text-deep hover:bg-white">Accept</button>
      </div>
    </div>
  );
}

/* ---------- Herbalist chat entry (hands off to WhatsApp; no AI calls from previews) ---------- */
const PROMPTS = ["I can't sleep well", "I have low energy and fatigue", "I need immune support", "I have irregular periods", "I want a detox", "I need something for men's vitality", "I have respiratory issues", "I have anxiety and stress"];
export function ChatFab() {
  const { chatOpen, setChatOpen } = useUI();
  const loc = useLocation();
  useEffect(() => setChatOpen(false), [loc.pathname, setChatOpen]);
  return (
    <div className="no-print">
      {chatOpen && (
        <div className="toast-in fixed bottom-[92px] right-3 z-[55] flex w-[min(380px,calc(100vw-24px))] flex-col overflow-hidden rounded-[26px] border border-sand bg-paper shadow-[0_30px_60px_rgba(25,51,37,.22)] sm:right-6" role="dialog" aria-label="Ask an herbalist">
          <div className="flex items-start gap-3 bg-deep p-5 text-cream">
            <Logo size={44} light />
            <div className="flex-1">
              <p className="m-0 text-[19px]">Ask an herbalist</p>
              <p className="m-0 mt-1 text-[14px] leading-snug text-[#c9d6ce]">Tell us what your body is asking for. {site.salesManager.split(",")[0]} and the team answer on WhatsApp.</p>
            </div>
            <button type="button" onClick={() => setChatOpen(false)} className="grid h-11 w-11 flex-none place-items-center rounded-full hover:bg-white/10" aria-label="Close"><Icon name="close" /></button>
          </div>
          <div className="flex flex-col gap-3 p-5">
            <p className="m-0 text-[14px] text-muted">Pick a starting point:</p>
            <div className="flex flex-wrap gap-2">
              {PROMPTS.map((p) => (
                <a key={p} href={site.whatsappLink(`Hello, ${p.charAt(0).toLowerCase() + p.slice(1)}. Which Mount Kailash remedies are right for me?`)} target="_blank" rel="noreferrer"
                  className="inline-flex min-h-[40px] items-center rounded-full border border-deep/20 bg-white px-3.5 text-[14px] no-underline hover:border-deep hover:bg-deep hover:text-white">{p}</a>
              ))}
            </div>
            <a href={site.whatsappLink()} target="_blank" rel="noreferrer" className="btn mt-1 bg-[#1f7a4a] text-white hover:bg-[#17633b]"><WhatsAppIcon />Open WhatsApp</a>
            <a href={`mailto:${site.email}`} className="text-center text-[14px] text-muted underline">or email {site.email}</a>
          </div>
        </div>
      )}
      <button type="button" onClick={() => setChatOpen(!chatOpen)} aria-expanded={chatOpen} aria-label={chatOpen ? "Close herbalist chat" : "Ask an herbalist"}
        className="fixed bottom-5 right-3 z-[55] grid h-[60px] w-[60px] place-items-center rounded-full bg-deep text-cream shadow-[0_14px_30px_rgba(25,51,37,.3)] transition-transform duration-300 hover:scale-105 sm:right-6">
        <span className="ping absolute inset-0 rounded-full bg-leaf/40" aria-hidden />
        <span className="relative">{chatOpen ? <Icon name="close" size={24} /> : <Icon name="chat" size={24} />}</span>
      </button>
    </div>
  );
}

/* ---------- Add-to-cart toast ---------- */
export function ToastHost() {
  const { toast, dismiss } = useUI();
  if (!toast) return null;
  return (
    <div key={toast.id} role="status" aria-live="polite" className="toast-in fixed bottom-24 left-3 right-3 z-[58] flex items-center gap-3.5 rounded-[18px] bg-deep p-3.5 pr-4 text-white shadow-[0_20px_40px_rgba(0,0,0,.2)] sm:bottom-6 sm:left-auto sm:right-[100px] sm:max-w-[420px] no-print">
      {toast.img !== undefined && (
        <span className="grid h-12 w-12 flex-none place-items-center overflow-hidden rounded-[10px] bg-cream">
          {toast.img ? <img src={toast.img} alt="" className="h-full w-full object-contain mix-blend-multiply" /> : <Icon name="leaf" className="text-deep" />}
        </span>
      )}
      <span className="flex min-w-0 flex-1 flex-col"><b className="truncate font-medium">{toast.title}</b>{toast.body && <span className="text-[14px] opacity-80">{toast.body}</span>}</span>
      {toast.action && <Link to={toast.action.to} onClick={dismiss} className="flex-none rounded-full bg-cream px-3.5 py-2 text-[14px] font-medium text-deep no-underline">{toast.action.label}</Link>}
    </div>
  );
}

/* ---------- Compare tray ---------- */
export function CompareTray() {
  const { compare, toggleCompare, clearCompare } = useUI();
  const products = useProducts();
  const { pal } = useProductMeta();
  const loc = useLocation();
  if (!compare.length || loc.pathname === "/compare" || loc.pathname.startsWith("/checkout")) return null;
  const items = compare.map((id) => products.find((p) => p.id === id)).filter(Boolean) as typeof products;
  return (
    <div className="toast-in fixed bottom-5 left-3 z-[54] flex max-w-[calc(100vw-90px)] items-center gap-3 rounded-full border border-sand bg-white p-2 pr-3 shadow-[0_18px_40px_rgba(25,51,37,.16)] sm:left-6 no-print" role="region" aria-label="Compare tray">
      <div className="flex -space-x-2">
        {items.map((p) => (
          <button key={p.id} type="button" onClick={() => toggleCompare(p.id)} className="relative rounded-full ring-2 ring-white" title={`Remove ${p.name}`} aria-label={`Remove ${p.name} from compare`}>
            <Plate src={p.image_url} alt="" tint={pal(p).tint} ratio="1" className="w-11 rounded-full" imgClass="w-[90%]" round="rounded-full" />
          </button>
        ))}
      </div>
      <span className="hidden text-[14px] text-muted sm:inline">{items.length}/3</span>
      <Link to="/compare" className="btn min-h-[40px] bg-deep px-4 text-[14px] text-white hover:bg-leaf">Compare</Link>
      <button type="button" onClick={clearCompare} className="grid h-10 w-10 place-items-center rounded-full hover:bg-sand" aria-label="Clear compare"><Icon name="close" size={18} /></button>
    </div>
  );
}
