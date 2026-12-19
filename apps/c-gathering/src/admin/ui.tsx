import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { toneFor, type Tone } from "@shared/admin/model";
import { usd, xcd } from "@shared/admin/sample";
import { useAdmin } from "./store";

export const cx = (...a: (string | false | null | undefined)[]) => a.filter(Boolean).join(" ");
export { usd, xcd };
export const money = (n: number) => usd(n);
export const both = (n: number) => `${usd(n)} · ${xcd(n)}`;
/** Every admin date and time is shown in Saint Lucia time (UTC−4, no daylight saving). */
export const TZ = "America/St_Lucia";
/** YYYY-MM-DD of an instant, as the calendar day in Saint Lucia. */
export const stlDay = (iso: string | Date) => new Date(iso).toLocaleDateString("en-CA", { timeZone: TZ });
export const fdate = (iso: string | null | undefined, withTime = false) => {
  if (!iso) return "—";
  const d = new Date(iso.length === 10 ? iso + "T12:00:00Z" : iso);
  return d.toLocaleString("en-GB", { timeZone: TZ, day: "numeric", month: "short", year: "numeric", ...(withTime ? { hour: "2-digit", minute: "2-digit" } : {}) });
};
export const human = (s: string) => s.replace(/_/g, " ").replace(/^\w/, (c) => c.toUpperCase());

/* ---------- icons ---------- */
const P = (d: ReactNode, size = 18) => <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round">{d}</svg>;
export const Ico = {
  menu: () => P(<><path d="M4 7h16" /><path d="M4 12h16" /><path d="M4 17h16" /></>),
  close: () => P(<><path d="m6 6 12 12" /><path d="M18 6 6 18" /></>),
  search: () => P(<><circle cx="11" cy="11" r="6.5" /><path d="m20 20-4.2-4.2" /></>),
  arrow: () => P(<><path d="M5 12h14" /><path d="m13 6 6 6-6 6" /></>, 16),
  back: () => P(<><path d="M19 12H5" /><path d="m11 6-6 6 6 6" /></>, 16),
  sort: () => P(<><path d="m8 9 4-4 4 4" /><path d="m16 15-4 4-4-4" /></>, 14),
  up: () => P(<path d="m8 14 4-4 4 4" />, 14),
  down: () => P(<path d="m16 10-4 4-4-4" />, 14),
  check: () => P(<path d="m5 12.5 4.5 4.5L19 7.5" />, 16),
  print: () => P(<><path d="M7 9V4h10v5" /><rect x="4" y="9" width="16" height="8" rx="1.5" /><path d="M7 14h10v6H7z" /></>, 16),
  lock: () => P(<><rect x="5" y="11" width="14" height="9" rx="2" /><path d="M8 11V8a4 4 0 0 1 8 0v3" /></>, 16),
  ext: () => P(<><path d="M8 16 16 8" /><path d="M9 8h7v7" /></>, 14),
};

/* ---------- chips ---------- */
const toneCls: Record<Tone, string> = {
  good: "bg-[#e3efe6] text-[#24563b] ring-[#b9d6c3]",
  warn: "bg-[#f8ecd3] text-[#7a5415] ring-[#ecd29c]",
  bad: "bg-[#f7e1dc] text-[#8f2f22] ring-[#ebbdb3]",
  info: "bg-[#e1ebf0] text-[#28506a] ring-[#bdd2de]",
  neutral: "bg-[#ece7df] text-ink-soft ring-[#d9d1c4]",
};
export function Chip({ children, tone, status }: { children?: ReactNode; tone?: Tone; status?: string }) {
  const t = tone ?? toneFor(status ?? String(children ?? ""));
  return <span className={cx("inline-flex items-center whitespace-nowrap rounded-full px-2.5 py-0.5 text-[12.5px] font-medium ring-1 ring-inset", toneCls[t])}>{children ?? human(status ?? "")}</span>;
}

/* ---------- page head (the ONE h1) ---------- */
export function PageHead({ title, lede, actions, back }: { title: string; lede?: ReactNode; actions?: ReactNode; back?: { to: string; label: string } }) {
  useEffect(() => { document.title = `${title} · Admin · Mount Kailash`; }, [title]);
  return (
    <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
      <div className="min-w-0">
        {back && <Link to={back.to} className="mb-2 inline-flex items-center gap-1.5 text-[14px] text-ink-mute hover:text-green">{Ico.back()} {back.label}</Link>}
        <h1 className="display text-[34px] leading-[1.05] text-green sm:text-[40px]">{title}</h1>
        {lede && <p className="mt-1.5 max-w-[70ch] text-[15px] text-ink-mute">{lede}</p>}
      </div>
      {actions && <div className="flex flex-wrap gap-2">{actions}</div>}
    </div>
  );
}

/* ---------- buttons ---------- */
type BtnKind = "primary" | "quiet" | "danger" | "gold" | "plain";
export const btn = (k: BtnKind = "quiet", small = false) => cx(
  "inline-flex items-center justify-center gap-1.5 rounded-full font-medium transition-colors disabled:cursor-not-allowed disabled:opacity-45",
  small ? "min-h-[34px] px-3.5 text-[13.5px]" : "min-h-[40px] px-4.5 px-[18px] text-[14.5px]",
  k === "primary" && "bg-green text-cream hover:bg-green-soft",
  k === "gold" && "bg-gold text-ink hover:bg-gold-pale",
  k === "quiet" && "border border-green/20 bg-white/60 text-green hover:border-green/50 hover:bg-white",
  k === "danger" && "border border-[#c4594a]/40 bg-white/60 text-[#8f2f22] hover:bg-[#f7e1dc]",
  k === "plain" && "text-green underline-offset-4 hover:underline",
);
export function Btn({ kind = "quiet", small, className, ...p }: React.ButtonHTMLAttributes<HTMLButtonElement> & { kind?: BtnKind; small?: boolean }) {
  return <button type="button" {...p} className={cx(btn(kind, small), className)} />;
}

/* ---------- panels ---------- */
export function Panel({ title, children, actions, className, pad = true, id }: { title?: ReactNode; children: ReactNode; actions?: ReactNode; className?: string; pad?: boolean; id?: string }) {
  return (
    <section id={id} className={cx("rounded-xl border border-[#e2d9cb] bg-[#fdfbf8] shadow-[0_1px_0_rgba(25,51,37,.04)]", className)}>
      {(title || actions) && (
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#ebe3d6] px-4 py-3 sm:px-5">
          {title && <h2 className="text-[16px] font-medium text-green">{title}</h2>}
          {actions && <div className="flex flex-wrap gap-2">{actions}</div>}
        </div>
      )}
      <div className={pad ? "p-4 sm:p-5" : ""}>{children}</div>
    </section>
  );
}
export function Stat({ label, value, note, tone }: { label: string; value: ReactNode; note?: ReactNode; tone?: Tone }) {
  return (
    <div className="min-w-0 rounded-xl border border-[#e2d9cb] bg-[#fdfbf8] p-3.5 sm:p-4">
      <p className="text-[13px] text-ink-mute">{label}</p>
      <p className={cx("mt-1 break-words text-[clamp(18px,5vw,24px)] font-medium leading-tight tabular-nums sm:text-[24px]", tone === "bad" ? "text-[#8f2f22]" : tone === "warn" ? "text-[#7a5415]" : "text-green")}>{value}</p>
      {note && <p className="mt-1 text-[12.5px] leading-snug text-ink-mute">{note}</p>}
    </div>
  );
}
export function Note({ children, tone = "neutral" }: { children: ReactNode; tone?: Tone }) {
  return <p className={cx("rounded-lg px-3.5 py-2.5 text-[13.5px] leading-relaxed ring-1 ring-inset", toneCls[tone])}>{children}</p>;
}
export function Empty({ children }: { children: ReactNode }) {
  return <div className="px-4 py-10 text-center text-[14.5px] text-ink-mute">{children}</div>;
}
export function DL({ rows }: { rows: [string, ReactNode][] }) {
  return (
    <dl className="grid grid-cols-[minmax(110px,auto)_1fr] gap-x-4 gap-y-2 text-[14px]">
      {rows.map(([k, v]) => <div key={k} className="contents"><dt className="text-ink-mute">{k}</dt><dd className="min-w-0 break-words text-ink">{v}</dd></div>)}
    </dl>
  );
}

/* ---------- form controls ---------- */
export const inputCls = "min-h-[40px] w-full rounded-lg border border-green/20 bg-white px-3 text-[14.5px] text-ink placeholder:text-ink-mute/60 focus:border-green focus:outline-none";
export function Input({ label, hint, className, ...p }: React.InputHTMLAttributes<HTMLInputElement> & { label: string; hint?: string }) {
  const id = useId();
  return (
    <label htmlFor={id} className={cx("flex flex-col gap-1", className)}>
      <span className="text-[13px] font-medium text-ink-soft">{label}</span>
      <input id={id} {...p} className={inputCls} />
      {hint && <span className="text-[12.5px] text-ink-mute">{hint}</span>}
    </label>
  );
}
export function TextArea({ label, className, ...p }: React.TextareaHTMLAttributes<HTMLTextAreaElement> & { label: string }) {
  const id = useId();
  return (
    <label htmlFor={id} className={cx("flex flex-col gap-1", className)}>
      <span className="text-[13px] font-medium text-ink-soft">{label}</span>
      <textarea id={id} rows={3} {...p} className={cx(inputCls, "py-2")} />
    </label>
  );
}
export function Select({ label, options, className, hideLabel, ...p }: React.SelectHTMLAttributes<HTMLSelectElement> & { label: string; options: (string | [string, string])[]; hideLabel?: boolean }) {
  const id = useId();
  return (
    <label htmlFor={id} className={cx("flex flex-col gap-1", className)}>
      <span className={cx("text-[13px] font-medium text-ink-soft", hideLabel && "sr-only")}>{label}</span>
      <select id={id} {...p} className={cx(inputCls, "adm-select pr-8")}>
        {options.map((o) => { const [v, l] = Array.isArray(o) ? o : [o, o]; return <option key={v} value={v}>{l}</option>; })}
      </select>
    </label>
  );
}
export function Check({ label, checked, onChange, className }: { label: ReactNode; checked: boolean; onChange: (v: boolean) => void; className?: string }) {
  return (
    <label className={cx("inline-flex min-h-[36px] cursor-pointer items-center gap-2 text-[14px] text-ink", className)}>
      <input type="checkbox" className="adm-check" checked={checked} onChange={(e) => onChange(e.target.checked)} />
      <span>{label}</span>
    </label>
  );
}
/** Filter box for a single list. The global search lives in the header. */
export function FilterBox({ value, onChange, placeholder = "Filter this list" }: { value: string; onChange: (v: string) => void; placeholder?: string }) {
  const id = useId();
  return (
    <label htmlFor={id} className="relative flex min-w-[200px] flex-1 items-center sm:max-w-[340px]">
      <span className="sr-only">Filter this list</span>
      <span className="pointer-events-none absolute left-3 text-ink-mute">{Ico.search()}</span>
      <input id={id} type="search" value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder} className={cx(inputCls, "pl-9")} />
    </label>
  );
}
export function TestToggle() {
  const { showTest, setShowTest } = useAdmin();
  return <Check label="Show test records" checked={showTest} onChange={setShowTest} />;
}

/* ---------- tabs driven by the query string ---------- */
export function QueryTabs({ param, tabs, label }: { param: string; tabs: { value: string; label: string; count?: number }[]; label: string }) {
  const [sp, setSp] = useSearchParams();
  const cur = sp.get(param) ?? tabs[0].value;
  return (
    <div role="tablist" aria-label={label} className="no-scrollbar -mx-1 mb-4 flex gap-1 overflow-x-auto px-1">
      {tabs.map((t) => {
        const on = cur === t.value;
        return (
          <button key={t.value} role="tab" type="button" aria-selected={on}
            onClick={() => { const n = new URLSearchParams(sp); if (t.value === tabs[0].value) n.delete(param); else n.set(param, t.value); setSp(n, { replace: true }); }}
            className={cx("inline-flex min-h-[38px] shrink-0 items-center gap-2 rounded-full px-4 text-[14px] transition-colors", on ? "bg-green text-cream" : "text-ink-soft hover:bg-green/5 hover:text-green")}>
            {t.label}
            {t.count !== undefined && <span className={cx("rounded-full px-1.5 text-[12px] tabular-nums", on ? "bg-cream/15" : "bg-green/10")}>{t.count}</span>}
          </button>
        );
      })}
    </div>
  );
}
export function useQueryValue(param: string, fallback: string) {
  const [sp] = useSearchParams();
  return sp.get(param) ?? fallback;
}
export function LocalTabs<T extends string>({ value, onChange, tabs, label }: { value: T; onChange: (v: T) => void; tabs: { value: T; label: string; count?: number }[]; label: string }) {
  return (
    <div role="tablist" aria-label={label} className="no-scrollbar -mx-1 mb-4 flex gap-1 overflow-x-auto px-1">
      {tabs.map((t) => (
        <button key={t.value} role="tab" type="button" aria-selected={value === t.value} onClick={() => onChange(t.value)}
          className={cx("inline-flex min-h-[38px] shrink-0 items-center gap-2 rounded-full px-4 text-[14px] transition-colors", value === t.value ? "bg-green text-cream" : "text-ink-soft hover:bg-green/5 hover:text-green")}>
          {t.label}
          {t.count !== undefined && <span className={cx("rounded-full px-1.5 text-[12px] tabular-nums", value === t.value ? "bg-cream/15" : "bg-green/10")}>{t.count}</span>}
        </button>
      ))}
    </div>
  );
}

/* ---------- tables ---------- */
export type SortState = { key: string; dir: 1 | -1 };
export function useSort(initial: SortState) {
  const [sort, setSort] = useState(initial);
  const toggle = (key: string) => setSort((s) => (s.key === key ? { key, dir: (s.dir * -1) as 1 | -1 } : { key, dir: 1 }));
  return { sort, toggle };
}
export function sortBy<T>(xs: T[], sort: SortState, get: (x: T, key: string) => string | number | null | undefined) {
  return xs.slice().sort((a, b) => {
    const va = get(a, sort.key), vb = get(b, sort.key);
    if (va == null && vb == null) return 0;
    if (va == null) return 1;
    if (vb == null) return -1;
    return (typeof va === "number" && typeof vb === "number" ? va - vb : String(va).localeCompare(String(vb))) * sort.dir;
  });
}
export function Th({ children, k, sort, onSort, className, right }: { children: ReactNode; k?: string; sort?: SortState; onSort?: (k: string) => void; className?: string; right?: boolean }) {
  const active = k && sort?.key === k;
  return (
    <th scope="col" aria-sort={active ? (sort!.dir === 1 ? "ascending" : "descending") : undefined}
      className={cx("whitespace-nowrap border-b border-[#e2d9cb] bg-[#f6f1e9] px-3 py-2.5 text-[12.5px] font-medium uppercase tracking-[0.06em] text-ink-mute first:pl-4 last:pr-4", right && "text-right", className)}>
      {k && onSort ? (
        <button type="button" onClick={() => onSort(k)} className={cx("inline-flex items-center gap-1 uppercase hover:text-green", active && "text-green")}>
          {children}{active ? (sort!.dir === 1 ? Ico.up() : Ico.down()) : <span className="opacity-40">{Ico.sort()}</span>}
        </button>
      ) : children}
    </th>
  );
}
export function Table({ children, label, minWidth = 760 }: { children: ReactNode; label: string; minWidth?: number }) {
  return (
    <div className="adm-scroll relative overflow-x-auto" role="region" aria-label={label} tabIndex={0}>
      <table className="w-full border-collapse text-left text-[14px]" style={{ minWidth }}>{children}</table>
    </div>
  );
}
export const td = "border-b border-[#efe8dc] px-3 py-3 align-middle first:pl-4 last:pr-4";
export const tr = "transition-colors hover:bg-[#f8f3ea]";

/* ---------- dialogs ---------- */
export function Dialog({ open, onClose, title, children, footer, wide }: { open: boolean; onClose: () => void; title: string; children: ReactNode; footer?: ReactNode; wide?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const id = useId();
  useEffect(() => {
    if (!open) return;
    const prev = document.activeElement as HTMLElement | null;
    const el = ref.current;
    const f = el?.querySelector<HTMLElement>("input,select,textarea,button:not([data-close])") ?? el;
    f?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "Tab" && el) {
        const items = [...el.querySelectorAll<HTMLElement>("a,button,input,select,textarea,[tabindex]:not([tabindex='-1'])")].filter((x) => !x.hasAttribute("disabled"));
        if (!items.length) return;
        const first = items[0], last = items[items.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    };
    document.addEventListener("keydown", onKey);
    return () => { document.removeEventListener("keydown", onKey); prev?.focus?.(); };
  }, [open, onClose]);
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-[80] flex items-end justify-center bg-green-night/55 p-0 sm:items-center sm:p-6" onMouseDown={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <div ref={ref} role="dialog" aria-modal="true" aria-labelledby={id} tabIndex={-1}
        className={cx("on-cream adm max-h-[92vh] w-full overflow-y-auto rounded-t-2xl bg-[#fdfbf8] text-ink shadow-2xl sm:rounded-2xl", wide ? "sm:max-w-[760px]" : "sm:max-w-[520px]")}>
        <div className="sticky top-0 z-10 flex items-center justify-between gap-3 border-b border-[#ebe3d6] bg-[#fdfbf8] px-5 py-4">
          <h2 id={id} className="display text-[24px] leading-tight text-green">{title}</h2>
          <button type="button" data-close onClick={onClose} aria-label="Close" className="grid h-9 w-9 place-items-center rounded-full text-ink-mute hover:bg-green/5 hover:text-green">{Ico.close()}</button>
        </div>
        <div className="space-y-4 px-5 py-4">{children}</div>
        {footer && <div className="sticky bottom-0 flex flex-wrap justify-end gap-2 border-t border-[#ebe3d6] bg-[#fdfbf8] px-5 py-3">{footer}</div>}
      </div>
    </div>
  );
}

/** Confirmation that names the record. */
export function Confirm({ open, onClose, onConfirm, title, body, confirmLabel, danger = true, children }: { open: boolean; onClose: () => void; onConfirm: () => void; title: string; body: ReactNode; confirmLabel: string; danger?: boolean; children?: ReactNode }) {
  return (
    <Dialog open={open} onClose={onClose} title={title}
      footer={<><Btn onClick={onClose}>Keep it</Btn><Btn kind={danger ? "danger" : "primary"} onClick={() => { onConfirm(); onClose(); }}>{confirmLabel}</Btn></>}>
      <div className="text-[15px] leading-relaxed text-ink-soft">{body}</div>
      {children}
    </Dialog>
  );
}

/** Small hook for "which record is the dialog about". */
export function useTarget<T>() {
  const [t, setT] = useState<T | null>(null);
  return { t, open: (x: T) => setT(x), close: () => setT(null), isOpen: t !== null };
}

export function Toasts() {
  const { toasts, dismiss } = useAdmin();
  return (
    <div aria-live="polite" className="pointer-events-none fixed bottom-4 right-4 z-[90] flex w-[min(380px,calc(100vw-32px))] flex-col gap-2">
      {toasts.map((t) => (
        <div key={t.id} role="status" className="pointer-events-auto flex items-start gap-3 rounded-xl bg-green px-4 py-3 text-cream shadow-xl">
          <span className="mt-0.5 text-gold">{Ico.check()}</span>
          <div className="min-w-0 flex-1">
            <p className="text-[14px] font-medium">{t.text}</p>
            {t.detail && <p className="mt-0.5 text-[13px] text-mist/85">{t.detail}</p>}
          </div>
          <button type="button" onClick={() => dismiss(t.id)} aria-label="Dismiss" className="text-mist/80 hover:text-gold">{Ico.close()}</button>
        </div>
      ))}
    </div>
  );
}

export function Bar({ value, max, tone = "good" }: { value: number; max: number; tone?: Tone }) {
  const pct = max ? Math.min(100, Math.round((value / max) * 100)) : 0;
  return (
    <div className="h-2 w-full overflow-hidden rounded-full bg-[#ebe3d6]" aria-hidden="true">
      <div className={cx("h-full rounded-full", tone === "bad" ? "bg-[#c4594a]" : tone === "warn" ? "bg-gold-deep" : "bg-green-leaf")} style={{ width: `${pct}%` }} />
    </div>
  );
}
