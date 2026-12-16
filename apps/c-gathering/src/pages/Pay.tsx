import { useMemo, useState } from "react";
import { useParams } from "react-router-dom";
import { media } from "@shared/lib/site";
import { Field, I, PreviewDone, cx } from "../components/ui";
import { SampleBanner } from "../components/Sample";
import { SAMPLE_PLAN, SAMPLE_USER } from "../lib/sample";
import { luhn, usd, useTitle } from "../lib/util";

const parseAmount = (s: string) => {
  let t = s.replace(/[^\d.,]/g, "");
  if (/,\d{1,2}$/.test(t) && !t.includes(".")) t = t.replace(",", ".");
  t = t.replace(/,/g, "");
  const n = parseFloat(t);
  return Number.isFinite(n) ? Math.round(n * 100) / 100 : NaN;
};

export default function Pay() {
  useTitle("Payment · Mount Kailash Rejuvenation Centre");
  const { planId } = useParams();
  const plan = SAMPLE_PLAN;
  const balance = plan.total - plan.paid;
  const min = Math.min(plan.min, balance);
  const [amt, setAmt] = useState(balance.toFixed(2));
  const [mode, setMode] = useState<"once" | "auto">("once");
  const [cadence, setCadence] = useState("month");
  const [card, setCard] = useState({ name: SAMPLE_USER.name, number: "", exp: "", cvv: "", zip: "" });
  const [tried, setTried] = useState(false);
  const [done, setDone] = useState<null | "card" | "paypal">(null);
  const value = parseAmount(amt);
  const valid = value >= min && value <= balance;

  const errors = useMemo(() => {
    const e: Record<string, string> = {};
    if (!card.name.trim()) e.name = "Enter the name on the card.";
    if (!luhn(card.number)) e.number = "Enter a valid card number.";
    if (!/^(0[1-9]|1[0-2])\/\d{2}$/.test(card.exp)) e.exp = "Enter expiry as MM/YY.";
    if (!/^\d{3,4}$/.test(card.cvv)) e.cvv = "Enter the 3–4 digit CVV.";
    if (!card.zip.trim()) e.zip = "Enter the billing ZIP or postcode.";
    return e;
  }, [card]);
  const err = (k: string) => (tried ? errors[k] : undefined);
  const cadLabel = { week: "weekly", "2weeks": "every 2 weeks", month: "monthly" }[cadence];

  return (
    <div className="on-cream min-h-screen bg-[linear-gradient(180deg,#F4EFEA_0%,#F8F4EE_40%,#ffffff_100%)] text-green">
      <div className="wrap max-w-[720px] py-12 sm:py-16">
        <header className="flex flex-col items-center gap-3 text-center">
          <img decoding="async" src={media.logoGreen} alt="" className="h-16 w-16" />
          <h1 className="m-0 font-serif text-[clamp(34px,4vw,48px)] font-normal leading-tight">Mount Kailash <i>Rejuvenation Centre</i></h1>
          <p className="m-0 flex items-center gap-2 text-[14px] text-ink-mute"><span aria-hidden>🔒</span> Secure payment portal</p>
        </header>
        <div className="mt-6"><SampleBanner>Sample plan. On the live site, the private link for plan <span className="font-mono">{planId}</span> loads that customer's real balance. Nothing is charged here.</SampleBanner></div>

        <article className="mt-6 overflow-hidden rounded-[28px] bg-white shadow-[0_30px_70px_-40px_rgba(25,51,37,.45)]">
          <div className="bg-green px-7 py-6 text-cream">
            <p className="m-0 text-[11px] uppercase tracking-[0.2em] text-gold">Payment for</p>
            <p className="m-0 mt-1 font-serif text-[30px] leading-tight">{SAMPLE_USER.name}</p>
            <p className="m-0 text-[15px] text-mist">{plan.package_name}</p>
          </div>
          <div className="px-7 py-6">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <span className="text-[11px] uppercase tracking-[0.2em] text-green-leaf">Remaining balance</span>
              <span className="text-[14px] text-ink-mute">{usd(plan.paid)} of {usd(plan.total)} paid</span>
            </div>
            <p className="m-0 mt-2 font-serif text-[56px] leading-none">{usd(balance)}</p>
            <div className="mt-4 h-2 overflow-hidden rounded-full bg-green/10"><div className="h-full rounded-full bg-green" style={{ width: `${(plan.paid / plan.total) * 100}%` }} /></div>
          </div>

          <div className="border-t border-green/10 px-7 py-7">
            {done ? (
              <PreviewDone tone="cream" title={mode === "auto" ? "Instalments would start." : `Payment of ${usd(value)}.`} body={<>Preview: this would submit on the live site. {done === "paypal" ? "PayPal would open to approve the payment." : mode === "auto" ? <>The card would be charged {usd(value)} {cadLabel}, starting tomorrow, until {usd(balance)} is cleared.</> : <>The card would be charged and the balance would update to {usd(balance - value)}.</>} Nothing was charged.</>}>
                <button type="button" className="btn btn-green" onClick={() => { setDone(null); setTried(false); }}>Start again</button>
              </PreviewDone>
            ) : (
              <form noValidate className="flex flex-col gap-5" onSubmit={(e) => { e.preventDefault(); setTried(true); if (valid && !Object.keys(errors).length) setDone("card"); }}>
                <Field label="Amount to pay now (USD)" hint={`Min ${usd(min)} · Max ${usd(balance)}`} error={amt && !valid ? `Enter an amount between ${usd(min)} and ${usd(balance)}.` : undefined}>
                  <span className="relative block"><span className="absolute left-4 top-1/2 -translate-y-1/2 text-[20px] text-ink-mute">$</span>
                    <input className="input h-14 !pl-9 !text-[20px]" inputMode="decimal" value={amt} onChange={(e) => setAmt(e.target.value)} aria-invalid={!valid} /></span>
                </Field>
                <div className="flex gap-2">
                  {[["25%", 0.25], ["50%", 0.5], ["Full", 1]].map(([l, f]) => <button key={l as string} type="button" className="chip" aria-pressed={Math.abs(value - balance * (f as number)) < 0.01} onClick={() => setAmt((balance * (f as number)).toFixed(2))}>{l}</button>)}
                </div>
                <div className="grid grid-cols-2 gap-2" role="radiogroup" aria-label="Payment type">
                  {[["once", "Pay once"], ["auto", "Automatic instalments"]].map(([k, l]) => (
                    <button key={k} type="button" role="radio" aria-checked={mode === k} onClick={() => setMode(k as "once" | "auto")} className={cx("min-h-[52px] rounded-xl border px-4 text-[15px]", mode === k ? "border-green bg-cream-card" : "border-green/20")}>{l}</button>
                  ))}
                </div>
                {mode === "auto" && (
                  <div className="flex flex-col gap-3">
                    <Field label="Charge this amount"><select className="input" value={cadence} onChange={(e) => setCadence(e.target.value)}><option value="week">Every week</option><option value="2weeks">Every 2 weeks</option><option value="month">Every month</option></select></Field>
                    {valid && <p className="m-0 text-[14px] text-ink-soft">Your card is charged {usd(value)} starting tomorrow until the balance of {usd(balance)} is cleared. You can cancel any time by contacting us.</p>}
                  </div>
                )}
                {valid ? (
                  <>
                    <div className="grid gap-4 sm:grid-cols-2">
                      <Field label="Name on card" error={err("name")} className="sm:col-span-2"><input className="input" autoComplete="cc-name" value={card.name} onChange={(e) => setCard({ ...card, name: e.target.value })} /></Field>
                      <Field label="Card number" error={err("number")} className="sm:col-span-2"><input className="input font-mono" inputMode="numeric" autoComplete="cc-number" placeholder="1234 1234 1234 1234" value={card.number} onChange={(e) => setCard({ ...card, number: e.target.value.replace(/[^\d ]/g, "").slice(0, 23) })} /></Field>
                      <Field label="Expiry (MM/YY)" error={err("exp")}><input className="input font-mono" inputMode="numeric" autoComplete="cc-exp" placeholder="MM/YY" value={card.exp} onChange={(e) => { let v = e.target.value.replace(/[^\d]/g, "").slice(0, 4); if (v.length > 2) v = v.slice(0, 2) + "/" + v.slice(2); setCard({ ...card, exp: v }); }} /></Field>
                      <Field label="CVV" error={err("cvv")}><input className="input font-mono" inputMode="numeric" autoComplete="cc-csc" value={card.cvv} onChange={(e) => setCard({ ...card, cvv: e.target.value.replace(/\D/g, "").slice(0, 4) })} /></Field>
                      <Field label="Billing ZIP / postcode" error={err("zip")} className="sm:col-span-2"><input className="input" autoComplete="postal-code" value={card.zip} onChange={(e) => setCard({ ...card, zip: e.target.value })} /></Field>
                    </div>
                    <button type="submit" className="btn btn-green w-full">{mode === "auto" ? `Start ${cadLabel} payments of ${usd(value)}` : `Pay ${usd(value)}`}</button>
                    {mode === "once" && (
                      <>
                        <div className="flex items-center gap-3 text-[12px] uppercase tracking-[0.18em] text-ink-mute"><span className="h-px flex-1 bg-green/15" />or pay with PayPal<span className="h-px flex-1 bg-green/15" /></div>
                        <button type="button" className="min-h-[48px] rounded-full bg-[#ffc439] font-semibold text-[#003087]" onClick={() => setDone("paypal")}>PayPal</button>
                      </>
                    )}
                  </>
                ) : (
                  <p className="m-0 rounded-xl border border-dashed border-green/30 p-4 text-center text-[15px] text-ink-soft">Enter an amount between {usd(min)} and {usd(balance)} to continue.</p>
                )}
                <p className="m-0 text-center text-[13px] text-ink-mute">Preview: no card is charged and nothing is sent.</p>
              </form>
            )}
          </div>
        </article>
        <p className="mt-6 text-center text-[14px] text-ink-mute">Questions? Email <a href="mailto:info@mountkailashslu.com" className="link-u">info@mountkailashslu.com</a></p>
      </div>
    </div>
  );
}
