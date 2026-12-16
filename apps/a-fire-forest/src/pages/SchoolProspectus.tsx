import { useState } from "react";
import { Link } from "react-router-dom";
import { media, site, sm } from "@shared/lib/site";
import { Btn, Eyebrow, Faq, Reveal, Ticks, usd, useTitle, scrollBehavior } from "../lib/ui";
import { BROCHURE_URL, canDo, curriculumPart1, curriculumPart2, graduationReqs, schoolFaqs, tuitionPlans } from "../lib/content";
import { ApplyForm, SCHOOL_FACTS } from "../lib/apply";
import { IArrowUpRight, ICheck, IChevron, IWhatsApp } from "../lib/icons";

const FACTS: [string, string][] = [
  ["Award", SCHOOL_FACTS.award],
  ["Format", SCHOOL_FACTS.format],
  ["Length", SCHOOL_FACTS.length],
  ["Weekly load", "About 10–15 hours during Part 1"],
  ["Live classes", "Wednesdays, 90 minutes · graded presentations Sundays"],
  ["Entry", "By application. No prior experience needed"],
  ["Next intake", SCHOOL_FACTS.intake],
  ["Tuition", "US$8,300 list · US$7,400 paid in full"],
];
const NAV = [["glance", "At a glance"], ["format", "Format"], ["curriculum", "Curriculum"], ["faculty", "Faculty"], ["tuition", "Tuition"], ["graduation", "Graduation"], ["faq", "FAQ"], ["apply", "Apply"]];

function Module({ n, title, items }: { n: number | string; title: string; items: string[] }) {
  const [open, setOpen] = useState(false);
  return (
    <li className="border-b border-line">
      <button type="button" aria-expanded={open} onClick={() => setOpen(!open)} className="row flex min-h-[60px] w-full items-center gap-5 py-4 text-left">
        <span className="w-8 shrink-0 text-[15px] text-ember">{n}</span>
        <span className="t flex-1 text-[19px]">{title}</span>
        <span className="hidden text-[14px] text-stone sm:inline">{items.length} {items.length === 1 ? "item" : "items"}</span>
        <IChevron size={18} className={`shrink-0 text-ash transition-transform ${open ? "rotate-180" : ""}`} />
      </button>
      {open && <ul className="fade m-0 list-none pb-5 pl-[52px] pr-4">{items.map((x) => <li key={x} className="flex items-start gap-3 py-1.5 text-[16px] text-body"><ICheck size={16} className="mt-1 shrink-0 text-ember" />{x}</li>)}</ul>}
    </li>
  );
}

/** Version B of the school: a clear, scannable prospectus. */
export default function SchoolProspectus() {
  useTitle("Herbal Physician Prospectus | Mount Kailash School", "Everything about the Level 1 Herbal Physician Certification: format, curriculum, faculty, tuition and graduation.");
  const [plan, setPlan] = useState("full");
  const p = tuitionPlans.find((x) => x.key === plan)!;
  const toApply = () => document.getElementById("apply")?.scrollIntoView({ behavior: scrollBehavior(), block: "start" });

  return (
    <div className="wrap pb-24 pt-8 lg:pt-14">
      <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr] lg:items-end">
        <div>
          <Eyebrow>Prospectus · Herbal School of Esoteric Knowledge</Eyebrow>
          <h1 className="m-0 mt-3 text-[clamp(44px,6vw,92px)] font-light leading-[0.95] tracking-[-0.03em]">Herbal Physician Certification, Level 1</h1>
          <p className="m-0 mt-6 max-w-2xl text-[19px] leading-relaxed text-body">A two-part programme that blends traditional medicine, esoteric herbs and astrology with modern science. Online theory first, then a hands-on practical at Mount Kailash in Saint Lucia.</p>
        </div>
        <div className="flex flex-wrap gap-3 lg:justify-end">
          <Btn onClick={toApply}>Apply now</Btn>
          <Btn href={BROCHURE_URL} ext v="ghost">Brochure (PDF)</Btn>
        </div>
      </div>

      <div className="mt-14 grid gap-12 lg:grid-cols-[220px_1fr]">
        <nav aria-label="Prospectus sections" className="no-scrollbar sticky top-[76px] z-10 -mx-[var(--pad)] flex gap-2 self-start overflow-x-auto bg-night/90 px-[var(--pad)] py-3 backdrop-blur lg:top-[120px] lg:mx-0 lg:flex-col lg:gap-0 lg:bg-transparent lg:p-0">
          {NAV.map(([id, l]) => <a key={id} href={`#${id}`} onClick={(e) => { e.preventDefault(); document.getElementById(id)?.scrollIntoView({ behavior: scrollBehavior(), block: "start" }); }} className="flex min-h-[44px] shrink-0 items-center whitespace-nowrap rounded-full border border-line2 px-4 text-[15px] no-underline hover:border-ember lg:rounded-none lg:border-0 lg:border-l lg:px-5">{l}</a>)}
        </nav>

        <div className="flex min-w-0 flex-col gap-20">
          <section id="glance" className="scroll-mt-32">
            <h2 className="m-0 mb-6 text-[34px] font-light">At a glance</h2>
            <dl className="m-0 border-t border-line2">
              {FACTS.map(([a, b]) => <div key={a} className="grid gap-1 border-b border-line2 py-4 sm:grid-cols-[200px_1fr] sm:gap-6"><dt className="text-[16px] text-ash">{a}</dt><dd className="m-0 text-[18px]">{b}</dd></div>)}
            </dl>
            <h3 className="m-0 mb-4 mt-10 text-[22px] font-light">On completion you will be able to</h3>
            <div className="grid gap-2 sm:grid-cols-2">{canDo.map((c) => <span key={c} className="flex items-center gap-3 rounded-2xl bg-moss px-4 py-3.5 text-[16px]"><ICheck size={18} className="shrink-0 text-ember" />{c}</span>)}</div>
          </section>

          <section id="format" className="scroll-mt-32">
            <h2 className="m-0 mb-6 text-[34px] font-light">Format</h2>
            <div className="grid gap-4 md:grid-cols-2">
              <div className="flex flex-col gap-3 rounded-[24px] bg-moss p-7">
                <span className="text-[15px] text-ember">Part 1</span>
                <span className="text-[26px] font-light">Online theory</span>
                <Ticks items={["Live Zoom class every Wednesday, 90 minutes", "Graded presentations on Sundays", "Lectures, Q&A and demonstrations", "Every class recorded", "About 10–15 hours a week"]} />
              </div>
              <div className="flex flex-col gap-3 rounded-[24px] bg-moss p-7">
                <span className="text-[15px] text-ember">Part 2</span>
                <span className="text-[26px] font-light">In-person practical</span>
                <Ticks items={["At Mount Kailash, Saint Lucia", "Accommodation and meals included", "Lab, patient examination and field identification", "Formulation, manufacturing and labelling", "Length and dates confirmed per cohort"]} />
              </div>
            </div>
            <Reveal className="ph mt-4 overflow-hidden rounded-[24px]"><img src={sm(media.gardenTourWide)} alt="Priest Kailash teaching students outside the cabins" loading="lazy" decoding="async" className="aspect-[21/9] w-full object-cover" /></Reveal>
          </section>

          <section id="curriculum" className="scroll-mt-32">
            <h2 className="m-0 mb-2 text-[34px] font-light">Curriculum</h2>
            <p className="m-0 mb-6 text-[17px] text-ash">Open a module to see its lessons.</p>
            <h3 className="m-0 mb-2 text-[18px] text-ember">Part 1 · Online theory · {curriculumPart1.length} modules</h3>
            <ol className="m-0 mb-10 list-none border-t border-line p-0">{curriculumPart1.map(([t, items], i) => <Module key={t} n={i + 1} title={t} items={items} />)}</ol>
            <h3 className="m-0 mb-2 text-[18px] text-ember">Part 2 · In-person practical · {curriculumPart2.length} modules</h3>
            <ol className="m-0 list-none border-t border-line p-0">{curriculumPart2.map(([t, items], i) => <Module key={t} n={i + 1} title={t} items={items} />)}</ol>
          </section>

          <section id="faculty" className="scroll-mt-32">
            <h2 className="m-0 mb-6 text-[34px] font-light">Faculty</h2>
            <div className="grid gap-4 md:grid-cols-2">
              {[
                ["PK", "Rt Hon Priest Kailash K Leonce", "Grand Master Herbal Physician and Founder", "Lead instructor. \"Come learn to heal yourself that you can heal others.\""],
                ["RA", "Goddess Ronda Itopia Archer", "Co-founder and Academic Coordinator", "Leads curriculum development and academic coordination, and supports students throughout the programme."],
              ].map(([i, n, r, d]) => (
                <div key={n} className="flex gap-5 rounded-[24px] bg-moss p-7">
                  <span aria-hidden="true" className="grid h-14 w-14 shrink-0 place-items-center rounded-full bg-char text-[18px] text-flame">{i}</span>
                  <div className="flex flex-col gap-1.5"><span className="text-[22px] font-light">{n}</span><span className="text-[15px] text-ember">{r}</span><span className="text-[16px] leading-relaxed text-ash">{d}</span></div>
                </div>
              ))}
            </div>
          </section>

          <section id="tuition" className="scroll-mt-32">
            <h2 className="m-0 mb-2 text-[34px] font-light">Tuition</h2>
            <p className="m-0 mb-6 text-[17px] text-ash">{usd(8300)} list: Part 1 {usd(3900)}, Part 2 {usd(4400)} including accommodation and meals. Interest-free plans.</p>
            <div className="grid gap-6 lg:grid-cols-[1.3fr_1fr]">
              <fieldset className="m-0 flex flex-col gap-2 border-0 p-0">
                <legend className="sr-only">Payment plan</legend>
                {tuitionPlans.map((t) => (
                  <label key={t.key} className={`flex min-h-[64px] cursor-pointer items-center gap-4 rounded-2xl border px-5 py-4 ${plan === t.key ? "border-ember bg-char" : "border-line2 hover:border-ember/60"}`}>
                    <input type="radio" name="plan" className="sr-only" checked={plan === t.key} onChange={() => setPlan(t.key)} />
                    <span aria-hidden="true" className={`grid h-5 w-5 shrink-0 place-items-center rounded-full border-2 ${plan === t.key ? "border-ember" : "border-line2"}`}>{plan === t.key && <span className="h-2.5 w-2.5 rounded-full bg-ember" />}</span>
                    <span className="flex flex-1 flex-col"><span className="text-[17px]">{t.name} {t.tag && <span className="ml-1 rounded-full bg-night px-2 py-0.5 text-[12px] text-flame">{t.tag}</span>}</span><span className="text-[14px] text-stone">{t.note}</span></span>
                    <span className="text-[20px] font-light">{usd(t.each)}</span>
                  </label>
                ))}
              </fieldset>
              <div className="flex flex-col gap-3 rounded-[24px] bg-moss p-7">
                <span className="text-[15px] text-ash">Total programme cost</span>
                <span className="text-[44px] font-light leading-none">{usd(p.total)}</span>
                <span className="text-[16px] text-body">{p.count === 1 ? "One payment" : `${p.count} payments of ${usd(p.each)}`}{p.save ? ` · ${p.save}` : ""}</span>
                <Btn onClick={toApply} className="mt-3">Apply with this plan in mind</Btn>
                <span className="text-[14px] text-ash">You apply first. Admissions confirm fees and your plan before anything is paid. {SCHOOL_FACTS.intake}.</span>
              </div>
            </div>
          </section>

          <section id="graduation" className="scroll-mt-32">
            <h2 className="m-0 mb-4 text-[34px] font-light">Graduation</h2>
            <p className="m-0 mb-6 text-[17px] leading-relaxed text-body">On successful completion you receive the Level 1 Herbal Physician Certification from the Herbal School of Esoteric Knowledge. Requirements:</p>
            <Ticks items={graduationReqs} />
          </section>

          <section id="faq" className="scroll-mt-32"><Faq title="FAQ" items={schoolFaqs} /></section>

          <section className="flex flex-col gap-5 rounded-[28px] bg-ember p-8 text-coal sm:p-10">
            <span className="text-[clamp(30px,3vw,44px)] font-light leading-tight">Ready to apply?</span>
            <p className="m-0 text-[18px]">Admission is by application, and each one is reviewed. Applying costs nothing.</p>
            <div className="flex flex-wrap gap-3">
              <button type="button" onClick={toApply} className="inline-flex min-h-[52px] items-center gap-2 rounded-full bg-coal px-7 text-[17px] font-medium text-cream hover:text-flame">Go to the application</button>
              <a href={site.whatsappLink("Hello, I'm interested in the Herbal Physician Course Level 1. Could I speak with admissions?")} target="_blank" rel="noreferrer" className="inline-flex min-h-[52px] items-center gap-2 rounded-full border border-coal/40 px-7 text-[17px] text-coal no-underline hover:bg-coal/10 hover:text-coal"><IWhatsApp size={18} /> Speak to admissions</a>
            </div>
          </section>
          <section id="apply" aria-labelledby="apply-h" className="scroll-mt-32">
            <h2 id="apply-h" className="m-0 mb-2 text-[34px] font-light">Apply</h2>
            <p className="m-0 mb-6 text-[17px] text-ash">No payment is taken with an application.</p>
            <ApplyForm />
          </section>
          <Link to="/school" className="link-u w-fit text-[16px]">Compare with the story version</Link>
        </div>
      </div>
    </div>
  );
}
