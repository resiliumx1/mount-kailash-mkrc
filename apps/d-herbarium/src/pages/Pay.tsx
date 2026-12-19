import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { site } from "@shared/lib/site";
import { usd, useTitle } from "@/lib/hooks";
import { SAMPLE_NAME, useSampleAccount } from "@/lib/sample";
import { Icon, PreviewDone, Seal, Stamp } from "@/components/ui";

const parseAmount = (s: string) => { const n = Number(s.replace(/[^0-9.,]/g, "").replace(/,(\d{2})$/, ".$1").replace(/,/g, "")); return Number.isFinite(n) ? n : NaN; };

export default function Pay() {
  const { planId = "" } = useParams();
  useTitle("Payment · Mount Kailash Rejuvenation Centre", true);
  const { plan } = useSampleAccount();
  const balance = plan.total - plan.paid;
  const min = Math.min(plan.minPayment, balance);
  const [raw, setRaw] = useState(balance.toFixed(2));
  const [mode, setMode] = useState<"once" | "auto">("once");
  const [cadence, setCadence] = useState("monthly");
  const [done, setDone] = useState(false);
  const amt = parseAmount(raw);
  const valid = amt >= min && amt <= balance;

  const header = (
    <div className="flex flex-col items-center text-center">
      <Seal text="MOUNT KAILASH · REJUVENATION CENTRE · " center="MK" size={84} />
      <p className="mt-4 font-display text-[26px]">Mount Kailash Rejuvenation Centre</p>
      <p className="mt-1 flex items-center gap-2 font-mono text-[12px] text-ink-soft"><Icon.lock className="h-3.5 w-3.5" /> Secure payment portal</p>
    </div>
  );

  if (planId !== "sample") return (
    <section className="wrap max-w-[640px] pb-24 pt-10">
      {header}
      <div className="mt-10 border border-ink/25 bg-card p-8 text-center">
        <h1 className="font-display text-[40px] leading-none">Payment plan not found</h1>
        <p className="mt-4 text-ink-soft">This link is invalid or has been removed. Please contact Mount Kailash for assistance.</p>
        <p className="mt-6 font-mono text-[12px] text-ink-mute">Preview: real plan links are private to each customer. <Link to="/pay/sample" className="link-u">Open a sample plan</Link>.</p>
      </div>
      <p className="mt-6 text-center text-[14px] text-ink-soft">Questions? Email <a href={`mailto:${site.serviceEmail}`} className="link-u">{site.serviceEmail}</a></p>
    </section>
  );

  return (
    <section className="wrap max-w-[680px] pb-24 pt-10">
      {header}
      <div className="relative mt-10 overflow-hidden border border-ink/25 bg-card shadow-[0_20px_44px_rgba(29,42,34,.12)]">
        <Stamp now rotate={6} className="absolute right-4 top-4 z-[1]">Sample</Stamp>
        <div className="on-dark bg-canopy px-7 py-6 text-paper">
          <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-sulfur">Payment for</p>
          <h1 className="mt-1 font-display text-[30px] leading-none"><span className="sr-only">Make a payment: </span>{SAMPLE_NAME}</h1>
          <p className="mt-1 text-paper/80">{plan.name}</p>
        </div>
        <div className="border-b border-ink/20 px-7 py-6">
          <div className="flex items-baseline justify-between font-mono text-[11px] uppercase tracking-[0.08em] text-ink-mute"><span>Remaining balance</span><span>{usd(plan.paid)} of {usd(plan.total)} paid</span></div>
          <p className="mt-2 font-display text-[56px] leading-none">{usd(balance)}</p>
          <div className="mt-4 h-2 bg-ink/10"><div className="h-full bg-canopy" style={{ width: `${(plan.paid / plan.total) * 100}%` }} /></div>
        </div>
        <div className="px-7 py-7">
          {done ? (
            <PreviewDone title={mode === "auto" ? "Instalments would be set up" : `Payment of ${usd(amt)} would be taken`} onReset={() => setDone(false)}>
              <p>On the live site this hands over to the card processor (Authorize.net) or PayPal. In this preview no card form is shown and nothing is charged.</p>
            </PreviewDone>
          ) : (
            <div className="grid gap-5">
              <label className="field"><span>Amount to pay now (USD)</span>
                <div className="relative"><span className="absolute left-4 top-1/2 -translate-y-1/2 font-mono text-[18px] text-ink-mute">$</span><input inputMode="decimal" className="input h-14 pl-9 font-mono text-[20px]" value={raw} onChange={(e) => setRaw(e.target.value)} aria-describedby="amt-h" /></div>
              </label>
              <div id="amt-h" className="flex flex-wrap items-center gap-2">
                <span className="mr-2 font-mono text-[12px] text-ink-mute">Min {usd(min)} · Max {usd(balance)}</span>
                {[["25%", 0.25], ["50%", 0.5], ["Full", 1]].map(([l, f]) => <button key={l} type="button" onClick={() => setRaw((balance * (f as number)).toFixed(2))} className="min-h-[40px] rounded-full border border-ink/40 px-4 font-mono text-[13px] hover:border-ink">{l}</button>)}
              </div>
              <div className="grid grid-cols-2 gap-2" role="group" aria-label="Payment type">
                {[["once", "Pay once"], ["auto", "Automatic instalments"]].map(([k, l]) => <button key={k} type="button" aria-pressed={mode === k} onClick={() => setMode(k as "once" | "auto")} className={`min-h-[52px] border px-3 text-[15px] ${mode === k ? "border-canopy bg-sulfur-soft" : "border-ink/30"}`}>{l}</button>)}
              </div>
              {mode === "auto" && (
                <>
                  <label className="field"><span>Charge this amount</span><select className="input" value={cadence} onChange={(e) => setCadence(e.target.value)}><option value="weekly">Every week</option><option value="biweekly">Every 2 weeks</option><option value="monthly">Every month</option></select></label>
                  {valid && <p className="text-[14px] text-ink-soft">Your card is charged {usd(amt)} starting tomorrow until the balance of {usd(balance)} is cleared. You can cancel any time by contacting us.</p>}
                </>
              )}
              {valid ? (
                <button type="button" className="btn-ink justify-center" onClick={() => setDone(true)}>{mode === "auto" ? `Start ${cadence} payments of ${usd(amt)}` : `Continue to pay ${usd(amt)}`}</button>
              ) : (
                <p className="border border-dashed border-ink/40 p-4 text-center text-[15px] text-ink-soft">Enter an amount between {usd(min)} and {usd(balance)} to continue.</p>
              )}
              <p className="flex items-center gap-2 font-mono text-[12px] text-ink-mute"><Icon.lock className="h-3.5 w-3.5" /> Processed by Authorize.net and PayPal on the live site</p>
            </div>
          )}
        </div>
      </div>
      <p className="mt-6 text-center text-[14px] text-ink-soft">Questions? Email <a href={`mailto:${site.serviceEmail}`} className="link-u">{site.serviceEmail}</a></p>
    </section>
  );
}
