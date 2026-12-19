import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { Link } from "react-router-dom";
import { useStore } from "@shared/lib/store";
import { labelFor, site } from "@shared/lib/site";
import { discount, isBestSeller } from "@shared/lib/policy";
import { useReviewStats } from "@shared/lib/data";
import type { Product } from "@shared/lib/types";
import { IArrow, ICheck, IChevron, IFlame, IStar } from "./icons";

/* ---------------- document head ---------------- */
export function useTitle(title: string, description?: string) {
  useEffect(() => {
    document.title = title;
    if (description) {
      const m = document.querySelector('meta[name="description"]');
      if (m) m.setAttribute("content", description);
    }
  }, [title, description]);
}

/* ---------------- reveal on scroll ---------------- */
let io: IntersectionObserver | null = null;
function observe(el: Element) {
  if (typeof IntersectionObserver === "undefined") { el.classList.add("in"); return () => {}; }
  if (!io) io = new IntersectionObserver((entries) => {
    for (const e of entries) if (e.isIntersecting) { e.target.classList.add("in"); io!.unobserve(e.target); }
  }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
  io.observe(el);
  return () => io?.unobserve(el);
}
export function useReveal<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  useEffect(() => { if (ref.current) return observe(ref.current); }, []);
  return ref;
}
type RevealProps = { as?: keyof JSX.IntrinsicElements; className?: string; delay?: 0 | 1 | 2 | 3 | 4; children: ReactNode; style?: CSSProperties; id?: string };
export function Reveal({ as = "div", className = "", delay = 0, children, style, id }: RevealProps) {
  const ref = useReveal<HTMLElement>();
  const Tag = as as "div";
  return <Tag ref={ref as never} id={id} style={style} className={`rv ${delay ? `rv-d${delay}` : ""} ${className}`}>{children}</Tag>;
}

/** Headline that rises in word by word. The last word can glow like flame. */
export function Words({ text, className = "", glowLast = false, start = 0.1, step = 0.18, as = "h1" }: { text: string; className?: string; glowLast?: boolean; start?: number; step?: number; as?: "h1" | "h2" | "p" }) {
  const words = text.split(" ");
  const Tag = as;
  return (
    <Tag className={className} aria-label={text}>
      {words.map((w, i) => (
        <span key={i} aria-hidden="true">
          <span className="w" style={{ animationDelay: `${start + i * step}s`, color: glowLast && i === words.length - 1 ? "#FFC58F" : undefined }}>{w}</span>{i < words.length - 1 ? " " : ""}
        </span>
      ))}
    </Tag>
  );
}

/** Rising embers over a fire photo. */
export function Embers({ count = 18 }: { count?: number }) {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      {Array.from({ length: count }, (_, i) => {
        const sz = 2 + ((i * 7) % 5);
        return <span key={i} className="ember" style={{ left: `${(i * 53) % 100}%`, width: sz, height: sz, animationDuration: `${7 + ((i * 3) % 8)}s`, animationDelay: `${-(i * 1.3)}s` }} />;
      })}
    </div>
  );
}

/** Full-bleed photo with Ken Burns drift and a heat glow. */
export function FireBackdrop({ src, alt, position = "50% 50%", heat = true, embers = 0, variant = 1, eager = false, children, overlay }: { src: string; alt: string; position?: string; heat?: boolean; embers?: number; variant?: 1 | 2; eager?: boolean; children?: ReactNode; overlay?: string }) {
  return (
    <>
      <div className="absolute inset-0 overflow-hidden">
        <img src={src} alt={alt} className={variant === 1 ? "kb" : "kb2"} loading={eager ? "eager" : "lazy"} fetchPriority={eager ? "high" : undefined} decoding="async" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", objectPosition: position }} />
      </div>
      {heat && <div aria-hidden="true" className="heat absolute inset-0" style={{ background: "radial-gradient(ellipse at 50% 85%, rgba(255,120,40,0.32) 0%, rgba(255,120,40,0) 55%)" }} />}
      {embers > 0 && <Embers count={embers} />}
      <div aria-hidden="true" className="absolute inset-0" style={{ background: overlay ?? "linear-gradient(180deg, rgba(13,18,14,0.6) 0%, rgba(13,18,14,0.08) 35%, rgba(13,18,14,0.25) 60%, #0d120e 100%)" }} />
      {children}
    </>
  );
}

/* ---------------- type ---------------- */
export const Eyebrow = ({ children, className = "" }: { children: ReactNode; className?: string }) => (
  <span className={`inline-flex items-center gap-2 text-[17px] text-ember ${className}`}>{children}</span>
);
export function SectionHead({ title, link, to, sub, className = "" }: { title: ReactNode; link?: string; to?: string; sub?: ReactNode; className?: string }) {
  return (
    <div className={`mb-7 flex flex-wrap items-baseline justify-between gap-4 ${className}`}>
      <div className="flex flex-col gap-2">
        <h2 className="m-0 text-[clamp(30px,3vw,40px)] font-light leading-tight tracking-[-0.01em]">{title}</h2>
        {sub && <p className="m-0 max-w-2xl text-[18px] leading-relaxed text-ash">{sub}</p>}
      </div>
      {link && to && <Link to={to} className="link-u inline-flex min-h-[44px] items-center text-[17px]">{link}</Link>}
    </div>
  );
}

/* ---------------- actions ---------------- */
type BtnV = "ember" | "cream" | "ghost" | "text";
const btnCls = (v: BtnV, size: "md" | "lg" = "md") => {
  const base = "inline-flex items-center justify-center gap-2 rounded-full text-center text-[16px] leading-tight sm:text-[17px] font-medium no-underline select-none disabled:cursor-not-allowed";
  const pad = size === "lg" ? "min-h-[56px] px-6 sm:px-8" : "min-h-[50px] px-5 sm:px-6";
  if (v === "text") return "inline-flex min-h-[44px] items-center gap-2 px-2 text-[17px] link-u";
  return `${base} ${pad} ${v === "ember" ? "btn-ember" : v === "cream" ? "btn-cream" : "btn-ghost font-normal"}`;
};
export function Btn({ to, href, onClick, v = "ember", size, children, className = "", type = "button", disabled, ext, ariaLabel }: { to?: string; href?: string; onClick?: () => void; v?: BtnV; size?: "md" | "lg"; children: ReactNode; className?: string; type?: "button" | "submit"; disabled?: boolean; ext?: boolean; ariaLabel?: string }) {
  const cls = `${btnCls(v, size)} ${className}`;
  if (to) return <Link to={to} className={cls} aria-label={ariaLabel}>{children}</Link>;
  if (href) return <a href={href} className={cls} aria-label={ariaLabel} {...(ext ? { target: "_blank", rel: "noreferrer" } : {})}>{children}</a>;
  return <button type={type} onClick={onClick} className={cls} disabled={disabled} aria-label={ariaLabel}>{children}</button>;
}

/* ---------------- motion ---------------- */
/** Smooth scrolling only when the visitor has not asked for reduced motion. */
export const scrollBehavior = (): ScrollBehavior =>
  typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";
export const scrollToId = (id: string, block: ScrollLogicalPosition = "start") =>
  document.getElementById(id)?.scrollIntoView({ behavior: scrollBehavior(), block });

/* ---------------- prices ---------------- */
/** On sale only when the real prices say so (the shared discount() rule). promotion_badge/text are never shown. */
export function onSale(p: Pick<Product, "price_usd" | "original_price_usd">) {
  return discount(p) !== null;
}
/** "Save 27.5%": the one discount wording used everywhere. */
export function SaveTag({ p, className = "" }: { p: Pick<Product, "price_usd" | "original_price_usd">; className?: string }) {
  const d = discount(p);
  if (!d) return null;
  return <span className={`inline-flex w-fit items-center rounded-full bg-char px-3 py-1 text-[14px] text-flame ${className}`}>Save {d.pct}</span>;
}
export function Price({ p, size = "md", showAlt = true }: { p: Product; size?: "sm" | "md" | "lg"; showAlt?: boolean }) {
  const { formatPrice, currency } = useStore();
  const sale = onSale(p);
  const orig = currency === "XCD" ? p.original_price_xcd ?? (p.original_price_usd ?? 0) * 2.7 : p.original_price_usd;
  const alt = currency === "USD" ? `EC$${Number(p.price_xcd ?? (p.price_usd ?? 0) * 2.7).toFixed(2)}` : `US$${Number(p.price_usd ?? 0).toFixed(2)}`;
  const big = size === "lg" ? "text-[40px] font-light" : size === "md" ? "text-[30px] font-light" : "text-[17px]";
  return (
    <div className="flex flex-wrap items-baseline gap-x-3.5 gap-y-1">
      <span className={big}>{formatPrice(p)}</span>
      {sale && orig ? <span className="text-[18px] text-stone line-through"><span className="sr-only">Was </span>{currency === "XCD" ? "EC$" : "US$"}{Number(orig).toFixed(2)}</span> : null}
      {sale && <SaveTag p={p} className="self-center" />}
      {showAlt && <span className="text-[16px] text-stone">{alt}</span>}
    </div>
  );
}

/* ---------------- product imagery ---------------- */
/** A product photo set like an object on a dark plate, lit from below by the fire. */
export function Plate({ p, size = "card", className = "", eager = false, glow = false, floating = false }: { p: Pick<Product, "image_url" | "name" | "slug">; size?: "card" | "hero" | "thumb"; className?: string; eager?: boolean; glow?: boolean; floating?: boolean }) {
  const label = labelFor(p.slug).color;
  const radius = size === "hero" ? "rounded-[32px]" : size === "thumb" ? "rounded-[14px]" : "rounded-[16px]";
  const inner = size === "hero" ? "w-[58%] rounded-[24px]" : size === "thumb" ? "w-[82%] rounded-[10px]" : "w-[76%] rounded-[14px]";
  return (
    <div className={`relative grid aspect-square place-items-center overflow-hidden ${radius} ${glow ? "glow" : ""} ${className}`}
      style={{ background: size === "hero" ? "radial-gradient(circle at 50% 62%, #6a3a1a 0%, #2a1a10 42%, #111711 75%)" : "radial-gradient(circle at 50% 70%, #3a2a1c 0%, #161d17 70%)" }}>
      <span aria-hidden="true" className="rim absolute inset-x-[18%] bottom-[8%] h-[22%] rounded-full blur-2xl" style={{ background: `radial-gradient(closest-side, ${label}55, transparent)` }} />
      {p.image_url ? (
        <img src={p.image_url} alt={p.name} loading={eager ? "eager" : "lazy"} decoding={eager ? "auto" : "async"}
          className={`obj relative aspect-square object-cover shadow-[0_24px_60px_-20px_rgba(0,0,0,.8)] ${inner} ${floating ? "float" : ""}`}
          style={{ background: "#e9e1d6" }} />
      ) : (
        <span className={`obj relative grid aspect-square place-items-center bg-[#1f2a20] text-ember ${inner}`}><IFlame size={40} /></span>
      )}
    </div>
  );
}

export function ProductCard({ p, compact = false }: { p: Product; compact?: boolean }) {
  const { formatPrice } = useStore();
  const lab = labelFor(p.slug);
  const stats = useReviewStats()[p.id];
  const d = discount(p);
  return (
    <Link to={`/shop/${p.slug}`} className="card group flex h-full flex-col gap-3 rounded-[20px] bg-moss p-3 pb-4 no-underline sm:gap-3.5 sm:rounded-[24px] sm:p-4 sm:pb-5">
      <Plate p={p} />
      <div className="flex flex-col gap-1.5 px-1">
        {/* Name above price (polish): side by side, long botanical names wrapped to four lines in a narrow column. */}
        <div className="flex flex-col gap-1">
          <span className={`${compact ? "text-[16px] sm:text-[17px]" : "text-[17px] sm:text-[19px]"} leading-snug [text-wrap:pretty]`}>{p.name}</span>
          <span className="text-[16px] text-ember sm:text-[17px]">{formatPrice(p)}</span>
        </div>
        {!compact && (
          <span className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[14px] text-stone">
            <span aria-hidden="true" className="h-2 w-2 rounded-full" style={{ background: lab.color }} />
            {lab.use ?? p.product_categories?.name ?? "Remedy"}
            {d && <span className="rounded-full bg-char px-2.5 py-0.5 text-[13px] text-flame sm:ml-auto">Save {d.pct}</span>}
          </span>
        )}
        {!compact && (stats || isBestSeller(p)) && (
          <span className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[14px] text-ash">
            {stats && <><Stars value={stats.avg} size={13} /><span>{stats.count} review{stats.count === 1 ? "" : "s"}</span></>}
            {isBestSeller(p) && <span className="whitespace-nowrap rounded-full bg-char px-2.5 py-0.5 text-[13px] text-flame">Best seller</span>}
          </span>
        )}
      </div>
    </Link>
  );
}

export const Stars = ({ value, size = 16 }: { value: number; size?: number }) => (
  <span className="inline-flex gap-0.5" aria-label={`${value.toFixed(1)} out of 5`}>
    {[1, 2, 3, 4, 5].map((i) => <IStar key={i} filled={i <= Math.round(value)} size={size} />)}
  </span>
);

/* ---------------- notices ---------------- */
export const Fda = ({ className = "" }: { className?: string }) => (
  <p className={`m-0 text-[14px] italic leading-relaxed text-stone ${className}`}>* {site.fdaDisclaimer}</p>
);

/** The designed state every form lands on in these previews. */
export function PreviewDone({ title, children, onReset, resetLabel = "Start again" }: { title: string; children?: ReactNode; onReset?: () => void; resetLabel?: string }) {
  return (
    <div role="status" className="fade relative overflow-hidden rounded-[24px] border border-ember/40 bg-night p-7 sm:p-9">
      <span aria-hidden="true" className="absolute -right-16 -top-16 h-48 w-48 rounded-full" style={{ background: "radial-gradient(closest-side, rgba(232,163,107,.25), transparent)" }} />
      <span className="mb-3 inline-flex items-center gap-2 rounded-full bg-char px-3 py-1 text-[13px] uppercase tracking-[0.14em] text-flame"><IFlame size={14} /> Preview</span>
      <h3 className="m-0 mb-2 text-[30px] font-light leading-tight">{title}</h3>
      <div className="text-[17px] leading-relaxed text-body">{children ?? "On the live site this would be sent. Nothing has been submitted from this preview."}</div>
      {onReset && <button type="button" onClick={onReset} className="link-u mt-5 min-h-[44px] text-[16px]">{resetLabel}</button>}
    </div>
  );
}

export function PreviewRibbon({ children }: { children: ReactNode }) {
  return <p className="m-0 flex items-start gap-2.5 rounded-2xl bg-char/70 px-4 py-3 text-[15px] leading-relaxed text-flame"><IFlame size={18} className="mt-0.5 shrink-0" /><span>{children}</span></p>;
}

/* ---------------- form bits ---------------- */
export function Field({ label, error, hint, children, className = "" }: { label: ReactNode; error?: string | false; hint?: ReactNode; children: ReactNode; className?: string }) {
  return (
    <label className={`flex flex-col gap-2 text-[15px] text-body ${className}`}>
      <span>{label}</span>
      {children}
      {hint && !error && <span className="text-[14px] text-stone">{hint}</span>}
      {error && <span className="text-[14px] text-[#f0a08a]" role="alert">{error}</span>}
    </label>
  );
}

export function Checkbox({ checked, onChange, children }: { checked: boolean; onChange: (v: boolean) => void; children: ReactNode }) {
  return (
    <label className="flex cursor-pointer items-start gap-3 text-[16px] leading-relaxed text-body">
      <input type="checkbox" className="check mt-0.5" checked={checked} onChange={(e) => onChange(e.target.checked)} />
      <span>{children}</span>
    </label>
  );
}

export function Chip({ active, onClick, children }: { active: boolean; onClick: () => void; children: ReactNode }) {
  return (
    <button type="button" onClick={onClick} aria-pressed={active}
      className={`min-h-[44px] shrink-0 whitespace-nowrap rounded-full border px-5 text-[16px] transition-colors ${active ? "border-ember bg-ember text-coal" : "border-line2 text-cream hover:border-ember"}`}>
      {children}
    </button>
  );
}

/* ---------------- FAQ ---------------- */
export function Faq({ items, title = "Questions", className = "" }: { items: { q: string; a: ReactNode }[]; title?: string; className?: string }) {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section className={className}>
      <h2 className="m-0 mb-8 text-[clamp(36px,4.5vw,64px)] font-light leading-none tracking-[-0.02em]">{title}</h2>
      <div className="border-t border-line">
        {items.map((it, i) => {
          const isOpen = open === i;
          return (
            <div key={i} className="border-b border-line">
              <h3 className="m-0">
                <button type="button" aria-expanded={isOpen} onClick={() => setOpen(isOpen ? null : i)}
                  className="row flex min-h-[64px] w-full items-center justify-between gap-6 py-6 text-left">
                  <span className="t text-[clamp(20px,2vw,26px)] font-light leading-snug">{it.q}</span>
                  <span className={`grid h-10 w-10 shrink-0 place-items-center rounded-full border border-line2 text-ember transition-transform duration-500 ${isOpen ? "rotate-180" : ""}`}><IChevron size={18} /></span>
                </button>
              </h3>
              {isOpen && <div className="fade max-w-3xl pb-7 pr-12 text-[18px] leading-relaxed text-body">{it.a}</div>}
            </div>
          );
        })}
      </div>
    </section>
  );
}

/* ---------------- misc ---------------- */
export const Ticks = ({ items, className = "" }: { items: ReactNode[]; className?: string }) => (
  <ul className={`m-0 flex list-none flex-col gap-2.5 p-0 ${className}`}>
    {items.map((t, i) => <li key={i} className="flex items-start gap-3 text-[17px] leading-relaxed text-soft"><ICheck size={18} className="mt-1 shrink-0 text-ember" />{t}</li>)}
  </ul>
);

export function HerbMarquee({ items, className = "" }: { items?: string[]; className?: string }) {
  const herbs = items ?? ["Vervine", "Anamu", "Soursop leaf", "Gully root", "Bay leaf", "Red raspberry leaf", "Seamoss", "Blue vervaine", "Cassia alata", "St John's bush", "Wildcrafted in Saint Lucia"];
  const line = herbs.join(" · ") + " ·";
  return (
    <div aria-hidden="true" className={`overflow-hidden border-y border-line py-[18px] text-[22px] font-light text-stone ${className}`}>
      <div className="mq"><span className="whitespace-nowrap pr-12">{line}</span><span className="whitespace-nowrap pr-12">{line}</span></div>
    </div>
  );
}

export const ArrowLink = ({ to, children, className = "" }: { to: string; children: ReactNode; className?: string }) => (
  <Link to={to} className={`group inline-flex min-h-[44px] items-center gap-2 text-[17px] no-underline hover:text-ember ${className}`}>
    {children}<IArrow size={18} className="transition-transform duration-300 group-hover:translate-x-1" />
  </Link>
);

export const fmtDate = (d: string | Date, o: Intl.DateTimeFormatOptions = { month: "short", day: "numeric", year: "numeric" }) =>
  new Date(typeof d === "string" && d.length === 10 ? d + "T12:00:00" : d).toLocaleDateString("en-US", o);
export const usd = (n: number) => `US$${n.toLocaleString("en-US", { minimumFractionDigits: n % 1 ? 2 : 0, maximumFractionDigits: 2 })}`;
export const isEmail = (s: string) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(s.trim());
