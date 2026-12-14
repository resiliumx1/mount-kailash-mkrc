import { useState, type CSSProperties, type ReactNode, type SVGProps } from "react";
import { Link } from "react-router-dom";
import { site } from "@shared/lib/site";
import { useInView } from "@/lib/hooks";

/* ---------- motion wrappers ---------- */
export function Reveal({ children, className = "", delay = 0, as: As = "div", style }: { children: ReactNode; className?: string; delay?: number; as?: "div" | "section" | "li" | "article" | "figure"; style?: CSSProperties }) {
  const [ref, inView] = useInView<HTMLDivElement>();
  return (
    <As ref={ref as never} className={`reveal ${inView ? "is-in" : ""} ${className}`} style={{ ...style, ["--delay" as string]: `${delay}s` }}>
      {children}
    </As>
  );
}

/** A rubber stamp in Kailash red. Thumps down when it scrolls into view. */
export function Stamp({ children, className = "", rotate = -6, delay = 0.2, tone = "red", now = false }: { children: ReactNode; className?: string; rotate?: number; delay?: number; tone?: "red" | "ink" | "sulfur"; now?: boolean }) {
  const [ref, inView] = useInView<HTMLSpanElement>();
  const col = tone === "red" ? "border-seal text-seal" : tone === "ink" ? "border-ink text-ink" : "border-sulfur text-sulfur";
  return (
    <span ref={ref} className={`${now ? "stamp-now" : `stamp ${inView ? "is-in" : ""}`} inline-block rounded-tag border-2 bg-card/90 px-3.5 py-2 font-mono text-[13px] font-medium uppercase tracking-[0.06em] ${col} ${className}`}
      style={{ ["--r" as string]: `${rotate}deg`, ["--delay" as string]: `${delay}s` }}>
      {children}
    </span>
  );
}

/** Round seal: text set on a circle, for "Wildcrafted in Saint Lucia" type marks. */
export function Seal({ text, center, size = 112, className = "" }: { text: string; center?: ReactNode; size?: number; className?: string }) {
  const [ref, inView] = useInView<HTMLDivElement>();
  const id = "seal-" + text.replace(/\W/g, "").slice(0, 12);
  return (
    <div ref={ref} className={`stamp ${inView ? "is-in" : ""} relative ${className}`} style={{ width: size, height: size, ["--r" as string]: "-12deg" }} aria-hidden>
      <svg viewBox="0 0 120 120" className="h-full w-full text-seal">
        <defs><path id={id} d="M60 60 m-44 0 a44 44 0 1 1 88 0 a44 44 0 1 1 -88 0" /></defs>
        <circle cx="60" cy="60" r="57" fill="none" stroke="currentColor" strokeWidth="2.5" />
        <circle cx="60" cy="60" r="34" fill="none" stroke="currentColor" strokeWidth="1.2" />
        <text fill="currentColor" style={{ font: "500 9.6px 'IBM Plex Mono', monospace", letterSpacing: "1.6px" }}>
          <textPath href={`#${id}`}>{text}</textPath>
        </text>
      </svg>
      <span className="absolute inset-0 grid place-items-center font-display text-[22px] text-seal">{center}</span>
    </div>
  );
}

/** In-page jump link that also works under hash routing. */
export function Jump({ to, children, className = "" }: { to: string; children: ReactNode; className?: string }) {
  return (
    <a href={`#${to}`} className={className}
      onClick={(e) => { const el = document.getElementById(to); if (el) { e.preventDefault(); el.scrollIntoView({ behavior: "smooth" }); } }}>
      {children}
    </a>
  );
}

/* ---------- type ---------- */
export function Eyebrow({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <span className={`eyebrow block ${className}`}>{children}</span>;
}
export function SectionHead({ eyebrow, title, intro, action, className = "", dark = false }: { eyebrow?: ReactNode; title: ReactNode; intro?: ReactNode; action?: ReactNode; className?: string; dark?: boolean }) {
  return (
    <div className={`mb-9 flex flex-wrap items-end justify-between gap-x-10 gap-y-4 ${className}`}>
      <div className="max-w-[760px]">
        {eyebrow && <Eyebrow className="mb-3">{eyebrow}</Eyebrow>}
        <h2 className="h-display text-[clamp(38px,4.5vw,68px)]">{title}</h2>
        {intro && <p className={`mt-4 max-w-[620px] text-[18px] leading-[1.6] ${dark ? "text-paper/80" : "text-ink-soft"}`}>{intro}</p>}
      </div>
      {action}
    </div>
  );
}

/* ---------- notices ---------- */
export function FDA({ className = "" }: { className?: string }) {
  return (
    <p className={`font-mono text-[12px] leading-[1.6] text-ink-soft ${className}`}>
      <span className="text-seal">*</span> {site.fdaDisclaimer}
    </p>
  );
}

/** The designed "this would submit on the live site" state used by every form. */
export function PreviewDone({ title, children, onReset, cta }: { title: string; children?: ReactNode; onReset?: () => void; cta?: ReactNode }) {
  return (
    <div className="relative overflow-hidden rounded-tag border border-dashed border-ink bg-card p-7 sm:p-10" role="status" aria-live="polite">
      <Stamp now rotate={-5} className="mb-6">Preview · not sent</Stamp>
      <h3 className="font-display text-[34px] leading-[1.05]">{title}</h3>
      <div className="mt-4 max-w-[560px] text-[17px] leading-[1.6] text-ink-soft">
        {children ?? <p>On the live site this would be submitted to the Mount Kailash team. In this preview nothing has been sent and nothing was charged.</p>}
      </div>
      <div className="mt-7 flex flex-wrap gap-3">
        {cta}
        {onReset && <button type="button" onClick={onReset} className="btn-line">Start again</button>}
      </div>
    </div>
  );
}

export function PreviewRibbon({ children = "Preview mode: forms show what would happen and never submit." }: { children?: ReactNode }) {
  return (
    <p className="flex items-center gap-2 font-mono text-[12px] text-ink-soft">
      <span className="inline-block h-2 w-2 rounded-full bg-seal live-dot" aria-hidden /> {children}
    </p>
  );
}

/* ---------- accordion ---------- */
export function Accordion({ items, dark = false }: { items: { q: string; a: ReactNode }[]; dark?: boolean }) {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className={`border-t ${dark ? "border-paper/25" : "border-ink/30"}`}>
      {items.map((it, i) => {
        const on = open === i;
        return (
          <div key={i} className={`border-b ${dark ? "border-paper/25" : "border-ink/30"}`}>
            <h3>
              <button type="button" aria-expanded={on} onClick={() => setOpen(on ? null : i)}
                className="flex min-h-[64px] w-full items-center gap-5 py-4 text-left text-[18px] leading-snug sm:text-[20px]">
                <span className={`font-mono text-[12px] ${dark ? "text-sulfur" : "text-moss"}`}>{String(i + 1).padStart(2, "0")}</span>
                <span className="flex-1">{it.q}</span>
                <span aria-hidden className={`grid h-9 w-9 shrink-0 place-items-center rounded-full border transition-transform duration-300 ${on ? "rotate-45" : ""} ${dark ? "border-paper/50" : "border-ink/50"}`}><Icon.plus className="h-4 w-4" /></span>
              </button>
            </h3>
            <div className={`grid transition-[grid-template-rows] duration-500 ${on ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
              <div className="overflow-hidden">
                <div className={`pb-6 pl-[52px] pr-4 text-[17px] leading-[1.65] ${dark ? "text-paper/80" : "text-ink-soft"}`}>{it.a}</div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

/* ---------- images ---------- */
export function Img({ src, alt, className = "", eager = false, contain = false, style }: { src?: string | null; alt: string; className?: string; eager?: boolean; contain?: boolean; style?: CSSProperties }) {
  const [err, setErr] = useState(false);
  if (!src || err) return <span role="img" aria-label={alt} className={`block bg-ink/5 ${className}`} style={style} />;
  return (
    <img src={src} alt={alt} loading={eager ? "eager" : "lazy"} decoding="async" onError={() => setErr(true)}
      className={`${contain ? "object-contain" : "object-cover"} ${className}`} style={style} />
  );
}

/* ---------- small things ---------- */
export function Crumbs({ items }: { items: { to?: string; label: string }[] }) {
  return (
    <nav aria-label="Breadcrumb" className="font-mono text-[12px] text-ink-soft">
      <ol className="flex flex-wrap items-center gap-x-2 gap-y-1">
        {items.map((it, i) => (
          <li key={i} className="flex items-center gap-2">
            {i > 0 && <span aria-hidden>/</span>}
            {it.to ? <Link to={it.to} className="link-u">{it.label}</Link> : <span aria-current="page">{it.label}</span>}
          </li>
        ))}
      </ol>
    </nav>
  );
}

export function Qty({ value, onChange, label }: { value: number; onChange: (n: number) => void; label: string }) {
  return (
    <div className="inline-flex items-center rounded-tag border border-ink/60" role="group" aria-label={`Quantity for ${label}`}>
      <button type="button" className="grid h-11 w-11 place-items-center hover:bg-ink/5" onClick={() => onChange(value - 1)} aria-label="One fewer"><Icon.minus className="h-4 w-4" /></button>
      <span className="min-w-[36px] text-center font-mono text-[15px]" aria-live="polite">{value}</span>
      <button type="button" className="grid h-11 w-11 place-items-center hover:bg-ink/5" onClick={() => onChange(value + 1)} aria-label="One more"><Icon.plus className="h-4 w-4" /></button>
    </div>
  );
}

/* ---------- icons (thin line, drawn to match the botanicals) ---------- */
type IP = SVGProps<SVGSVGElement>;
const base = (p: IP) => ({ viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.6, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, "aria-hidden": true, ...p });
export const Icon = {
  search: (p: IP) => <svg {...base(p)}><circle cx="11" cy="11" r="6.5" /><path d="M20 20l-4.2-4.2" /></svg>,
  basket: (p: IP) => <svg {...base(p)}><path d="M4 9h16l-1.6 10.2a1 1 0 0 1-1 .8H6.6a1 1 0 0 1-1-.8L4 9Z" /><path d="M8.5 9 12 3.5 15.5 9" /><path d="M9.5 13v3.5M14.5 13v3.5" /></svg>,
  user: (p: IP) => <svg {...base(p)}><circle cx="12" cy="8.5" r="3.8" /><path d="M4.5 20c1.3-3.6 4-5.2 7.5-5.2s6.2 1.6 7.5 5.2" /></svg>,
  menu: (p: IP) => <svg {...base(p)}><path d="M3.5 7h17M3.5 12h17M3.5 17h11" /></svg>,
  close: (p: IP) => <svg {...base(p)}><path d="M6 6l12 12M18 6 6 18" /></svg>,
  arrow: (p: IP) => <svg {...base(p)}><path d="M4 12h15M13.5 6.5 19 12l-5.5 5.5" /></svg>,
  back: (p: IP) => <svg {...base(p)}><path d="M20 12H5M10.5 6.5 5 12l5.5 5.5" /></svg>,
  plus: (p: IP) => <svg {...base(p)}><path d="M12 5v14M5 12h14" /></svg>,
  minus: (p: IP) => <svg {...base(p)}><path d="M5 12h14" /></svg>,
  leaf: (p: IP) => <svg {...base(p)}><path d="M5 19C5 10 10.5 4.5 20 4c0 9.5-5.5 15-15 15Z" /><path d="M5 19 14 10" /></svg>,
  chat: (p: IP) => <svg {...base(p)}><path d="M4.5 18.5 5.8 15A7.5 7.5 0 1 1 9 18.2l-4.5.3Z" /><path d="M9 11.5h.01M12.5 11.5h.01M16 11.5h.01" strokeWidth={2.4} /></svg>,
  whatsapp: (p: IP) => <svg {...base(p)}><path d="M4 20l1.2-4.2A8 8 0 1 1 8.4 19L4 20Z" /><path d="M9 9.2c0 3 2.6 5.8 5.8 5.8l1.2-1.3-1.9-1-1 .7c-.9-.4-1.9-1.4-2.3-2.3l.7-1-1-1.9L9 9.2Z" strokeWidth={1.2} /></svg>,
  mail: (p: IP) => <svg {...base(p)}><rect x="3.5" y="5.5" width="17" height="13" rx="1" /><path d="m4 6.5 8 6.5 8-6.5" /></svg>,
  phone: (p: IP) => <svg {...base(p)}><path d="M6.5 3.5h3l1.5 4-2 1.3a10 10 0 0 0 6.2 6.2l1.3-2 4 1.5v3a2 2 0 0 1-2.2 2A17 17 0 0 1 4.5 5.7a2 2 0 0 1 2-2.2Z" /></svg>,
  pin: (p: IP) => <svg {...base(p)}><path d="M12 21s-6.5-6-6.5-11a6.5 6.5 0 0 1 13 0c0 5-6.5 11-6.5 11Z" /><circle cx="12" cy="10" r="2.3" /></svg>,
  play: (p: IP) => <svg {...base(p)}><path d="M8 5.5v13l10.5-6.5L8 5.5Z" /></svg>,
  check: (p: IP) => <svg {...base(p)}><path d="m5 12.5 4.5 4.5L19 7.5" /></svg>,
  scale: (p: IP) => <svg {...base(p)}><path d="M12 4v16M7 20h10M4 8h16" /><path d="m6 8-3 6a3 3 0 0 0 6 0L6 8ZM18 8l-3 6a3 3 0 0 0 6 0l-3-6Z" /></svg>,
  turn: (p: IP) => <svg {...base(p)}><path d="M4 12a8 8 0 0 1 14-5.3M20 12a8 8 0 0 1-14 5.3" /><path d="M18.5 3v4h-4M5.5 21v-4h4" /></svg>,
  print: (p: IP) => <svg {...base(p)}><path d="M7 9V3.5h10V9M7 17H4.5V9h15v8H17" /><path d="M7 14h10v6.5H7z" /></svg>,
  external: (p: IP) => <svg {...base(p)}><path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5" /></svg>,
  lock: (p: IP) => <svg {...base(p)}><rect x="5" y="10.5" width="14" height="10" rx="1" /><path d="M8 10.5V7.5a4 4 0 0 1 8 0v3" /></svg>,
  calendar: (p: IP) => <svg {...base(p)}><rect x="4" y="5.5" width="16" height="15" rx="1" /><path d="M4 10h16M8.5 3.5v4M15.5 3.5v4" /></svg>,
  clock: (p: IP) => <svg {...base(p)}><circle cx="12" cy="12" r="8" /><path d="M12 7.5V12l3 2" /></svg>,
  video: (p: IP) => <svg {...base(p)}><rect x="3.5" y="6.5" width="12" height="11" rx="1" /><path d="m15.5 10.5 5-3v9l-5-3" /></svg>,
};
