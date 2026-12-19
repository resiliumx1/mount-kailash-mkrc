/** Admin building blocks: fire-and-forest palette, quieter and denser than the public site. */
import { useEffect, useId, useMemo, useRef, useState, type ReactNode } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { toneFor, type Tone } from "@shared/admin/model";
import { IClose, IChevron, ILock } from "../lib/icons";

export { usd, xcd } from "@shared/admin/sample";
/** Every staff date and time is shown in Saint Lucia time (AST, UTC−4, no daylight saving). The header says so once. */
export const TZ = "America/St_Lucia";
/** A bare calendar date ("2027-01-04") is a day, not an instant: show it as written, whatever the zone. */
const zoneFor = (iso: string) => (/^\d{4}-\d{2}-\d{2}$/.test(iso) ? "UTC" : TZ);
export const fmtDate = (iso: string | null | undefined) => (iso ? new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: zoneFor(iso) }) : "—");
export const fmtShort = (iso: string) => new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "short", timeZone: zoneFor(iso) });
export const fmtDateTime = (iso: string) => new Date(iso).toLocaleString("en-GB", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit", timeZone: TZ });
/** YYYY-MM-DD of an instant in Saint Lucia, for putting bookings on the right calendar day. */
export const slDay = (iso: string) => new Date(iso).toLocaleDateString("en-CA", { timeZone: TZ });
export const plural = (n: number, one: string, many = one + "s") => `${n} ${n === 1 ? one : many}`;

/* ---------- page frame: the ONE h1 per page ---------- */
export function Page({ title, sub, actions, back, children }: { title: string; sub?: ReactNode; actions?: ReactNode; back?: { to: string; label: string }; children: ReactNode }) {
  useEffect(() => { document.title = `${title} · Mount Kailash staff`; }, [title]);
  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="flex min-w-0 flex-col gap-1.5">
          {back && <Link to={back.to} className="w-fit text-[14px] text-ash no-underline hover:text-flame">← {back.label}</Link>}
          <h1 className="m-0 text-[28px] font-light leading-tight tracking-[-0.01em] sm:text-[32px]">{title}</h1>
          {sub && <p className="m-0 max-w-3xl text-[15px] leading-relaxed text-ash">{sub}</p>}
        </div>
        {actions && <div className="flex flex-wrap items-center gap-2">{actions}</div>}
      </div>
      {children}
    </div>
  );
}

export function Card({ title, actions, children, className = "", pad = true }: { title?: ReactNode; actions?: ReactNode; children: ReactNode; className?: string; pad?: boolean }) {
  return (
    <section className={`min-w-0 rounded-2xl border border-line bg-moss ${className}`}>
      {(title || actions) && (
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line px-4 py-3 sm:px-5">
          {title && <h2 className="m-0 text-[17px] font-normal">{title}</h2>}
          {actions && <div className="flex flex-wrap items-center gap-2">{actions}</div>}
        </div>
      )}
      <div className={pad ? "p-4 sm:p-5" : ""}>{children}</div>
    </section>
  );
}

/* ---------- buttons ---------- */
type BV = "primary" | "secondary" | "danger" | "quiet";
const bcls = (v: BV, sm?: boolean) => {
  const base = `inline-flex items-center justify-center gap-1.5 whitespace-nowrap rounded-full font-medium no-underline transition-colors disabled:cursor-not-allowed disabled:opacity-50 ${sm ? "min-h-[34px] px-3 text-[13px]" : "min-h-[40px] px-4 text-[14px]"}`;
  return base + " " + (v === "primary" ? "btn-ember" : v === "danger" ? "border border-[#e2775c]/60 text-[#f0a08a] hover:bg-[#e2775c]/10" : v === "quiet" ? "text-ash hover:text-flame" : "border border-line2 text-cream hover:border-ember hover:text-flame");
};
export function Button({ v = "secondary", sm, children, onClick, type = "button", disabled, to, title, className = "", ariaLabel, target }: { v?: BV; sm?: boolean; children: ReactNode; onClick?: () => void; type?: "button" | "submit"; disabled?: boolean; to?: string; title?: string; className?: string; ariaLabel?: string; target?: string }) {
  if (to) return <Link to={to} className={`${bcls(v, sm)} ${className}`} title={title} aria-label={ariaLabel} target={target} rel={target ? "noreferrer" : undefined}>{children}</Link>;
  return <button type={type} onClick={onClick} disabled={disabled} title={title} aria-label={ariaLabel} className={`${bcls(v, sm)} ${className}`}>{children}</button>;
}

/* ---------- status chips ---------- */
const toneCls: Record<Tone, string> = {
  good: "border-leaf/60 bg-leaf/20 text-[#a9dcc6]",
  warn: "border-ember/45 bg-ember/10 text-flame",
  bad: "border-[#e2775c]/50 bg-[#e2775c]/15 text-[#f3a990]",
  info: "border-[#7f9fbf]/45 bg-[#7f9fbf]/10 text-[#bed3e8]",
  neutral: "border-line2 bg-night2 text-body",
};
export function Status({ children, tone, title }: { children: ReactNode; tone?: Tone; title?: string }) {
  const t = tone ?? toneFor(String(children));
  return <span title={title} className={`inline-flex w-fit items-center whitespace-nowrap rounded-full border px-2.5 py-0.5 text-[12.5px] leading-5 ${toneCls[t]}`}>{children}</span>;
}
export const SampleTag = ({ children = "sample values" }: { children?: ReactNode }) => (
  <span className="ml-1 inline-flex items-center rounded-full border border-dashed border-ember/50 px-1.5 text-[10.5px] font-normal uppercase tracking-[0.08em] text-flame">{children}</span>
);
export const NewTag = () => <span className="ml-1 inline-flex items-center rounded-full bg-ember/15 px-1.5 text-[10.5px] font-normal uppercase tracking-[0.08em] text-flame">new</span>;

export function Lock({ children }: { children: ReactNode }) {
  return <p className="m-0 flex items-start gap-2 rounded-xl border border-line bg-night2 px-3.5 py-2.5 text-[14px] text-ash"><ILock size={16} className="mt-0.5 shrink-0 text-ember" />{children}</p>;
}
export function Note({ children, tone = "info" }: { children: ReactNode; tone?: "info" | "warn" }) {
  return <p className={`m-0 rounded-xl border px-3.5 py-2.5 text-[14px] leading-relaxed ${tone === "warn" ? "border-ember/40 bg-char/60 text-flame" : "border-line bg-night2 text-body"}`}>{children}</p>;
}

/* ---------- KPI ---------- */
export function Kpi({ label, value, hint }: { label: string; value: ReactNode; hint?: ReactNode }) {
  return (
    <div className="flex min-w-0 flex-col gap-1 rounded-2xl border border-line bg-moss p-4">
      <span className="text-[13px] text-ash">{label}</span>
      <span className="text-[24px] font-light leading-tight text-cream">{value}</span>
      {hint && <span className="text-[12.5px] leading-snug text-stone">{hint}</span>}
    </div>
  );
}

/* ---------- form controls ---------- */
const inputCls = "w-full min-h-[40px] rounded-xl border border-line2 bg-night px-3 text-[14px] text-cream placeholder:text-[#7d776e] hover:border-[#545e55] focus:border-ember focus:outline-none focus:ring-2 focus:ring-ember/25";
export function Input({ label, hint, className = "", hideLabel, ...p }: { label: string; hint?: ReactNode; hideLabel?: boolean } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <label className={`flex min-w-0 flex-col gap-1.5 text-[13px] text-ash ${className}`}>
      <span className={hideLabel ? "sr-only" : ""}>{label}</span>
      <input {...p} className={inputCls} />
      {hint && <span className="text-[12.5px] text-stone">{hint}</span>}
    </label>
  );
}
export function Textarea({ label, hint, className = "", ...p }: { label: string; hint?: ReactNode } & React.TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return (
    <label className={`flex min-w-0 flex-col gap-1.5 text-[13px] text-ash ${className}`}>
      <span>{label}</span>
      <textarea {...p} className={`${inputCls} min-h-[90px] py-2 leading-relaxed`} />
      {hint && <span className="text-[12.5px] text-stone">{hint}</span>}
    </label>
  );
}
export function Select({ label, value, onChange, options, className = "", hideLabel }: { label: string; value: string; onChange: (v: string) => void; options: (string | [string, string])[]; className?: string; hideLabel?: boolean }) {
  return (
    <label className={`flex min-w-0 flex-col gap-1.5 text-[13px] text-ash ${className}`}>
      <span className={hideLabel ? "sr-only" : ""}>{label}</span>
      <span className="relative">
        <select value={value} onChange={(e) => onChange(e.target.value)} className={`${inputCls} appearance-none pr-9`}>
          {options.map((o) => { const [v, l] = Array.isArray(o) ? o : [o, o]; return <option key={v} value={v}>{l}</option>; })}
        </select>
        <IChevron size={16} className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-ember" />
      </span>
    </label>
  );
}
export function Toggle({ label, checked, onChange, hint }: { label: ReactNode; checked: boolean; onChange: (v: boolean) => void; hint?: ReactNode }) {
  return (
    <label className="relative inline-flex cursor-pointer items-start gap-2.5 text-[14px] text-body">
      <input type="checkbox" role="switch" className="peer sr-only" checked={checked} onChange={(e) => onChange(e.target.checked)} />
      <span aria-hidden="true" className={`relative mt-0.5 h-[22px] w-[38px] shrink-0 rounded-full border transition-colors peer-focus-visible:ring-2 peer-focus-visible:ring-flame ${checked ? "border-ember bg-ember" : "border-line2 bg-night"}`}>
        <span className={`absolute top-[2px] h-4 w-4 rounded-full transition-all ${checked ? "left-[18px] bg-coal" : "left-[2px] bg-ash"}`} />
      </span>
      <span className="flex flex-col">{label}{hint && <span className="text-[12.5px] text-stone">{hint}</span>}</span>
    </label>
  );
}
export function Check({ label, checked, onChange, hideLabel }: { label: string; checked: boolean; onChange: (v: boolean) => void; hideLabel?: boolean }) {
  return (
    <label className="inline-flex cursor-pointer items-center gap-2 text-[14px] text-body">
      <input type="checkbox" className="check !h-[18px] !w-[18px] !flex-[0_0_18px] !rounded-[5px]" checked={checked} onChange={(e) => onChange(e.target.checked)} />
      <span className={hideLabel ? "sr-only" : ""}>{label}</span>
    </label>
  );
}
/** A filter box for one table. The global search lives in the header. */
export function Filter({ value, onChange, placeholder, label = "Filter this list" }: { value: string; onChange: (v: string) => void; placeholder: string; label?: string }) {
  return <Input label={label} hideLabel type="search" value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder} className="w-full sm:w-[260px]" />;
}

/* ---------- tabs driven by the query string ---------- */
export function useQ(key: string, fallback: string) {
  const [sp, setSp] = useSearchParams();
  const v = sp.get(key) ?? fallback;
  const set = (next: string) => { const n = new URLSearchParams(sp); if (next === fallback) n.delete(key); else n.set(key, next); setSp(n, { replace: true }); };
  return [v, set] as const;
}
export function Tabs({ value, onChange, items, label }: { value: string; onChange: (v: string) => void; items: { id: string; label: string; count?: number }[]; label: string }) {
  return (
    <div role="tablist" aria-label={label} className="no-scrollbar relative -mx-1 flex min-w-0 max-w-full gap-1 overflow-x-auto px-1">
      {items.map((t) => {
        const on = t.id === value;
        return (
          <button key={t.id} role="tab" aria-selected={on} type="button" onClick={() => onChange(t.id)}
            className={`inline-flex min-h-[38px] shrink-0 items-center gap-2 whitespace-nowrap rounded-full border px-3.5 text-[14px] transition-colors ${on ? "border-ember bg-ember text-coal" : "border-line2 text-body hover:border-ember"}`}>
            {t.label}{t.count !== undefined && <span className={`rounded-full px-1.5 text-[12px] ${on ? "bg-coal/15" : "bg-night2 text-ash"}`}>{t.count}</span>}
          </button>
        );
      })}
    </div>
  );
}

/* ---------- tables ---------- */
export function TableWrap({ children, caption, empty }: { children: ReactNode; caption: string; empty?: ReactNode }) {
  return (
    <div className="relative min-w-0 overflow-hidden rounded-2xl border border-line bg-moss">
      <div className="relative overflow-x-auto" tabIndex={0} role="region" aria-label={caption}>
        <table className="w-full border-collapse text-left text-[14px]">
          <caption className="sr-only">{caption}</caption>
          {children}
        </table>
      </div>
      {empty}
    </div>
  );
}
export const Th = ({ children, className = "", right }: { children?: ReactNode; className?: string; right?: boolean }) => (
  <th scope="col" className={`whitespace-nowrap border-b border-line bg-night2 px-3 py-2.5 text-[12.5px] font-medium text-ash first:pl-4 last:pr-4 ${right ? "text-right" : ""} ${className}`}>{children}</th>
);
export const Td = ({ children, className = "", right }: { children?: ReactNode; className?: string; right?: boolean }) => (
  <td className={`border-t border-line px-3 py-3 align-middle first:pl-4 last:pr-4 ${right ? "text-right tabular-nums" : ""} ${className}`}>{children}</td>
);
export const Empty = ({ children }: { children: ReactNode }) => <p className="m-0 border-t border-line px-4 py-8 text-center text-[14px] text-ash">{children}</p>;

export type SortDir = "asc" | "desc";
export function useSort<T>(rows: T[], acc: Record<string, (r: T) => string | number>, initial: string, dir: SortDir = "asc") {
  const [key, setKey] = useState(initial);
  const [d, setD] = useState<SortDir>(dir);
  const sorted = useMemo(() => {
    const f = acc[key];
    if (!f) return rows;
    return [...rows].sort((a, b) => { const x = f(a), y = f(b); const c = typeof x === "number" && typeof y === "number" ? x - y : String(x).localeCompare(String(y)); return d === "asc" ? c : -c; });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [rows, key, d]);
  const SortTh = ({ k, children, right }: { k: string; children: ReactNode; right?: boolean }) => {
    const on = key === k;
    return (
      <th scope="col" aria-sort={on ? (d === "asc" ? "ascending" : "descending") : "none"} className={`whitespace-nowrap border-b border-line bg-night2 px-3 py-2.5 text-[12.5px] font-medium text-ash first:pl-4 last:pr-4 ${right ? "text-right" : ""}`}>
        <button type="button" onClick={() => { if (on) setD(d === "asc" ? "desc" : "asc"); else { setKey(k); setD("asc"); } }} className={`inline-flex items-center gap-1 hover:text-flame ${on ? "text-cream" : ""}`}>
          {children}<span aria-hidden="true" className="text-[10px]">{on ? (d === "asc" ? "▲" : "▼") : "↕"}</span>
        </button>
      </th>
    );
  };
  return { sorted, SortTh };
}

/* ---------- dialogs and side panels ---------- */
function useModal(open: boolean, onClose: () => void) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!open) return;
    const prev = document.activeElement as HTMLElement | null;
    const t = setTimeout(() => { (ref.current?.querySelector<HTMLElement>("[data-autofocus], input, select, textarea, button:not([data-close])") ?? ref.current)?.focus(); }, 20);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "Tab" && ref.current) {
        const f = [...ref.current.querySelectorAll<HTMLElement>("a[href], button:not([disabled]), input:not([disabled]), select, textarea, [tabindex]:not([tabindex='-1'])")];
        if (!f.length) return;
        if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
        else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
      }
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => { clearTimeout(t); document.removeEventListener("keydown", onKey); document.body.style.overflow = ""; prev?.focus?.(); };
  }, [open, onClose]);
  return ref;
}
export function Dialog({ open, onClose, title, children, footer, wide }: { open: boolean; onClose: () => void; title: string; children: ReactNode; footer?: ReactNode; wide?: boolean }) {
  const ref = useModal(open, onClose);
  const id = useId();
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-[70] grid place-items-center overflow-y-auto bg-black/60 p-3 no-print" onMouseDown={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <div ref={ref} role="dialog" aria-modal="true" aria-labelledby={id} tabIndex={-1} className={`fadein my-6 flex max-h-[calc(100vh-48px)] w-full flex-col rounded-2xl border border-line2 bg-moss shadow-[0_30px_80px_-30px_rgba(0,0,0,.95)] ${wide ? "max-w-3xl" : "max-w-lg"}`}>
        <div className="flex items-center justify-between gap-3 border-b border-line px-5 py-3.5">
          <h2 id={id} className="m-0 text-[18px] font-normal">{title}</h2>
          <button type="button" data-close onClick={onClose} aria-label="Close" className="grid h-9 w-9 place-items-center rounded-full text-ash hover:bg-hover hover:text-cream"><IClose size={18} /></button>
        </div>
        <div className="min-h-0 flex-1 overflow-y-auto px-5 py-4">{children}</div>
        {footer && <div className="flex flex-wrap justify-end gap-2 border-t border-line px-5 py-3">{footer}</div>}
      </div>
    </div>
  );
}
/** Destructive actions always come through here, and the message names the record. */
export function Confirm({ open, onClose, onConfirm, title, children, confirmLabel, danger = true, disabled }: { open: boolean; onClose: () => void; onConfirm: () => void; title: string; children: ReactNode; confirmLabel: string; danger?: boolean; disabled?: boolean }) {
  return (
    <Dialog open={open} onClose={onClose} title={title} footer={<><Button onClick={onClose}>Keep as it is</Button><Button v={danger ? "danger" : "primary"} disabled={disabled} onClick={() => { onConfirm(); onClose(); }}>{confirmLabel}</Button></>}>
      <div className="flex flex-col gap-3 text-[15px] leading-relaxed text-body">{children}</div>
    </Dialog>
  );
}
export function Panel({ open, onClose, title, children, footer }: { open: boolean; onClose: () => void; title: string; children: ReactNode; footer?: ReactNode }) {
  const ref = useModal(open, onClose);
  const id = useId();
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-[65] bg-black/55 no-print" onMouseDown={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <div ref={ref} role="dialog" aria-modal="true" aria-labelledby={id} tabIndex={-1} className="fadein absolute inset-y-0 right-0 flex w-full max-w-[560px] flex-col border-l border-line2 bg-moss">
        <div className="flex items-center justify-between gap-3 border-b border-line px-5 py-3.5">
          <h2 id={id} className="m-0 text-[19px] font-normal">{title}</h2>
          <button type="button" data-close onClick={onClose} aria-label="Close panel" className="grid h-9 w-9 place-items-center rounded-full text-ash hover:bg-hover hover:text-cream"><IClose size={18} /></button>
        </div>
        <div className="min-h-0 flex-1 overflow-y-auto px-5 py-4">{children}</div>
        {footer && <div className="flex flex-wrap justify-end gap-2 border-t border-line px-5 py-3">{footer}</div>}
      </div>
    </div>
  );
}

/* ---------- small pieces ---------- */
export function Timeline({ items }: { items: { at: string; text: string; by: string }[] }) {
  return (
    <ol className="m-0 flex list-none flex-col gap-0 p-0">
      {items.map((t, i) => (
        <li key={i} className="relative border-l border-line2 pb-4 pl-5 last:pb-0">
          <span aria-hidden="true" className="absolute -left-[5px] top-1.5 h-2.5 w-2.5 rounded-full bg-ember" />
          <p className="m-0 text-[14px] text-cream">{t.text}</p>
          <p className="m-0 text-[12.5px] text-stone">{fmtDateTime(t.at)}{t.by ? ` · ${t.by}` : ""}</p>
        </li>
      ))}
    </ol>
  );
}
export function Bar({ value, max, label }: { value: number; max: number; label: string }) {
  const pct = max ? Math.min(100, Math.round((value / max) * 100)) : 0;
  return (
    <span className="flex min-w-[90px] items-center gap-2" title={label}>
      <span className="relative h-1.5 flex-1 overflow-hidden rounded-full bg-line" role="img" aria-label={label}><span className="absolute inset-y-0 left-0 rounded-full bg-ember" style={{ width: `${pct}%` }} /></span>
      <span className="text-[12.5px] tabular-nums text-ash">{pct}%</span>
    </span>
  );
}
export const Dl = ({ rows }: { rows: [ReactNode, ReactNode][] }) => (
  <dl className="m-0 grid grid-cols-[minmax(110px,auto)_1fr] gap-x-4 gap-y-2 text-[14px]">
    {rows.map(([k, v], i) => <div key={i} className="contents"><dt className="text-ash">{k}</dt><dd className="m-0 min-w-0 break-words text-cream">{v}</dd></div>)}
  </dl>
);
export function Thumb({ src, alt }: { src?: string | null; alt: string }) {
  const [bad, setBad] = useState(false);
  return (
    <span className="grid h-10 w-10 shrink-0 place-items-center overflow-hidden rounded-lg bg-[#e9e1d6]">
      {src && !bad ? <img src={src} alt={alt} loading="lazy" decoding="async" width={40} height={40} onError={() => setBad(true)} className="h-full w-full object-cover" /> : <span className="text-[11px] text-coal">No image</span>}
    </span>
  );
}
