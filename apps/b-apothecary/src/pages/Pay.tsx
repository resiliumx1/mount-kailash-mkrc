import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { site } from "@shared/lib/site";
import { SECTION } from "../lib/colour";
import { useTitle } from "../lib/ui";
import { Icon, Logo } from "../components/Icon";
import { PreviewSent } from "../components/bits";
import { CardForm } from "../components/CardForm";
import { SampleBanner } from "./Account";

const C = SECTION.account;
const usd = (n: number) => "US$" + n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

/** Payment-plan portal. Plans come from a private edge function on the live site, so the preview shows a labelled sample plan. */
export default function Pay() {
  const { planId } = useParams();
  useTitle("Payment");
  const plan = { customer: "Sample customer", pkg: "Herbal Physician Course · 4 payments", total: 8300, paid: 4150, min: 500 };
  const bal = plan.total - plan.paid;
  const [amt, setAmt] = useState(bal.toFixed(2));
  const [mode, setMode] = useState<"once" | "auto">("once");
  const [cadence, setCadence] = useState("Every month");
  const [done, setDone] = useState(false);
  const n = Number(amt.replace(/[^0-9.]/g, ""));
  const min = Math.min(plan.min, bal);
  const valid = n >= min && n <= bal;

  return (
    <div className="min-h-[80vh] px-5 pb-24 pt-10" style={{ background: `linear-gradient(180deg, ${C.tint} 0%, #FBF9F6 40%)` }}>
      <div className="mx-auto flex max-w-[640px] flex-col gap-6">
        <div className="flex flex-col items-center gap-2 text-center">
          <Logo size={56} />
          <span className="text-[22px]">{site.name}</span>
          <span className="inline-flex items-center gap-2 text-[14px] text-muted"><Icon name="lock" size={14} />Secure payment portal</span>
        </div>
        <SampleBanner>Payment plans are private to each customer. This is a sample plan{planId ? <> for link <span className="font-mono">{planId}</span></> : null}; nothing is charged.</SampleBanner>
        <div className="overflow-hidden rounded-[28px] bg-white" style={{ boxShadow: "0 24px 60px -30px rgba(25,51,37,.35)" }}>
          <div className="flex flex-col gap-1 bg-deep p-6 text-cream">
            <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-cream">Payment for</span>
            <span className="text-[24px]">{plan.customer}</span>
            <span className="text-cream">{plan.pkg}</span>
          </div>
          <div className="flex flex-col gap-3 border-b border-line p-6">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted">Remaining balance</span>
              <span className="text-[14px] text-muted">{usd(plan.paid)} of {usd(plan.total)} paid</span>
            </div>
            <span className="font-mono text-[44px] leading-none">{usd(bal)}</span>
            <div className="h-2.5 overflow-hidden rounded-full bg-cream"><div className="h-full rounded-full" style={{ width: `${(plan.paid / plan.total) * 100}%`, background: C.solid }} /></div>
          </div>
          <div className="flex flex-col gap-5 p-6">
            {done ? (
              <PreviewSent title={mode === "once" ? `Payment of ${usd(n)}` : `${cadence} instalments of ${usd(n)}`} tint={C.tint} ink={C.ink} onReset={() => setDone(false)}>
                On the live site this would {mode === "once" ? "charge the card and update the balance" : "set up automatic instalments until the balance is cleared"}. Nothing was charged in this preview.
              </PreviewSent>
            ) : (
              <>
                <div className="grid grid-cols-2 gap-2" role="radiogroup" aria-label="Payment type">
                  {([["once", "Pay once"], ["auto", "Automatic instalments"]] as const).map(([k, l]) => (
                    <button key={k} type="button" role="radio" aria-checked={mode === k} onClick={() => setMode(k)} className="min-h-[52px] rounded-[16px] px-3 text-[15px] transition-colors" style={mode === k ? { boxShadow: `inset 0 0 0 2px ${C.solid}`, background: C.tint } : { boxShadow: "inset 0 0 0 1px #e6e0d8" }}>{l}</button>
                  ))}
                </div>
                <label className="flex flex-col gap-2">
                  <span className="text-[15px] font-medium">{mode === "once" ? "Amount to pay now (USD)" : "Charge this amount"}</span>
                  <span className="relative">
                    <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-muted">$</span>
                    <input className="input w-full !pl-8 font-mono text-[20px]" inputMode="decimal" value={amt} onChange={(e) => setAmt(e.target.value)} aria-invalid={!valid} />
                  </span>
                </label>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="mr-auto text-[14px] text-muted">Min {usd(min)} · Max {usd(bal)}</span>
                  {[["25%", 0.25], ["50%", 0.5], ["Full", 1]].map(([l, f]) => (
                    <button key={l as string} type="button" onClick={() => setAmt((bal * (f as number)).toFixed(2))} className="chip">{l}</button>
                  ))}
                </div>
                {mode === "auto" && (
                  <label className="flex flex-col gap-2">
                    <span className="text-[15px] font-medium">How often</span>
                    <select className="input" value={cadence} onChange={(e) => setCadence(e.target.value)}>{["Every week", "Every 2 weeks", "Every month"].map((c) => <option key={c}>{c}</option>)}</select>
                    {valid && <span className="text-[14px] text-muted">Your card would be charged {usd(n)} {cadence.toLowerCase()} until the balance of {usd(bal)} is cleared. You can cancel any time by contacting us.</span>}
                  </label>
                )}
                {valid
                  ? <CardForm label={mode === "once" ? `Pay ${usd(n)}` : `Start payments of ${usd(n)}`} onValid={() => setDone(true)} tint="#F4EFEA" />
                  : <div className="rounded-[18px] border border-dashed border-sand p-5 text-center text-muted">Enter an amount between {usd(min)} and {usd(bal)} to continue.</div>}
              </>
            )}
          </div>
        </div>
        <p className="m-0 text-center text-[14px] text-muted">Questions? Email <a className="underline" href={`mailto:${site.serviceEmail}`}>{site.serviceEmail}</a> · <Link to="/" className="underline">Back to site</Link></p>
      </div>
    </div>
  );
}
