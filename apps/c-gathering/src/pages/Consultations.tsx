import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { liveAssets, media, site, sm } from "@shared/lib/site";
import { consultFormats, consultTerms } from "@shared/lib/policy";
import { useConsultationServices } from "@shared/lib/data";
import { useStore } from "@shared/lib/store";
import type { ConsultationService } from "@shared/lib/types";
import { Accordion, Field, I, PreviewDone, PulseDot, Reveal, cx , Jump } from "../components/ui";
import { consultDays, dayName, emailOk, fmtDay, fmtFull, monShort, usd, useTitle } from "../lib/util";

const FAQ = [
  { q: "How long is a private consultation with Priest Kailash?", a: "Sessions run 30 to 45 minutes, one to one with Rt. Hon. Priest Kailash. The full 45 minutes is reserved for you, and a session that finishes early simply ends early." },
  { q: "How much does a consultation cost?", a: "A single private consultation is USD 300, which is 810 XCD at our standard rate. The five session package is USD 1,200, and a follow-on session inside an existing package takes no further payment. Payment is taken at the time of booking, which is what reserves the time in the calendar." },
  { q: "Can I meet in person instead of online?", a: "The calendar on this page books online video sessions only. In-person consultations happen during a retreat stay, or can be arranged as a one-off visit by messaging the team on WhatsApp." },
  { q: "When are consultations held?", a: "On Tuesdays and Thursdays, from 2 to 5 pm Saint Lucia time. Only times Priest Kailash has open appear in the calendar, so whatever you can select is genuinely available." },
  { q: "Can I reschedule or cancel?", a: "Yes. Every confirmation email contains a private link where you can move your session to another open time or cancel it, subject to the notice period stated on that page." },
  { q: "Is this medical treatment?", a: "No. A consultation is traditional herbal guidance rooted in decades of practice with Saint Lucia's mineral rich soil and its botanicals. It is not a substitute for diagnosis or treatment by a licensed medical practitioner." },
  { q: "What do I need to have ready?", a: "A stable internet connection and somewhere quiet to sit. The booking form has space for anything you would like him to know beforehand." },
];
const HOURS = [14, 15, 16];
const label = (h: number) => `${h > 12 ? h - 12 : h}:00 ${h >= 12 ? "pm" : "am"}`;
/** St Lucia is UTC−4 all year. */
const toLocal = (day: Date, h: number) => new Date(Date.UTC(day.getFullYear(), day.getMonth(), day.getDate(), h + 4));
const localTZ = (() => { try { return Intl.DateTimeFormat().resolvedOptions().timeZone; } catch { return "your timezone"; } })();

export default function Consultations() {
  useTitle("Herbal Consultation in Saint Lucia or Online | Mount Kailash");
  const services = useConsultationServices();
  const { formatPrice } = useStore();
  const main = services.find((s) => s.slug === "mkrc-consultation") ?? services[0];
  const days = consultDays();

  return (
    <div className="overflow-x-clip">
      <section className="wrap grid items-center gap-12 pb-20 pt-10 lg:grid-cols-[1.1fr_1fr] lg:pt-14">
        <div className="flex flex-col gap-6">
          <span className="eyebrow">Private practice · Saint Lucia</span>
          <h1 className="h-hero m-0">A session with <i className="text-gold">Rt. Hon. Priest Kailash</i></h1>
          <p className="lede m-0 max-w-[540px]">One-to-one sessions. Online sessions are booked on this page; in-person visits in Saint Lucia are arranged with the team. Choose a single consultation, a five session package, a follow-on session from an existing package, or a business consultation. Only open times appear below.</p>
          <ul className="m-0 flex list-none flex-wrap gap-2 p-0 text-[15px]">
            {[`${main?.duration_display_label ?? "30–45 minutes"}, one to one`, main ? `From ${formatPrice(main)}` : null, "Online video room", "Saint Lucia practice"].filter(Boolean).map((t) => <li key={t as string} className="rounded-full border border-cream/25 px-4 py-2 text-mist">{t}</li>)}
          </ul>
          <div className="flex flex-wrap gap-3">
            <Jump to="book" className="btn-gold">Choose a time</Jump>
            <Jump to="formats" className="btn-ghost">Online or in person</Jump>
          </div>
        </div>
        <figure className="relative m-0">
          <div className="h-[440px] overflow-hidden rounded-photo sm:h-[600px]"><img decoding="async" src={media.healerRootCalabash} alt="Rt. Hon. Priest Kailash preparing a root in a calabash bowl" className="kb h-full w-full object-cover" loading="eager" /></div>
          <div className="absolute -bottom-6 left-5 flex items-center gap-3 rounded-full bg-gold px-5 py-3 text-ink shadow-xl sm:left-auto sm:right-6">
            <span className="h-2.5 w-2.5 rounded-full bg-green" aria-hidden="true" />
            Next sitting: {dayName(days[0].getDay())} {fmtDay(days[0])}
          </div>
        </figure>
      </section>

      {/* Two formats, each with its own booking path (review C1) */}
      <section id="formats" aria-labelledby="formats-h" className="wrap scroll-mt-24 pb-20">
        <h2 id="formats-h" className="h-sub m-0 mb-8">Two ways to <i className="text-gold">consult</i></h2>
        <div className="grid gap-5 md:grid-cols-2">
          {consultFormats.map((f) => (
            <article key={f.id} className={cx("flex flex-col gap-4 rounded-[24px] p-7 sm:p-8", f.id === "online" ? "on-cream bg-cream text-green" : "border border-cream/20")}>
              <span className={cx("text-[13px] uppercase tracking-[0.2em]", f.id === "online" ? "text-green-leaf" : "text-gold")}>{f.id === "online" ? "Book on this page" : "Arranged with the team"}</span>
              <h3 className="m-0 font-serif text-[34px] font-normal leading-tight">{f.title}</h3>
              <p className={cx("m-0 text-[17px] leading-relaxed", f.id === "online" ? "text-ink-soft" : "text-mist")}>{f.body}</p>
              <div className="mt-auto pt-2">
                {f.id === "online"
                  ? <Jump to="book" className="btn-green">{f.cta} {I.arrow({ size: 18 })}</Jump>
                  : <a href={site.whatsappLink("Hello, I'd like to arrange an in-person consultation with Priest Kailash in Saint Lucia.")} target="_blank" rel="noreferrer" className="btn-ghost">{I.whatsapp({ size: 18 })} {f.cta}</a>}
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Rhythm */}
      <section id="rhythm" className="scroll-mt-24 border-y border-cream/15 py-20">
        <div className="wrap">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
            <h2 className="h-sec m-0">Tuesdays and <i className="text-gold">Thursdays</i></h2>
            <p className="m-0 max-w-sm text-[17px] text-mist">He sits from 2 to 5 in the afternoon, Saint Lucia time. Sessions are booked up to 60 days ahead, with 24 hours' notice.</p>
          </div>
          <ol className="m-0 grid list-none grid-cols-7 gap-1.5 p-0 sm:gap-3" aria-label="Weekly rhythm">
            {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((x, i) => {
              const on = i === 2 || i === 4;
              return (
                <li key={x} className={cx("flex min-h-[120px] flex-col justify-between rounded-2xl p-2.5 sm:min-h-[170px] sm:p-5", on ? "bg-gold text-ink" : "border border-cream/15 text-mist-dim")}>
                  <span className="text-[13px] sm:text-[15px]">{x}</span>
                  {on ? <span className="font-serif text-[18px] leading-tight sm:text-[34px]">2–5<span className="hidden sm:inline"> pm</span></span> : <span className="font-serif text-[18px] sm:text-[30px]">·</span>}
                </li>
              );
            })}
          </ol>
          <div className="no-scrollbar -mx-5 mt-8 flex gap-3 overflow-x-auto px-5">
            {days.slice(0, 10).map((x, i) => (
              <Jump key={x.toISOString()} to="book" className="flex min-w-[130px] flex-none items-center gap-3 rounded-full border border-cream/20 px-4 py-3 text-[15px] hover:border-gold hover:text-gold">
                {i === 0 ? <PulseDot /> : <PulseDot off />}{dayName(x.getDay()).slice(0, 3)} {x.getDate()} {monShort(x.getMonth())}
              </Jump>
            ))}
          </div>
        </div>
      </section>

      <section className="on-cream bg-cream text-green">
        <div className="wrap grid gap-8 py-20 lg:grid-cols-[300px_1fr] lg:gap-16">
          <span className="eyebrow !text-green-leaf">How do I book a consultation with Priest Kailash?</span>
          <Reveal><p className="m-0 font-serif text-[clamp(26px,2.8vw,44px)] leading-[1.15]">For an online session: choose a consultation, pick an open time, and pay the fee shown. A confirmation with a calendar invitation and a private video link arrives by email. For an in-person visit, message the team on WhatsApp to arrange a date.</p></Reveal>
        </div>
      </section>

      <Wizard services={services} />

      {/* Returning clients and packages (review C2) */}
      <section aria-labelledby="terms-h" className="wrap pb-20">
        <div className="grid gap-10 rounded-[28px] border border-cream/20 p-7 sm:p-10 lg:grid-cols-[1fr_1.5fr]">
          <div className="flex flex-col gap-4">
            <h2 id="terms-h" className="h-sub m-0">Returning clients and <i className="text-gold">packages</i></h2>
            <p className="m-0 text-[16px] text-mist">Already booked with us? Sign in to see past sessions and how many package sessions you have left.</p>
            <div className="flex flex-wrap gap-3">
              <Link to="/login" className="btn-gold">Sign in</Link>
              <Link to="/consultations/manage/preview-sample" className="btn-ghost">Manage a booking</Link>
            </div>
          </div>
          <ul className="m-0 grid list-none gap-3 p-0 text-[16px]">
            {consultTerms.map((t) => <li key={t} className="flex gap-3 border-b border-cream/15 pb-3"><span className="mt-1 text-gold">{I.check({ size: 16 })}</span>{t}</li>)}
          </ul>
        </div>
      </section>

      <section className="wrap grid gap-6 pb-24 md:grid-cols-3">
        {[
          ["Online", "A private video link is emailed once your booking is confirmed. You will need a stable internet connection and somewhere quiet to sit."],
          ["Before you sit", "Bring a note of any medication you are taking and anything you have already tried. The form has space for anything you'd like him to know."],
          ["Times and changes", "Times are shown in your own timezone and confirmed in Saint Lucia time as well. Your confirmation carries a private link to move or cancel the session."],
        ].map(([t, b], i) => (
          <Reveal key={t} delay={i * 0.08} className="rounded-[24px] bg-green-deep p-7">
            <span className="text-[14px] text-gold">0{i + 1}</span>
            <h3 className="m-0 mt-3 font-serif text-[30px] font-normal">{t}</h3>
            <p className="m-0 mt-3 text-[16px] leading-relaxed text-mist">{b}</p>
          </Reveal>
        ))}
      </section>

      <section className="wrap grid items-center gap-12 pb-24 lg:grid-cols-[1fr_1.3fr]">
        <img src={liveAssets.priestKailashHost} alt="Rt. Hon. Priest Kailash" loading="lazy" decoding="async" className="aspect-[4/5] w-full rounded-photo bg-green-soft object-cover" />
        <div className="flex flex-col gap-5">
          <span className="eyebrow">Your practitioner</span>
          <h2 className="h-sec m-0">Rt. Hon. Priest Kailash</h2>
          <p className="m-0 text-[17px] text-gold">Herbal Physician & Founder, Mount Kailash Rejuvenation Centre</p>
          <p className="m-0 text-[19px] leading-relaxed text-mist">Rt. Hon. Priest Kailash is a herbal physician and the founder of Mount Kailash Rejuvenation Centre in Saint Lucia, guiding people through traditional St. Lucian wellness practice.</p>
        </div>
      </section>

      <section className="on-cream bg-cream text-green">
        <div className="wrap grid gap-12 py-24 lg:grid-cols-[1fr_1.6fr]">
          <div>
            <span className="eyebrow !text-green-leaf">Questions</span>
            <h2 className="h-sec m-0 mt-3">Before you <i>book</i></h2>
            <p className="mt-8 flex gap-3 text-[15px] leading-relaxed text-ink-soft"><span className="text-green-leaf">{I.leaf({ size: 20 })}</span>Consultations are traditional herbal guidance and are not a substitute for diagnosis or treatment by a licensed medical practitioner. If you are pregnant, nursing, or taking prescribed medication, please say so during your session.</p>
          </div>
          <Accordion items={FAQ} tone="light" />
        </div>
      </section>
    </div>
  );
}

const STEPS = ["Session", "Time", "Details", "Review", "Confirmed"];

function Wizard({ services }: { services: ConsultationService[] }) {
  const { format, price } = useStore();
  const [step, setStep] = useState(0);
  const [svc, setSvc] = useState<ConsultationService | null>(null);
  const days = useMemo(() => consultDays(), []);
  const [day, setDay] = useState<Date | null>(null);
  const [hour, setHour] = useState<number | null>(null);
  const [f, setF] = useState({ name: "", email: "", phone: "", pkg: "", notes: "", code: "", ack: false });
  const [tried, setTried] = useState(false);
  const free = svc ? svc.requires_payment === false : false;
  const errs = {
    name: f.name.trim().length > 1 ? "" : "Please enter your full name.",
    email: emailOk(f.email) ? "" : "Please enter a valid email address.",
    pkg: !free || emailOk(f.pkg) ? "" : "Enter the email used on your package purchase.",
    ack: f.ack ? "" : "Please confirm you understand.",
  };
  const next = () => setStep((s) => Math.min(4, s + (s === 3 && free ? 1 : 1)));
  const local = day && hour !== null ? toLocal(day, hour) : null;
  const localStr = local ? local.toLocaleString(undefined, { weekday: "long", day: "numeric", month: "long", hour: "numeric", minute: "2-digit" }) : "";
  const ref = useMemo(() => `MK-${Math.random().toString(36).slice(2, 7).toUpperCase()}`, []);

  return (
    <section id="book" className="scroll-mt-24 py-24">
      <div className="wrap">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
          <div>
            <span className="eyebrow">Book</span>
            <h2 className="h-sec m-0 mt-3">{["Choose a consultation", "Choose a date and time", "Your details", "Review your booking", "Your booking is confirmed"][step]}</h2>
          </div>
          <ol className="m-0 flex list-none items-center gap-2 p-0" aria-label={`Step ${step + 1} of 5, ${STEPS[step]}`}>
            {STEPS.map((s, i) => <li key={s} title={s} className={cx("h-2.5 rounded-full transition-all", i === step ? "w-10 bg-gold" : i < step ? "w-2.5 bg-gold/70" : "w-2.5 bg-cream/20")} />)}
            <li className="ml-3 text-[14px] text-mist">Step {step + 1} of 5 · {STEPS[step]}</li>
          </ol>
        </div>

        <AnimatePresence mode="wait">
          <motion.div key={step} initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: 0.4 }}>
            {step === 0 && (
              <div>
                <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
                  {services.map((s, i) => {
                    const on = svc?.id === s.id;
                    return (
                      <button key={s.id} type="button" onClick={() => { setSvc(s); }} aria-pressed={on}
                        className={cx("group relative flex min-h-[300px] flex-col gap-4 rounded-[24px] p-6 text-left transition-[transform,background-color] duration-300 hover:-translate-y-1", on ? "bg-gold text-ink" : "bg-cream text-green")}>
                        <span className="flex items-center justify-between text-[14px]"><span>0{i + 1}</span>{(s.icon === "package") && <span className="rounded-full border border-current px-3 py-0.5 text-[12px]">Package</span>}{on && <span className="grid h-8 w-8 place-items-center rounded-full bg-green text-gold">{I.check({ size: 16 })}</span>}</span>
                        <span className="font-serif text-[28px] leading-[1.05]">{s.name.replace("MKRC ", "")}</span>
                        <span className="text-[15px] leading-relaxed">{s.description}</span>
                        <span className="mt-auto flex items-end justify-between gap-2 border-t border-current/15 pt-4">
                          <span className="font-serif text-[28px] leading-none">{s.requires_payment === false || !s.price_usd ? "No payment" : format(price(s))}</span>
                          <span className="text-[13px]">{s.duration_display_label} · Online</span>
                        </span>
                        {s.price_needs_confirmation && <span className="text-[13px]">Fee confirmed with you before the session</span>}
                      </button>
                    );
                  })}
                </div>
                <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
                  <p className="m-0 text-[15px] text-mist">This calendar books online sessions. For in person, <a className="link-u text-cream" href={site.whatsappLink("Hello, I'd like to arrange an in-person consultation with Priest Kailash in Saint Lucia.")} target="_blank" rel="noreferrer">message the team on WhatsApp</a>.</p>
                  <button type="button" className="btn-gold" disabled={!svc} onClick={next}>Choose a time {I.arrow({ size: 18 })}</button>
                </div>
              </div>
            )}

            {step === 1 && (
              <div className="grid gap-8 lg:grid-cols-[1.4fr_1fr]">
                <div>
                  <p className="m-0 mb-5 text-[16px] text-mist">Consultations are held on Tuesdays and Thursdays. Select a date to see the times available. Times are in Saint Lucia time (AST), with your local time in {localTZ.replace(/_/g, " ")} below.</p>
                  <div className="grid grid-cols-3 gap-2 sm:grid-cols-4 lg:grid-cols-5">
                    {days.map((x) => (
                      <button key={x.toISOString()} type="button" aria-pressed={day?.getTime() === x.getTime()} onClick={() => { setDay(x); setHour(null); }}
                        className={cx("flex flex-col items-start rounded-2xl border p-3 text-left transition-colors", day?.getTime() === x.getTime() ? "border-gold bg-gold text-ink" : "border-cream/20 hover:border-gold")}>
                        <span className="text-[13px]">{dayName(x.getDay()).slice(0, 3)}</span>
                        <span className="font-serif text-[32px] leading-none">{x.getDate()}</span>
                        <span className="text-[13px]">{monShort(x.getMonth())}</span>
                      </button>
                    ))}
                  </div>
                </div>
                <div className="rounded-[24px] bg-green-deep p-6 sm:p-8">
                  {day ? (
                    <>
                      <p className="m-0 font-serif text-[28px]">{fmtFull(day)}</p>
                      <div className="mt-5 grid gap-2">
                        {HOURS.map((h) => (
                          <button key={h} type="button" aria-pressed={hour === h} onClick={() => setHour(h)} className={cx("flex min-h-[56px] items-center justify-between rounded-2xl border px-5 transition-colors", hour === h ? "border-gold bg-gold text-ink" : "border-cream/20 hover:border-gold")}>
                            <span className="text-[17px]">{label(h)} <span className="text-[13px]">AST</span></span>
                            <span className="text-[14px]">{toLocal(day, h).toLocaleTimeString(undefined, { hour: "numeric", minute: "2-digit" })} your time</span>
                          </button>
                        ))}
                      </div>
                    </>
                  ) : <p className="m-0 text-[17px] text-mist">Choose a date to see the open times. Each session reserves 45 minutes.</p>}
                </div>
                <Nav back={() => setStep(0)} next={next} disabled={hour === null} label="Continue" />
              </div>
            )}

            {step === 2 && (
              <form noValidate onSubmit={(e) => { e.preventDefault(); setTried(true); if (!Object.values(errs).some(Boolean)) next(); }} className="grid gap-8 lg:grid-cols-[1.4fr_1fr]">
                <div className="grid gap-5 sm:grid-cols-2">
                  <p className="m-0 text-[16px] text-mist sm:col-span-2">We'll use these to confirm your booking and send your joining details. <span className="text-gold">{localStr}</span></p>
                  <Field label="Full name *" error={tried ? errs.name || undefined : undefined}><input className="input" placeholder="Your full name" value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} aria-invalid={tried && !!errs.name} /></Field>
                  <Field label="Email address *" error={tried ? errs.email || undefined : undefined}><input className="input" type="email" placeholder="you@example.com" value={f.email} onChange={(e) => setF({ ...f, email: e.target.value })} aria-invalid={tried && !!errs.email} /></Field>
                  <Field label="Phone or WhatsApp (optional)" hint="Include your country code" className="sm:col-span-2"><input className="input" type="tel" value={f.phone} onChange={(e) => setF({ ...f, phone: e.target.value })} /></Field>
                  {free && <Field label="Email used on your package purchase *" hint="This lets us match your booking to the five-session package you already paid for." error={tried ? errs.pkg || undefined : undefined} className="sm:col-span-2"><input className="input" type="email" value={f.pkg} onChange={(e) => setF({ ...f, pkg: e.target.value })} aria-invalid={tried && !!errs.pkg} /></Field>}
                  <Field label="Anything you'd like Priest Kailash to know beforehand" hint="Optional." className="sm:col-span-2"><textarea className="input min-h-[120px]" value={f.notes} onChange={(e) => setF({ ...f, notes: e.target.value })} /></Field>
                  {!free && <Field label="Discount code" hint="Applied when your time is held."><input className="input uppercase" placeholder="Enter a code" value={f.code} onChange={(e) => setF({ ...f, code: e.target.value.toUpperCase() })} /></Field>}
                  <label className="flex gap-3 text-[15px] leading-relaxed sm:col-span-2">
                    <input type="checkbox" className="mt-1 flex-none" checked={f.ack} onChange={(e) => setF({ ...f, ack: e.target.checked })} aria-invalid={tried && !!errs.ack} />
                    <span>I understand this consultation is traditional herbal guidance and is not a substitute for diagnosis or treatment by a licensed medical practitioner.{tried && errs.ack && <span className="err block">{errs.ack}</span>}</span>
                  </label>
                </div>
                <Summary svc={svc} day={day} hour={hour} />
                <div className="flex flex-wrap justify-between gap-3 lg:col-span-2">
                  <button type="button" className="btn-ghost" onClick={() => setStep(1)}>{I.arrowL({ size: 18 })} Back</button>
                  <button type="submit" className="btn-gold">{free ? "Confirm this session" : "Review and pay"} {I.arrow({ size: 18 })}</button>
                </div>
              </form>
            )}

            {step === 3 && (
              <div className="grid gap-8 lg:grid-cols-[1.4fr_1fr]">
                <div className="flex flex-col gap-6">
                  <p className="m-0 text-[17px] text-mist">Please check the details below before continuing to payment.</p>
                  <dl className="m-0 grid gap-0 border-t border-cream/20">
                    {[["Session", svc?.name], ["Format", "Online, private video link"], ["Your time", localStr], ["Saint Lucia time", day && hour !== null ? `${fmtFull(day)}, ${label(hour)}` : ""], ["Length", svc?.duration_display_label], ["Name", f.name], ["Email", f.email], ["Total", svc && !free ? format(price(svc)) : "Covered by your package"]].map(([k, v]) => (
                      <div key={k} className="flex flex-wrap justify-between gap-4 border-b border-cream/20 py-4"><dt className="text-mist">{k}</dt><dd className="m-0 text-right">{v}</dd></div>
                    ))}
                  </dl>
                </div>
                <div className="rounded-[24px] bg-green-deep p-7">
                  <p className="m-0 font-serif text-[28px]">Payment</p>
                  <p className="m-0 mt-3 text-[15px] text-mist">On the live site your time is held for a few minutes while you pay by card through Authorize.net. Card details go straight to the payment processor.</p>
                  <button type="button" className="btn-gold mt-6 w-full" onClick={() => setStep(4)}>{free ? "Confirm session" : `Pay ${svc ? format(price(svc)) : ""} and confirm`}</button>
                  <p className="m-0 mt-3 text-center text-[13px] text-mist">Preview: nothing is charged or booked.</p>
                </div>
                <div className="lg:col-span-2"><button type="button" className="btn-ghost" onClick={() => setStep(2)}>{I.arrowL({ size: 18 })} Back to your details</button></div>
              </div>
            )}

            {step === 4 && (
              <PreviewDone title="Your booking would be confirmed." body={<>On the live site a confirmation with your joining link and a calendar invitation would go to <b className="font-medium">{f.email}</b>. Reference <b className="font-medium text-gold">{ref}</b> · {localStr}. Nothing was booked in this preview.</>}>
                <Link to={`/consultations/manage/preview-${ref.toLowerCase()}`} className="btn-gold">Manage this booking</Link>
                <Link to="/shop" className="btn-ghost">Explore the herbs</Link>
              </PreviewDone>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}

function Nav({ back, next, disabled, label: l }: { back: () => void; next: () => void; disabled?: boolean; label: string }) {
  return (
    <div className="flex flex-wrap justify-between gap-3 lg:col-span-2">
      <button type="button" className="btn-ghost" onClick={back}>{I.arrowL({ size: 18 })} Back</button>
      <button type="button" className="btn-gold" disabled={disabled} onClick={next}>{l} {I.arrow({ size: 18 })}</button>
    </div>
  );
}

function Summary({ svc, day, hour }: { svc: ConsultationService | null; day: Date | null; hour: number | null }) {
  const { format, price } = useStore();
  return (
    <aside className="on-cream h-fit rounded-[24px] bg-cream p-7 text-green">
      <p className="m-0 font-serif text-[28px] leading-tight">{svc?.name}</p>
      <p className="m-0 mt-2 text-[15px] text-ink-soft">{day && hour !== null ? `${fmtFull(day)}, ${label(hour)} Saint Lucia time` : ""}</p>
      <p className="m-0 mt-5 border-t border-green/15 pt-4 font-serif text-[32px]">{svc && svc.requires_payment !== false ? format(price(svc)) : "No payment"}</p>
      <p className="m-0 text-[14px] text-ink-soft">{svc?.duration_display_label} · online · {usd(svc?.price_usd ?? 0)} USD</p>
    </aside>
  );
}
