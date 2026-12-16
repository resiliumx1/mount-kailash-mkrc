import { useId, useState, type CSSProperties, type ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { site } from "@shared/lib/site";
import type { Product } from "@shared/lib/types";
import { useStore } from "@shared/lib/store";
import { Icon } from "./Icon";
import { onSale, salePct } from "../lib/ui";

/** Fade-and-rise on scroll. Motion turns off with prefers-reduced-motion. */
export function Reveal({ children, delay = 0, className = "", as = "div", y = 24 }: { children: ReactNode; delay?: number; className?: string; as?: "div" | "section" | "li" | "article"; y?: number }) {
  const reduce = useReducedMotion();
  const M = motion[as] as typeof motion.div;
  if (reduce) return <M className={className}>{children}</M>;
  return (
    <M className={className} initial={{ opacity: 0, y }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "0px 0px -8% 0px" }}
      transition={{ duration: 0.7, delay, ease: [0.2, 0.7, 0.2, 1] }}>
      {children}
    </M>
  );
}

/** Product photo on a tinted plate. White photo grounds melt into the tint (multiply). */
export function Plate({ src, alt, tint, className = "", imgClass = "w-[70%]", ratio = "5/4", eager = false, round = "rounded-[18px]", style }: {
  src?: string | null; alt: string; tint: string; className?: string; imgClass?: string; ratio?: string; eager?: boolean; round?: string; style?: CSSProperties;
}) {
  const [err, setErr] = useState(false);
  return (
    <span className={`plate-wash relative flex items-center justify-center overflow-hidden ${className}`} style={{ background: tint, aspectRatio: ratio, ...style }}>
      {src && !err ? (
        <img src={src} alt={alt} loading={eager ? "eager" : "lazy"} decoding="async" onError={() => setErr(true)}
          className={`bottle aspect-square object-contain mix-blend-multiply ${round} ${imgClass}`} />
      ) : (
        <span className={`bottle flex aspect-square items-center justify-center ${imgClass}`} aria-label={alt} role="img">
          <BottleGlyph />
        </span>
      )}
    </span>
  );
}

/** Drawn amber bottle used when a product has no photo. */
export function BottleGlyph({ color = "#193325" }: { color?: string }) {
  return (
    <svg viewBox="0 0 80 120" className="h-[70%] w-auto opacity-70" aria-hidden>
      <rect x="30" y="6" width="20" height="16" rx="3" fill={color} opacity=".85" />
      <path d="M26 22h28v10c8 4 12 10 12 20v52a8 8 0 0 1-8 8H22a8 8 0 0 1-8-8V52c0-10 4-16 12-20V22Z" fill="#9a5a1c" opacity=".75" />
      <circle cx="40" cy="74" r="17" fill="#fff" opacity=".9" />
      <path d="m40 62 3.6 7.4 8.1 1.2-5.9 5.7 1.4 8-7.2-3.8-7.2 3.8 1.4-8-5.9-5.7 8.1-1.2L40 62Z" fill={color} opacity=".6" />
    </svg>
  );
}

export function Price({ p, className = "", strikeClass = "text-[15px] text-muted" }: { p: Product; className?: string; strikeClass?: string }) {
  const { formatPrice, currency } = useStore();
  const orig = onSale(p) ? (currency === "XCD" ? p.original_price_xcd : p.original_price_usd) : null;
  const { format } = useStore();
  return (
    <span className={`inline-flex items-baseline gap-2 ${className}`}>
      <span>{formatPrice(p)}</span>
      {orig ? <s className={strikeClass}><span className="sr-only">was </span>{format(Number(orig))}</s> : null}
    </span>
  );
}

export function SaleFlag({ p, className = "" }: { p: Product; className?: string }) {
  if (!onSale(p)) return null;
  return <span className={`rounded-full bg-deep px-2.5 py-1 text-[12px] font-medium tracking-wide text-white ${className}`}>{salePct(p)} off</span>;
}

export function Stars({ value, size = 16, className = "" }: { value: number; size?: number; className?: string }) {
  return (
    <span className={`inline-flex gap-0.5 ${className}`} role="img" aria-label={`${value.toFixed(1)} out of 5 stars`}>
      {[1, 2, 3, 4, 5].map((i) => (
        <span key={i} className="relative inline-block" style={{ width: size, height: size }}>
          <Icon name="star" size={size} className="absolute inset-0 text-deep/15" />
          <span className="absolute inset-0 overflow-hidden" style={{ width: `${Math.max(0, Math.min(1, value - i + 1)) * 100}%` }}>
            <Icon name="star" size={size} className="text-[#C9962B]" />
          </span>
        </span>
      ))}
    </span>
  );
}

export function Accordion({ items, initial, mono = false }: { items: { key: string; title: string; body: ReactNode }[]; initial?: string | null; mono?: boolean }) {
  const [open, setOpen] = useState<string | null>(initial ?? null);
  const id = useId();
  return (
    <div className="flex flex-col border-t border-deep/20">
      {items.map((s) => {
        const isOpen = open === s.key;
        return (
          <div key={s.key} className="border-b border-deep/20">
            <h3 className="m-0">
              <button type="button" aria-expanded={isOpen} aria-controls={`${id}-${s.key}`} onClick={() => setOpen(isOpen ? null : s.key)}
                className="flex min-h-[56px] w-full items-center justify-between gap-4 bg-transparent py-4 text-left text-[18px] font-normal text-deep">
                {s.title}
                <span aria-hidden className="text-[26px] leading-none transition-transform duration-300" style={{ transform: `rotate(${isOpen ? 45 : 0}deg)` }}>+</span>
              </button>
            </h3>
            {isOpen && (
              <div id={`${id}-${s.key}`} className={`fade pb-5 ${mono ? "font-mono text-[14px] leading-[1.8]" : "text-[17px] leading-[1.65] text-moss"}`}>{s.body}</div>
            )}
          </div>
        );
      })}
    </div>
  );
}

export function FDA({ className = "" }: { className?: string }) {
  return <p className={`text-[13px] italic leading-relaxed text-muted ${className}`}>* {site.fdaDisclaimer}</p>;
}

/** The designed "nothing is sent" state used by every form in these previews. */
export function PreviewSent({ title, children, tint = "#DDF0DA", ink = "#193325", onReset }: { title: string; children?: ReactNode; tint?: string; ink?: string; onReset?: () => void }) {
  return (
    <div role="status" className="fade flex flex-col gap-3 rounded-[24px] p-6 sm:p-8" style={{ background: tint, color: ink }}>
      <span className="eyebrow inline-flex items-center gap-2"><span className="inline-block h-2.5 w-2.5 rounded-full" style={{ background: ink }} />Preview</span>
      <p className="m-0 text-[26px] leading-tight">{title}</p>
      <div className="text-[17px] leading-relaxed">{children ?? "This would submit on the live site. Nothing has been sent from this preview."}</div>
      {onReset && <button type="button" onClick={onReset} className="btn-ghost self-start px-0" style={{ color: ink }}>Start again</button>}
    </div>
  );
}

export function PreviewBadge({ className = "" }: { className?: string }) {
  return <span className={`inline-flex items-center gap-2 rounded-full bg-deep/[.06] px-3 py-1 text-[13px] text-muted ${className}`}><Icon name="lock" size={14} />Preview: nothing here is sent or charged</span>;
}

export function Field({ label, error, children, className = "", hint }: { label: string; error?: string | null; children: ReactNode; className?: string; hint?: string }) {
  return (
    <label className={`field ${className}`}>
      <span>{label}</span>
      {children}
      {hint && !error && <span className="text-[13px] text-muted">{hint}</span>}
      {error && <span className="err" role="alert">{error}</span>}
    </label>
  );
}

export function Dot({ color, size = 12, className = "" }: { color: string; size?: number; className?: string }) {
  return <span aria-hidden className={`inline-block flex-none rounded-full ${className}`} style={{ width: size, height: size, background: color }} />;
}

export function Marquee({ items, className = "" }: { items: ReactNode[]; className?: string }) {
  return (
    <div className={`overflow-hidden ${className}`} aria-hidden>
      <div className="marquee flex w-max gap-10 whitespace-nowrap">
        {[...items, ...items].map((x, i) => <span key={i} className="inline-flex items-center gap-10">{x}</span>)}
      </div>
    </div>
  );
}

/** Smooth scrolling only when the visitor has not asked for reduced motion. */
export const scrollBehavior = (): ScrollBehavior =>
  typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";

/** In-page jump that works under hash routing (a plain #anchor would change the route). */
export function Jump({ to, children, className = "", style }: { to: string; children: ReactNode; className?: string; style?: CSSProperties }) {
  return (
    <button type="button" className={className} style={style} onClick={() => document.getElementById(to)?.scrollIntoView({ behavior: scrollBehavior(), block: "start" })}>{children}</button>
  );
}
