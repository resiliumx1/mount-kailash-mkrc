import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { useConsultationServices } from "@shared/lib/data";
import { useStore } from "@shared/lib/store";
import { liveAssets, media, site, sm } from "@shared/lib/site";
import { consultFormats, consultTerms } from "@shared/lib/policy";
import type { ConsultationService } from "@shared/lib/types";
import schedule from "@shared/data/consultation_availability.json";
import { Field, PreviewSent, Reveal } from "../components/bits";
import { Jump, scrollBehavior } from "../components/bits";
import { CardForm } from "../components/CardForm";
import { Faq, PageHero } from "../components/Page";
import { Icon } from "../components/Icon";
import { SECTION, palette } from "../lib/colour";
import { useTitle } from "../lib/ui";

const C = SECTION.consult;
/** One colour per kind of session. */
const SERVICE_COLOUR: Record<string, string> = { consultation: "#6A4BA8", package: "#B83A6F", continuing: "#0F7F93", business: "#3567B5" };
const svcPal = (s: ConsultationService) => palette(SERVICE_COLOUR[s.icon ?? ""] ?? "#6A4BA8");

const FAQ = [
  { q: "How long is a private consultation with Priest Kailash?", a: "Sessions run 30 to 45 minutes, one to one with Rt. Hon. Priest Kailash. The full 45 minutes is reserved for you, and a session that finishes early simply ends early." },
  { q: "How much does a consultation cost?", a: "A single private consultation is USD 300, which is 810 XCD at our standard rate. The five session package is USD 1,200, and a follow-on session inside an existing package takes no further payment. Payment is taken at the time of booking, which is what reserves the time in the calendar." },
  { q: "Can I meet in person instead of online?", a: "Every consultation booked on this page is a private video call. Face-to-face consultations happen during a retreat stay, or by arrangement: message the team on WhatsApp to set a date for a one-off in-person visit in Saint Lucia." },
  { q: "When are consultations held?", a: "Open times are published on this page as Priest Kailash releases them. Only times he has open appear in the calendar, so whatever you can select is genuinely available." },
  { q: "Can I reschedule or cancel?", a: "Yes. Every confirmation email contains a private link where you can move your session to another open time or cancel it, subject to the notice period stated on that page." },
  { q: "Is this medical treatment?", a: "No. A consultation is traditional herbal guidance rooted in Saint Lucia's botanicals. It is not a substitute for diagnosis or treatment by a licensed medical practitioner." },
  { q: "What do I need to have ready?", a: "For an online session, a stable internet connection and somewhere quiet to sit. The booking form has space for anything you would like him to know beforehand." },
];

/** Slots from the published weekly schedule (Saint Lucia is UTC−4 all year). Live availability is checked by the live site. */
function useSlots(svc: ConsultationService | null) {
  return useMemo(() => {
    const out = new Map<string, Date[]>();
    if (!svc) return out;
    const len = (svc.duration_minutes ?? 45) + 15;
    const now = Date.now();
    for (let i = 0; i < 60; i++) {
      const d = new Date(); d.setUTCHours(12, 0, 0, 0); d.setUTCDate(d.getUTCDate() + i);
      const dow = new Date(d.getTime() - 4 * 3600000).getUTCDay();
      for (const w of schedule.weekly.filter((x) => x.is_active && x.day_of_week === dow)) {
        const [sh, sm] = w.start_time.split(":").map(Number), [eh, em] = w.end_time.split(":").map(Number);
        for (let m = sh * 60 + sm; m + (svc.duration_minutes ?? 45) <= eh * 60 + em; m += len) {
          const t = new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate(), 4, 0) + m * 60000);
          if (t.getTime() - now < 24 * 3600000) continue;
          const key = t.toLocaleDateString("en-CA");
          out.set(key, [...(out.get(key) ?? []), t]);
        }
      }
    }
    return out;
  }, [svc]);
}

export default function Consultations() {
  useTitle("Herbal Consultation in Saint Lucia or Online");
  const services = useConsultationServices();
  const { format, currency } = useStore();
  const first = services[0];
  const priceOf = (s: ConsultationService) => (s.requires_payment === false ? "No payment required" : `${format(Number(currency === "XCD" ? s.price_xcd : s.price_usd))}${s.price_needs_confirmation ? ", to be confirmed" : ""}`);

  return (
    <>
      <PageHero c={C} kicker="Private practice · Saint Lucia" title="A session with Rt. Hon. Priest Kailash"
        lede="One-to-one sessions by video, booked here. In-person visits in Saint Lucia are arranged with the team. Choose a single consultation, a five session package, a follow-on session from an existing package, or a business consultation."
        imgNode={
          <div className="relative mx-auto aspect-square w-full max-w-[520px]">
            <div className="absolute inset-[6%] overflow-hidden rounded-full" style={{ background: C.base + "33" }}>
              <img src={liveAssets.priestKailashHost} alt="Rt. Hon. Priest Kailash, herbal physician and founder of Mount Kailash Rejuvenation Centre" className="h-full w-full object-cover" />
            </div>
            {services.slice(0, 4).map((s, i) => {
              const p = svcPal(s);
              const pos = ["left-0 top-[8%]", "right-0 top-[18%]", "left-[4%] bottom-[10%]", "right-[2%] bottom-[2%]"][i];
              return <span key={s.id} className={`absolute ${pos} rounded-full px-4 py-2 text-[14px] font-medium text-white shadow-lg`} style={{ background: p.solid, animationDelay: `${i * 0.7}s` }}>{s.icon === "package" ? "5 sessions" : s.icon === "continuing" ? "Follow-on" : s.icon === "business" ? "Business" : "Single session"}</span>;
            })}
          </div>
        }>
        <Jump to="book" className="btn-deep">Book an online consultation</Jump>
        <a href={site.whatsappLink("Hello, I'd like to arrange an in-person consultation with Priest Kailash in Saint Lucia.")} target="_blank" rel="noreferrer" className="btn-line">Ask about an in-person visit</a>
        <span className="flex flex-wrap items-center gap-x-5 gap-y-1 text-[15px] text-moss">
          <span className="inline-flex items-center gap-1.5"><Icon name="clock" size={17} />{first?.duration_display_label ?? "30–45 minutes"}, one to one</span>
          {first && <span className="inline-flex items-center gap-1.5"><Icon name="leaf" size={17} />From {priceOf(first)}</span>}
          <span className="inline-flex items-center gap-1.5"><Icon name="globe" size={17} />Online by video, or in person by arrangement</span>
        </span>
      </PageHero>

      <section className="wrap py-16" aria-labelledby="formats-h">
        <Reveal className="mb-8 flex flex-col gap-3">
          <span className="eyebrow" style={{ color: C.ink }}>Two ways to meet</span>
          <h2 id="formats-h" className="h-lg m-0">Online or in person: how each is booked</h2>
        </Reveal>
        <div className="grid gap-4 md:grid-cols-2">
          {consultFormats.map((fm, i) => {
            const p = palette(i === 0 ? "#6A4BA8" : "#0F7F93");
            return (
              <Reveal key={fm.id} delay={i * 0.06}>
                <div className="flex h-full flex-col gap-4 rounded-[28px] p-7 sm:p-8" style={{ background: p.tint }}>
                  <span className="grid h-11 w-11 place-items-center rounded-full text-white" style={{ background: p.solid }}><Icon name={fm.id === "online" ? "globe" : "pin"} size={20} /></span>
                  <h3 className="m-0 text-[28px] font-normal leading-tight">{fm.title}</h3>
                  <p className="m-0 text-[17px] leading-relaxed text-moss">{fm.body}</p>
                  <div className="mt-auto pt-2">
                    {fm.id === "online"
                      ? <Jump to="book" className="btn text-white" style={{ background: p.solid }}>{fm.cta}<Icon name="arrow" size={18} /></Jump>
                      : <a href={site.whatsappLink("Hello, I'd like to arrange an in-person consultation with Priest Kailash in Saint Lucia.")} target="_blank" rel="noreferrer" className="btn text-white" style={{ background: p.solid }}>{fm.cta}<Icon name="external" size={16} /></a>}
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </section>

      <Wizard services={services} priceOf={priceOf} />

      <section className="wrap grid gap-8 pt-20 lg:grid-cols-[1fr_1.4fr]" aria-labelledby="returning-h">
        <Reveal className="flex flex-col gap-4">
          <span className="eyebrow" style={{ color: C.ink }}>Returning clients and packages</span>
          <h2 id="returning-h" className="h-lg m-0">Changes, follow-ups and packages</h2>
          <div className="flex flex-wrap gap-3 pt-2">
            <Link to="/login" className="btn-line">Sign in</Link>
            <Link to="/consultations/manage/sample" className="btn-ghost px-0">See a sample booking page<Icon name="arrow" size={16} /></Link>
          </div>
        </Reveal>
        <ul className="m-0 flex list-none flex-col gap-3 p-0">
          {consultTerms.map((t, i) => (
            <li key={t} className="flex gap-4 rounded-[20px] bg-white p-5 text-[17px] leading-relaxed" style={{ boxShadow: "inset 0 0 0 1px #e6e0d8" }}>
              <span className="grid h-8 w-8 flex-none place-items-center rounded-full font-mono text-[13px] text-white" style={{ background: C.solid }}>{i + 1}</span>{t}
            </li>
          ))}
        </ul>
      </section>

      <section className="wrap grid gap-4 py-20 md:grid-cols-3">
        {[
          { c: palette("#6A4BA8"), t: "Your video link", b: "A private video link is emailed once your booking is confirmed. You will need a stable internet connection and somewhere quiet to sit.", i: "globe" },
          { c: palette("#0F7F93"), t: "Your practitioner", b: "Rt. Hon. Priest Kailash is a herbal physician and the founder of Mount Kailash Rejuvenation Centre in Saint Lucia, guiding people through fortification and rejuvenation rooted in traditional practice.", i: "leaf" },
          { c: palette("#B83A6F"), t: "Times and changes", b: "All times are shown in your own timezone and confirmed in Saint Lucia time as well. Your confirmation carries a private link to move or cancel the session.", i: "calendar" },
        ].map((x, i) => (
          <Reveal key={x.t} delay={i * 0.06}>
            <div className="flex h-full flex-col gap-3 rounded-[26px] p-7" style={{ background: x.c.tint }}>
              <span className="grid h-11 w-11 place-items-center rounded-full text-white" style={{ background: x.c.solid }}><Icon name={x.i} size={20} /></span>
              <span className="text-[24px]">{x.t}</span>
              <span className="text-[16px] leading-relaxed text-moss">{x.b}</span>
            </div>
          </Reveal>
        ))}
      </section>

      <section className="grid bg-deep text-cream md:grid-cols-2">
        <img src={sm(media.healerRootCalabash)} alt="Preparing root medicine in a calabash" loading="lazy" decoding="async" className="h-[340px] w-full object-cover md:h-full md:min-h-[480px]" />
        <Reveal className="flex flex-col justify-center gap-5 px-6 py-14 sm:p-14">
          <span className="eyebrow text-[#cbbbe9]">Before you book</span>
          <p className="m-0 text-[clamp(24px,2.6vw,34px)] leading-[1.25]">Consultations are traditional herbal guidance and are not a substitute for diagnosis or treatment by a licensed medical practitioner.</p>
          <p className="m-0 text-[17px] text-[#c9d6ce]">If you are pregnant, nursing, or taking prescribed medication, please say so during your session.</p>
        </Reveal>
      </section>

      <Faq items={FAQ} c={C} title="Before you book" />
    </>
  );
}

function Wizard({ services, priceOf }: { services: ConsultationService[]; priceOf: (s: ConsultationService) => string }) {
  const [step, setStep] = useState(0);
  const [svc, setSvc] = useState<ConsultationService | null>(null);
  const slots = useSlots(svc);
  const dates = Array.from(slots.keys());
  const [day, setDay] = useState<string | null>(null);
  const [slot, setSlot] = useState<Date | null>(null);
  const [f, setF] = useState({ name: "", email: "", phone: "", pkg: "", notes: "", code: "", ok: false });
  const [touched, setTouched] = useState(false);
  const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
  const paid = svc?.requires_payment !== false;
  const labels = ["Session", "Time", "Details", ...(paid ? ["Payment"] : []), "Confirmed"];
  const P = svc ? svcPal(svc) : C;
  const fullTime = (d: Date, z?: string) => d.toLocaleString("en-GB", { weekday: "long", day: "numeric", month: "long", hour: "numeric", minute: "2-digit", timeZone: z });

  const errs: Record<string, string> = {};
  if (f.name.trim().length < 2) errs.name = "Please enter your full name.";
  if (!/^\S+@\S+\.\S+$/.test(f.email)) errs.email = "Please enter a valid email address.";
  if (!paid && !/^\S+@\S+\.\S+$/.test(f.pkg)) errs.pkg = "Enter the email used on your package purchase.";
  if (!f.ok) errs.ok = "Please confirm you understand.";
  const err = (k: string) => (touched ? errs[k] : undefined);
  const go = (n: number) => { setStep(n); document.getElementById("book")?.scrollIntoView({ behavior: scrollBehavior() }); };
  const doneIdx = labels.length - 1;

  return (
    <section id="book" className="wash scroll-mt-20 py-16 sm:py-20" style={{ background: P.tint }}>
      <div className="wrap">
        <div className="mb-8 flex flex-wrap items-center gap-4">
          <span className="text-[15px] text-moss">Step {step + 1} of {labels.length} · {labels[step]}</span>
          <ol className="m-0 flex list-none gap-1.5 p-0" aria-hidden>{labels.map((l, i) => <li key={l} className="h-2 rounded-full transition-all duration-500" style={{ width: i === step ? 36 : 10, background: i <= step ? P.solid : "rgba(25,51,37,.15)" }} />)}</ol>
        </div>

        {step === 0 && (
          <div className="fade">
            <h2 className="h-lg m-0 mb-3">Choose a consultation</h2>
            <p className="lede m-0 mb-8 max-w-[640px]">Select the session that best fits what you’re seeking. Each is a one-to-one meeting with Priest Kailash.</p>
            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
              {services.map((s, i) => {
                const p = svcPal(s), on = svc?.id === s.id;
                return (
                  <button key={s.id} type="button" onClick={() => { setSvc(s); setDay(null); setSlot(null); }} aria-pressed={on}
                    className="lift pop relative flex min-h-[300px] flex-col gap-3 rounded-[26px] border-2 bg-white p-6 text-left" style={{ borderColor: on ? p.solid : "transparent", animationDelay: `${i * 50}ms` }}>
                    <span className="h-14 w-14 rounded-full" style={{ background: `conic-gradient(${p.base} 0 ${s.icon === "package" ? 100 : s.icon === "continuing" ? 75 : 25}%, ${p.tint} 0)` }} aria-hidden />
                    {on && <span className="absolute right-5 top-5 grid h-8 w-8 place-items-center rounded-full text-white" style={{ background: p.solid }}><Icon name="check" size={16} stroke={2.5} /></span>}
                    {s.icon === "package" && <span className="chip" style={{ color: p.ink, borderColor: p.ink }}>Package</span>}
                    <span className="text-[22px] leading-tight">{s.name}</span>
                    <span className="text-[15px] leading-relaxed text-moss">{s.long_description ?? s.description}</span>
                    <span className="mt-auto flex flex-col pt-2"><span className="text-[20px]" style={{ color: p.ink }}>{priceOf(s)}</span><span className="text-[14px] text-muted">{s.duration_display_label} · Online</span></span>
                  </button>
                );
              })}
            </div>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button type="button" disabled={!svc} onClick={() => go(1)} className="btn text-white" style={{ background: P.solid }}>Choose a time<Icon name="arrow" size={18} /></button>
              <span className="text-[14px] text-muted">Sessions booked here are held online by video. For an in-person visit, use “Ask about an in-person visit” above.</span>
            </div>
          </div>
        )}

        {step === 1 && svc && (
          <div className="fade">
            <h2 className="h-lg m-0 mb-3">Choose a date and time</h2>
            <p className="lede m-0 mb-8 max-w-[640px]">Consultations are held on Tuesdays and Thursdays. Times shown in <b className="font-medium">{tz.replace(/_/g, " ")}</b>.</p>
            <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
              <div className="no-scrollbar flex gap-2 overflow-x-auto pb-2 lg:grid lg:grid-cols-4 lg:overflow-visible" role="group" aria-label="Dates">
                {dates.map((d) => {
                  const dt = new Date(d + "T12:00:00"), on = day === d;
                  return (
                    <button key={d} type="button" onClick={() => { setDay(d); setSlot(null); }} aria-pressed={on}
                      className="flex min-w-[96px] flex-none flex-col items-center gap-0.5 rounded-[20px] bg-white px-3 py-4 transition-colors" style={on ? { background: P.solid, color: "#fff" } : undefined}>
                      <span className="text-[13px] uppercase tracking-[0.1em]">{dt.toLocaleDateString("en-GB", { weekday: "short" })}</span>
                      <span className="text-[28px] leading-none">{dt.getDate()}</span>
                      <span className="text-[13px]">{dt.toLocaleDateString("en-GB", { month: "short" })}</span>
                    </button>
                  );
                })}
              </div>
              <div className="rounded-[24px] bg-white p-6">
                {!day ? <p className="m-0 text-[17px] text-moss">Select a date to see the times available.</p> : (
                  <>
                    <p className="m-0 mb-4 text-[18px]">{new Date(day + "T12:00:00").toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long" })}</p>
                    <div className="grid grid-cols-2 gap-2">
                      {(slots.get(day) ?? []).map((t) => (
                        <button key={t.toISOString()} type="button" onClick={() => setSlot(t)} aria-pressed={slot?.getTime() === t.getTime()}
                          className="min-h-[48px] rounded-full border-[1.5px] text-[16px] transition-colors" style={slot?.getTime() === t.getTime() ? { background: P.solid, borderColor: P.solid, color: "#fff" } : { borderColor: P.solid, color: P.ink }}>
                          {t.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" })}
                        </button>
                      ))}
                    </div>
                  </>
                )}
                <p className="m-0 mt-4 text-[13px] text-muted">Preview: times come from the published weekly schedule. The live site shows only open times.</p>
              </div>
            </div>
            <div className="mt-8 flex gap-3"><button type="button" onClick={() => go(0)} className="btn-line">Back</button><button type="button" disabled={!slot} onClick={() => go(2)} className="btn text-white" style={{ background: P.solid }}>Continue<Icon name="arrow" size={18} /></button></div>
          </div>
        )}

        {step === 2 && svc && slot && (
          <div className="fade grid gap-8 lg:grid-cols-[1.4fr_1fr]">
            <div className="flex flex-col gap-4">
              <h2 className="h-lg m-0">Your details</h2>
              <p className="m-0 text-[17px] text-moss">We’ll use these to confirm your booking and send your joining details.</p>
              <div className="grid gap-3.5 sm:grid-cols-2">
                <Field label="Full name" error={err("name")}><input className="input" autoComplete="name" placeholder="Your full name" value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} aria-invalid={!!err("name")} /></Field>
                <Field label="Email address" error={err("email")}><input className="input" type="email" autoComplete="email" placeholder="you@example.com" value={f.email} onChange={(e) => setF({ ...f, email: e.target.value })} aria-invalid={!!err("email")} /></Field>
                <Field label="Phone or WhatsApp (optional)" hint="Include your country code" className="sm:col-span-2"><input className="input" type="tel" autoComplete="tel" value={f.phone} onChange={(e) => setF({ ...f, phone: e.target.value })} /></Field>
                {!paid && <Field label="Email used on your package purchase" error={err("pkg")} hint="This lets us match your booking to the five-session package you already paid for." className="sm:col-span-2"><input className="input" type="email" value={f.pkg} onChange={(e) => setF({ ...f, pkg: e.target.value })} aria-invalid={!!err("pkg")} /></Field>}
                <Field label="Anything you’d like Priest Kailash to know beforehand" hint="Optional." className="sm:col-span-2"><textarea className="input" rows={4} value={f.notes} onChange={(e) => setF({ ...f, notes: e.target.value })} /></Field>
                {paid && <Field label="Discount code" hint="Applied when your time is held." className="sm:col-span-2"><input className="input uppercase" placeholder="Enter a code" value={f.code} onChange={(e) => setF({ ...f, code: e.target.value.toUpperCase() })} /></Field>}
              </div>
              <label className="flex items-start gap-3 text-[16px] leading-snug">
                <input type="checkbox" checked={f.ok} onChange={(e) => setF({ ...f, ok: e.target.checked })} className="mt-0.5 h-6 w-6 flex-none accent-[#6A4BA8]" />
                I understand this consultation is traditional herbal guidance and is not a substitute for diagnosis or treatment by a licensed medical practitioner.
              </label>
              {err("ok") && <span className="err">{errs.ok}</span>}
              <div className="flex gap-3"><button type="button" onClick={() => go(1)} className="btn-line">Back</button>
                <button type="button" onClick={() => { setTouched(true); if (!Object.keys(errs).length) { setTouched(false); go(3); } }} className="btn text-white" style={{ background: P.solid }}>{paid ? "Review and pay" : "Confirm this session"}<Icon name="arrow" size={18} /></button></div>
            </div>
            <Summary svc={svc} slot={slot} fullTime={fullTime} priceOf={priceOf} />
          </div>
        )}

        {paid && step === 3 && svc && slot && (
          <div className="fade grid gap-8 lg:grid-cols-[1.4fr_1fr]">
            <div className="flex flex-col gap-4">
              <h2 className="h-lg m-0">Review and pay</h2>
              <p className="m-0 text-[17px] text-moss">On the live site this time is held for you for a few minutes while you pay.</p>
              <CardForm label={`Pay ${priceOf(svc)} and confirm`} holder={f.name} onValid={() => go(doneIdx)} ink={P.solid} />
              <button type="button" onClick={() => go(2)} className="btn-ghost self-start px-0"><Icon name="back" size={18} />Back to your details</button>
            </div>
            <Summary svc={svc} slot={slot} fullTime={fullTime} priceOf={priceOf} />
          </div>
        )}

        {step === doneIdx && svc && slot && (
          <div className="fade grid gap-8 lg:grid-cols-[1.4fr_1fr]">
            <PreviewSent title="Your booking would now be confirmed." tint="#fff" ink={P.ink}>
              On the live site a confirmation goes to <b className="font-medium">{f.email}</b> with your joining link, a calendar invitation and a private link to reschedule or cancel. Nothing has been booked or charged from this preview.
              <div className="mt-4 flex flex-wrap gap-3">
                <Link to="/consultations/manage/preview" className="btn text-white" style={{ background: P.solid }}>See the manage page</Link>
                <Link to="/shop" className="btn-line">Explore the herbs</Link>
              </div>
            </PreviewSent>
            <Summary svc={svc} slot={slot} fullTime={fullTime} priceOf={priceOf} />
          </div>
        )}
      </div>
    </section>
  );
}

function Summary({ svc, slot, fullTime, priceOf }: { svc: ConsultationService; slot: Date; fullTime: (d: Date, z?: string) => string; priceOf: (s: ConsultationService) => string }) {
  return (
    <aside className="flex flex-col gap-3 self-start rounded-[26px] bg-deep p-7 text-cream">
      <span className="text-[22px]">{svc.name}</span>
      {[["Your time", fullTime(slot)], ["Saint Lucia time", fullTime(slot, "America/St_Lucia")], ["Length", svc.duration_display_label ?? `${svc.duration_minutes} minutes`], ["Format", "Online, private video link"], ["Total", priceOf(svc)]].map(([k, v]) => (
        <span key={k} className="flex flex-col gap-0.5 border-t border-cream/15 pt-3"><span className="text-[13px] uppercase tracking-[0.12em] text-[#c9d6ce]">{k}</span><span className="text-[17px]">{v}</span></span>
      ))}
    </aside>
  );
}
