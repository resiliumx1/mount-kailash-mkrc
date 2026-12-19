/** Admin UI kit: the apothecary brand made quieter and denser for staff work. */
import { useEffect, useId, useMemo, useRef, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { Link } from "react-router-dom";
import { toneFor, type Tone } from "@shared/admin/model";
import { usd, xcd } from "@shared/admin/sample";
import { labelFor } from "@shared/lib/site";
import { palette } from "../lib/colour";
import { Icon } from "../components/Icon";
import { useAdmin } from "./store";

export { usd, xcd };
export const both = (n: number) => `${usd(n)} · ${xcd(n)}`;
/** Staff work in Saint Lucia, so every date and time is shown in St Lucia time whatever the browser's zone. */
export const TZ = "America/St_Lucia";
/** A date (or timestamp) as a St Lucia calendar date. Date-only strings are read as midday UTC so they never slip a day. */
export const fmtDate = (d: string | null | undefined, o: Intl.DateTimeFormatOptions = { day: "numeric", month: "short", year: "numeric" }) =>
  d ? new Date(d.length === 10 ? d + "T12:00:00Z" : d).toLocaleDateString("en-GB", { ...o, timeZone: TZ }) : "–";
/** YYYY-MM-DD of a timestamp in St Lucia, for grouping events by day. */
export const stDayKey = (d: string | Date) => new Intl.DateTimeFormat("en-CA", { timeZone: TZ, year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date(d));
/** A calendar cell (a local Date built from year/month/day) formatted as that same day. */
export const fmtCalDay = (d: Date, o: Intl.DateTimeFormatOptions) => d.toLocaleDateString("en-GB", o);
export const fmtDateTime = (d: string) => new Date(d).toLocaleString("en-GB", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit", timeZone: TZ });
export const fmtTime = (d: string) => new Date(d).toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: TZ });
export const cx = (...xs: (string | false | null | undefined)[]) => xs.filter(Boolean).join(" ");

/* ---------- headings ---------- */
export function PageHeader({ title, desc, actions, back }: { title: string; desc?: ReactNode; actions?: ReactNode; back?: { to: string; label: string } }) {
  useEffect(() => { document.title = `${title} · Staff · Mount Kailash`; }, [title]);
  return (
    <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
      <div className="min-w-0">
        {back && <Link to={back.to} className="mb-1 inline-flex min-h-[32px] items-center gap-1 text-[14px] text-muted no-underline hover:text-deep"><Icon name="back" size={16} />{back.label}</Link>}
        <h1 className="m-0 text-[28px] font-normal leading-tight tracking-[-0.01em] text-deep">{title}</h1>
        {desc && <p className="m-0 mt-1 max-w-[70ch] text-[15px] text-muted">{desc}</p>}
      </div>
      {actions && <div className="flex flex-wrap items-center gap-2">{actions}</div>}
    </div>
  );
}
export function Panel({ title, actions, children, className = "", pad = true, id }: { title?: ReactNode; actions?: ReactNode; children: ReactNode; className?: string; pad?: boolean; id?: string }) {
  return (
    <section className={cx("relative min-w-0 rounded-2xl border border-line bg-white", className)} aria-labelledby={title ? id ?? undefined : undefined}>
      {title && (
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line px-4 py-3 sm:px-5">
          <h2 id={id} className="m-0 text-[16px] font-medium text-deep">{title}</h2>
          {actions && <div className="flex flex-wrap items-center gap-2">{actions}</div>}
        </div>
      )}
      <div className={pad ? "p-4 sm:p-5" : ""}>{children}</div>
    </section>
  );
}

/* ---------- buttons ---------- */
type BtnKind = "primary" | "line" | "quiet" | "danger";
const BTN: Record<BtnKind, string> = {
  primary: "bg-deep text-white hover:bg-leaf border border-deep hover:border-leaf",
  line: "border border-[#d6cfc4] bg-white text-deep hover:border-deep",
  quiet: "border border-transparent text-deep hover:bg-cream",
  danger: "border border-[#a13a22] bg-[#a13a22] text-white hover:bg-[#86301c]",
};
export function Btn({ kind = "line", small, className = "", ...p }: React.ButtonHTMLAttributes<HTMLButtonElement> & { kind?: BtnKind; small?: boolean }) {
  return <button type="button" {...p} className={cx("inline-flex items-center justify-center gap-1.5 whitespace-nowrap rounded-full font-medium transition-colors disabled:cursor-not-allowed disabled:opacity-45", small ? "min-h-[34px] px-3 text-[14px]" : "min-h-[40px] px-4 text-[15px]", BTN[kind], className)} />;
}

/* ---------- status chips ---------- */
const TONE: Record<Tone, string> = {
  good: "border-[#cfe6d6] bg-[#ebf5ee] text-[#1f6234]",
  warn: "border-[#efdcae] bg-[#fcf3df] text-[#7f5300]",
  bad: "border-[#f0cbc3] bg-[#fcebe7] text-[#9b3520]",
  info: "border-[#cfdcf0] bg-[#eaf1fb] text-[#284f8c]",
  neutral: "border-line bg-cream text-moss",
};
export function Chip({ children, tone, className = "" }: { children: ReactNode; tone?: Tone; className?: string }) {
  const t = tone ?? toneFor(typeof children === "string" ? children : "");
  return <span className={cx("inline-flex items-center gap-1 whitespace-nowrap rounded-full border px-2 py-[1px] text-[13px] font-medium", TONE[t], className)}>{children}</span>;
}
export function Dot({ color, size = 10 }: { color: string; size?: number }) {
  return <span aria-hidden className="inline-block shrink-0 rounded-full" style={{ width: size, height: size, background: color }} />;
}

/** The colour-coded formula label: a small tile in the product's label colour, with the photo on top when it loads. */
export function Swatch({ slug, name, img, size = 40 }: { slug: string; name: string; img?: string | null; size?: number }) {
  const p = palette(labelFor(slug).color, 0.28);
  const [ok, setOk] = useState(true);
  const initials = name.replace(/[^A-Za-z ]/g, "").split(/\s+/).filter(Boolean).slice(0, 2).map((w) => w[0]).join("").toUpperCase();
  return (
    <span className="relative inline-flex shrink-0 items-center justify-center overflow-hidden rounded-lg border text-[12px] font-semibold" style={{ width: size, height: size, background: p.tint, color: p.ink, borderColor: p.base }}>
      {initials}
      {img && ok && <img src={img} alt="" loading="lazy" onError={() => setOk(false)} className="absolute inset-0 h-full w-full object-contain" />}
      <span aria-hidden className="absolute inset-x-0 bottom-0 h-[4px]" style={{ background: p.base }} />
    </span>
  );
}

/* ---------- form fields ---------- */
export const inputCls = "min-h-[40px] w-full rounded-xl border border-[#d6cfc4] bg-white px-3 py-2 text-[15px] text-deep outline-none placeholder:text-[#8d9a92] focus:border-leaf focus:ring-2 focus:ring-leaf/25";
export function Field({ label, hint, children, className = "" }: { label: string; hint?: ReactNode; children: (id: string) => ReactNode; className?: string }) {
  const id = useId();
  return (
    <div className={cx("flex flex-col gap-1", className)}>
      <label htmlFor={id} className="text-[14px] font-medium text-moss">{label}</label>
      {children(id)}
      {hint && <p className="m-0 text-[13px] text-muted">{hint}</p>}
    </div>
  );
}
export function Select({ label, value, onChange, options, className = "", hideLabel }: { label: string; value: string; onChange: (v: string) => void; options: (string | [string, string])[]; className?: string; hideLabel?: boolean }) {
  const id = useId();
  return (
    <div className={cx("flex min-w-[140px] flex-1 flex-col gap-1 sm:flex-none", className)}>
      <label htmlFor={id} className={hideLabel ? "sr-only" : "text-[13px] font-medium text-muted"}>{label}</label>
      <select id={id} value={value} onChange={(e) => onChange(e.target.value)} className={cx(inputCls, "min-w-[140px] pr-8")}>
        {options.map((o) => { const [v, l] = Array.isArray(o) ? o : [o, o]; return <option key={v} value={v}>{l}</option>; })}
      </select>
    </div>
  );
}
export function FilterBox({ value, onChange, label, placeholder }: { value: string; onChange: (v: string) => void; label: string; placeholder?: string }) {
  const id = useId();
  return (
    <div className="flex min-w-[200px] flex-1 flex-col gap-1 sm:max-w-[300px]">
      <label htmlFor={id} className="text-[13px] font-medium text-muted">{label}</label>
      <input id={id} type="search" value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder} className={inputCls} />
    </div>
  );
}
export function Toggle({ checked, onChange, label, hint }: { checked: boolean; onChange: (v: boolean) => void; label: string; hint?: string }) {
  return (
    <button type="button" role="switch" aria-checked={checked} onClick={() => onChange(!checked)} className="inline-flex min-h-[36px] items-center gap-2.5 rounded-full text-left text-[14px] text-deep">
      <span className={cx("relative inline-block h-[22px] w-[38px] shrink-0 rounded-full transition-colors", checked ? "bg-leaf" : "bg-[#cfc8be]")}>
        <span className={cx("absolute top-[3px] h-4 w-4 rounded-full bg-white shadow transition-transform", checked ? "translate-x-[19px]" : "translate-x-[3px]")} />
      </span>
      <span>{label}{hint && <span className="block text-[12px] text-muted">{hint}</span>}</span>
    </button>
  );
}
export function TestToggle() {
  const { showTest, setShowTest } = useAdmin();
  return <Toggle checked={showTest} onChange={setShowTest} label="Show test records" hint="Never counted in totals" />;
}

/* ---------- tabs (filter views) ---------- */
export function Tabs<K extends string>({ tabs, value, onChange, label }: { tabs: { key: K; label: string; count?: number }[]; value: K; onChange: (k: K) => void; label: string }) {
  return (
    <div role="group" aria-label={label} className="no-scrollbar relative -mx-1 mb-4 flex gap-1 overflow-x-auto px-1">
      {tabs.map((t) => (
        <button key={t.key} type="button" aria-pressed={value === t.key} onClick={() => onChange(t.key)}
          className={cx("inline-flex min-h-[38px] shrink-0 items-center gap-2 rounded-full border px-3.5 text-[14px] font-medium transition-colors", value === t.key ? "border-deep bg-deep text-white" : "border-line bg-white text-deep hover:border-deep")}>
          {t.label}{t.count != null && <span className={cx("rounded-full px-1.5 text-[12px]", value === t.key ? "bg-white/20" : "bg-cream text-moss")}>{t.count}</span>}
        </button>
      ))}
    </div>
  );
}
export function Toolbar({ children }: { children: ReactNode }) {
  return <div className="mb-4 flex flex-wrap items-end gap-3">{children}</div>;
}

/* ---------- tables ---------- */
export function TableWrap({ label, children, minWidth = 760 }: { label: string; children: ReactNode; minWidth?: number }) {
  return (
    <div role="region" aria-label={label} tabIndex={0} className="relative max-w-full overflow-x-auto rounded-2xl border border-line bg-white">
      <table className="w-full border-collapse text-left text-[14px]" style={{ minWidth }}>{children}</table>
    </div>
  );
}
export const th = "border-b border-line bg-[#f7f3ee] px-3 py-2.5 text-[13px] font-medium text-moss first:pl-4 last:pr-4";
export const td = "border-b border-line px-3 py-3 align-middle first:pl-4 last:pr-4";
export type Sort = { key: string; dir: "asc" | "desc" };
export function SortTh({ label, k, sort, setSort, className = "" }: { label: ReactNode; k: string; sort: Sort; setSort: (s: Sort) => void; className?: string }) {
  const on = sort.key === k;
  return (
    <th scope="col" className={cx(th, className)} aria-sort={on ? (sort.dir === "asc" ? "ascending" : "descending") : "none"}>
      <button type="button" onClick={() => setSort({ key: k, dir: on && sort.dir === "asc" ? "desc" : "asc" })} className="inline-flex items-center gap-1 font-medium text-moss hover:text-deep">
        {label}<span aria-hidden className={on ? "text-deep" : "text-[#b9b2a7]"}>{on ? (sort.dir === "asc" ? "▲" : "▼") : "↕"}</span>
      </button>
    </th>
  );
}
export function useSorted<T>(rows: T[], sort: Sort, get: Record<string, (r: T) => string | number>) {
  return useMemo(() => {
    const g = get[sort.key];
    if (!g) return rows;
    const out = rows.slice().sort((a, b) => { const x = g(a), y = g(b); return typeof x === "number" && typeof y === "number" ? x - y : String(x).localeCompare(String(y)); });
    return sort.dir === "desc" ? out.reverse() : out;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [rows, sort.key, sort.dir]);
}
export function EmptyRow({ cols, children }: { cols: number; children: ReactNode }) {
  return <tr><td colSpan={cols} className="px-4 py-10 text-center text-[15px] text-muted">{children}</td></tr>;
}
export function Pager({ page, pages, setPage, total, label }: { page: number; pages: number; setPage: (n: number) => void; total: number; label: string }) {
  if (pages <= 1) return <p className="mt-3 text-[13px] text-muted">{total} {label}</p>;
  return (
    <nav aria-label="Pages" className="mt-3 flex flex-wrap items-center gap-2 text-[14px] text-muted">
      <Btn small onClick={() => setPage(page - 1)} disabled={page <= 1}>Previous</Btn>
      <span>Page {page} of {pages} · {total} {label}</span>
      <Btn small onClick={() => setPage(page + 1)} disabled={page >= pages}>Next</Btn>
    </nav>
  );
}

/* ---------- numbers ---------- */
export function Stat({ label, value, note, tone }: { label: string; value: ReactNode; note?: ReactNode; tone?: string }) {
  return (
    <div className="rounded-2xl border border-line bg-white p-4">
      <p className="m-0 flex items-center gap-2 text-[13px] font-medium text-muted">{tone && <Dot color={tone} size={8} />}{label}</p>
      <p className="m-0 mt-1 text-[24px] font-normal tracking-[-0.01em] text-deep [font-variant-numeric:tabular-nums]">{value}</p>
      {note && <p className="m-0 mt-1 text-[13px] text-muted">{note}</p>}
    </div>
  );
}
export function Bar({ value, max = 100, color = "#3D715D", label }: { value: number; max?: number; color?: string; label: string }) {
  const pct = max ? Math.min(100, Math.round((value / max) * 100)) : 0;
  return (
    <span className="flex items-center gap-2">
      <span role="meter" aria-label={label} aria-valuenow={value} aria-valuemin={0} aria-valuemax={max} className="relative inline-block h-2 w-20 overflow-hidden rounded-full bg-sand">
        <span className="absolute inset-y-0 left-0 rounded-full" style={{ width: `${pct}%`, background: color }} />
      </span>
    </span>
  );
}
export function Note({ children, tone = "neutral", icon = "lock" }: { children: ReactNode; tone?: "neutral" | "warn"; icon?: string }) {
  return <p className={cx("m-0 flex items-start gap-2 rounded-xl border px-3 py-2.5 text-[14px]", tone === "warn" ? TONE.warn : "border-line bg-[#f7f3ee] text-moss")}><Icon name={icon} size={18} className="mt-[1px] shrink-0" />{children}</p>;
}
export function NewTag() {
  return <span className="ml-1 rounded bg-[#eaf1fb] px-1 py-[1px] text-[11px] font-semibold uppercase tracking-wide text-[#284f8c]">New</span>;
}

/* ---------- dialogs and drawers ---------- */
function useModal(open: boolean, onClose: () => void) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!open) return;
    const prev = document.activeElement as HTMLElement | null;
    const el = ref.current;
    const focusables = () => Array.from(el?.querySelectorAll<HTMLElement>('button:not([disabled]),a[href],input:not([disabled]),select,textarea,[tabindex="0"]') ?? []);
    window.setTimeout(() => (el?.querySelector<HTMLElement>("[data-autofocus]") ?? focusables()[0] ?? el)?.focus(), 20);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") { e.stopPropagation(); onClose(); }
      if (e.key === "Tab") {
        const f = focusables(); if (!f.length) return;
        const first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    };
    document.addEventListener("keydown", onKey);
    const ov = document.body.style.overflow; document.body.style.overflow = "hidden";
    return () => { document.removeEventListener("keydown", onKey); document.body.style.overflow = ov; prev?.focus?.(); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);
  return ref;
}
export function Dialog({ open, onClose, title, children, footer, wide }: { open: boolean; onClose: () => void; title: string; children: ReactNode; footer?: ReactNode; wide?: boolean }) {
  const ref = useModal(open, onClose);
  const id = useId();
  if (!open) return null;
  return createPortal(
    <div className="fixed inset-0 z-[80] flex items-end justify-center bg-deep/40 p-0 sm:items-center sm:p-6" onMouseDown={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <div ref={ref} role="dialog" aria-modal="true" aria-labelledby={id} tabIndex={-1} className={cx("fade flex max-h-[92vh] w-full flex-col overflow-hidden rounded-t-2xl bg-white font-sans text-deep shadow-2xl outline-none sm:rounded-2xl", wide ? "sm:max-w-[760px]" : "sm:max-w-[520px]")}>
        <div className="flex items-start justify-between gap-3 border-b border-line px-5 py-4">
          <h2 id={id} className="m-0 text-[19px] font-medium">{title}</h2>
          <button type="button" onClick={onClose} aria-label="Close" className="-mr-2 -mt-1 inline-flex h-9 w-9 items-center justify-center rounded-full hover:bg-cream"><Icon name="close" size={18} /></button>
        </div>
        <div className="flex-1 overflow-y-auto px-5 py-4 text-[15px]">{children}</div>
        {footer && <div className="flex flex-wrap justify-end gap-2 border-t border-line bg-[#fbf9f6] px-5 py-3">{footer}</div>}
      </div>
    </div>,
    document.body,
  );
}
export function Drawer({ open, onClose, title, children, footer }: { open: boolean; onClose: () => void; title: string; children: ReactNode; footer?: ReactNode }) {
  const ref = useModal(open, onClose);
  const id = useId();
  if (!open) return null;
  return createPortal(
    <div className="fixed inset-0 z-[70] flex justify-end bg-deep/30" onMouseDown={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <div ref={ref} role="dialog" aria-modal="true" aria-labelledby={id} tabIndex={-1} className="flex h-full w-full max-w-[560px] flex-col bg-white font-sans text-deep shadow-2xl outline-none">
        <div className="flex items-start justify-between gap-3 border-b border-line px-5 py-4">
          <h2 id={id} className="m-0 text-[19px] font-medium">{title}</h2>
          <button type="button" onClick={onClose} aria-label="Close" className="-mr-2 inline-flex h-9 w-9 items-center justify-center rounded-full hover:bg-cream"><Icon name="close" size={18} /></button>
        </div>
        <div className="flex-1 overflow-y-auto px-5 py-4 text-[15px]">{children}</div>
        {footer && <div className="flex flex-wrap justify-end gap-2 border-t border-line bg-[#fbf9f6] px-5 py-3">{footer}</div>}
      </div>
    </div>,
    document.body,
  );
}
/** Confirmation for destructive actions. Always names the record. */
export function Confirm({ open, onClose, onConfirm, title, children, confirmLabel, danger = true }: { open: boolean; onClose: () => void; onConfirm: () => void; title: string; children: ReactNode; confirmLabel: string; danger?: boolean }) {
  return (
    <Dialog open={open} onClose={onClose} title={title} footer={<><Btn onClick={onClose} data-autofocus>Keep it</Btn><Btn kind={danger ? "danger" : "primary"} onClick={() => { onConfirm(); onClose(); }}>{confirmLabel}</Btn></>}>
      {children}
    </Dialog>
  );
}
export function DL({ rows }: { rows: [ReactNode, ReactNode][] }) {
  return (
    <dl className="m-0 grid grid-cols-[minmax(110px,auto)_1fr] gap-x-4 gap-y-2 text-[14px]">
      {rows.map(([k, v], i) => <div key={i} className="contents"><dt className="text-muted">{k}</dt><dd className="m-0 min-w-0 break-words text-deep">{v}</dd></div>)}
    </dl>
  );
}
export function Timeline({ items }: { items: { at: string; text: string; by?: string }[] }) {
  return (
    <ol className="m-0 list-none border-l-2 border-sand p-0 pl-4">
      {items.map((t, i) => (
        <li key={i} className="relative mb-3 last:mb-0">
          <span aria-hidden className="absolute -left-[21px] top-[6px] h-2.5 w-2.5 rounded-full border-2 border-white bg-leaf" />
          <p className="m-0 text-[14px] text-deep">{t.text}</p>
          <p className="m-0 text-[12px] text-muted">{fmtDateTime(t.at)}{t.by ? ` · ${t.by}` : ""}</p>
        </li>
      ))}
    </ol>
  );
}
