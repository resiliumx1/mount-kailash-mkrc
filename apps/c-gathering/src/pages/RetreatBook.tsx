import { useState } from "react";
import { Link, useParams, useSearchParams } from "react-router-dom";
import { media, site, sm } from "@shared/lib/site";
import { useRetreatTypes, useSoloTiers } from "@shared/lib/data";
import { Field, I, PreviewDone, PreviewNote, cx } from "../components/ui";
import { soloPrice, useUpcomingRetreats } from "../lib/rhythm";
import { retreatTerms } from "@shared/lib/policy";
import { d, emailOk, fmtFull, iso, usd, useTitle } from "../lib/util";

export default function RetreatBook() {
  const { slug } = useParams();
  const [params] = useSearchParams();
  const types = useRetreatTypes();
  const tiers = useSoloTiers();
  const dates = useUpcomingRetreats();
  const t = types.find((x) => x.slug === slug);
  useTitle(t ? `Book ${t.name} | Mount Kailash`.slice(0, 60) : "Book a retreat | Mount Kailash");
  const isSolo = t?.type === "solo" || slug === "solo-detox";
  const date = dates.find((x) => x.id === params.get("date"));
  const def = new Date(); def.setDate(def.getDate() + 14);
  const [start, setStart] = useState(params.get("start") ?? iso(def));
  const [nights, setNights] = useState(Math.max(3, Number(params.get("nights")) || 7));
  const [guests, setGuests] = useState(Math.max(1, Number(params.get("guests")) || 1));
  const [f, setF] = useState({ name: "", email: "", phone: "", notes: "" });
  const [option, setOption] = useState<"deposit" | "full">("deposit");
  const [tried, setTried] = useState(false);
  const [done, setDone] = useState(false);

  if (!t || slug === "caribbean-wellness-2026" || slug === "caribbean-wellness-2026-livestream") {
    const archived = slug?.startsWith("caribbean-wellness");
    return (
      <section className="wrap grid min-h-[60vh] items-center gap-10 py-20 lg:grid-cols-2">
        <div className="flex flex-col gap-5">
          <span className="eyebrow">{archived ? "The archive" : "Retreats"}</span>
          <h1 className="h-hero m-0">{archived ? <>This gathering <i className="text-gold">has passed.</i></> : <>Retreat <i className="text-gold">not found</i></>}</h1>
          <p className="lede m-0">{archived ? "Caribbean Wellness Saint Lucia 2026 was held on 11 October 2026. Tickets are closed; the story lives on in the archive." : "We couldn't find that retreat. Choose from the current retreats instead."}</p>
          <div className="flex flex-wrap gap-3"><Link to="/retreats" className="btn-gold">See the retreats</Link>{archived && <Link to="/" state={{ anchor: "symposium" }} className="btn-ghost">Symposium recap</Link>}</div>
        </div>
        <img decoding="async" src={sm(archived ? media.symposiumTentStage : media.gardenTourWide)} alt="" className="aspect-[4/3] w-full rounded-photo object-cover" />
      </section>
    );
  }

  const end = isSolo ? iso(new Date(d(start).getTime() + nights * 86400000)) : date?.end_date;
  const sp = soloPrice(nights, tiers);
  const each = isSolo ? sp?.total ?? 0 : date?.price_override_usd ?? t.base_price_usd ?? 0;
  const total = each * guests;
  const due = option === "deposit" ? total / 2 : total;
  const errs = {
    name: f.name.trim().length > 1 ? "" : "Please enter your full name.",
    email: emailOk(f.email) ? "" : "Enter a valid email.",
    phone: f.phone.replace(/\D/g, "").length >= 7 ? "" : "Please enter a phone number.",
    nights: !isSolo || (nights >= (t.min_nights ?? 3) && nights <= (t.max_nights ?? 14)) ? "" : `Stays run ${t.min_nights ?? 3} to ${t.max_nights ?? 14} nights.`,
  };
  const ok = !Object.values(errs).some(Boolean) && total > 0;
  const submit = (e: React.FormEvent) => { e.preventDefault(); setTried(true); if (ok) setDone(true); };
  const show = (k: keyof typeof errs) => (tried ? errs[k] || undefined : undefined);

  return (
    <div className="wrap pb-24 pt-8">
      <Link to="/retreats" state={{ anchor: "calendar" }} className="inline-flex min-h-[44px] items-center gap-2 text-[15px] text-mist hover:text-gold">{I.arrowL({ size: 16 })} Back to retreats</Link>
      <div className="mt-4 grid items-end gap-8 lg:grid-cols-[1.3fr_1fr]">
        <div>
          <span className="eyebrow">{isSolo ? "Solo retreat — choose your dates and length of stay" : "Group immersion — fixed dates"}</span>
          <h1 className="mt-4 font-serif text-[clamp(48px,6.4vw,100px)] font-normal leading-[0.92]">Book: <i className="text-gold">{t.name}</i></h1>
        </div>
        <img decoding="async" src={sm(isSolo ? media.healerRootCalabash : media.gardenTourAlt)} alt="" className="hidden aspect-[16/9] w-full rounded-photo object-cover lg:block" />
      </div>

      {done ? (
        <div className="mt-12">
          <PreviewDone title="Your place is held, in preview." body={<>On the live site this would take {usd(due)} by card{option === "deposit" ? ` and leave a balance of ${usd(total - due)} due before arrival` : ""}, then email {f.email} a confirmation for {t.name}{end ? `, ${fmtFull(d(isSolo ? start : date!.start_date))} to ${fmtFull(d(end))}` : ""}. Nothing was booked or charged.</>}>
            <Link to="/retreats" className="btn-gold">Back to retreats</Link>
            <a href={site.whatsappLink(`Hello, I'd like to book ${t.name} for ${guests} guest(s).`)} target="_blank" rel="noreferrer" className="btn-ghost">{I.whatsapp({ size: 18 })} Continue on WhatsApp</a>
          </PreviewDone>
        </div>
      ) : (
        <form noValidate onSubmit={submit} className="mt-12 grid gap-10 lg:grid-cols-[1fr_420px] lg:gap-16">
          <div className="flex flex-col gap-12">
            <section className="border-t border-cream/20 pt-6">
              <h2 className="m-0 mb-6 font-serif text-[34px]"><span className="mr-4 font-sans text-[14px] text-gold">01</span>Your stay</h2>
              {isSolo ? (
                <div className="grid gap-5 sm:grid-cols-3">
                  <Field label="Check-in *"><input type="date" className="input" min={iso(new Date(Date.now() + 86400000))} value={start} onChange={(e) => setStart(e.target.value)} /></Field>
                  <Field label="Nights *" error={show("nights")} hint={`${t.min_nights ?? 3} to ${t.max_nights ?? 14} nights`}><input type="number" className="input" min={t.min_nights ?? 3} max={t.max_nights ?? 14} value={nights} onChange={(e) => setNights(Number(e.target.value))} aria-invalid={!!show("nights")} /></Field>
                  <Field label="Guests *"><input type="number" className="input" min={1} max={t.max_capacity ?? 10} value={guests} onChange={(e) => setGuests(Math.max(1, Number(e.target.value)))} /></Field>
                </div>
              ) : (
                <div className="grid gap-5 sm:grid-cols-[1fr_200px]">
                  <div className="rounded-2xl bg-green-deep p-5">
                    {date ? <p className="m-0 font-serif text-[26px]">{fmtFull(d(date.start_date))} <span className="text-gold">→</span> {fmtFull(d(date.end_date))}</p> : (
                      <p className="m-0 text-[16px] text-mist">No group date chosen. Group dates for the new season are on enquiry: <a className="text-gold underline" href={site.whatsappLink("Hello, I'd like to be notified when group retreat dates are available.")} target="_blank" rel="noreferrer">ask on WhatsApp</a>.</p>
                    )}
                  </div>
                  <Field label="Guests *"><input type="number" className="input" min={1} max={t.max_capacity ?? 10} value={guests} onChange={(e) => setGuests(Math.max(1, Number(e.target.value)))} /></Field>
                </div>
              )}
            </section>
            <section className="border-t border-cream/20 pt-6">
              <h2 className="m-0 mb-6 font-serif text-[34px]"><span className="mr-4 font-sans text-[14px] text-gold">02</span>Contact information</h2>
              <div className="grid gap-5 sm:grid-cols-2">
                <Field label="Full name *" error={show("name")} className="sm:col-span-2"><input className="input" autoComplete="name" maxLength={120} value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} aria-invalid={!!show("name")} /></Field>
                <Field label="Email *" error={show("email")}><input className="input" type="email" autoComplete="email" maxLength={255} value={f.email} onChange={(e) => setF({ ...f, email: e.target.value })} aria-invalid={!!show("email")} /></Field>
                <Field label="Phone *" error={show("phone")}><input className="input" type="tel" autoComplete="tel" maxLength={30} value={f.phone} onChange={(e) => setF({ ...f, phone: e.target.value })} aria-invalid={!!show("phone")} /></Field>
                <Field label="Special requests" className="sm:col-span-2"><textarea className="input min-h-[110px]" maxLength={1000} value={f.notes} onChange={(e) => setF({ ...f, notes: e.target.value })} placeholder="Dietary needs, allergies, arrival details..." /></Field>
              </div>
            </section>
            <section className="border-t border-cream/20 pt-6">
              <h2 className="m-0 mb-6 font-serif text-[34px]"><span className="mr-4 font-sans text-[14px] text-gold">03</span>Payment</h2>
              <div className="grid gap-3 sm:grid-cols-2">
                {([["deposit", "50% deposit", `Pay ${usd(total / 2)} now. Balance of ${usd(total / 2)} due before arrival.`], ["full", "Pay in full", `Pay ${usd(total)} now and you're fully booked.`]] as const).map(([v, l, b]) => (
                  <label key={v} className={cx("flex cursor-pointer gap-4 rounded-2xl border p-5 transition-colors", option === v ? "border-gold bg-gold/10" : "border-cream/20 hover:border-cream/50")}>
                    <input type="radio" name="opt" checked={option === v} onChange={() => setOption(v)} className="mt-1" />
                    <span><span className="block font-serif text-[24px]">{l}</span><span className="text-[15px] text-mist">{b}</span></span>
                  </label>
                ))}
              </div>
              <PreviewNote className="mt-5">Preview: card payment is not taken here. On the live site a secure card form (Authorize.net) appears below.</PreviewNote>
            </section>
          </div>
          <aside className="on-cream rounded-[28px] bg-cream p-7 text-green sm:p-9 lg:sticky lg:top-[92px] lg:self-start">
            <h2 className="m-0 font-serif text-[34px]">Booking summary</h2>
            <dl className="m-0 mt-6 grid gap-3 text-[16px]">
              <div className="flex justify-between gap-4"><dt>Retreat</dt><dd className="m-0 text-right">{t.name}</dd></div>
              <div className="flex justify-between gap-4"><dt>Venue</dt><dd className="m-0 text-right">{retreatTerms.venue}</dd></div>
              <div className="flex justify-between"><dt>Guests</dt><dd className="m-0">{guests}</dd></div>
              {isSolo && <div className="flex justify-between"><dt>Nights</dt><dd className="m-0">{nights}{sp?.discount ? ` · ${sp.discount}% off` : ""}</dd></div>}
              <div className="flex justify-between gap-4"><dt>Check-in</dt><dd className="m-0 text-right">{isSolo ? fmtFull(d(start)) : date ? fmtFull(d(date.start_date)) : "—"}</dd></div>
              <div className="flex justify-between gap-4"><dt>Check-out</dt><dd className="m-0 text-right">{end ? fmtFull(d(end)) : "—"}</dd></div>
              <div className="mt-2 flex items-end justify-between border-t border-green/15 pt-4"><dt className="font-serif text-[26px]">Total</dt><dd className="m-0 font-serif text-[36px] leading-none">{usd(total)}</dd></div>
              <div className="flex justify-between font-medium"><dt>Due now</dt><dd className="m-0">{usd(due)}</dd></div>
              {option === "deposit" && <div className="flex justify-between text-ink-soft"><dt>Balance before arrival</dt><dd className="m-0">{usd(total - due)}</dd></div>}
            </dl>
            {tried && !ok && <p className="m-0 mt-4 text-[14px] text-[#a3362a]">Complete your details to continue.</p>}
            <button type="submit" className="btn-green mt-6 w-full" disabled={total <= 0}>Pay {usd(due)} and book</button>
            <p className="m-0 mt-3 text-center text-[13px] text-ink-soft">All amounts in US dollars</p>
            <ul className="m-0 mt-5 grid list-none gap-2 border-t border-green/15 p-0 pt-4 text-[14px] leading-relaxed text-ink-soft">
              <li>{retreatTerms.deposit}</li>
              <li>{retreatTerms.cancellation}</li>
              <li>{retreatTerms.arrival}</li>
            </ul>
          </aside>
        </form>
      )}
    </div>
  );
}
