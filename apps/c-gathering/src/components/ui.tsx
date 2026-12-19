import { motion, useReducedMotion } from "framer-motion";
import { useState, type ReactNode, type CSSProperties } from "react";
import { Link } from "react-router-dom";
import type { Product } from "@shared/lib/types";
import { labelFor, media, site } from "@shared/lib/site";
import { useStore } from "@shared/lib/store";
import { discount, isBestSeller } from "@shared/lib/policy";
import { useReviewStats } from "@shared/lib/data";

/* ---------------- icons (inline, 1.5 stroke) ---------------- */
type IP = { size?: number; className?: string };
const S = (p: IP, children: ReactNode, vb = "0 0 24 24") => (
  <svg aria-hidden="true" width={p.size ?? 22} height={p.size ?? 22} viewBox={vb} fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" className={p.className}>{children}</svg>
);
export const I = {
  search: (p: IP = {}) => S(p, <><circle cx="11" cy="11" r="6.5" /><path d="m20 20-4.2-4.2" /></>),
  cart: (p: IP = {}) => S(p, <><path d="M5 8h14l-1 12H6L5 8Z" /><path d="M9 8V6.5a3 3 0 0 1 6 0V8" /></>),
  user: (p: IP = {}) => S(p, <><circle cx="12" cy="8.5" r="3.5" /><path d="M5 20c1-3.6 3.8-5.5 7-5.5s6 1.9 7 5.5" /></>),
  menu: (p: IP = {}) => S(p, <><path d="M4 8h16" /><path d="M4 16h16" /></>),
  close: (p: IP = {}) => S(p, <><path d="m6 6 12 12" /><path d="M18 6 6 18" /></>),
  arrow: (p: IP = {}) => S(p, <><path d="M5 12h14" /><path d="m13 6 6 6-6 6" /></>),
  arrowL: (p: IP = {}) => S(p, <><path d="M19 12H5" /><path d="m11 6-6 6 6 6" /></>),
  ext: (p: IP = {}) => S(p, <><path d="M8 16 16 8" /><path d="M9 8h7v7" /></>),
  plus: (p: IP = {}) => S(p, <><path d="M12 5v14" /><path d="M5 12h14" /></>),
  minus: (p: IP = {}) => S(p, <path d="M5 12h14" />),
  check: (p: IP = {}) => S(p, <path d="m5 12.5 4.5 4.5L19 7.5" />),
  play: (p: IP = {}) => S(p, <path d="M8 5.5v13l11-6.5-11-6.5Z" fill="currentColor" />),
  chat: (p: IP = {}) => S(p, <><path d="M4 18.5V6.5A2.5 2.5 0 0 1 6.5 4h11A2.5 2.5 0 0 1 20 6.5v7a2.5 2.5 0 0 1-2.5 2.5H8L4 18.5Z" /><path d="M8.5 10h7" /></>),
  leaf: (p: IP = {}) => S(p, <><path d="M5 19c0-8 5-13 14-14-1 9-6 14-14 14Z" /><path d="M5 19 13 11" /></>),
  star: (p: IP & { filled?: boolean } = {}) => (
    <svg aria-hidden="true" width={p.size ?? 16} height={p.size ?? 16} viewBox="0 0 24 24" className={p.className}><path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9L12 3Z" fill={p.filled === false ? "none" : "currentColor"} stroke="currentColor" strokeWidth={1.2} /></svg>
  ),
  compare: (p: IP = {}) => S(p, <><rect x="4" y="5" width="6.5" height="14" rx="1.5" /><rect x="13.5" y="5" width="6.5" height="14" rx="1.5" /></>),
  calendar: (p: IP = {}) => S(p, <><rect x="4" y="5.5" width="16" height="14.5" rx="2" /><path d="M4 10h16" /><path d="M8.5 3.5v4" /><path d="M15.5 3.5v4" /></>),
  pin: (p: IP = {}) => S(p, <><path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11Z" /><circle cx="12" cy="10" r="2.3" /></>),
  mail: (p: IP = {}) => S(p, <><rect x="3.5" y="5.5" width="17" height="13" rx="2" /><path d="m4 7 8 6 8-6" /></>),
  phone: (p: IP = {}) => S(p, <path d="M6.5 4h3l1.5 4-2 1.3a10 10 0 0 0 5.7 5.7l1.3-2 4 1.5v3a2 2 0 0 1-2.2 2A16 16 0 0 1 4.5 6.2 2 2 0 0 1 6.5 4Z" />),
  whatsapp: (p: IP = {}) => (
    <svg aria-hidden="true" width={p.size ?? 22} height={p.size ?? 22} viewBox="0 0 24 24" className={p.className} fill="currentColor"><path d="M12 2.5A9.4 9.4 0 0 0 3.9 16.7L2.6 21.4l4.8-1.3A9.4 9.4 0 1 0 12 2.5Zm0 17.1a7.7 7.7 0 0 1-3.9-1.1l-.3-.2-2.8.8.8-2.8-.2-.3A7.7 7.7 0 1 1 12 19.6Zm4.3-5.8c-.2-.1-1.4-.7-1.6-.8-.2-.1-.4-.1-.5.1l-.7.9c-.1.2-.3.2-.5.1a6.3 6.3 0 0 1-3.1-2.7c-.2-.4.2-.4.7-1.2.1-.1 0-.3 0-.4l-.7-1.7c-.2-.4-.4-.4-.5-.4h-.5a.9.9 0 0 0-.7.3 2.8 2.8 0 0 0-.9 2.1 4.9 4.9 0 0 0 1 2.6 11.2 11.2 0 0 0 4.3 3.8c1.6.7 2.2.7 3 .6.5-.1 1.4-.6 1.6-1.2.2-.6.2-1 .1-1.2l-.5-.3Z" /></svg>
  ),
  instagram: (p: IP = {}) => S(p, <><rect x="4" y="4" width="16" height="16" rx="4.5" /><circle cx="12" cy="12" r="3.6" /><circle cx="17" cy="7" r=".6" fill="currentColor" /></>),
  youtube: (p: IP = {}) => S(p, <><rect x="3" y="6" width="18" height="12" rx="3.5" /><path d="m10.5 9.5 4 2.5-4 2.5v-5Z" fill="currentColor" /></>),
};

/* ---------------- motion ---------------- */
export function Reveal({ children, delay = 0, y = 36, className, as = "div" }: { children: ReactNode; delay?: number; y?: number; className?: string; as?: "div" | "li" | "section" | "figure" }) {
  const reduce = useReducedMotion();
  const M = motion[as] as typeof motion.div;
  if (reduce) return <M className={className}>{children}</M>;
  return (
    <M className={className} initial={{ opacity: 0, y }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "0px 0px -8% 0px" }} transition={{ duration: 0.9, delay, ease: [0.2, 0.7, 0.2, 1] }}>
      {children}
    </M>
  );
}

/** Word-by-word rise for display headings. */
export function Words({ text, className, italicFrom }: { text: string; className?: string; italicFrom?: number }) {
  const reduce = useReducedMotion();
  const words = text.split(" ");
  return (
    <span className={className}>
      {words.map((w, i) => (
        <span key={i} className="inline-block overflow-hidden pb-[0.08em] align-bottom">
          <motion.span
            className={`inline-block ${italicFrom !== undefined && i >= italicFrom ? "italic text-gold" : ""}`}
            initial={reduce ? false : { y: "105%" }}
            whileInView={{ y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.05 * i, ease: [0.2, 0.7, 0.2, 1] }}
          >
            {w}
          </motion.span>
          {i < words.length - 1 ? " " : ""}
        </span>
      ))}
    </span>
  );
}

export function Marquee({ items, tone = "gold", slow }: { items: string[]; tone?: "gold" | "green" | "cream"; slow?: boolean }) {
  const line = items.join(" · ") + " ·";
  const cls = tone === "gold" ? "bg-gold text-green" : tone === "cream" ? "bg-cream text-green" : "bg-green-deep text-gold";
  return (
    <div aria-hidden="true" className={`overflow-hidden py-3.5 ${cls}`}>
      <div className={`mq ${slow ? "mq-slow" : ""} font-serif text-[clamp(36px,5vw,72px)] italic leading-[1.1]`}>
        <span className="whitespace-nowrap pr-10">{line} {line}</span>
        <span className="whitespace-nowrap pr-10">{line} {line}</span>
      </div>
    </div>
  );
}

/* ---------------- layout bits ---------------- */
export function SectionHead({ title, link, aside, className = "", id }: { title: ReactNode; link?: { to: string; label: string; external?: boolean }; aside?: ReactNode; className?: string; id?: string }) {
  return (
    <div className={`mb-8 flex flex-wrap items-baseline justify-between gap-4 sm:mb-10 ${className}`}>
      <Reveal><h2 id={id} className="h-sec m-0">{title}</h2></Reveal>
      {link && (link.external
        ? <a href={link.to} target="_blank" rel="noreferrer" className="link-u text-[16px]">{link.label}</a>
        : <Link to={link.to} className="link-u text-[16px]">{link.label}</Link>)}
      {aside}
    </div>
  );
}

export function Caption({ when, title, className = "" }: { when: string; title: string; className?: string }) {
  return (
    <figcaption className={`flex flex-col gap-1 ${className}`}>
      <span className="text-[15px] text-gold">{when}</span>
      <span className="font-serif text-[26px] leading-[1.1] sm:text-[28px]">{title}</span>
    </figcaption>
  );
}

export function Photo({ src, alt, ratio = "3/4", className = "", pos, eager, sizes }: { src: string; alt: string; ratio?: string; className?: string; pos?: string; eager?: boolean; sizes?: string }) {
  return (
    <img src={src} alt={alt} loading={eager ? "eager" : "lazy"} decoding="async" sizes={sizes}
      className={`w-full rounded-photo bg-green-soft object-cover ${className}`} style={{ aspectRatio: ratio, objectPosition: pos }} />
  );
}

export function PulseDot({ off, label }: { off?: boolean; label?: string }) {
  return <span className={off ? "dot-off" : "dot"} role={label ? "img" : undefined} aria-label={label} aria-hidden={label ? undefined : true} />;
}

/** Product photo on a tinted plate; photos are white-background, so contain. */
export function ProductPlate({ p, className = "", shape = "arch", eager, size = "card" }: { p: Product; className?: string; shape?: "arch" | "round" | "soft"; eager?: boolean; size?: "card" | "hero" }) {
  const { color } = labelFor(p.slug);
  const [err, setErr] = useState(false);
  const radius = shape === "arch" ? "arch" : shape === "round" ? "rounded-full" : "rounded-[20px]";
  return (
    <div className={`zoom relative ${radius} ${className}`} style={{ background: `radial-gradient(120% 90% at 50% 18%, #fffaf3 0%, ${tint(color, 0.22)} 70%, ${tint(color, 0.34)} 100%)`}}>
      {p.image_url && !err ? (
        <img src={p.image_url} alt={p.name} loading={eager ? "eager" : "lazy"} decoding="async" onError={() => setErr(true)}
          className={`absolute inset-0 h-full w-full object-contain mix-blend-multiply ${size === "hero" ? "p-[8%]" : "p-[12%]"}`} />
      ) : (
        <div className="absolute inset-0 grid place-items-center">
          <img src={media.logoGreen} alt="" className="w-1/3 opacity-40" loading="lazy" decoding="async" />
        </div>
      )}
    </div>
  );
}

/** Hex → rgba with alpha. */
export function tint(hex: string, a: number) {
  const h = hex.replace("#", "");
  const n = parseInt(h.length === 3 ? h.split("").map((c) => c + c).join("") : h, 16);
  return `rgba(${(n >> 16) & 255},${(n >> 8) & 255},${n & 255},${a})`;
}

export function useLabel(p: Product) {
  const l = labelFor(p.slug);
  return { color: l.color, use: l.use ?? p.product_categories?.name ?? null };
}

/** Warm cream card on green: "what we make together". */
export function ProductCard({ p, eager, compact, onAdd }: { p: Product; eager?: boolean; compact?: boolean; onAdd?: () => void }) {
  const { formatPrice, add, currency } = useStore();
  const { color, use } = useLabel(p);
  const stats = useReviewStats()[p.id];
  const off = discount(p);
  const orig = currency === "XCD" ? p.original_price_xcd : p.original_price_usd;
  const [added, setAdded] = useState(false);
  return (
    <article className="group relative flex h-full flex-col rounded-[22px] bg-cream-card p-3 text-green shadow-[0_1px_0_rgba(0,0,0,.04)] transition-transform duration-500 hover:-translate-y-1.5 sm:p-4">
      <Link to={`/shop/${p.slug}`} className="flex flex-1 flex-col gap-3 rounded-[16px] focus-visible:outline-green" aria-label={`${p.name}, ${formatPrice(p)}`}>
        <div className="relative">
          <ProductPlate p={p} eager={eager} className="aspect-[4/5] w-full" />
          {off ? <span className="absolute left-3 top-3 rounded-full bg-green px-3 py-1 text-[12px] font-medium tracking-wide text-gold">{off.pct} off</span>
            : isBestSeller(p) ? <span className="absolute left-3 top-3 rounded-full bg-green px-3 py-1 text-[12px] font-medium tracking-wide text-gold">Best seller</span> : null}
        </div>
        <div className="flex flex-1 flex-col gap-1 px-1">
          {use && (
            <span className="flex items-center gap-2 text-[13px] text-ink-soft">
              <span className="h-2.5 w-2.5 rounded-full" style={{ background: color }} aria-hidden="true" />{use}
            </span>
          )}
          <h3 className={`m-0 text-balance font-serif leading-[1.05] ${compact ? "text-[21px] sm:text-[24px]" : "text-[23px] sm:text-[28px]"}`}>{p.name}</h3>
          {stats && <span className="flex flex-wrap items-center gap-x-1.5 gap-y-0.5 text-[13px] text-ink-soft"><Stars value={stats.avg} size={13} tone="green" /> <span className="whitespace-nowrap">{stats.count} review{stats.count === 1 ? "" : "s"}</span></span>}
          <span className="mt-auto flex min-h-[48px] items-center gap-2 pr-14 text-[16px]">
            <span className="font-medium text-green">{formatPrice(p)}</span>
            {off && orig ? <s className="hidden text-[14px] text-ink-mute sm:inline">{currency === "XCD" ? "EC$" : "US$"}{Number(orig).toFixed(2)}</s> : null}
          </span>
        </div>
      </Link>
      <button
        type="button"
        onClick={() => { add(p.id); setAdded(true); onAdd?.(); window.setTimeout(() => setAdded(false), 1600); }}
        className="absolute bottom-3 right-3 grid h-12 w-12 place-items-center rounded-full bg-green text-cream transition-[transform,background-color] duration-300 hover:scale-105 hover:bg-green-leaf sm:bottom-4 sm:right-4"
        aria-label={`Add ${p.name} to cart`}
      >
        {added ? I.check({ size: 20 }) : I.plus({ size: 20 })}
      </button>
    </article>
  );
}

export function Stars({ value, size = 16, tone = "gold" }: { value: number; size?: number; tone?: "gold" | "green" }) {
  return (
    <span className={`inline-flex gap-0.5 ${tone === "gold" ? "text-gold" : "text-green-leaf"}`} role="img" aria-label={`${value} out of 5 stars`}>
      {[1, 2, 3, 4, 5].map((n) => <span key={n}>{I.star({ size, filled: n <= Math.round(value) })}</span>)}
    </span>
  );
}

export function FDA({ className = "" }: { className?: string }) {
  return <p className={`max-w-3xl text-[14px] italic leading-relaxed ${className}`}>* {site.fdaDisclaimer}</p>;
}

/** Designed "this would submit on the live site" state. */
export function PreviewDone({ title, body, children, tone = "green" }: { title: string; body: ReactNode; children?: ReactNode; tone?: "green" | "cream" }) {
  return (
    <div role="status" className={`relative overflow-hidden rounded-[28px] p-8 sm:p-10 ${tone === "green" ? "bg-green-deep text-cream" : "bg-cream text-green"}`}>
      <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-current/30 px-3 py-1 text-[13px] uppercase tracking-[0.18em] text-gold" style={tone === "cream" ? { color: "#3D715D" } : undefined}>
        <span className="dot" /> Preview
      </span>
      <h3 className="m-0 font-serif text-[clamp(34px,3.4vw,52px)] leading-[1]">{title}</h3>
      <div className="mt-4 max-w-xl text-[17px] leading-relaxed">{body}</div>
      {children && <div className="mt-7 flex flex-wrap gap-3">{children}</div>}
    </div>
  );
}

export function PreviewNote({ children, className = "" }: { children?: ReactNode; className?: string }) {
  return (
    <p className={`flex items-start gap-2 text-[14px] leading-snug ${className}`}>
      <span className="mt-[5px] h-2 w-2 flex-none rounded-full bg-gold" aria-hidden="true" />
      <span>{children ?? "Preview site: nothing is sent or charged. On the live site this submits for real."}</span>
    </p>
  );
}

export function Accordion({ items, tone = "dark" }: { items: { q: string; a: ReactNode }[]; tone?: "dark" | "light" }) {
  return (
    <div className={`border-t ${tone === "dark" ? "border-cream/20" : "border-green/20"}`}>
      {items.map((it, i) => (
        <details key={i} className={`group border-b ${tone === "dark" ? "border-cream/20" : "border-green/20"}`}>
          <summary className="flex min-h-[64px] cursor-pointer list-none items-center justify-between gap-6 py-5 font-serif text-[22px] leading-tight sm:text-[26px] [&::-webkit-details-marker]:hidden">
            <span>{it.q}</span>
            <span className={`grid h-10 w-10 flex-none place-items-center rounded-full border transition-transform duration-300 group-open:rotate-45 ${tone === "dark" ? "border-cream/30 text-gold" : "border-green/30 text-green"}`}>{I.plus({ size: 18 })}</span>
          </summary>
          <div className={`max-w-3xl pb-6 text-[17px] leading-relaxed ${tone === "dark" ? "text-mist" : "text-ink-soft"}`}>{it.a}</div>
        </details>
      ))}
    </div>
  );
}

export function Field({ label, error, children, hint, className = "" }: { label: string; error?: string; children: ReactNode; hint?: string; className?: string }) {
  return (
    <label className={`field ${className}`}>
      <span>{label}</span>
      {children}
      {hint && !error && <small className="text-[13px]">{hint}</small>}
      {error && <small className="err">{error}</small>}
    </label>
  );
}

export function PageHero({ eyebrow, title, lede, img, imgAlt, pos, children, tall }: { eyebrow?: string; title: ReactNode; lede?: ReactNode; img?: string; imgAlt?: string; pos?: string; children?: ReactNode; tall?: boolean }) {
  return (
    <section className="wrap grid items-center gap-10 pb-16 pt-10 sm:pb-24 sm:pt-14 lg:grid-cols-[1.05fr_1fr] lg:gap-14">
      <div className="flex flex-col gap-6">
        {eyebrow && <span className="eyebrow">{eyebrow}</span>}
        <h1 className="h-hero m-0">{title}</h1>
        {lede && <div className="lede max-w-[520px]">{lede}</div>}
        {children}
      </div>
      {img && (
        <div className={`overflow-hidden rounded-photo ${tall ? "h-[440px] sm:h-[620px]" : "h-[380px] sm:h-[540px]"}`}>
          <img decoding="async" src={img} alt={imgAlt ?? ""} className="kb h-full w-full object-cover" style={{ objectPosition: pos }} loading="eager" />
        </div>
      )}
    </section>
  );
}

export const cx = (...a: (string | false | null | undefined)[]) => a.filter(Boolean).join(" ");
export type { CSSProperties };

/** In-page jump that works under hash routing (no raw #hash hrefs). */
export function Jump({ to, className, children }: { to: string; className?: string; children: ReactNode }) {
  return (
    <button type="button" className={className} onClick={() => document.getElementById(to)?.scrollIntoView({ behavior: "smooth", block: "start" })}>
      {children}
    </button>
  );
}
