import { useEffect, type ReactNode } from "react";
import type { Palette } from "../lib/colour";
import { Accordion, Reveal } from "./bits";
import { Icon } from "./Icon";

/** Colour-field hero shared by the non-shop pages: the page's label colour washes the top. */
export function PageHero({ c, kicker, title, lede, children, img, imgAlt, imgNode, eager = true, below }: {
  c: Palette; kicker: string; title: ReactNode; lede?: ReactNode; children?: ReactNode; img?: string; imgAlt?: string; imgNode?: ReactNode; eager?: boolean; below?: ReactNode;
}) {
  return (
    <section className="wash" style={{ background: c.tint }}>
      <div className="wrap grid gap-10 pb-14 pt-10 sm:pt-14 lg:grid-cols-[1.05fr_1fr] lg:items-center lg:gap-14 lg:pb-20">
        <div className="flex flex-col gap-6">
          <span className="chip pop" style={{ color: c.ink, borderColor: c.ink }}><span className="inline-block h-2 w-2 rounded-full" style={{ background: c.base }} />{kicker}</span>
          <h1 className="h-xl m-0 pop" style={{ animationDelay: "60ms" }}>{title}</h1>
          {lede && <div className="lede pop m-0 max-w-[560px] text-[#2c4a3a]" style={{ animationDelay: "120ms" }}>{lede}</div>}
          {children && <div className="pop flex flex-wrap gap-3" style={{ animationDelay: "180ms" }}>{children}</div>}
        </div>
        {(img || imgNode) && (
          <div className="pop relative" style={{ animationDelay: "120ms" }}>
            {imgNode ?? (
              <div className="relative aspect-[4/5] overflow-hidden rounded-[32px] sm:aspect-[5/4] lg:aspect-[4/5]" style={{ background: c.base + "33" }}>
                <img src={img} alt={imgAlt ?? ""} loading={eager ? "eager" : "lazy"} decoding="async" className="absolute inset-0 h-full w-full object-cover" />
              </div>
            )}
          </div>
        )}
      </div>
      {below}
    </section>
  );
}

export function SectionHead({ kicker, title, lede, c, className = "", align = "left" }: { kicker?: string; title: ReactNode; lede?: ReactNode; c?: Palette; className?: string; align?: "left" | "center" }) {
  return (
    <Reveal className={`mb-10 flex max-w-[760px] flex-col gap-4 ${align === "center" ? "mx-auto items-center text-center" : ""} ${className}`}>
      {kicker && <span className="eyebrow" style={{ color: c?.ink ?? "#536b5d" }}>{kicker}</span>}
      <h2 className="h-lg m-0">{title}</h2>
      {lede && <p className="lede m-0">{lede}</p>}
    </Reveal>
  );
}

export function Faq({ items, c, title = "Questions, answered" }: { items: { q: string; a: string }[]; c: Palette; title?: string }) {
  return (
    <section className="wrap grid gap-10 py-20 lg:grid-cols-[1fr_1.6fr]">
      <Reveal className="flex flex-col gap-4">
        <span className="eyebrow" style={{ color: c.ink }}>Questions</span>
        <h2 className="h-lg m-0">{title}</h2>
      </Reveal>
      <Accordion items={items.map((f, i) => ({ key: String(i), title: f.q, body: <p className="m-0">{f.a}</p> }))} initial="0" />
    </section>
  );
}

export function VideoModal({ src, title, onClose, external }: { src: string; title: string; onClose: () => void; external?: string }) {
  useEffect(() => {
    const k = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", k); document.body.style.overflow = "hidden";
    return () => { window.removeEventListener("keydown", k); document.body.style.overflow = ""; };
  }, [onClose]);
  return (
    <div className="fixed inset-0 z-[90] flex items-center justify-center bg-[#0c1a12]/90 p-3 sm:p-8" role="dialog" aria-modal="true" aria-label={title} onClick={onClose}>
      <div className="fade relative w-full max-w-[1100px]" onClick={(e) => e.stopPropagation()}>
        <div className="aspect-video overflow-hidden rounded-[20px] bg-black">
          <iframe src={src} title={title} className="h-full w-full" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowFullScreen />
        </div>
        <button type="button" onClick={onClose} className="absolute -top-14 right-0 grid h-12 w-12 place-items-center rounded-full bg-cream text-deep" aria-label="Close video"><Icon name="close" /></button>
        {external && <a href={external} target="_blank" rel="noreferrer" className="mt-3 inline-flex min-h-[44px] items-center gap-2 text-[15px] text-cream underline">Watch on YouTube<Icon name="external" size={14} /></a>}
      </div>
    </div>
  );
}

/** Numbered, colour-coded feature tiles (filled colour, no borders). */
export function ColourTiles({ items, cols = 3 }: { items: { c: Palette; kicker: string; title: string; body: string; icon?: string }[]; cols?: 2 | 3 | 4 }) {
  const grid = cols === 4 ? "sm:grid-cols-2 xl:grid-cols-4" : cols === 2 ? "sm:grid-cols-2" : "sm:grid-cols-2 lg:grid-cols-3";
  return (
    <div className={`grid gap-4 ${grid}`}>
      {items.map((it, i) => (
        <Reveal key={it.title} delay={(i % cols) * 0.06}>
          <div className="tile flex h-full min-h-[220px] flex-col gap-3 rounded-[26px] p-6 sm:p-7" style={{ background: it.c.tint }}>
            <span className="flex items-center justify-between">
              <span className="eyebrow" style={{ color: it.c.ink }}>{it.kicker}</span>
              <span className="tile-img grid h-11 w-11 place-items-center rounded-full text-white" style={{ background: it.c.solid }}>{it.icon ? <Icon name={it.icon} size={20} /> : <span className="text-[15px] font-medium">{String(i + 1).padStart(2, "0")}</span>}</span>
            </span>
            <span className="mt-auto text-[24px] leading-[1.1] tracking-[-0.01em]">{it.title}</span>
            <span className="text-[16px] leading-relaxed text-moss">{it.body}</span>
          </div>
        </Reveal>
      ))}
    </div>
  );
}
