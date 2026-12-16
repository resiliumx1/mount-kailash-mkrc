import { useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import { useConsultationServices } from "@shared/lib/data";
import type { ConsultationService } from "@shared/lib/types";
import practitioners from "@shared/data/consultation_practitioners.json";
import { media, site, sm } from "@shared/lib/site";
import { consultFormats, consultTerms } from "@shared/lib/policy";
import { useTitle, usd } from "@/lib/hooks";
import { SlotPicker, fmtLC, fmtSlot } from "@/components/SlotPicker";
import { Botanical } from "@/components/Botanical";
import { Accordion, Icon, PreviewRibbon, Reveal, Stamp, Jump } from "@/components/ui";

const FAQ = [
  ["How long is a private consultation with Priest Kailash?", "Sessions run 30 to 45 minutes, one to one with Rt. Hon. Priest Kailash. The full 45 minutes is reserved for you, and a session that finishes early simply ends early."],
  ["How much does a consultation cost?", "A single private consultation is USD 300, which is 810 XCD at our standard rate. The five session package is USD 1,200, and a follow-on session inside an existing package takes no further payment. Payment is taken at the time of booking, which is what reserves the time in the calendar."],
  ["Can I meet online instead of travelling to Saint Lucia?", "Yes. Sessions booked here are held online: a private video link is emailed once the booking is confirmed. To meet at the centre in Saint Lucia, ask the team on WhatsApp."],
  ["When are consultations held?", "Open times are published on this page as Priest Kailash releases them. Only times he has open appear in the calendar, so whatever you can select is genuinely available."],
  ["Can I reschedule or cancel?", "Yes. Every confirmation email contains a private link where you can move your session to another open time or cancel it, subject to the notice period stated on that page."],
  ["Is this medical treatment?", "No. A consultation is traditional herbal guidance rooted in decades of practice with Saint Lucia's mineral rich soil and its botanicals. It is not a substitute for diagnosis or treatment by a licensed medical practitioner."],
  ["What do I need to have ready?", "A stable internet connection and somewhere quiet to sit. The booking form has space for anything you would like him to know beforehand."],
];
const STEPS = ["Session", "Time", "Details", "Review", "Confirmed"];
const KIND: Record<string, string> = { consultation: "Single", package: "Package of five", continuing: "Follow-on", business: "Business" };

export default function Consultations() {
  useTitle("Herbal Consultation in Saint Lucia or Online | Mount Kailash");
  const services = useConsultationServices();
  const pr = (practitioners as { name: string; title: string; bio: string }[])[0];
  const first = services[0];
  const [step, setStep] = useState(0);
  const [svc, setSvc] = useState<ConsultationService | null>(null);
  const [slot, setSlot] = useState<Date | null>(null);
  const [f, setF] = useState({ name: "", email: "", phone: "", pkg: "", notes: "", code: "", ack: false });
  const [tried, setTried] = useState(false);
  const free = svc ? svc.requires_payment === false : false;
  const errs = { name: f.name.trim().length < 2, email: !/^\S+@\S+\.\S+$/.test(f.email), pkg: free && !/^\S+@\S+\.\S+$/.test(f.pkg), ack: !f.ack };
  const go = (n: number) => { setStep(n); document.getElementById("book")?.scrollIntoView({ behavior: "smooth", block: "start" }); };
  const details = (e: FormEvent) => { e.preventDefault(); setTried(true); if (!Object.values(errs).some(Boolean)) go(free ? 4 : 3); };

  return (
    <>
      <section className="wrap grid items-center gap-12 pb-16 pt-6 lg:grid-cols-[1.25fr_1fr]">
        <div className="flex flex-col gap-6">
          <span className="eyebrow">Private practice · Saint Lucia</span>
          <h1 className="h-display text-[clamp(48px,6.6vw,104px)]">A session with Rt. Hon. Priest Kailash</h1>
          <p className="lede max-w-[600px]">One-to-one sessions with Rt. Hon. Priest Kailash, booked here online by video, or in person in Saint Lucia by arrangement. Choose a single consultation, a five session package, a follow-on session from an existing package, or a business consultation. Only open times appear below.</p>
          <ul className="grid max-w-[620px] grid-cols-2 border border-ink font-mono text-[13px] sm:grid-cols-4">
            {[["Length", `${first?.duration_display_label ?? "30–45 minutes"}`], ["From", first?.price_usd ? `${usd(first.price_usd)} USD` : "US$300"], ["Format", "Video or in person"], ["Practice", "Saint Lucia"]].map(([k, v], i) => (
              <li key={k} className={`px-3 py-2.5 ${i % 2 === 0 ? "border-r" : "sm:border-r"} ${i < 2 ? "border-b sm:border-b-0" : ""} border-ink last:border-r-0`}><span className="block text-ink-soft">{k}</span>{v}</li>
            ))}
          </ul>
          <Jump to="book" className="btn-ink self-start"><Icon.calendar className="h-5 w-5" />Choose a session</Jump>
        </div>
        <div className="relative mx-auto w-full max-w-[440px]">
          <img src={sm(media.healerRootCalabash)} alt="Rt. Hon. Priest Kailash, herbal physician and founder of Mount Kailash Rejuvenation Centre" loading="eager" decoding="async" className="aspect-[4/5] w-full border-[12px] border-card object-cover shadow-[0_22px_44px_rgba(29,42,34,.18)]" />
          <Stamp now delay={0.8} className="absolute -left-4 bottom-10" rotate={-7}>By appointment</Stamp>
        </div>
      </section>

      <section className="on-dark bg-canopy text-paper">
        <div className="wrap grid gap-8 py-16 lg:grid-cols-[1fr_1.5fr]">
          <h2 className="font-display text-[clamp(30px,3.2vw,44px)] leading-[1.05]">How do I book a consultation with Priest Kailash?</h2>
          <p className="text-[18px] leading-[1.65] text-paper sm:text-[20px]">For an online session, choose one of the consultations on this page, pick an open time, and pay the fee, which starts at USD 300. The time is reserved for you immediately and a confirmation with a calendar invitation and a private video link arrives by email. Sessions are one to one with Rt. Hon. Priest Kailash himself, and every confirmation includes a link to reschedule or cancel. In-person sessions in Saint Lucia are arranged with the team on WhatsApp, not booked here.</p>
        </div>
      </section>

      {/* two formats, each with its own booking path */}
      <section className="wrap py-20" aria-labelledby="formats-title">
        <span className="eyebrow">Two ways to meet</span>
        <h2 id="formats-title" className="h-display mt-3 text-[clamp(36px,4.2vw,60px)]">Online or in person</h2>
        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {consultFormats.map((c) => (
            <div key={c.id} className="flex flex-col gap-4 rounded-tag border border-ink bg-card p-7 sm:p-9">
              <span className="font-mono text-[12px] uppercase tracking-[.08em] text-ink-soft">{c.id === "online" ? "Book on this page" : "Arranged on WhatsApp"}</span>
              <h3 className="font-display text-[32px] leading-[1.05]">{c.title}</h3>
              <p className="text-[17px] leading-[1.6] text-ink-soft">{c.body}</p>
              <div className="mt-auto pt-2">
                {c.id === "online"
                  ? <Jump to="book" className="btn-ink"><Icon.calendar className="h-5 w-5" />{c.cta}</Jump>
                  : <a href={site.whatsappLink("Hello, I'd like to arrange an in-person consultation with Priest Kailash in Saint Lucia.")} target="_blank" rel="noreferrer" className="btn-line"><Icon.whatsapp className="h-5 w-5" />{c.cta}</a>}
              </div>
            </div>
          ))}
        </div>
        <div className="mt-10 grid gap-6 border-t border-ink pt-8 lg:grid-cols-[260px_1fr]">
          <div>
            <h3 className="font-display text-[26px] leading-tight">Returning clients and packages</h3>
            <Link to="/login" state={{ from: "/consultations" }} className="link-u mt-3 inline-flex min-h-[44px] items-center text-[15px]">Sign in as a returning client</Link>
          </div>
          <ul className="grid gap-3 sm:grid-cols-2">
            {consultTerms.map((t) => <li key={t} className="flex gap-3 text-[16px] leading-[1.55] text-ink-soft"><Icon.check className="mt-1 h-4 w-4 shrink-0 text-moss" />{t}</li>)}
          </ul>
        </div>
      </section>

      {/* wizard (online sessions only) */}
      <section id="book" className="wrap scroll-mt-[84px] py-20" aria-labelledby="book-title">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <p className="font-mono text-[13px]">Step {step + 1} of {STEPS.length} · {STEPS[step]}</p>
          <ol className="flex gap-1.5" aria-hidden>{STEPS.map((s, i) => <li key={s} className={`h-1.5 w-10 rounded-full ${i <= step ? "bg-ink" : "bg-ink/15"}`} />)}</ol>
        </div>
        <PreviewRibbon>Preview mode: times come from the published weekly schedule; nothing is held, charged or emailed.</PreviewRibbon>

        {step === 0 && (
          <div className="mt-8">
            <h2 id="book-title" className="h-display text-[clamp(38px,4.4vw,64px)]">Choose a consultation</h2>
            <p className="lede mb-10 mt-3 max-w-[620px]">Select the session that best fits what you're seeking. Each is a one-to-one meeting with Priest Kailash.</p>
            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
              {services.map((s, i) => (
                <Reveal key={s.id} delay={i * 0.07}>
                  <button type="button" onClick={() => { setSvc(s); go(1); }} aria-pressed={svc?.id === s.id}
                    className={`lift group flex h-full min-h-[330px] w-full flex-col gap-3 rounded-tag border p-6 text-left ${svc?.id === s.id ? "border-ink bg-sulfur" : "border-ink/30 bg-card"}`}>
                    <span className="flex justify-between font-mono text-[12px] text-ink-soft"><span>Card {String(i + 1).padStart(2, "0")}</span><span>{KIND[s.icon ?? ""] ?? "Session"}</span></span>
                    <span className="font-display text-[26px] leading-[1.08]">{s.name.replace(/^MKRC /, "")}</span>
                    <span className="text-[15px] leading-[1.55] text-ink-soft">{s.description}</span>
                    <span className="mt-auto border-t border-ink/30 pt-3 font-mono text-[14px]">
                      <span className="block text-[20px]">{s.requires_payment === false ? "No payment required" : `${usd(Number(s.price_usd))} USD`}</span>
                      <span className="text-ink-soft">{s.duration_display_label} · Online</span>
                    </span>
                    <span className="inline-flex items-center gap-2 text-[15px] font-medium">Choose <Icon.arrow className="h-4 w-4 transition-transform group-hover:translate-x-1" /></span>
                  </button>
                </Reveal>
              ))}
            </div>
            <p className="mt-6 font-mono text-[12px] text-ink-soft">Sessions booked here are held online; you'll receive joining details by email once your booking is confirmed. For an in-person visit in Saint Lucia, <a href={site.whatsappLink("Hello, I'd like to arrange an in-person consultation with Priest Kailash in Saint Lucia.")} target="_blank" rel="noreferrer" className="link-u">message the team on WhatsApp</a>.</p>
          </div>
        )}

        {step === 1 && svc && (
          <div className="mt-8">
            <h2 className="h-display text-[clamp(38px,4.4vw,64px)]">Choose a date and time</h2>
            <p className="lede mb-10 mt-3">{svc.name.replace(/^MKRC /, "")} · {svc.duration_display_label}</p>
            <div className="rounded-tag bg-card p-5 sm:p-8"><SlotPicker value={slot} onChange={setSlot} /></div>
            <div className="mt-6 flex flex-wrap gap-3"><button type="button" onClick={() => go(0)} className="btn-line">Back</button><button type="button" disabled={!slot} onClick={() => go(2)} className="btn-ink disabled:opacity-40">Continue <Icon.arrow className="h-5 w-5" /></button></div>
          </div>
        )}

        {step === 2 && svc && slot && (
          <form onSubmit={details} noValidate className="mt-8 max-w-[820px]">
            <h2 className="h-display text-[clamp(38px,4.4vw,64px)]">Your details</h2>
            <p className="lede mb-8 mt-3">We'll use these to confirm your booking and send your joining details. <span className="font-mono text-[15px]">{fmtSlot(slot)}</span></p>
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="field sm:col-span-2"><span>Full name *</span><input className="input" placeholder="Your full name" value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} aria-invalid={tried && errs.name} />{tried && errs.name && <em className="err not-italic">Please enter your name.</em>}</label>
              <label className="field"><span>Email address *</span><input type="email" className="input" placeholder="you@example.com" value={f.email} onChange={(e) => setF({ ...f, email: e.target.value })} aria-invalid={tried && errs.email} />{tried && errs.email && <em className="err not-italic">Enter a valid email address.</em>}</label>
              <label className="field"><span>Phone or WhatsApp (optional)</span><input type="tel" className="input" placeholder="Include your country code" value={f.phone} onChange={(e) => setF({ ...f, phone: e.target.value })} /></label>
              {free && <label className="field sm:col-span-2"><span>Email used on your package purchase *</span><input type="email" className="input" value={f.pkg} onChange={(e) => setF({ ...f, pkg: e.target.value })} aria-invalid={tried && errs.pkg} /><em className="font-mono text-[12px] not-italic text-ink-soft">This lets us match your booking to the five-session package you already paid for. No payment is required.</em></label>}
              <label className="field sm:col-span-2"><span>Anything you'd like Priest Kailash to know beforehand</span><textarea rows={4} className="input" value={f.notes} onChange={(e) => setF({ ...f, notes: e.target.value })} /></label>
              {!free && <label className="field"><span>Discount code</span><input className="input font-mono uppercase" placeholder="Enter a code" value={f.code} onChange={(e) => setF({ ...f, code: e.target.value.toUpperCase() })} /></label>}
              <label className="flex cursor-pointer items-start gap-3 text-[15px] leading-[1.55] sm:col-span-2"><input type="checkbox" checked={f.ack} onChange={(e) => setF({ ...f, ack: e.target.checked })} className="mt-1 h-5 w-5 shrink-0 accent-[#1F3A2B]" aria-invalid={tried && errs.ack} />I understand this consultation is traditional herbal guidance and is not a substitute for diagnosis or treatment by a licensed medical practitioner.</label>
              {tried && errs.ack && <p className="err sm:col-span-2">Please confirm you understand.</p>}
            </div>
            <div className="mt-8 flex flex-wrap gap-3"><button type="button" onClick={() => go(1)} className="btn-line">Back</button><button className="btn-ink">{free ? "Confirm this session" : "Review and pay"} <Icon.arrow className="h-5 w-5" /></button></div>
          </form>
        )}

        {step === 3 && svc && slot && (
          <div className="mt-8 grid items-start gap-10 lg:grid-cols-[1.2fr_1fr]">
            <div>
              <h2 className="h-display text-[clamp(38px,4.4vw,64px)]">Review your booking</h2>
              <p className="lede mt-3">Please check the details below before continuing to payment.</p>
              <dl className="mt-8 border-t border-ink font-mono text-[14px]">
                {[["Session", svc.name], ["Format", "Online, private video link"], ["Your time", fmtSlot(slot)], ["Saint Lucia time", fmtLC(slot)], ["Length", svc.duration_display_label ?? ""], ["Reference", "MK-PREVIEW"], ["Total", `${usd(Number(svc.price_usd))} USD`]].map(([k, v]) => (
                  <div key={k} className="grid grid-cols-[150px_1fr] border-b border-ink/30 py-3"><dt className="text-ink-soft">{k}</dt><dd>{v}</dd></div>
                ))}
              </dl>
            </div>
            <div className="relative bg-card p-6 shadow-[0_18px_40px_rgba(29,42,34,.12)] sm:p-8">
              <span className="tape -top-2.5 left-8" aria-hidden />
              <p className="tag-mono flex items-center gap-2"><Icon.lock className="h-4 w-4" />Secure checkout</p>
              <p className="mt-3 text-[15px] text-ink-soft">On the live site your time is held for a few minutes while you pay by card. Card details go straight to the payment processor.</p>
              <button type="button" onClick={() => go(4)} className="btn-ink mt-6 w-full">Pay {usd(Number(svc.price_usd))} and confirm · preview</button>
              <button type="button" onClick={() => go(2)} className="mt-3 inline-flex min-h-[44px] items-center gap-2 text-[15px] underline underline-offset-4"><Icon.back className="h-4 w-4" />Back to your details</button>
            </div>
          </div>
        )}

        {step === 4 && svc && slot && (
          <div className="mt-8 grid items-center gap-10 lg:grid-cols-[1.3fr_1fr]">
            <div className="flex flex-col gap-5">
              <div className="flex gap-3"><Stamp now>Confirmed</Stamp><Stamp now tone="ink" rotate={4} delay={0.5}>Preview</Stamp></div>
              <h2 className="h-display text-[clamp(40px,5vw,72px)]">Your booking is confirmed</h2>
              <p className="lede">On the live site a confirmation goes to <b className="font-medium text-ink">{f.email}</b> with your joining link and a calendar invitation. Nothing was sent from this preview.</p>
              <dl className="border-t border-ink font-mono text-[14px]">
                {[["Your time", fmtSlot(slot)], ["Saint Lucia time", fmtLC(slot)], ["Payment", free ? "Covered by your package" : `${usd(Number(svc.price_usd))} USD`], ["Where", "Online, private video link"]].map(([k, v]) => <div key={k} className="grid grid-cols-[150px_1fr] border-b border-ink/30 py-3"><dt className="text-ink-soft">{k}</dt><dd>{v}</dd></div>)}
              </dl>
              <div className="flex flex-wrap gap-3"><Link to="/consultations/manage/sample" className="btn-ink">Manage this booking</Link><Link to="/shop" className="btn-line">Explore the herbs</Link><button type="button" onClick={() => { setStep(0); setSlot(null); setSvc(null); setTried(false); }} className="btn-line">Start again</button></div>
            </div>
            <Botanical kind="vervain" seed={8} className="mx-auto h-[360px] text-ink/70" />
          </div>
        )}
      </section>

      {/* practical */}
      <section className="bg-paper py-20">
        <div className="wrap">
          <span className="eyebrow">Practical details</span>
          <div className="mt-6 grid gap-px overflow-hidden rounded-tag border border-ink bg-ink md:grid-cols-3">
            {[["Online", "A private video link is emailed once your booking is confirmed. You will need a stable internet connection and somewhere quiet to sit."], ["Come prepared", "Please come prepared to share your health history: any medication you are taking and anything you have already tried."], ["Times and changes", "All times are shown in your own timezone and confirmed in Saint Lucia time as well. Your confirmation carries a private link to move or cancel the session."]].map(([t, d], i) => (
              <div key={t} className="flex flex-col gap-3 bg-card p-7"><span className="font-mono text-[12px] text-ink-soft">{String(i + 1).padStart(2, "0")}</span><h3 className="font-display text-[28px]">{t}</h3><p className="text-[16px] leading-[1.6] text-ink-soft">{d}</p></div>
            ))}
          </div>
          {pr && (
            <figure className="mt-16 grid gap-6 lg:grid-cols-[220px_1fr]">
              <figcaption><span className="eyebrow">Your practitioner</span><p className="mt-2 font-display text-[26px] leading-tight">{pr.name}</p><p className="mt-1 font-mono text-[12px] text-ink-soft">{pr.title}</p></figcaption>
              <blockquote className="font-display text-[clamp(24px,2.4vw,32px)] leading-[1.3]">{pr.bio}</blockquote>
            </figure>
          )}
        </div>
      </section>

      <section className="wrap grid gap-10 pb-24 pt-20 lg:grid-cols-[1fr_1.6fr]" aria-labelledby="cfaq">
        <div className="flex flex-col gap-4"><span className="eyebrow">Questions</span><h2 id="cfaq" className="h-display text-[clamp(36px,4vw,58px)]">Before you book</h2>
          <p className="mt-4 border-l-[3px] border-seal pl-4 text-[15px] leading-[1.6] text-ink-soft">Consultations are traditional herbal guidance and are not a substitute for diagnosis or treatment by a licensed medical practitioner. If you are pregnant, nursing, or taking prescribed medication, please say so during your session.</p>
        </div>
        <Accordion items={FAQ.map(([q, a]) => ({ q, a }))} />
      </section>
    </>
  );
}
