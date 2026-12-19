import { useEffect, useId, useMemo, useRef, useState, type ReactNode, type InputHTMLAttributes, type SelectHTMLAttributes, type TextareaHTMLAttributes } from "react";
import { createPortal } from "react-dom";
import { Link, useSearchParams } from "react-router-dom";
import { toneFor, type Tone } from "@shared/admin/model";
import { usd, xcd } from "@shared/admin/sample";
import { Icon } from "@/components/ui";
import { useAdmin } from "./store";

/* ---------- formatting ---------- */
/** Every date and time in the admin is shown in Saint Lucia time (the header says so once). */
export const TZ = "America/St_Lucia";
export const fmtDate = (iso: string | null | undefined, withTime = false) => {
  if (!iso) return "–";
  // Date-only values (YYYY-MM-DD) are anchored at midday UTC so they never slip a day in St Lucia (UTC-4).
  const d = new Date(iso.length === 10 ? iso + "T12:00:00Z" : iso);
  return d.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: TZ, ...(withTime ? { hour: "2-digit", minute: "2-digit" } : {}) });
};
export const fmtTime = (iso: string) => new Date(iso).toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: TZ });
/** YYYY-MM-DD of an instant, as the calendar day in Saint Lucia. */
export const lcDay = (iso: string | Date) => new Date(iso).toLocaleDateString("en-CA", { timeZone: TZ });
export const plural = (n: number, one: string, many = one + "s") => `${n} ${n === 1 ? one : many}`;
export { usd, xcd };

/** Both currencies, always two decimals. */
export function Money({ v, both = false, className = "" }: { v: number; both?: boolean; className?: string }) {
  return (
    <span className={`whitespace-nowrap font-mono tabular-nums ${className}`}>
      {usd(v)}{both && <span className="block text-[11.5px] text-ink-mute">{xcd(v)}</span>}
    </span>
  );
}

/* ---------- status chip (specimen label) ---------- */
const TONES: Record<Tone, string> = {
  good: "border-moss/50 bg-moss/10 text-moss",
  warn: "border-[#9a8a12]/50 bg-sulfur-soft/60 text-[#5c5208]",
  bad: "border-seal/50 bg-seal/10 text-seal",
  info: "border-canopy/40 bg-canopy/[.06] text-canopy",
  neutral: "border-ink/25 bg-ink/[.04] text-ink-soft",
};
export function Chip({ children, tone, status }: { children: ReactNode; tone?: Tone; status?: string }) {
  const t = tone ?? toneFor(status ?? String(children));
  return <span className={`inline-flex items-center whitespace-nowrap rounded-tag border px-1.5 py-[3px] font-mono text-[11px] font-medium uppercase leading-none tracking-[.05em] ${TONES[t]}`}>{children}</span>;
}

/* ---------- page head: the only h1 on every page ---------- */
export function PageHead({ code, group, title, intro, actions }: { code?: string; group?: string; title: string; intro?: ReactNode; actions?: ReactNode }) {
  return (
    <header className="mb-6 flex flex-col gap-4 border-b border-ink/20 pb-5 md:flex-row md:items-end md:justify-between">
      <div className="min-w-0">
        {(code || group) && <p className="tag-mono mb-1.5 text-moss">{code && <span className="mr-2 rounded-tag border border-moss/40 px-1.5 py-0.5">{code}</span>}{group}</p>}
        <h1 className="font-display text-[30px] leading-[1.05] tracking-[-0.01em] sm:text-[34px]">{title}</h1>
        {intro && <p className="mt-2 max-w-[70ch] text-[15px] leading-[1.55] text-ink-soft">{intro}</p>}
      </div>
      {actions && <div className="flex flex-wrap items-center gap-2">{actions}</div>}
    </header>
  );
}

export function Section({ title, children, aside, className = "", id }: { title: ReactNode; children: ReactNode; aside?: ReactNode; className?: string; id?: string }) {
  return (
    <section className={`mb-8 min-w-0 ${className}`} aria-labelledby={id}>
      <div className="mb-3 flex flex-wrap items-baseline justify-between gap-2">
        <h2 id={id} className="font-display text-[22px] leading-tight">{title}</h2>
        {aside}
      </div>
      {children}
    </section>
  );
}

export function Card({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`rounded-tag border border-ink/20 bg-card ${className}`}>{children}</div>;
}

export function Stat({ label, value, note, tone }: { label: string; value: ReactNode; note?: ReactNode; tone?: Tone }) {
  return (
    <Card className="p-4">
      <p className="tag-mono text-ink-soft">{label}</p>
      <p className={`mt-1.5 break-words font-display text-[clamp(22px,6vw,28px)] leading-none tabular-nums ${tone === "bad" ? "text-seal" : tone === "good" ? "text-moss" : ""}`}>{value}</p>
      {note && <p className="mt-2 text-[13px] leading-snug text-ink-soft">{note}</p>}
    </Card>
  );
}

export function Notice({ children, tone = "info", icon }: { children: ReactNode; tone?: "info" | "warn" | "lock"; icon?: ReactNode }) {
  const cls = tone === "warn" ? "border-[#9a8a12]/50 bg-sulfur-soft/40" : tone === "lock" ? "border-ink/30 bg-ink/[.04]" : "border-moss/30 bg-moss/[.06]";
  return (
    <div className={`flex items-start gap-2.5 rounded-tag border px-3.5 py-2.5 text-[14px] leading-[1.5] ${cls}`}>
      {icon ?? (tone === "lock" ? <Icon.lock className="mt-0.5 h-4 w-4 shrink-0" /> : <span aria-hidden className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-current" />)}
      <div>{children}</div>
    </div>
  );
}

/* ---------- buttons ---------- */
type BtnKind = "primary" | "line" | "ghost" | "danger" | "accent";
const BTN: Record<BtnKind, string> = {
  primary: "bg-canopy text-paper hover:bg-moss",
  accent: "bg-sulfur text-ink hover:bg-[#d8c73a]",
  line: "border border-ink/50 bg-card text-ink hover:border-ink hover:bg-ink/[.05]",
  ghost: "text-ink hover:bg-ink/[.07]",
  danger: "bg-seal text-paper hover:bg-[#8e1f24]",
};
export const btn = (k: BtnKind = "line", small = false) =>
  `inline-flex items-center justify-center gap-1.5 rounded-tag font-medium transition-colors disabled:cursor-not-allowed disabled:opacity-45 ${small ? "min-h-[34px] px-2.5 text-[13.5px]" : "min-h-[40px] px-3.5 text-[14.5px]"} ${BTN[k]}`;
export function Btn({ kind = "line", small, className = "", ...p }: { kind?: BtnKind; small?: boolean } & React.ButtonHTMLAttributes<HTMLButtonElement>) {
  return <button type="button" {...p} className={`${btn(kind, small)} ${className}`} />;
}

/* ---------- form fields: always a visible label ---------- */
export function Field({ label, hint, children, className = "" }: { label: string; hint?: ReactNode; children: (id: string) => ReactNode; className?: string }) {
  const id = useId();
  return (
    <div className={`flex min-w-0 flex-col gap-1.5 ${className}`}>
      <label htmlFor={id} className="font-mono text-[11.5px] uppercase tracking-[.07em] text-ink-soft">{label}</label>
      {children(id)}
      {hint && <p className="text-[12.5px] leading-snug text-ink-mute">{hint}</p>}
    </div>
  );
}
export const inputCls = "min-h-[40px] w-full min-w-0 rounded-tag border border-ink/35 bg-paper px-3 text-[14.5px] text-ink placeholder:text-ink-mute/70 focus:border-ink focus:outline-none focus:ring-2 focus:ring-sulfur";
export function Input({ label, hint, className = "", ...p }: { label: string; hint?: ReactNode } & InputHTMLAttributes<HTMLInputElement>) {
  return <Field label={label} hint={hint} className={className}>{(id) => <input id={id} {...p} className={inputCls} />}</Field>;
}
export function TextArea({ label, hint, className = "", ...p }: { label: string; hint?: ReactNode } & TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return <Field label={label} hint={hint} className={className}>{(id) => <textarea id={id} rows={3} {...p} className={`${inputCls} py-2`} />}</Field>;
}
export function Select({ label, options, className = "", ...p }: { label: string; options: (string | [string, string])[] } & SelectHTMLAttributes<HTMLSelectElement>) {
  return (
    <Field label={label} className={className}>
      {(id) => (
        <select id={id} {...p} className={`${inputCls} pr-8`}>
          {options.map((o) => { const [v, l] = Array.isArray(o) ? o : [o, o]; return <option key={v} value={v}>{l}</option>; })}
        </select>
      )}
    </Field>
  );
}
export function Toggle({ label, checked, onChange, hint }: { label: string; checked: boolean; onChange: (b: boolean) => void; hint?: string }) {
  return (
    <label className="inline-flex min-h-[36px] cursor-pointer items-center gap-2.5 text-[14.5px]">
      <input type="checkbox" checked={checked} onChange={(e) => onChange(e.target.checked)} className="peer sr-only" />
      <span aria-hidden className="relative h-[22px] w-[38px] shrink-0 rounded-full border border-ink/50 bg-paper transition-colors after:absolute after:left-[2px] after:top-[2px] after:h-4 after:w-4 after:rounded-full after:bg-ink/60 after:transition-transform peer-checked:border-canopy peer-checked:bg-canopy peer-checked:after:translate-x-4 peer-checked:after:bg-sulfur peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-seal" />
      <span>{label}{hint && <span className="block text-[12.5px] text-ink-mute">{hint}</span>}</span>
    </label>
  );
}
export function TestToggle() {
  const { showTest, setShowTest } = useAdmin();
  return <Toggle label="Show test records" checked={showTest} onChange={setShowTest} />;
}

/* ---------- views / tabs driven by the query string ---------- */
export function useParam(name: string, fallback = ""): [string, (v: string) => void] {
  const [sp, setSp] = useSearchParams();
  const v = sp.get(name) ?? fallback;
  return [v, (nv: string) => { const n = new URLSearchParams(sp); if (!nv || nv === fallback) n.delete(name); else n.set(name, nv); setSp(n, { replace: true }); }];
}
export function ViewTabs({ name, items, fallback, label }: { name: string; items: { v: string; label: string; count?: number }[]; fallback: string; label: string }) {
  const [sp] = useSearchParams();
  const cur = sp.get(name) ?? fallback;
  return (
    <nav aria-label={label} className="relative -mx-1 mb-4 overflow-x-auto px-1 no-bar">
      <ul className="flex min-w-max gap-1 border-b border-ink/20">
        {items.map((it) => {
          const n = new URLSearchParams(sp);
          if (it.v === fallback) n.delete(name); else n.set(name, it.v);
          const qs = n.toString();
          const active = cur === it.v;
          return (
            <li key={it.v}>
              <Link to={{ search: qs ? `?${qs}` : "" }} replace aria-current={active ? "page" : undefined}
                className={`relative inline-flex min-h-[42px] items-center gap-1.5 px-3 text-[14.5px] ${active ? "font-medium text-ink after:absolute after:inset-x-2 after:-bottom-px after:h-[3px] after:bg-sulfur" : "text-ink-soft hover:text-ink"}`}>
                {it.label}
                {it.count !== undefined && <span className={`rounded-full px-1.5 font-mono text-[11px] ${active ? "bg-canopy text-paper" : "bg-ink/10"}`}>{it.count}</span>}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

export function Toolbar({ children }: { children: ReactNode }) {
  return <div className="mb-4 flex flex-wrap items-end gap-3">{children}</div>;
}
export function FilterInput({ value, onChange, label = "Filter this list", placeholder }: { value: string; onChange: (v: string) => void; label?: string; placeholder?: string }) {
  return <Input label={label} value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder} className="w-full sm:w-[260px]" type="text" />;
}

/* ---------- data table ---------- */
/** First column stays put while a wide table scrolls sideways (phones, narrow windows). */
const STICKY = "sticky left-0 z-[1] shadow-[1px_0_0_rgba(29,42,34,.12)] lg:static lg:shadow-none";
export type Col<T> = { key: string; label: ReactNode; cell: (r: T) => ReactNode; sort?: (r: T) => string | number; right?: boolean; className?: string; srLabel?: string };
export function DataTable<T>({ rows, cols, rowKey, caption, empty = "Nothing matches these filters.", select, initialSort, rowClass, pageSize }: {
  rows: T[]; cols: Col<T>[]; rowKey: (r: T) => string; caption: string; empty?: ReactNode;
  select?: { selected: Set<string>; set: (s: Set<string>) => void; label: (r: T) => string };
  initialSort?: { key: string; dir: 1 | -1 }; rowClass?: (r: T) => string; pageSize?: number;
}) {
  const [sort, setSort] = useState(initialSort ?? null);
  const [page, setPage] = useState(0);
  const sorted = useMemo(() => {
    if (!sort) return rows;
    const c = cols.find((x) => x.key === sort.key);
    if (!c?.sort) return rows;
    return rows.slice().sort((a, b) => { const x = c.sort!(a), y = c.sort!(b); return (x < y ? -1 : x > y ? 1 : 0) * sort.dir; });
  }, [rows, cols, sort]);
  useEffect(() => setPage(0), [rows.length]);
  const pages = pageSize ? Math.max(1, Math.ceil(sorted.length / pageSize)) : 1;
  const shown = pageSize ? sorted.slice(page * pageSize, page * pageSize + pageSize) : sorted;
  const allIds = shown.map(rowKey);
  const allOn = select && allIds.length > 0 && allIds.every((id) => select.selected.has(id));
  return (
    <div className="rounded-tag border border-ink/25 bg-card">
      <div className="relative overflow-x-auto" tabIndex={0} role="region" aria-label={`${caption} (scrolls sideways)`}>
        <table className="w-full min-w-max border-collapse text-[14.5px]">
          <caption className="sr-only">{caption}</caption>
          <thead>
            <tr className="border-b border-ink/30 bg-paper">
              {select && (
                <th scope="col" className="w-10 px-3 py-2.5 text-left">
                  <input type="checkbox" aria-label="Select all rows shown" checked={Boolean(allOn)} onChange={(e) => { const n = new Set(select.selected); allIds.forEach((id) => (e.target.checked ? n.add(id) : n.delete(id))); select.set(n); }} className="h-4 w-4 accent-canopy" />
                </th>
              )}
              {cols.map((c) => {
                const active = sort?.key === c.key;
                return (
                  <th key={c.key} scope="col" aria-sort={active ? (sort!.dir === 1 ? "ascending" : "descending") : undefined}
                    className={`whitespace-nowrap px-2.5 py-2.5 font-mono text-[11px] font-medium uppercase tracking-[.07em] text-ink-soft ${c.right ? "text-right" : "text-left"} ${!select && c.key === cols[0].key ? STICKY + " bg-paper" : ""}`}>
                    {c.sort ? (
                      <button type="button" onClick={() => setSort({ key: c.key, dir: active && sort!.dir === 1 ? -1 : 1 })} className={`inline-flex items-center gap-1 uppercase hover:text-ink ${active ? "text-ink" : ""}`}>
                        {c.label}<span aria-hidden className="text-[10px]">{active ? (sort!.dir === 1 ? "▲" : "▼") : "↕"}</span>
                      </button>
                    ) : c.srLabel ? <span className="sr-only">{c.srLabel}</span> : c.label}
                  </th>
                );
              })}
            </tr>
          </thead>
          <tbody>
            {shown.length === 0 && <tr><td colSpan={cols.length + (select ? 1 : 0)} className="px-4 py-10 text-center text-ink-soft">{empty}</td></tr>}
            {shown.map((r) => {
              const id = rowKey(r);
              return (
                <tr key={id} className={`border-b border-ink/10 last:border-0 hover:bg-paper/80 ${select?.selected.has(id) ? "bg-sulfur-soft/25" : ""} ${rowClass?.(r) ?? ""}`}>
                  {select && (
                    <td className="px-3 py-2.5"><input type="checkbox" aria-label={`Select ${select.label(r)}`} checked={select.selected.has(id)} onChange={(e) => { const n = new Set(select.selected); e.target.checked ? n.add(id) : n.delete(id); select.set(n); }} className="h-4 w-4 accent-canopy" /></td>
                  )}
                  {cols.map((c, ci) => <td key={c.key} className={`h-[52px] whitespace-nowrap px-2.5 py-2 align-middle ${c.right ? "text-right" : ""} ${!select && ci === 0 ? STICKY + " bg-card" : ""} ${c.className ?? ""}`}>{c.cell(r)}</td>)}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      {pageSize && pages > 1 && (
        <div className="flex items-center justify-between gap-3 border-t border-ink/15 px-3 py-2 text-[13.5px]">
          <span className="font-mono text-ink-soft">{page * pageSize + 1}–{Math.min(sorted.length, (page + 1) * pageSize)} of {sorted.length}</span>
          <span className="flex gap-1">
            <Btn small disabled={page === 0} onClick={() => setPage(page - 1)}>Previous</Btn>
            <Btn small disabled={page >= pages - 1} onClick={() => setPage(page + 1)}>Next</Btn>
          </span>
        </div>
      )}
    </div>
  );
}
export const RowLink = ({ to, children, sub }: { to: string; children: ReactNode; sub?: ReactNode }) => (
  <span className="block"><Link to={to} className="font-medium underline decoration-ink/30 underline-offset-[3px] hover:decoration-ink">{children}</Link>{sub && <span className="block font-mono text-[11.5px] text-ink-mute">{sub}</span>}</span>
);

/* ---------- dialog, confirm ---------- */
const stack: object[] = [];
export function Dialog({ title, onClose, children, footer, wide = false, side = false }: { title: string; onClose: () => void; children: ReactNode; footer?: ReactNode; wide?: boolean; side?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const tid = useId();
  const closeRef = useRef(onClose);
  closeRef.current = onClose;
  useEffect(() => {
    const prev = document.activeElement as HTMLElement | null;
    const el = ref.current!;
    const me = {}; stack.push(me);
    (el.querySelector<HTMLElement>("input,select,textarea,button:not([data-close])") ?? el).focus();
    const k = (e: KeyboardEvent) => {
      if (stack[stack.length - 1] !== me) return;
      if (e.key === "Escape") { e.stopPropagation(); closeRef.current(); }
      if (e.key === "Tab") {
        const f = Array.from(el.querySelectorAll<HTMLElement>("a[href],button:not([disabled]),input,select,textarea,[tabindex]:not([tabindex='-1'])"));
        if (!f.length) return;
        if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
        else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
      }
    };
    document.addEventListener("keydown", k);
    const ov = document.body.style.overflow; document.body.style.overflow = "hidden";
    return () => { stack.splice(stack.indexOf(me), 1); document.removeEventListener("keydown", k); document.body.style.overflow = ov; prev?.focus?.(); };
  }, []);
  return createPortal(
    <div className={`fixed inset-0 z-[120] flex bg-ink/45 ${side ? "justify-end" : "items-end justify-center sm:items-center sm:p-6"}`} onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div ref={ref} role="dialog" aria-modal="true" aria-labelledby={tid} tabIndex={-1}
        className={`flex max-h-[100dvh] w-full flex-col bg-ash shadow-2xl outline-none ${side ? "h-full max-w-[560px] border-l border-ink" : `max-h-[92dvh] rounded-t-tag border border-ink sm:rounded-tag ${wide ? "sm:max-w-[760px]" : "sm:max-w-[520px]"}`}`}>
        <div className="flex items-start justify-between gap-3 border-b border-ink/20 px-5 py-4">
          <h2 id={tid} className="font-display text-[22px] leading-tight">{title}</h2>
          <button type="button" data-close onClick={onClose} className="grid h-9 w-9 shrink-0 place-items-center rounded-full hover:bg-ink/10" aria-label="Close"><Icon.close className="h-5 w-5" /></button>
        </div>
        <div className="flex-1 overflow-y-auto px-5 py-4">{children}</div>
        {footer && <div className="flex flex-wrap justify-end gap-2 border-t border-ink/20 bg-paper px-5 py-3">{footer}</div>}
      </div>
    </div>,
    document.body,
  );
}

/** Destructive confirmation that names the record. */
export function Confirm({ title, record, children, action, onConfirm, onClose, danger = true, needReason }: {
  title: string; record: string; children?: ReactNode; action: string; onConfirm: (reason: string) => void; onClose: () => void; danger?: boolean; needReason?: string;
}) {
  const [reason, setReason] = useState("");
  const blocked = Boolean(needReason) && reason.trim().length < 3;
  return (
    <Dialog title={title} onClose={onClose} footer={<>
      <Btn onClick={onClose}>Keep it</Btn>
      <Btn kind={danger ? "danger" : "primary"} disabled={blocked} onClick={() => { onConfirm(reason.trim()); onClose(); }}>{action}</Btn>
    </>}>
      <p className="mb-3 rounded-tag border border-ink/25 bg-card px-3 py-2 font-mono text-[13.5px]">{record}</p>
      {children && <div className="text-[14.5px] leading-[1.55] text-ink-soft">{children}</div>}
      {needReason && <TextArea label={needReason} value={reason} onChange={(e) => setReason(e.target.value)} className="mt-4" hint="At least 3 characters. Saved to the activity log." />}
    </Dialog>
  );
}

export function useDialog<T = true>() {
  const [v, setV] = useState<T | null>(null);
  return { value: v, open: (x: T) => setV(x), close: () => setV(null) };
}

/* ---------- small bits ---------- */
export function Bar({ value, max, tone = "moss", label }: { value: number; max: number; tone?: "moss" | "sulfur" | "seal"; label: string }) {
  const pct = max ? Math.min(100, Math.round((value / max) * 100)) : 0;
  const c = tone === "moss" ? "bg-moss" : tone === "seal" ? "bg-seal" : "bg-sulfur";
  return (
    <span className="inline-flex items-center gap-2" role="img" aria-label={label}>
      <span className="relative h-2 w-24 overflow-hidden rounded-full bg-ink/10"><span className={`absolute inset-y-0 left-0 ${c}`} style={{ width: `${pct}%` }} /></span>
      <span className="font-mono text-[12px] text-ink-soft">{pct}%</span>
    </span>
  );
}
export const Dl = ({ items, cols = 2 }: { items: [string, ReactNode][]; cols?: 1 | 2 | 3 }) => (
  <dl className={`grid gap-x-6 gap-y-3 ${cols === 1 ? "" : cols === 2 ? "sm:grid-cols-2" : "sm:grid-cols-3"}`}>
    {items.map(([k, v]) => <div key={k} className="min-w-0"><dt className="font-mono text-[11px] uppercase tracking-[.07em] text-ink-mute">{k}</dt><dd className="mt-0.5 break-words text-[14.5px]">{v}</dd></div>)}
  </dl>
);
export const New = () => <sup className="ml-1 rounded-[2px] bg-sulfur px-1 py-px font-mono text-[9.5px] font-semibold not-italic tracking-[.05em] text-ink">NEW</sup>;
