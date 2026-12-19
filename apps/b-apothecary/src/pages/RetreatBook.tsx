import { useState } from "react";
import { Link, useParams, useSearchParams } from "react-router-dom";
import { useRetreatDates, useRetreatTypes, useSoloTiers } from "@shared/lib/data";
import { site } from "@shared/lib/site";
import { retreatTerms } from "@shared/lib/policy";
import { Field, PreviewSent } from "../components/bits";
import { CardForm } from "../components/CardForm";
import { Icon } from "../components/Icon";
import { palette } from "../lib/colour";
import { clean, fmtDate, useTitle } from "../lib/ui";
import { soloPrice, usd } from "../lib/retreat";

export default function RetreatBook() {
  const { slug } = useParams();
  const [params] = useSearchParams();
  const types = useRetreatTypes();
  const dates = useRetreatDates();
  const tiers = useSoloTiers();
  const t = types.find((x) => x.slug === slug);
  useTitle(t ? `Book ${t.name}` : "Book a retreat");

  const plus14 = new Date(Date.now() + 14 * 86400000);
  const isoLocal = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  const [start, setStart] = useState(params.get("start") || isoLocal(plus14));
  const [nights, setNights] = useState(Math.max(3, Number(params.get("nights")) || 7));
  const [guests, setGuests] = useState(Math.max(1, Number(params.get("guests")) || 1));
  const [f, setF] = useState({ name: "", email: "", phone: "", notes: "" });
  const [opt, setOpt] = useState<"deposit" | "full">("deposit");
  const [done, setDone] = useState(false);

  if (!t) {
    return (
      <div className="wrap flex min-h-[55vh] flex-col items-start justify-center gap-5 py-20">
        <span className="eyebrow text-muted">Retreats</span>
        <h1 className="h-lg m-0">We couldn’t find that retreat.</h1>
        <p className="lede m-0">It may have been renamed or closed. See the current retreats and dates.</p>
        <Link to="/retreats" className="btn-deep">Back to retreats</Link>
      </div>
    );
  }

  const isGroup = t.type === "group";
  const c = palette(isGroup ? "#0F7F93" : "#E08A2E", 0.22);
  const date = dates.find((d) => d.id === params.get("date"));
  const solo = soloPrice(nights, tiers);
  const per = isGroup ? Number(date?.price_override_usd ?? t.base_price_usd ?? 0) : solo?.total ?? 0;
  const total = per * guests;
  const due = opt === "full" ? total : total / 2;
  const endDate = isGroup ? date?.end_date : isoLocal(new Date(new Date(start + "T12:00:00").getTime() + nights * 86400000));
  const startDate = isGroup ? date?.start_date : start;
  const ready = f.name.trim().length > 1 && /^\S+@\S+\.\S+$/.test(f.email) && f.phone.replace(/\D/g, "").length >= 7 && total > 0;
  const set = (k: keyof typeof f) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => setF({ ...f, [k]: e.target.value });

  return (
    <>
      <section className="wash" style={{ background: c.tint }}>
        <div className="wrap flex flex-col gap-4 pb-12 pt-8">
          <Link to="/retreats" className="inline-flex min-h-[44px] items-center gap-1.5 self-start text-[15px] text-moss no-underline hover:text-deep"><Icon name="back" size={16} />Back to retreats</Link>
          <span className="chip" style={{ color: c.ink, borderColor: c.ink }}>{isGroup ? "Group immersion · fixed dates" : "Private retreat · your dates"}</span>
          <h1 className="h-xl m-0 text-[clamp(44px,6vw,84px)]">Book: {t.name}</h1>
          {t.description && <p className="lede m-0 max-w-[720px]">{clean(t.description)}</p>}
        </div>
      </section>

      <div className="wrap grid gap-10 pb-24 pt-10 lg:grid-cols-[1.4fr_1fr] lg:items-start">
        {done ? (
          <PreviewSent title={`Your ${t.name} booking would now be confirmed.`} tint={c.tint} ink={c.ink}>
            On the live site the {opt === "full" ? "full payment" : "50% deposit"} of {usd(due)} is taken, the booking is saved, and a confirmation goes to {f.email}. Nothing has been charged or booked from this preview.
            <div className="mt-4 flex flex-wrap gap-3"><Link to="/retreats" className="btn-deep">Back to retreats</Link><a href={site.whatsappLink(`Hello, I'd like to book ${t.name}.`)} target="_blank" rel="noreferrer" className="btn-line">Talk to the team</a></div>
          </PreviewSent>
        ) : (
          <div className="flex flex-col gap-8">
            <fieldset className="grid gap-3.5 rounded-[24px] border border-sand bg-white p-6 sm:grid-cols-3">
              <legend className="float-left mb-1 w-full text-[20px] sm:col-span-3">Your stay</legend>
              {isGroup ? (
                <p className="m-0 text-[18px] sm:col-span-2">{date ? <><b className="font-medium">{fmtDate(date.start_date)}</b> to <b className="font-medium">{fmtDate(date.end_date)}</b></> : <>Dates to be confirmed. <Link to="/retreats#calendar" className="underline">Choose dates on the calendar</Link> or ask the team.</>}</p>
              ) : (
                <>
                  <Field label="Check-in"><input type="date" className="input" min={isoLocal(new Date(Date.now() + 86400000))} value={start} onChange={(e) => setStart(e.target.value)} /></Field>
                  <Field label="Nights" hint={`${t.min_nights ?? 3} to ${t.max_nights ?? 14}`}><input type="number" className="input" min={t.min_nights ?? 3} max={t.max_nights ?? 14} value={nights} onChange={(e) => setNights(Math.min(t.max_nights ?? 14, Math.max(t.min_nights ?? 3, Number(e.target.value) || 3)))} /></Field>
                </>
              )}
              <Field label="Guests" hint={`Up to ${t.max_capacity ?? 3}`}><input type="number" className="input" min={1} max={t.max_capacity ?? 10} value={guests} onChange={(e) => setGuests(Math.min(t.max_capacity ?? 10, Math.max(1, Number(e.target.value) || 1)))} /></Field>
            </fieldset>

            <fieldset className="grid gap-3.5 sm:grid-cols-2">
              <legend className="mb-3 text-[20px]">Contact</legend>
              <Field label="Full name"><input className="input" autoComplete="name" maxLength={120} value={f.name} onChange={set("name")} /></Field>
              <Field label="Email" error={f.email && !/^\S+@\S+\.\S+$/.test(f.email) ? "Enter a valid email." : null}><input className="input" type="email" autoComplete="email" value={f.email} onChange={set("email")} /></Field>
              <Field label="Phone" className="sm:col-span-2"><input className="input" type="tel" autoComplete="tel" value={f.phone} onChange={set("phone")} /></Field>
              <Field label="Special requests" className="sm:col-span-2" hint="Dietary needs, allergies, arrival times."><textarea className="input" rows={3} maxLength={1000} value={f.notes} onChange={set("notes")} /></Field>
            </fieldset>

            <fieldset className="grid gap-3 sm:grid-cols-2">
              <legend className="mb-3 text-[20px]">Payment</legend>
              {([["deposit", "50% deposit", `Pay ${usd(total / 2)} now. Balance of ${usd(total / 2)} due before arrival.`], ["full", "Pay in full", `Pay ${usd(total)} now and you’re fully booked.`]] as const).map(([k, l, d]) => (
                <label key={k} className={`flex cursor-pointer flex-col gap-1.5 rounded-[20px] border-2 bg-white p-5 transition-colors ${opt === k ? "" : "border-sand"}`} style={opt === k ? { borderColor: c.solid } : undefined}>
                  <input type="radio" name="opt" className="sr-only" checked={opt === k} onChange={() => setOpt(k)} />
                  <span className="text-[18px] font-medium">{l}</span><span className="text-[15px] text-muted">{d}</span>
                </label>
              ))}
            </fieldset>
            {!ready && <p className="m-0 text-[15px] text-muted">Complete your details to continue.</p>}
            <CardForm label={`Pay ${usd(due)}`} disabled={!ready} onValid={() => setDone(true)} holder={f.name} ink={c.solid} tint={c.tint} />
          </div>
        )}

        <aside className="flex flex-col gap-3 rounded-[28px] bg-deep p-7 text-cream lg:sticky lg:top-[96px]">
          <span className="text-[22px]">Booking summary</span>
          {[["Retreat", t.name], ["Guests", String(guests)], ...(!isGroup ? [["Nights", String(nights)]] : []), ["Check-in", startDate ? fmtDate(startDate) : "—"], ["Check-out", endDate ? fmtDate(endDate) : "—"]].map(([k, v]) => (
            <span key={k} className="flex justify-between gap-4 text-[16px]"><span className="text-[#c9d6ce]">{k}</span><span className="text-right">{v}</span></span>
          ))}
          {!isGroup && solo && <span className="text-[14px] text-[#c9d6ce]">{usd(solo.nightly)} per night{solo.discount ? `, ${solo.discount}% extended stay saving` : ""}</span>}
          <span className="h-px bg-cream/20" />
          <span className="flex justify-between text-[24px]"><span>Total</span><span>{usd(total)}</span></span>
          <span className="flex justify-between text-[17px]"><span>Due now</span><span>{usd(due)}</span></span>
          {opt === "deposit" && <span className="flex justify-between text-[15px] text-[#c9d6ce]"><span>Balance before arrival</span><span>{usd(total - due)}</span></span>}
          <span className="mt-2 flex flex-col gap-1.5 text-[14px] leading-relaxed text-[#d7e2da]"><span>All amounts in US dollars. {retreatTerms.deposit}</span><span>{retreatTerms.cancellation}</span><span>Venue: {retreatTerms.venue}. {retreatTerms.arrival}</span></span>
          {t.includes && t.includes.length > 0 && (
            <ul className="m-0 mt-2 flex list-none flex-col gap-1.5 border-t border-cream/20 p-0 pt-4 text-[15px]">
              {t.includes.map((x) => <li key={x} className="flex gap-2"><Icon name="check" size={16} className="mt-1 flex-none" />{x}</li>)}
            </ul>
          )}
        </aside>
      </div>
    </>
  );
}
