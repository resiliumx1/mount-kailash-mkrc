import { useState } from "react";
import { Link, useParams, useSearchParams } from "react-router-dom";
import { useRetreatDates, useRetreatTypes, useSoloTiers } from "@shared/lib/data";
import { media, site, sm } from "@shared/lib/site";
import { Btn, Eyebrow, Field, PreviewDone, PreviewRibbon, fmtDate, isEmail, useTitle } from "../lib/ui";
import { soloPrice } from "../lib/retreat";
import { retreatTerms } from "@shared/lib/policy";
import { ILock } from "../lib/icons";

export default function RetreatBook() {
  const { slug = "" } = useParams();
  const [params] = useSearchParams();
  const types = useRetreatTypes();
  const dates = useRetreatDates();
  const tiers = useSoloTiers();
  const t = types.find((x) => x.slug === slug);
  useTitle(`Book ${t?.name ?? "a retreat"} | Mount Kailash`.slice(0, 60));
  const isGroup = t?.type === "group";
  const date = dates.find((d) => d.id === params.get("date"));
  const defIn = new Date(Date.now() + 14 * 864e5).toISOString().slice(0, 10);
  const [checkIn, setCheckIn] = useState(defIn);
  const [nights, setNights] = useState(Math.max(t?.min_nights ?? 3, Number(params.get("nights")) || 7));
  const [guests, setGuests] = useState(1);
  const [f, setF] = useState({ name: "", email: "", phone: "", notes: "", card: "", exp: "", cvv: "" });
  const [pay, setPay] = useState<"deposit" | "full">("deposit");
  const [tried, setTried] = useState(false);
  const [done, setDone] = useState(false);

  if (!t) return (
    <section className="wrap flex min-h-[60vh] flex-col items-start justify-center gap-5 py-16">
      <h1 className="m-0 text-[clamp(44px,6vw,88px)] font-light leading-none">That retreat isn't open for booking.</h1>
      <p className="m-0 text-[19px] text-ash">It may have closed, or the link has changed. See the stays that are open now.</p>
      <Btn to="/retreats">See the retreats</Btn>
    </section>
  );

  const per = isGroup ? Number(date?.price_override_usd ?? t.base_price_usd ?? 0) : soloPrice(nights, tiers)?.total ?? 0;
  const total = per * guests;
  const due = pay === "full" ? total : total / 2;
  const start = isGroup ? date?.start_date : checkIn;
  const end = isGroup ? date?.end_date : new Date(new Date(checkIn + "T12:00").getTime() + nights * 864e5).toISOString().slice(0, 10);
  const e = { name: f.name.trim().length > 1 ? "" : "Please enter your name.", email: isEmail(f.email) ? "" : "Enter a valid email.", phone: f.phone.trim().length >= 6 ? "" : "Please enter a phone number.", card: f.card.replace(/\D/g, "").length >= 13 ? "" : "Enter a valid card number.", exp: /^\d\d\/\d\d$/.test(f.exp) ? "" : "Enter expiry as MM/YY.", cvv: /^\d{3,4}$/.test(f.cvv) ? "" : "Enter the CVV.", date: !isGroup || date ? "" : "Choose a group date on the retreats page first." };
  const ok = Object.values(e).every((x) => !x) && total > 0;
  const u = (k: keyof typeof f) => ({ value: f[k], onChange: (x: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => setF({ ...f, [k]: x.target.value }), "aria-invalid": !!(tried && (e as Record<string, string>)[k]) });
  const money = (n: number) => `US$${n.toLocaleString("en-US", { minimumFractionDigits: n % 1 ? 2 : 0, maximumFractionDigits: 2 })}`;

  return (
    <section className="wrap pb-24 pt-6 lg:pt-12">
      <Link to="/retreats" className="link-u text-[15px]">← Back to retreats</Link>
      <div className="mt-6 grid items-end gap-8 lg:grid-cols-[1.4fr_1fr]">
        <div><Eyebrow>{isGroup ? "Group immersion — fixed dates" : "Solo retreat — your dates, your length"}</Eyebrow><h1 className="m-0 mt-3 text-[clamp(46px,6vw,96px)] font-light leading-[0.95] tracking-[-0.03em]">Book: {t.name}</h1></div>
        <div className="ph hidden h-[200px] rounded-[24px] lg:block"><img src={sm(media.gardenTourAlt)} alt="" className="h-full w-full object-cover" /></div>
      </div>
      <div className="mt-6"><PreviewRibbon>Preview: no card is charged and no booking is made. On the live site this takes the full amount or a 50% deposit.</PreviewRibbon></div>

      {done ? <div className="mt-10 max-w-2xl"><PreviewDone title={pay === "full" ? "Payment received in full." : `Deposit received. Balance of ${money(total - due)} due before arrival.`}>On the live site {f.email} would receive the booking confirmation for {t.name}, {start && fmtDate(start)} to {end && fmtDate(end)}, {guests} guest{guests > 1 ? "s" : ""}. Nothing was sent from this preview. <Link to="/retreats" className="link-u text-cream">Back to retreats</Link></PreviewDone></div> : (
      <form noValidate onSubmit={(x) => { x.preventDefault(); setTried(true); if (ok) setDone(true); }} className="mt-10 grid gap-6 lg:grid-cols-[1fr_400px]">
        <div className="flex flex-col gap-6">
          <fieldset className="m-0 grid gap-5 rounded-[28px] border-0 bg-moss p-6 sm:grid-cols-2 sm:p-8">
            <legend className="float-left mb-5 w-full text-[26px] font-light">Your stay</legend>
            {isGroup ? (
              <div className="clear-both sm:col-span-2">{date ? <p className="m-0 text-[24px] font-light">{fmtDate(date.start_date)} → {fmtDate(date.end_date)}</p> : <p className="m-0 text-[17px] text-[#f0a08a]">{e.date} <Link to="/retreats" className="link-u text-cream">Choose a date</Link></p>}</div>
            ) : <>
              <Field label="Check-in *" className="clear-both"><input type="date" className="field" min={new Date(Date.now() + 864e5).toISOString().slice(0, 10)} value={checkIn} onChange={(x) => setCheckIn(x.target.value)} /></Field>
              <Field label={`Nights * (${t.min_nights}–${t.max_nights})`}><input type="number" className="field" min={t.min_nights ?? 3} max={t.max_nights ?? 14} value={nights} onChange={(x) => setNights(Math.min(t.max_nights ?? 14, Math.max(t.min_nights ?? 3, +x.target.value || 3)))} /></Field>
            </>}
            <Field label="Guests *" className={isGroup ? "" : "clear-both"}><input type="number" className="field" min={1} max={t.max_capacity ?? 10} value={guests} onChange={(x) => setGuests(Math.min(t.max_capacity ?? 10, Math.max(1, +x.target.value || 1)))} /></Field>
          </fieldset>
          <fieldset className="m-0 grid gap-5 rounded-[28px] border-0 bg-moss p-6 sm:grid-cols-2 sm:p-8">
            <legend className="float-left mb-5 w-full text-[26px] font-light">Contact information</legend>
            <Field label="Full name *" error={tried && e.name} className="clear-both sm:col-span-2"><input className="field" autoComplete="name" {...u("name")} /></Field>
            <Field label="Email *" error={tried && e.email}><input type="email" className="field" autoComplete="email" {...u("email")} /></Field>
            <Field label="Phone *" error={tried && e.phone}><input type="tel" className="field" autoComplete="tel" {...u("phone")} /></Field>
            <Field label="Special requests" className="sm:col-span-2" hint="Allergies, dietary needs, travel times."><textarea rows={3} className="field" {...u("notes")} /></Field>
          </fieldset>
          <fieldset className="m-0 grid gap-5 rounded-[28px] border-0 bg-moss p-6 sm:grid-cols-2 sm:p-8">
            <legend className="float-left mb-5 w-full text-[26px] font-light">Payment</legend>
            {([["deposit", "50% deposit", `Pay ${money(total / 2)} now. Balance of ${money(total / 2)} due before arrival.`], ["full", "Pay in full", `Pay ${money(total)} now and you're fully booked.`]] as const).map(([k, l, d]) => (
              <button key={k} type="button" role="radio" aria-checked={pay === k} onClick={() => setPay(k)} className={`clear-both flex flex-col gap-1 rounded-2xl border-2 p-5 text-left ${pay === k ? "border-ember bg-char" : "border-line2"}`}><span className="text-[18px]">{l}</span><span className="text-[14px] text-ash">{d}</span></button>
            ))}
            <Field label="Card number" error={tried && e.card} className="sm:col-span-2"><input className="field" inputMode="numeric" placeholder="1234 5678 9012 3456" {...u("card")} /></Field>
            <Field label="Expiry" error={tried && e.exp}><input className="field" placeholder="MM/YY" {...u("exp")} /></Field>
            <Field label="CVV" error={tried && e.cvv}><input className="field" inputMode="numeric" placeholder="123" {...u("cvv")} /></Field>
          </fieldset>
        </div>
        <aside className="h-fit rounded-[28px] bg-moss2 p-7 lg:sticky lg:top-[110px]">
          <h2 className="m-0 mb-5 text-[26px] font-light">Booking summary</h2>
          <dl className="m-0 flex flex-col gap-3 text-[16px]">
            {[["Retreat", t.name], ["Venue", "Soufrière, St. Lucia"], ["Guests", String(guests)], ...(isGroup ? [] : [["Nights", String(nights)]]), ["Check-in", start ? fmtDate(start) : "—"], ["Check-out", end ? fmtDate(end) : "—"]].map(([a, b]) => <div key={a} className="flex justify-between gap-4"><dt className="text-ash">{a}</dt><dd className="m-0 text-right">{b}</dd></div>)}
            <div className="flex justify-between border-t border-line2 pt-4"><dt>Total</dt><dd className="m-0">{money(total)}</dd></div>
            <div className="flex items-baseline justify-between"><dt className="text-[18px]">Due now</dt><dd className="m-0 text-[34px] font-light">{money(due)}</dd></div>
            {pay === "deposit" && <div className="flex justify-between text-ash"><dt>Balance before arrival</dt><dd className="m-0">{money(total - due)}</dd></div>}
          </dl>
          <button type="submit" className="btn-ember mt-6 min-h-[56px] w-full rounded-full text-[17px] font-medium">Pay {money(due)}</button>
          {tried && !ok && <p className="m-0 mt-3 text-center text-[14px] text-[#f0a08a]">Complete your details to continue.</p>}
          <p className="m-0 mt-3 flex items-center justify-center gap-2 text-[13px] text-ash"><ILock size={14} /> Secure card processing</p>
          <ul className="m-0 mt-5 flex list-none flex-col gap-2 border-t border-line2 p-0 pt-4 text-[14px] leading-relaxed text-body">
            <li>{retreatTerms.deposit}</li><li>{retreatTerms.cancellation}</li><li>{retreatTerms.arrival}</li>
          </ul>
          <a href={site.whatsappLink(`Hello, I have a question about booking ${t.name}.`)} target="_blank" rel="noreferrer" className="link-u mt-4 block text-center text-[15px]">Questions? Coordinate on WhatsApp</a>
        </aside>
      </form>)}
    </section>
  );
}
