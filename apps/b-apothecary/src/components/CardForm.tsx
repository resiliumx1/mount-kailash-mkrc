import { useState } from "react";
import { Field } from "./bits";
import { Icon } from "./Icon";

const luhn = (n: string) => { let s = 0, alt = false; for (let i = n.length - 1; i >= 0; i--) { let d = +n[i]; if (alt) { d *= 2; if (d > 9) d -= 9; } s += d; alt = !alt; } return n.length >= 13 && s % 10 === 0; };

/** Card fields with client-side checks. Preview builds never tokenise or charge: onValid just moves the UI on. */
export function CardForm({ label, disabled, onValid, holder = "", tint = "#fff", ink = "#193325" }: { label: string; disabled?: boolean; onValid: () => void; holder?: string; tint?: string; ink?: string }) {
  const [c, setC] = useState({ holder, number: "", exp: "", cvv: "", zip: "" });
  const [touched, setTouched] = useState(false);
  const [busy, setBusy] = useState(false);
  const e: Record<string, string> = {};
  if (!c.holder.trim()) e.holder = "Cardholder name is required.";
  if (!luhn(c.number.replace(/\D/g, ""))) e.number = "Enter a valid card number.";
  const m = c.exp.match(/^(\d{2})\/(\d{2})$/);
  if (!m || +m[1] < 1 || +m[1] > 12) e.exp = "Enter expiry as MM/YY.";
  else if (new Date(2000 + +m[2], +m[1]) < new Date()) e.exp = "This card is expired.";
  if (!/^\d{3,4}$/.test(c.cvv)) e.cvv = "Enter the 3 or 4 digit CVV.";
  if (!c.zip.trim()) e.zip = "Zip or postal code is required.";
  const err = (k: string) => (touched ? e[k] : undefined);
  return (
    <div className="grid gap-3.5 rounded-[24px] p-5 sm:grid-cols-2 sm:p-6" style={{ background: tint }}>
      <span className="flex items-center justify-between text-[18px] sm:col-span-2">Card<span className="inline-flex items-center gap-1.5 text-[13px] text-muted"><Icon name="lock" size={14} />Preview: never charged</span></span>
      <Field label="Cardholder name" error={err("holder")} className="sm:col-span-2"><input className="input" autoComplete="off" value={c.holder} onChange={(ev) => setC({ ...c, holder: ev.target.value })} aria-invalid={!!err("holder")} /></Field>
      <Field label="Card number" error={err("number")} className="sm:col-span-2"><input className="input tabular-nums" inputMode="numeric" autoComplete="off" placeholder="1234 5678 9012 3456" value={c.number} onChange={(ev) => setC({ ...c, number: ev.target.value.replace(/\D/g, "").slice(0, 19).replace(/(\d{4})(?=\d)/g, "$1 ") })} aria-invalid={!!err("number")} /></Field>
      <Field label="Expiry" error={err("exp")}><input className="input" inputMode="numeric" autoComplete="off" placeholder="MM/YY" value={c.exp} onChange={(ev) => { const d = ev.target.value.replace(/\D/g, "").slice(0, 4); setC({ ...c, exp: d.length > 2 ? `${d.slice(0, 2)}/${d.slice(2)}` : d }); }} aria-invalid={!!err("exp")} /></Field>
      <Field label="CVV" error={err("cvv")}><input className="input" inputMode="numeric" autoComplete="off" placeholder="123" value={c.cvv} onChange={(ev) => setC({ ...c, cvv: ev.target.value.replace(/\D/g, "").slice(0, 4) })} aria-invalid={!!err("cvv")} /></Field>
      <Field label="Billing zip or postal code" error={err("zip")} className="sm:col-span-2"><input className="input" autoComplete="off" value={c.zip} onChange={(ev) => setC({ ...c, zip: ev.target.value })} aria-invalid={!!err("zip")} /></Field>
      <button type="button" disabled={disabled || busy} onClick={() => { setTouched(true); if (Object.keys(e).length) return; setBusy(true); setTimeout(() => { setBusy(false); onValid(); }, 700); }}
        className="btn min-h-[54px] text-[17px] text-white sm:col-span-2" style={{ background: ink }}>{busy ? "Processing…" : label}</button>
      <span className="text-[13px] text-muted sm:col-span-2">Card details go straight to the payment processor on the live site. This preview sends nothing.</span>
    </div>
  );
}
