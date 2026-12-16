import { useState, type FormEvent } from "react";
import { Link, useParams, useSearchParams } from "react-router-dom";
import { useRetreatDates, useRetreatTypes, useSoloTiers } from "@shared/lib/data";
import { site } from "@shared/lib/site";
import { retreatTerms } from "@shared/lib/policy";
import { fmtDate, useTitle, usd } from "@/lib/hooks";
import { soloQuote } from "@/lib/retreat";
import { addDays, iso } from "@/components/MonthGrid";
import { Botanical } from "@/components/Botanical";
import { Icon, PreviewDone, PreviewRibbon, Stamp } from "@/components/ui";

export default function RetreatBook() {
  const { slug = "" } = useParams();
  const [params] = useSearchParams();
  const types = useRetreatTypes();
  const dates = useRetreatDates();
  const tiers = useSoloTiers();
  const t = types.find((x) => x.slug === slug);
  useTitle(t ? `Book ${t.name} | Mount Kailash` : "Book a retreat | Mount Kailash");
  const isGroup = t?.type === "group";
  const date = dates.find((d) => d.id === params.get("date"));
  const [start, setStart] = useState(params.get("start") ?? addDays(iso(new Date()), 14));
  const [nights, setNights] = useState(Math.max(3, Number(params.get("nights") ?? 7)));
  const [guests, setGuests] = useState(Math.max(1, Number(params.get("guests") ?? 1)));
  const [f, setF] = useState({ name: "", email: "", phone: "", req: "" });
  const [pay, setPay] = useState<"full" | "deposit">("deposit");
  const [tried, setTried] = useState(false);
  const [done, setDone] = useState(false);

  if (!t) return (
    <section className="wrap grid min-h-[60vh] items-center gap-10 py-16 md:grid-cols-[240px_1fr]">
      <Botanical kind="cassia" className="mx-auto h-[260px] text-ink/60" />
      <div><Stamp now>No such expedition</Stamp><h1 className="h-display mt-5 text-[clamp(40px,5vw,72px)]">We couldn't find that retreat</h1><p className="lede mt-3">Choose your dates on the retreats page and the booking form opens from there.</p><Link to="/retreats#calendar" className="btn-ink mt-6">Back to retreats</Link></div>
    </section>
  );

  const q = soloQuote(nights, tiers);
  const unit = isGroup ? Number(date?.price_override_usd ?? t.base_price_usd ?? 0) : q?.total ?? 0;
  const total = unit * guests;
  const due = pay === "full" ? total : total / 2;
  const end = isGroup ? date?.end_date : addDays(start, nights);
  const errs = { name: !f.name.trim(), email: !/^\S+@\S+\.\S+$/.test(f.email), phone: f.phone.replace(/\D/g, "").length < 7 };
  const ok = !errs.name && !errs.email && !errs.phone && total > 0;
  const submit = (e: FormEvent) => { e.preventDefault(); setTried(true); if (ok) { setDone(true); window.scrollTo({ top: 0, behavior: "smooth" }); } };
  const field = (k: keyof typeof f, label: string, type = "text", msg = "") => (
    <label className="field"><span>{label} *</span><input type={type} className="input" value={f[k]} onChange={(e) => setF({ ...f, [k]: e.target.value })} aria-invalid={tried && errs[k as "name"]} />{tried && errs[k as "name"] && <em className="err not-italic">{msg}</em>}</label>
  );

  return (
    <section className="wrap pb-24 pt-4">
      <Link to="/retreats#calendar" className="inline-flex min-h-[44px] items-center gap-2 font-mono text-[13px] underline underline-offset-4"><Icon.back className="h-4 w-4" />Back to retreats</Link>
      <span className="eyebrow mt-6 block">Expedition booking · {isGroup ? "group immersion, fixed dates" : "solo retreat, your dates"}</span>
      <h1 className="h-display mb-4 mt-3 text-[clamp(44px,6vw,88px)]">Book: {t.name}</h1>
      <PreviewRibbon>Preview mode: no card is charged and no booking is created.</PreviewRibbon>
      {done ? (
        <div className="mt-10 max-w-[760px]">
          <PreviewDone title={pay === "deposit" ? `Deposit of ${usd(due)} would be taken now` : `Payment of ${usd(due)} would be taken now`} onReset={() => setDone(false)} cta={<Link to="/retreats" className="btn-ink">Back to retreats</Link>}>
            <p>On the live site this reserves {t.name} for {guests} patron{guests > 1 ? "s" : ""}, {fmtDate(isGroup ? date?.start_date ?? start : start)} to {end ? fmtDate(end) : "—"}, and emails a confirmation to {f.email}.{pay === "deposit" ? ` The balance of ${usd(total - due)} is due before arrival.` : ""} Nothing was sent from this preview.</p>
          </PreviewDone>
        </div>
      ) : (
        <form onSubmit={submit} noValidate className="mt-10 grid items-start gap-12 lg:grid-cols-[1.4fr_1fr]">
          <div className="flex flex-col gap-12">
            <fieldset className="border-t border-ink pt-6">
              <legend className="mb-5 flex items-baseline gap-3 font-display text-[30px]"><span className="font-mono text-[13px] text-ink-soft">01</span>Your stay</legend>
              {isGroup ? (
                <p className="mb-5 font-mono text-[18px]">{date ? <>{fmtDate(date.start_date)} → {fmtDate(date.end_date)}</> : <span className="text-ink-soft">No fixed date chosen. <Link to="/retreats#calendar" className="underline">Choose one on the calendar</Link> or ask us on WhatsApp.</span>}</p>
              ) : null}
              <div className="grid gap-4 sm:grid-cols-3">
                {!isGroup && <label className="field"><span>Check-in *</span><input type="date" className="input" min={addDays(iso(new Date()), 1)} value={start} onChange={(e) => setStart(e.target.value)} /></label>}
                {!isGroup && <label className="field"><span>Nights *</span><input type="number" className="input" min={t.min_nights ?? 3} max={t.max_nights ?? 14} value={nights} onChange={(e) => setNights(Math.min(t.max_nights ?? 14, Math.max(t.min_nights ?? 3, Number(e.target.value) || 3)))} /></label>}
                <label className="field"><span>Guests *</span><input type="number" className="input" min={1} max={t.max_capacity ?? 10} value={guests} onChange={(e) => setGuests(Math.min(t.max_capacity ?? 10, Math.max(1, Number(e.target.value) || 1)))} /></label>
              </div>
            </fieldset>
            <fieldset className="border-t border-ink pt-6">
              <legend className="mb-5 flex items-baseline gap-3 font-display text-[30px]"><span className="font-mono text-[13px] text-ink-soft">02</span>Contact information</legend>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="sm:col-span-2">{field("name", "Full name", "text", "Please enter your name.")}</div>
                {field("email", "Email", "email", "Enter a valid email.")}
                {field("phone", "Phone", "tel", "We need a number to reach you.")}
                <label className="field sm:col-span-2"><span>Special requests</span><textarea rows={3} maxLength={1000} className="input" placeholder="Dietary needs, allergies, arrival time…" value={f.req} onChange={(e) => setF({ ...f, req: e.target.value })} /></label>
              </div>
            </fieldset>
            <fieldset className="border-t border-ink pt-6">
              <legend className="mb-5 flex items-baseline gap-3 font-display text-[30px]"><span className="font-mono text-[13px] text-ink-soft">03</span>Payment</legend>
              <div className="grid gap-3 sm:grid-cols-2" role="radiogroup" aria-label="Payment option">
                {([["full", "Pay in full", `Pay ${usd(total)} USD now and you're fully booked.`], ["deposit", "50% deposit", `Pay ${usd(total / 2)} USD now. Balance of ${usd(total / 2)} USD due before arrival.`]] as const).map(([k, l, d]) => (
                  <button key={k} type="button" role="radio" aria-checked={pay === k} onClick={() => setPay(k)} className={`flex min-h-[110px] flex-col items-start gap-1.5 rounded-tag border p-5 text-left ${pay === k ? "border-ink bg-sulfur" : "border-ink/40 bg-card"}`}>
                    <span className="font-display text-[24px]">{l}</span><span className="text-[15px]">{d}</span>
                  </button>
                ))}
              </div>
            </fieldset>
          </div>
          <aside className="relative bg-card p-6 shadow-[0_18px_40px_rgba(29,42,34,.12)] sm:p-8 lg:sticky lg:top-[96px]">
            <span className="tape -top-2.5 right-8" aria-hidden />
            <p className="tag-mono text-seal">Booking summary</p>
            <dl className="mt-4 font-mono text-[14px]">
              {[["Retreat", t.name], ["Guests", String(guests)], ...(!isGroup ? [["Nights", String(nights)]] : []), ["Check-in", isGroup ? (date ? fmtDate(date.start_date) : "—") : fmtDate(start)], ["Check-out", end ? fmtDate(end) : "—"]].map(([k, v]) => (
                <div key={k} className="flex justify-between gap-4 border-b border-dashed border-ink/40 py-2.5"><dt className="text-ink-soft">{k}</dt><dd className="text-right">{v}</dd></div>
              ))}
              <div className="flex justify-between py-2.5"><dt>Total</dt><dd>{usd(total)} USD</dd></div>
              <div className="flex justify-between border-t border-ink pt-3 text-[20px]"><dt>Due now</dt><dd>{usd(due)}</dd></div>
              {pay === "deposit" && <div className="flex justify-between pt-1 text-[13px] text-ink-soft"><dt>Balance before arrival</dt><dd>{usd(total - due)}</dd></div>}
            </dl>
            <ul className="mt-4 flex flex-col gap-1.5 border-t border-ink/20 pt-3 text-[13px] leading-[1.5] text-ink-soft">
              <li><span className="text-ink">Venue:</span> {retreatTerms.venue}</li>
              <li><span className="text-ink">Arrival:</span> {retreatTerms.arrival}</li>
              <li><span className="text-ink">Cancellation:</span> {retreatTerms.cancellation}</li>
            </ul>
            {tried && !ok && <p className="err mt-3" role="alert">Complete your details to continue.</p>}
            <button type="submit" className="btn-ink mt-5 w-full !min-h-[56px]"><Icon.lock className="h-5 w-5" />Pay {usd(due)} · preview</button>
            <p className="mt-3 text-center font-mono text-[12px] text-ink-soft">On the live site, card payment is processed by Authorize.net.</p>
            <a href={site.whatsappLink(`Hello, I have a question about booking ${t.name}.`)} target="_blank" rel="noreferrer" className="mt-4 inline-flex min-h-[44px] items-center gap-2 text-[15px] underline underline-offset-4"><Icon.whatsapp className="h-5 w-5" />Questions first? Ask on WhatsApp</a>
          </aside>
        </form>
      )}
    </section>
  );
}
