import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { media, site, sm } from "@shared/lib/site";
import { shopLinks } from "@shared/lib/policy";
import { useProducts } from "@shared/lib/data";
import { useCompare } from "../lib/compare";
import { IClose, IInstagram, IMail, IPhone, IPin, IScale, IWhatsApp, IYouTube } from "../lib/icons";

/* ---------------- footer ---------------- */
export function Footer() {
  const cols: [string, [string, string][]][] = [
    ["Shop", [["All remedies", shopLinks.all], ["Liquid tinctures", shopLinks.tinctures], ["Capsules & powders", shopLinks.capsules], ["Traditional teas", shopLinks.teas], ["Raw herbs", shopLinks.rawHerbs], ["Bundles", shopLinks.bundles], ["Best sellers", shopLinks.bestSellers], ["Shop by condition", shopLinks.byCondition], ["The Answer", "/the-answer"]]],
    ["Come and learn", [["Retreats", "/retreats"], ["Consultations", "/consultations"], ["Herbal Physician School", "/school"], ["The programme", "/school/herbal-physician"], ["Webinars", "/webinars"], ["Learn", "/learn"], ["Our story", "/story"], ["Wholesale", "/wholesale"]]],
    ["Help", [["Cart", "/cart"], ["Order lookup", "/account"], ["Sign in", "/login"], ["Shipping & delivery", "/terms-and-conditions#shipping"], ["Returns", "/terms-and-conditions#returns"], ["Compare remedies", "/compare"]]],
  ];
  return (
    <footer className="relative border-t border-line bg-night">
      <div className="wrap grid gap-12 py-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,2.4fr)] lg:gap-16">
        <div className="flex flex-col gap-6">
          <Link to="/" className="flex items-center gap-3 no-underline"><img src={media.logoCream} alt="" width={52} height={52} /><span className="text-[16px] font-medium tracking-[0.04em]">MOUNT KAILASH</span></Link>
          <p className="m-0 max-w-sm text-[22px] font-light leading-snug">{site.tagline}</p>
          <p className="m-0 max-w-sm text-[16px] leading-relaxed text-ash">Herbal remedies, plant-based food, healing stays and a school, from the hills of Saint Lucia.</p>
          <div className="flex flex-wrap gap-3">
            <a href={site.whatsappLink("Hello, I'd like to learn more about Mount Kailash products and services.")} target="_blank" rel="noreferrer" className="btn-ember inline-flex min-h-[48px] items-center gap-2 rounded-full px-5 text-[16px] font-medium no-underline"><IWhatsApp size={20} /> Chat on WhatsApp</a>
            <a href={site.instagram} target="_blank" rel="noreferrer" aria-label="Instagram" className="btn-ghost grid h-12 w-12 place-items-center rounded-full"><IInstagram /></a>
            <a href={site.youtube} target="_blank" rel="noreferrer" aria-label="YouTube" className="btn-ghost grid h-12 w-12 place-items-center rounded-full"><IYouTube /></a>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-x-8 gap-y-10 sm:grid-cols-[1fr_1fr_1fr_1.35fr]">
          {cols.map(([h, links]) => (
            <div key={h}>
              <h2 className="m-0 mb-4 text-[14px] font-normal uppercase tracking-[0.14em] text-stone">{h}</h2>
              <ul className="m-0 flex list-none flex-col gap-1 p-0">
                {links.map(([l, to]) => <li key={l}><Link to={to} className="inline-flex min-h-[36px] items-center text-[16px] text-body no-underline hover:text-ember">{l}</Link></li>)}
              </ul>
            </div>
          ))}
          <div className="col-span-2 sm:col-span-1">
            <h2 className="m-0 mb-4 text-[14px] font-normal uppercase tracking-[0.14em] text-stone">Reach us</h2>
            <ul className="m-0 flex list-none flex-col gap-3 p-0 text-[15px] text-body">
              <li><a href={`mailto:${site.serviceEmail}`} className="flex items-start gap-2 no-underline [overflow-wrap:anywhere] hover:text-ember sm:[overflow-wrap:normal] sm:whitespace-nowrap"><IMail size={18} className="mt-0.5 shrink-0 text-ember" />{site.serviceEmail}</a></li>
              {site.phones.map((p) => <li key={p.tel}><a href={`tel:${p.tel}`} className="flex items-center gap-2 no-underline hover:text-ember"><IPhone size={18} className="shrink-0 text-ember" /><span><span className="text-stone">{p.label} </span><span className="whitespace-nowrap">{p.display}</span></span></a></li>)}
              <li className="flex items-start gap-2"><IPin size={18} className="mt-0.5 shrink-0 text-ember" /><span>{site.places.registered}<span className="mt-1 block text-stone">Retreats: {site.places.retreatVenue}</span></span></li>
            </ul>
          </div>
        </div>
      </div>
      <div className="wrap flex flex-col gap-4 border-t border-line pb-24 pt-7 text-[14px] text-stone lg:flex-row lg:items-center lg:justify-between">
        <span>© {new Date().getFullYear()} {site.name}. All rights reserved.</span>
        <span className="max-w-2xl lg:text-center">Traditional use based on St. Lucian wellness medicine practices under the guidance of {site.founder}. {site.fdaDisclaimer}</span>
        <span className="flex gap-5"><Link to="/privacy-policy" className="inline-flex min-h-[44px] items-center no-underline hover:text-ember">Privacy</Link><Link to="/terms-and-conditions" className="inline-flex min-h-[44px] items-center no-underline hover:text-ember">Terms</Link></span>
      </div>
    </footer>
  );
}

/* ---------------- talk to the herbalist ---------------- */
const PROMPTS = ["I can't sleep well", "I have low energy & fatigue", "I need immune support", "I have prostate issues", "I have irregular periods", "I want a detox", "I have anxiety & stress", "I want to improve circulation"];
export function ChatEntry({ raised }: { raised: boolean }) {
  const [open, setOpen] = useState(false);
  const loc = useLocation();
  useEffect(() => setOpen(false), [loc.pathname]);
  // Hidden where it would sit over the cart / checkout actions on a phone (review S8); those pages carry their own WhatsApp link.
  if (["/goddess", "/gate", "/cart", "/checkout"].includes(loc.pathname)) return null;
  return (
    <div className={`chat-entry no-print fixed right-4 z-[55] flex flex-col items-end gap-3 transition-[bottom] duration-500 sm:right-6 ${raised ? "bottom-[150px]" : "bottom-[72px]"}`}>
      {open && (
        <div role="dialog" aria-label="Talk to the herbalist" className="fade w-[min(360px,calc(100vw-32px))] overflow-hidden rounded-[24px] border border-line2 bg-[#121913] shadow-[0_40px_80px_-30px_rgba(0,0,0,.95)]">
          <div className="relative overflow-hidden p-6 pb-5">
            <img src={sm(media.coconutMilkWoodfire)} alt="" loading="lazy" decoding="async" className="absolute inset-0 h-full w-full object-cover" style={{ objectPosition: "50% 70%" }} />
            <div className="absolute inset-0 bg-gradient-to-b from-night/80 to-[#121913]" />
            <div className="relative">
              <p className="m-0 text-[14px] text-ember">Blessed love</p>
              <p className="m-0 mt-1 text-[26px] font-light leading-tight">What brings you here today?</p>
              <p className="m-0 mt-2 text-[15px] leading-relaxed text-body">Tell the team your health concern and they will guide you to the right remedy. Replies come from {site.salesManager.split(",")[0]} on WhatsApp.</p>
            </div>
          </div>
          <div className="flex flex-wrap gap-2 px-6 pb-4">
            {PROMPTS.map((p) => <a key={p} href={site.whatsappLink(`Hello, ${p.charAt(0).toLowerCase() + p.slice(1)}. Which remedy would you suggest?`)} target="_blank" rel="noreferrer" className="rounded-full border border-line2 px-3 py-2 text-[14px] no-underline hover:border-ember hover:text-flame">{p}</a>)}
          </div>
          <div className="flex gap-2 border-t border-line p-4">
            <a href={site.whatsappLink()} target="_blank" rel="noreferrer" className="btn-ember flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-full text-[15px] font-medium no-underline"><IWhatsApp size={20} /> WhatsApp</a>
            <a href={`mailto:${site.serviceEmail}`} className="btn-ghost flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-full text-[15px] no-underline"><IMail size={18} /> Email</a>
          </div>
        </div>
      )}
      <button type="button" onClick={() => setOpen((o) => !o)} aria-expanded={open} aria-label={open ? "Close chat options" : "Talk to the herbalist"}
        className="group flex h-12 min-w-[48px] items-center justify-center gap-2 rounded-full bg-ember px-3 text-[15px] font-medium text-coal shadow-[0_10px_30px_-12px_rgba(0,0,0,.8)] transition-transform hover:-translate-y-0.5 sm:pl-4 sm:pr-5">
        {open ? <IClose size={22} /> : <IWhatsApp size={22} />}
        <span className="hidden sm:inline">{open ? "Close" : "Ask the herbalist"}</span>
      </button>
    </div>
  );
}

/* ---------------- compare tray ---------------- */
export function CompareBar() {
  const { ids, remove, clear, dismissed, dismiss } = useCompare();
  const products = useProducts();
  const loc = useLocation();
  const items = ids.map((id) => products.find((p) => p.id === id)).filter(Boolean);
  // Not on Cart / Checkout: the tray would sit over the order total and pay button on a phone (review S8).
  if (!items.length || dismissed || ["/compare", "/cart", "/checkout"].includes(loc.pathname)) return null;
  return (
    <div className="no-print fade fixed inset-x-0 bottom-0 z-[54] border-t border-line2 bg-[#121913]/95 backdrop-blur">
      <div className="wrap flex items-center gap-3 pb-[68px] pt-3 sm:gap-5">
        <IScale size={22} className="hidden shrink-0 text-ember sm:block" />
        <div className="flex gap-2">
          {items.map((p) => (
            <div key={p!.id} className="relative">
              <img src={p!.image_url ?? ""} alt={p!.name} className="h-12 w-12 rounded-xl bg-[#e9e1d6] object-cover" />
              <button type="button" onClick={() => remove(p!.id)} aria-label={`Remove ${p!.name} from compare`} className="absolute -right-2 -top-2 grid h-6 w-6 place-items-center rounded-full bg-cream text-night"><IClose size={12} /></button>
            </div>
          ))}
        </div>
        <span className="hidden text-[15px] text-ash sm:inline">{items.length}/3 selected</span>
        <div className="ml-auto flex items-center gap-2">
          <button type="button" onClick={clear} className="hidden min-h-[44px] px-3 text-[15px] text-ash hover:text-cream sm:block">Clear</button>
          <Link to="/compare" className="btn-cream inline-flex min-h-[46px] items-center rounded-full px-5 text-[15px] font-medium no-underline">Compare now</Link>
          <button type="button" onClick={dismiss} aria-label="Hide compare tray" className="grid h-11 w-11 place-items-center rounded-full text-ash hover:text-cream"><IClose size={18} /></button>
        </div>
      </div>
    </div>
  );
}
