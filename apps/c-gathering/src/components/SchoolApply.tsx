import { useState } from "react";
import { site } from "@shared/lib/site";
import { Field, I, PreviewDone } from "./ui";
import { SCHOOL, admissionsLink } from "../lib/school";
import { emailOk } from "../lib/util";

const BACKGROUNDS = ["New to herbal medicine", "Some self-study", "Health or wellness practitioner", "Medical or nursing background", "Other"];

/**
 * Application before payment (review K2): every "Apply" on the school pages lands here.
 * Preview only: nothing is saved or sent, and no payment is ever taken at this step.
 */
export function SchoolApply({ tone = "cream" }: { tone?: "cream" | "green" }) {
  const [f, setF] = useState({ name: "", email: "", country: "", background: "", why: "" });
  const [tried, setTried] = useState(false);
  const [done, setDone] = useState(false);
  const errs = {
    name: f.name.trim() ? "" : "Please enter your name.",
    email: emailOk(f.email) ? "" : "Please enter a valid email.",
    why: f.why.trim().length > 10 ? "" : "A sentence or two about why you want to study helps admissions.",
  };
  const light = tone === "cream";
  return (
    <section id="apply" aria-labelledby="apply-h" className={`scroll-mt-24 ${light ? "on-cream bg-cream text-green" : "bg-green-deep text-cream"}`}>
      <div className="wrap grid gap-12 py-20 sm:py-24 lg:grid-cols-[1fr_1.3fr] lg:gap-20">
        <div className="flex flex-col gap-5">
          <span className={`eyebrow ${light ? "!text-green-leaf" : ""}`}>Apply · step one of two</span>
          <h2 id="apply-h" className="h-sec m-0">Send your <i className={light ? "" : "text-gold"}>application.</i></h2>
          <p className={`m-0 text-[18px] leading-relaxed ${light ? "text-ink-soft" : "text-mist"}`}>Applying is free. Admissions reads every application, then replies with the next intake, class size and fees in writing. You only pay after you have accepted a place.</p>
          <ol className={`m-0 list-none space-y-3 p-0 text-[16px] ${light ? "text-ink-soft" : "text-mist"}`}>
            <li className="flex gap-3"><span className="font-serif text-[22px] leading-none">1</span>Apply here: name, email and a few lines about you.</li>
            <li className="flex gap-3"><span className="font-serif text-[22px] leading-none">2</span>Admissions confirms your place, dates and fees. Enrolment and payment come after that.</li>
          </ol>
          <a href={admissionsLink()} target="_blank" rel="noreferrer" className={`btn w-fit ${light ? "btn-ghost-dark" : "btn-ghost"}`}>{I.whatsapp({ size: 16 })} Or speak to admissions</a>
          <p className={`m-0 text-[14px] ${light ? "text-ink-soft" : "text-mist"}`}>{SCHOOL.facts} Email: {site.serviceEmail}</p>
        </div>
        {done ? (
          <PreviewDone tone={light ? "cream" : "green"} title="Application received." body={<>On the live site your application would go to admissions, who reply by email. Nothing was saved or sent from this preview, and no payment is taken at this step.</>} />
        ) : (
          <form noValidate onSubmit={(e) => { e.preventDefault(); setTried(true); if (!Object.values(errs).some(Boolean)) setDone(true); }}
            className={`grid gap-5 rounded-[28px] p-7 sm:grid-cols-2 sm:p-10 ${light ? "bg-cream-card" : "on-cream bg-cream text-green"}`}>
            <Field label="Full name *" error={tried ? errs.name || undefined : undefined}><input className="input" autoComplete="name" value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} aria-invalid={tried && !!errs.name} /></Field>
            <Field label="Email *" error={tried ? errs.email || undefined : undefined}><input className="input" type="email" autoComplete="email" value={f.email} onChange={(e) => setF({ ...f, email: e.target.value })} aria-invalid={tried && !!errs.email} /></Field>
            <Field label="Country"><input className="input" autoComplete="country-name" value={f.country} onChange={(e) => setF({ ...f, country: e.target.value })} /></Field>
            <Field label="Your background"><select className="input" value={f.background} onChange={(e) => setF({ ...f, background: e.target.value })}><option value="">Choose one</option>{BACKGROUNDS.map((b) => <option key={b}>{b}</option>)}</select></Field>
            <Field label="Why do you want to study? *" className="sm:col-span-2" error={tried ? errs.why || undefined : undefined}><textarea className="input min-h-[120px]" value={f.why} onChange={(e) => setF({ ...f, why: e.target.value })} aria-invalid={tried && !!errs.why} /></Field>
            <div className="flex flex-wrap items-center gap-4 sm:col-span-2">
              <button type="submit" className="btn-green">Send application {I.arrow({ size: 18 })}</button>
              <span className="text-[14px] text-ink-soft">Preview: nothing is saved or sent. No payment.</span>
            </div>
          </form>
        )}
      </div>
    </section>
  );
}
