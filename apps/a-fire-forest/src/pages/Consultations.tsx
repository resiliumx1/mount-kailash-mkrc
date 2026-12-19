import { useState } from "react";
import { Link } from "react-router-dom";
import { useConsultationServices } from "@shared/lib/data";
import { media, site, sm } from "@shared/lib/site";
import { consultFormats, consultTerms } from "@shared/lib/policy";
import { Btn, Checkbox, Eyebrow, Faq, Field, PreviewRibbon, Reveal, Words, isEmail, useTitle, scrollBehavior } from "../lib/ui";
import { consultFaqs } from "../lib/content";
import { SlotPicker, fmtSlot, userTz } from "../lib/slots";
import { ICalendar, ICheck, IClock, ILeaf, IPin, IShield, IVideo, IWhatsApp } from "../lib/icons";

const STEPS = ["Session", "Time", "Details", "Review", "Confirmed"];

export default function Consultations() {
  useTitle("Herbal Consultation in Saint Lucia or Online | Mount Kailash", "Book a private herbal wellness consultation with Rt Hon Priest Kailash K Leonce by video.");
  const services = useConsultationServices();
  const [step, setStep] = useState(0);
  const [sid, setSid] = useState<string | null>(null);
  const [slot, setSlot] = useState<Date | null>(null);
  const [f, setF] = useState({ name: "", email: "", phone: "", pkg: "", notes: "", code: "", agree: false });
  const [tried, setTried] = useState(false);
  const svc = services.find((s) => s.id === sid);
  const free = svc && !svc.requires_payment;
  const e = { name: f.name.trim().length > 1 ? "" : "Please enter your full name.", email: isEmail(f.email) ? "" : "Enter a valid email address.", pkg: !free || isEmail(f.pkg) ? "" : "Enter the email used on your package purchase.", agree: f.agree ? "" : "Please confirm you understand." };
  const go = (n: number) => { setStep(n); document.getElementById("book")?.scrollIntoView({ behavior: scrollBehavior(), block: "start" }); };
  const ref = "MK-PREVIEW";
  const tz = userTz();

  return (
    <>
      <section className="wrap grid items-center gap-12 pb-20 pt-8 lg:grid-cols-[1.25fr_1fr] lg:pt-14">
        <div className="flex flex-col gap-6">
          <Eyebrow>Private practice · Saint Lucia</Eyebrow>
          <Words text="A session with Rt. Hon. Priest Kailash" className="m-0 text-[clamp(48px,6.5vw,104px)] font-light leading-[0.95] tracking-[-0.03em]" />
          <p className="fade m-0 max-w-xl text-[19px] leading-relaxed text-body" style={{ animationDelay: "1.1s" }}>One-to-one sessions by video, booked on the calendar below: a single consultation, a five session package, a follow-on session from an existing package, or a business consultation. In-person visits in Saint Lucia are arranged on WhatsApp.</p>
          <ul className="m-0 flex list-none flex-wrap gap-x-7 gap-y-2 p-0 text-[16px] text-ash">
            <li className="flex items-center gap-2"><IClock size={18} className="text-ember" />30–45 minutes, one to one</li>
            <li className="flex items-center gap-2"><ILeaf size={18} className="text-ember" />From US$300</li>
            <li className="flex items-center gap-2"><IVideo size={18} className="text-ember" />Online video room</li>
          </ul>
          <div className="flex flex-wrap gap-3"><Btn onClick={() => document.getElementById("book")?.scrollIntoView({ behavior: scrollBehavior(), block: "start" })}>Book a session</Btn></div>
        </div>
        <Reveal className="relative mx-auto w-full max-w-[460px]">
          <div className="glow ph rounded-full"><img src={sm(media.healerRootCalabash)} alt="A healer scraping a root into a calabash bowl" className="aspect-square w-full rounded-full object-cover object-top" /></div>
        </Reveal>
      </section>

      {/* two formats, each with its own booking path (review C1) */}
      <section aria-labelledby="formats-h" className="wrap pb-20">
        <h2 id="formats-h" className="m-0 mb-6 text-[22px] font-normal text-ash">Two ways to meet</h2>
        <div className="grid gap-4 md:grid-cols-2">
          {consultFormats.map((c) => {
            const online = c.id === "online";
            return (
              <div key={c.id} className={`flex flex-col gap-4 rounded-[28px] p-6 sm:p-9 ${online ? "bg-char" : "bg-moss"}`}>
                <span className="flex items-center gap-2 text-[15px] text-ember">{online ? <IVideo size={18} /> : <IPin size={18} />}{online ? "Book on this page" : "Arranged with the team"}</span>
                <h3 className="m-0 text-[clamp(28px,2.8vw,38px)] font-light leading-tight">{c.title}</h3>
                <p className="m-0 text-[17px] leading-relaxed text-body">{c.body}</p>
                <div className="mt-auto pt-2">
                  {online
                    ? <Btn onClick={() => document.getElementById("book")?.scrollIntoView({ behavior: scrollBehavior(), block: "start" })}><ICalendar size={18} /> {c.cta}</Btn>
                    : <Btn v="ghost" href={site.whatsappLink("Hello, I'd like to arrange an in-person consultation with Priest Kailash in Saint Lucia.")} ext><IWhatsApp size={18} /> {c.cta}</Btn>}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* wizard */}
      <section id="book" className="scroll-mt-24 bg-moss2 px-site py-20">
        <div className="mx-auto max-w-[1200px]">
          <div className="mb-10 flex flex-wrap items-center justify-between gap-4">
            <p className="m-0 text-[15px] text-ash">Step {step + 1} of {STEPS.length} · {STEPS[step]}</p>
            <ol className="m-0 flex list-none gap-2 p-0" aria-hidden="true">{STEPS.map((s, i) => <li key={s} className={`h-1.5 w-10 rounded-full transition-colors ${i <= step ? "bg-ember" : "bg-line2"}`} />)}</ol>
          </div>

          {step === 0 && (
            <div className="fade">
              <h2 className="m-0 text-[clamp(36px,4vw,60px)] font-light leading-none">Choose a consultation</h2>
              <p className="m-0 mb-8 mt-3 text-[18px] text-ash">Select the session that best fits what you're seeking. Each is a one-to-one meeting with Priest Kailash.</p>
              <div className="grid gap-4 md:grid-cols-2">
                {services.map((s) => (
                  <button key={s.id} type="button" onClick={() => setSid(s.id)} aria-pressed={sid === s.id}
                    className={`card relative flex flex-col gap-3 rounded-[24px] border-2 p-7 text-left ${sid === s.id ? "border-ember bg-char" : "border-transparent bg-night"}`}>
                    {sid === s.id && <span className="absolute right-5 top-5 grid h-8 w-8 place-items-center rounded-full bg-ember text-coal"><ICheck size={16} /></span>}
                    {/package/i.test(s.icon ?? "") && <span className="w-fit rounded-full bg-char px-3 py-1 text-[13px] text-flame">Package</span>}
                    <span className="pr-10 text-[26px] font-light leading-tight">{s.name}</span>
                    <span className="text-[16px] leading-relaxed text-ash">{s.long_description ?? s.description}</span>
                    <span className="mt-auto flex flex-wrap items-baseline gap-x-4 pt-2 text-[15px] text-stone"><span className="text-[24px] font-light text-cream">{s.requires_payment ? `US$${s.price_usd?.toLocaleString()}` : "No payment required"}</span>{s.duration_display_label} · Online</span>
                  </button>
                ))}
              </div>
              <p className="m-0 mt-6 text-[15px] text-stone">Sessions booked here are held online by video; joining details arrive by email once your booking is confirmed. For an in-person visit in Saint Lucia, message the team on WhatsApp.</p>
              <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2"><button type="button" disabled={!sid} aria-describedby={!sid ? "pick-first" : undefined} onClick={() => go(1)} className="btn-ember min-h-[54px] rounded-full px-8 text-[17px] font-medium">Choose a time →</button>{!sid && <span id="pick-first" className="text-[15px] text-ash">Select a session above first.</span>}</div>
            </div>
          )}

          {step === 1 && (
            <div className="fade">
              <h2 className="m-0 text-[clamp(36px,4vw,60px)] font-light leading-none">Choose a date and time</h2>
              <p className="m-0 mb-8 mt-3 text-[18px] text-ash">Consultations are held on Tuesdays and Thursdays. Select a date to see the times available.</p>
              <SlotPicker value={slot} onChange={setSlot} />
              <p className="m-0 mt-4 text-[14px] text-stone">Preview: times follow the published weekly schedule. The live calendar shows only times that are still open.</p>
              <div className="mt-8 flex gap-3"><button type="button" onClick={() => go(0)} className="btn-ghost min-h-[54px] rounded-full px-7">Back</button><button type="button" disabled={!slot} onClick={() => go(2)} className="btn-ember min-h-[54px] rounded-full px-8 text-[17px] font-medium">Continue →</button></div>
            </div>
          )}

          {step === 2 && (
            <form className="fade" noValidate onSubmit={(x) => { x.preventDefault(); setTried(true); if (Object.values(e).every((v) => !v)) go(3); }}>
              <h2 className="m-0 text-[clamp(36px,4vw,60px)] font-light leading-none">Your details</h2>
              <p className="m-0 mb-8 mt-3 flex items-center gap-2 text-[18px] text-ash"><ICalendar size={18} className="text-ember" />{slot && fmtSlot(slot, tz)}</p>
              <div className="grid max-w-3xl gap-5 sm:grid-cols-2">
                <Field label="Full name *" error={tried && e.name}><input className="field" placeholder="Your full name" value={f.name} onChange={(x) => setF({ ...f, name: x.target.value })} aria-invalid={!!(tried && e.name)} /></Field>
                <Field label="Email address *" error={tried && e.email}><input className="field" type="email" placeholder="you@example.com" value={f.email} onChange={(x) => setF({ ...f, email: x.target.value })} aria-invalid={!!(tried && e.email)} /></Field>
                <Field label="Phone or WhatsApp (optional)" hint="Include your country code" className="sm:col-span-2"><input className="field" type="tel" value={f.phone} onChange={(x) => setF({ ...f, phone: x.target.value })} /></Field>
                {free && <Field label="Email used on your package purchase *" error={tried && e.pkg} hint="This lets us match your booking to the five-session package you already paid for." className="sm:col-span-2"><input className="field" type="email" value={f.pkg} onChange={(x) => setF({ ...f, pkg: x.target.value })} /></Field>}
                <Field label="Anything you'd like Priest Kailash to know beforehand" hint="Optional." className="sm:col-span-2"><textarea rows={4} className="field" value={f.notes} onChange={(x) => setF({ ...f, notes: x.target.value })} /></Field>
                {!free && <Field label="Discount code" hint="Applied when your time is held."><input className="field uppercase" placeholder="Enter a code" value={f.code} onChange={(x) => setF({ ...f, code: x.target.value.toUpperCase() })} /></Field>}
                <div className="sm:col-span-2"><Checkbox checked={f.agree} onChange={(v) => setF({ ...f, agree: v })}>I understand this consultation is traditional herbal guidance and is not a substitute for diagnosis or treatment by a licensed medical practitioner.</Checkbox>{tried && e.agree && <span className="text-[14px] text-[#f0a08a]">{e.agree}</span>}</div>
              </div>
              <div className="mt-8 flex gap-3"><button type="button" onClick={() => go(1)} className="btn-ghost min-h-[54px] rounded-full px-7">Back</button><button type="submit" className="btn-ember min-h-[54px] rounded-full px-8 text-[17px] font-medium">{free ? "Confirm this session →" : "Review and pay →"}</button></div>
            </form>
          )}

          {step === 3 && svc && slot && (
            <div className="fade grid gap-10 lg:grid-cols-[1fr_1fr]">
              <div>
                <h2 className="m-0 text-[clamp(36px,4vw,60px)] font-light leading-none">Review your booking</h2>
                <dl className="m-0 mt-8 flex flex-col border-t border-line2">
                  {[["Session", svc.name], ["Format", "Online, private video link"], ["Your time", fmtSlot(slot, tz)], ["Saint Lucia time", fmtSlot(slot, "America/St_Lucia")], ["Length", svc.duration_display_label ?? ""], ["Total", svc.requires_payment ? `US$${svc.price_usd?.toLocaleString()}` : "Covered by your package"]].map(([a, b]) => (
                    <div key={a} className="grid grid-cols-[140px_1fr] gap-4 border-b border-line2 py-4 text-[17px]"><dt className="text-ash">{a}</dt><dd className="m-0">{b}</dd></div>
                  ))}
                </dl>
              </div>
              <div className="flex flex-col gap-5 rounded-[28px] bg-night p-7">
                <PreviewRibbon>Preview: no time is held and no card is charged. On the live site your time is held for a few minutes while you pay.</PreviewRibbon>
                {svc.requires_payment && <div className="grid gap-4 sm:grid-cols-2">
                  <Field label="Card number" className="sm:col-span-2"><input className="field" inputMode="numeric" placeholder="1234 5678 9012 3456" /></Field>
                  <Field label="Expiry"><input className="field" placeholder="MM/YY" /></Field>
                  <Field label="CVV"><input className="field" placeholder="123" /></Field>
                </div>}
                <button type="button" onClick={() => go(4)} className="btn-ember min-h-[56px] rounded-full text-[17px] font-medium">{svc.requires_payment ? `Pay US$${svc.price_usd} and confirm` : "Confirm this session"}</button>
                <p className="m-0 text-[14px] text-stone">Card details go straight to our payment processor and never touch our servers.</p>
                <button type="button" onClick={() => go(2)} className="link-u w-fit text-[15px]">Back to your details</button>
              </div>
            </div>
          )}

          {step === 4 && svc && slot && (
            <div className="fade relative overflow-hidden rounded-[28px] bg-night p-8 sm:p-12">
              <span aria-hidden="true" className="absolute -right-20 -top-20 h-72 w-72 rounded-full" style={{ background: "radial-gradient(closest-side, rgba(232,163,107,.28), transparent)" }} />
              <span className="mb-4 inline-flex rounded-full bg-char px-3 py-1 text-[13px] uppercase tracking-[0.14em] text-flame">Preview</span>
              <h2 className="m-0 text-[clamp(36px,4vw,60px)] font-light leading-none">Your booking is confirmed</h2>
              <p className="m-0 mt-4 max-w-2xl text-[18px] leading-relaxed text-body">On the live site a confirmation goes to <strong className="font-medium text-cream">{f.email}</strong>, with your joining link and a calendar invitation. Your reference would look like <strong className="font-medium text-cream">{ref}</strong>. Nothing was booked from this preview.</p>
              <p className="m-0 mt-4 text-[17px]">{fmtSlot(slot, tz)}</p>
              <div className="mt-8 flex flex-wrap gap-3"><Btn to="/consultations/manage/sample" v="cream">Manage this booking</Btn><Btn to="/shop" v="ghost">Explore the herbs</Btn></div>
            </div>
          )}
        </div>
      </section>

      {/* returning clients, packages and changes (review C2) */}
      <section aria-labelledby="terms-h" className="wrap grid gap-10 py-24 lg:grid-cols-[1fr_1.4fr]">
        <div className="flex flex-col gap-4">
          <Eyebrow>Returning clients and packages</Eyebrow>
          <h2 id="terms-h" className="m-0 text-[clamp(34px,3.6vw,52px)] font-light leading-tight">Booking, changes and your sessions</h2>
          <p className="m-0 text-[17px] leading-relaxed text-body">Rt. Hon. Priest Kailash, herbal physician and founder of Mount Kailash Rejuvenation Centre, holds every session himself.</p>
          <div className="flex flex-wrap gap-3 pt-2"><Btn to="/login" v="ghost">Sign in as a returning client</Btn><Btn to="/consultations/manage/sample" v="text">See how managing a booking works</Btn></div>
        </div>
        <ul className="m-0 flex list-none flex-col border-t border-line p-0">
          {consultTerms.map((t) => <li key={t} className="flex items-start gap-4 border-b border-line py-5 text-[18px] leading-relaxed text-body"><ICheck size={18} className="mt-1.5 shrink-0 text-ember" />{t}</li>)}
        </ul>
      </section>

      <div className="wrap pb-16"><Faq items={consultFaqs} title="Before you book" /></div>
      <p className="wrap m-0 flex max-w-4xl items-start gap-3 pb-24 text-[15px] leading-relaxed text-stone"><IShield size={20} className="mt-0.5 shrink-0 text-ember" /><span>Consultations are traditional herbal guidance and are not a substitute for diagnosis or treatment by a licensed medical practitioner. If you are pregnant, nursing, or taking prescribed medication, please say so during your session. <Link to="/retreats" className="link-u">Or come and stay on the mountain.</Link></span></p>
    </>
  );
}
