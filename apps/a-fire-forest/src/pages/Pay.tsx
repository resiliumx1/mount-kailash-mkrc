import { useState } from "react";
import { site } from "@shared/lib/site";
import { Field, PreviewDone, PreviewRibbon, usd, useTitle } from "../lib/ui";
import { samplePlan } from "../lib/sample";
import { ILock, IShield } from "../lib/icons";

const parseAmount = (s: string) => { const n = Number(s.replace(/[^\d.,]/g, "").replace(/,(\d{1,2})$/, ".$1").replace(/,/g, "")); return isFinite(n) ? n : NaN; };

/** Payment-plan portal. Plans are customer-personal and never exported, so every link shows a labelled sample plan. */
export default function Pay() {
  useTitle("Payment · Mount Kailash Rejuvenation Centre");
  const total = samplePlan.total, paid = samplePlan.paid, bal = total - paid, min = 100;
  const [amt, setAmt] = useState(bal.toFixed(2));
  const [mode, setMode] = useState<"once" | "auto">("once");
  const [cadence, setCadence] = useState("monthly");
  const [card, setCard] = useState({ name: "", num: "", exp: "", cvv: "", zip: "" });
  const [tried, setTried] = useState(false);
  const [done, setDone] = useState(false);
  const a = parseAmount(amt);
  const valid = a >= Math.min(min, bal) && a <= bal;
  const ce = { name: card.name.trim().length > 1 ? "" : "Enter the name on the card.", num: card.num.replace(/\D/g, "").length >= 15 ? "" : "Enter a valid card number.", exp: /^\d{2}\/\d{2}$/.test(card.exp) ? "" : "MM/YY", cvv: /^\d{3,4}$/.test(card.cvv) ? "" : "3 or 4 digits", zip: card.zip.trim() ? "" : "Required" };

  return (
    <div className="wrap max-w-[720px] pb-24 pt-8 lg:pt-14">
      <div className="flex flex-col items-center gap-2 text-center">
        <img src={`${import.meta.env.BASE_URL}media/logo-cream.svg`} alt="" className="h-14 w-14" />
        <h1 className="m-0 text-[clamp(28px,4vw,40px)] font-light">Mount Kailash Rejuvenation Centre</h1>
        <span className="flex items-center gap-2 text-[15px] text-ash"><ILock size={16} className="text-ember" /> Secure payment portal</span>
      </div>
      <div className="mt-6"><PreviewRibbon>Sample payment plan. Real plans are private and open only from the link we email you. Nothing here charges a card.</PreviewRibbon></div>

      <section className="mt-6 overflow-hidden rounded-[28px] bg-moss">
        <div className="bg-char px-7 py-6">
          <span className="text-[12px] uppercase tracking-[0.18em] text-flame">Payment for</span>
          <p className="m-0 mt-1 text-[26px] font-light">Sample Student</p>
          <p className="m-0 text-[16px] text-soft">{samplePlan.name}</p>
        </div>
        <div className="flex flex-col gap-3 px-7 py-6">
          <div className="flex flex-wrap items-baseline justify-between gap-2"><span className="text-[12px] uppercase tracking-[0.18em] text-ash">Remaining balance</span><span className="text-[15px] text-stone">{usd(paid)} of {usd(total)} paid</span></div>
          <span className="text-[clamp(40px,7vw,60px)] font-light leading-none">{usd(bal)}</span>
          <div className="h-2 overflow-hidden rounded-full bg-line2"><div className="h-full bg-ember" style={{ width: `${(paid / total) * 100}%` }} /></div>
        </div>

        <div className="border-t border-line px-7 py-7">
          {done ? (
            <PreviewDone title={mode === "auto" ? "Automatic instalments would start" : `Payment of ${usd(a)} would be taken`} onReset={() => { setDone(false); setTried(false); }} resetLabel="Back to the plan">
              On the live site your card is charged by our payment processor and the balance updates. Nothing was charged from this preview.
            </PreviewDone>
          ) : (
            <form noValidate className="flex flex-col gap-5" onSubmit={(e) => { e.preventDefault(); setTried(true); if (valid && Object.values(ce).every((x) => !x)) setDone(true); }}>
              <Field label="Amount to pay now (USD)" hint={`Min ${usd(Math.min(min, bal))} · Max ${usd(bal)}`} error={tried && !valid && `Enter an amount between ${usd(Math.min(min, bal))} and ${usd(bal)}.`}>
                <div className="relative"><span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[20px] text-ash">$</span><input className="field !pl-9 text-[20px]" inputMode="decimal" value={amt} onChange={(e) => setAmt(e.target.value)} /></div>
              </Field>
              <div className="flex gap-2">{[["25%", 0.25], ["50%", 0.5], ["Full", 1]].map(([l, f]) => <button key={l as string} type="button" onClick={() => setAmt((bal * (f as number)).toFixed(2))} className="min-h-[44px] rounded-full border border-line2 px-5 text-[15px] hover:border-ember">{l}</button>)}</div>
              <div className="grid grid-cols-2 gap-2" role="radiogroup" aria-label="Payment type">
                {([["once", "Pay once"], ["auto", "Automatic instalments"]] as const).map(([k, l]) => <button key={k} type="button" role="radio" aria-checked={mode === k} onClick={() => setMode(k)} className={`min-h-[52px] rounded-2xl border px-4 text-[15px] ${mode === k ? "border-ember bg-char" : "border-line2"}`}>{l}</button>)}
              </div>
              {mode === "auto" && (
                <div className="fade flex flex-col gap-3">
                  <Field label="Charge this amount"><select className="field" value={cadence} onChange={(e) => setCadence(e.target.value)}><option value="weekly">Every week</option><option value="biweekly">Every 2 weeks</option><option value="monthly">Every month</option></select></Field>
                  {valid && <p className="m-0 text-[15px] text-ash">Your card is charged {usd(a)} starting tomorrow until the balance of {usd(bal)} is cleared. You can cancel any time by contacting us.</p>}
                </div>
              )}
              <div className="grid gap-4 sm:grid-cols-2">
                <Field label="Name on card" error={tried && ce.name} className="sm:col-span-2"><input className="field" autoComplete="off" value={card.name} onChange={(e) => setCard({ ...card, name: e.target.value })} /></Field>
                <Field label="Card number" error={tried && ce.num} className="sm:col-span-2"><input className="field" inputMode="numeric" autoComplete="off" placeholder="1234 5678 9012 3456" value={card.num} onChange={(e) => setCard({ ...card, num: e.target.value.replace(/\D/g, "").slice(0, 16).replace(/(\d{4})(?=\d)/g, "$1 ") })} /></Field>
                <Field label="Expiry" error={tried && ce.exp}><input className="field" inputMode="numeric" placeholder="MM/YY" value={card.exp} onChange={(e) => { const d = e.target.value.replace(/\D/g, "").slice(0, 4); setCard({ ...card, exp: d.length > 2 ? `${d.slice(0, 2)}/${d.slice(2)}` : d }); }} /></Field>
                <Field label="CVV" error={tried && ce.cvv}><input className="field" inputMode="numeric" autoComplete="off" value={card.cvv} onChange={(e) => setCard({ ...card, cvv: e.target.value.replace(/\D/g, "").slice(0, 4) })} /></Field>
                <Field label="Billing postcode" error={tried && ce.zip} className="sm:col-span-2"><input className="field" value={card.zip} onChange={(e) => setCard({ ...card, zip: e.target.value })} /></Field>
              </div>
              <button type="submit" className="btn-ember min-h-[56px] rounded-full text-[17px] font-medium">{mode === "auto" ? `Start ${cadence} payments of ${valid ? usd(a) : "…"}` : `Pay ${valid ? usd(a) : ""}`}</button>
              <p className="m-0 flex items-center gap-2 text-[14px] text-stone"><IShield size={16} /> Encrypted and processed by our payment providers.</p>
            </form>
          )}
        </div>
      </section>
      <p className="m-0 mt-6 text-center text-[15px] text-ash">Questions? Email <a href={`mailto:${site.serviceEmail}`} className="link-u">{site.serviceEmail}</a></p>
    </div>
  );
}
