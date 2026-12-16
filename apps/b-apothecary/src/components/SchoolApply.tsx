import { useState } from "react";
import { Field, PreviewSent } from "./bits";
import { Icon } from "./Icon";
import { SECTION } from "../lib/colour";
import { ADMISSIONS, COHORT, CREDENTIAL, LENGTH, PLANS, money } from "../lib/school";

const C = SECTION.school;

/**
 * Application form for the Herbal Physician programme. It comes before any payment:
 * admissions confirm intake, class size, length and fees in writing first.
 * Preview only: nothing is sent or charged.
 */
export function SchoolApply({ id = "apply" }: { id?: string }) {
  const [f, setF] = useState({ name: "", email: "", phone: "", country: "", background: "", why: "", plan: "", ok: false });
  const [touched, setTouched] = useState(false);
  const [sent, setSent] = useState(false);
  const e: Record<string, string> = {};
  if (f.name.trim().length < 2) e.name = "Please enter your full name.";
  if (!/^\S+@\S+\.\S+$/.test(f.email)) e.email = "Please enter a valid email address.";
  if (!f.country.trim()) e.country = "Please tell us where you live.";
  if (f.why.trim().length < 10) e.why = "A sentence or two is enough.";
  if (!f.ok) e.ok = "Please confirm you have read this.";
  const err = (k: string) => (touched ? e[k] : undefined);

  return (
    <section id={id} className="wash scroll-mt-36 py-20" style={{ background: C.tint }} aria-labelledby={`${id}-h`}>
      <div className="wrap grid gap-10 lg:grid-cols-[1fr_1.4fr]">
        <div className="flex flex-col gap-4">
          <span className="eyebrow" style={{ color: C.ink }}>Apply</span>
          <h2 id={`${id}-h`} className="h-lg m-0">Apply for the {CREDENTIAL}</h2>
          <p className="m-0 text-[18px] leading-relaxed text-moss">Admission is by application. Send this form first: admissions reply with the next intake date, class size, programme length and fees in writing. Nothing is paid at this step.</p>
          <ul className="m-0 flex list-none flex-col gap-2 p-0 text-[16px]">
            {[COHORT, LENGTH, "No payment until your application is accepted"].map((x) => (
              <li key={x} className="flex gap-3"><span style={{ color: C.ink }}><Icon name="check" size={18} /></span>{x}</li>
            ))}
          </ul>
          <a href={ADMISSIONS} target="_blank" rel="noreferrer" className="btn-line self-start">Or speak to admissions on WhatsApp</a>
        </div>
        {sent ? (
          <PreviewSent title="Your application would now be sent to admissions." tint="#fff" ink={C.ink} onReset={() => { setSent(false); setTouched(false); }}>
            On the live site admissions receive this and reply to <b className="font-medium">{f.email}</b> with the intake details. Nothing has been sent or charged from this preview.
          </PreviewSent>
        ) : (
          <form noValidate onSubmit={(ev) => { ev.preventDefault(); setTouched(true); if (!Object.keys(e).length) setSent(true); }} className="grid gap-4 rounded-[28px] bg-white p-6 sm:grid-cols-2 sm:p-8">
            <Field label="Full name" error={err("name")}><input className="input" autoComplete="name" value={f.name} onChange={(x) => setF({ ...f, name: x.target.value })} aria-invalid={!!err("name")} /></Field>
            <Field label="Email" error={err("email")}><input className="input" type="email" autoComplete="email" value={f.email} onChange={(x) => setF({ ...f, email: x.target.value })} aria-invalid={!!err("email")} /></Field>
            <Field label="Phone or WhatsApp (optional)" hint="Include your country code"><input className="input" type="tel" autoComplete="tel" value={f.phone} onChange={(x) => setF({ ...f, phone: x.target.value })} /></Field>
            <Field label="Country you live in" error={err("country")}><input className="input" autoComplete="country-name" value={f.country} onChange={(x) => setF({ ...f, country: x.target.value })} aria-invalid={!!err("country")} /></Field>
            <Field label="Your background (optional)" hint="No prior experience is required." className="sm:col-span-2"><input className="input" placeholder="For example: nurse, career changer, herbal enthusiast" value={f.background} onChange={(x) => setF({ ...f, background: x.target.value })} /></Field>
            <Field label="Why do you want to study with us?" error={err("why")} className="sm:col-span-2"><textarea className="input" rows={4} value={f.why} onChange={(x) => setF({ ...f, why: x.target.value })} aria-invalid={!!err("why")} /></Field>
            <Field label="Payment plan you are considering (optional)" className="sm:col-span-2">
              <select className="input" value={f.plan} onChange={(x) => setF({ ...f, plan: x.target.value })}>
                <option value="">Not sure yet</option>
                {PLANS.map((p) => <option key={p.id} value={p.id}>{p.name}: {money(p.per)}{p.count > 1 ? ` × ${p.count}` : ""}</option>)}
              </select>
            </Field>
            <label className="flex items-start gap-3 text-[16px] leading-snug sm:col-span-2">
              <input type="checkbox" checked={f.ok} onChange={(x) => setF({ ...f, ok: x.target.checked })} className="mt-0.5 h-6 w-6 flex-none accent-[#C8571B]" />
              I understand this is an application, not an enrolment. Dates, class size and fees are confirmed by admissions before any payment.
            </label>
            {err("ok") && <span className="err sm:col-span-2">{e.ok}</span>}
            <div className="flex flex-wrap items-center gap-4 sm:col-span-2">
              <button className="btn text-white" style={{ background: C.solid }}>Send application<Icon name="arrow" size={18} /></button>
              <span className="text-[14px] text-muted">Preview: nothing is sent.</span>
            </div>
          </form>
        )}
      </div>
    </section>
  );
}
