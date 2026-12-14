import { useEffect, useState } from "react";
import { liveAssets } from "@shared/lib/site";
import { useTitle } from "@/lib/hooks";
import { ABILITIES, BROCHURE, COHORT, CREATES, DESCRIPTIONS, ENROL, FACULTY, FAQS, INCLUDES, PACKING, PART1, PART2, PLANS, REQUIREMENTS, TYPE_LABEL, admissions, money, type Module } from "@/lib/school";
import { Accordion, Crumbs, Icon, Img, Seal } from "@/components/ui";

const TOC = [
  ["glance", "The programme at a glance"], ["admission", "Admission"], ["structure", "Structure & schedule"], ["curriculum", "Curriculum"],
  ["courses", "Course descriptions"], ["faculty", "Faculty"], ["assessment", "Assessment & graduation"], ["tuition", "Tuition & payment plans"],
  ["faq", "Questions"], ["apply", "How to apply"],
] as const;

function Sec({ id, n, title, children }: { id: string; n: number; title: string; children: React.ReactNode }) {
  return (
    <section id={id} className="scroll-mt-24 border-t border-ink py-12 first:border-t-0 first:pt-0">
      <div className="mb-7 flex items-baseline gap-5">
        <span className="font-mono text-[14px] text-moss">§{n}</span>
        <h2 className="font-display text-[clamp(30px,3.2vw,44px)] leading-[1.05]">{title}</h2>
      </div>
      {children}
    </section>
  );
}

function ModuleTable({ part, mods }: { part: string; mods: Module[] }) {
  const [open, setOpen] = useState<number | null>(null);
  const items = mods.reduce((s, m) => s + m.lessons.length, 0);
  return (
    <div className="mb-10">
      <div className="mb-3 flex items-baseline justify-between gap-4">
        <h3 className="font-display text-[24px]">{part}</h3>
        <p className="font-mono text-[12px] text-ink-mute">{mods.length} modules · {items} items</p>
      </div>
      <table className="w-full border-collapse text-left">
        <thead className="font-mono text-[11px] uppercase tracking-[0.08em] text-ink-mute">
          <tr className="border-b-2 border-ink"><th className="w-14 py-2 font-normal">No.</th><th className="py-2 font-normal">Module</th><th className="w-20 py-2 text-right font-normal">Items</th></tr>
        </thead>
        <tbody>
          {mods.map((m) => {
            const on = open === m.n;
            return (
              <tr key={m.n} className="border-b border-ink/20 align-top">
                <td className="py-3 font-mono text-[13px] text-moss">{String(m.n).padStart(2, "0")}</td>
                <td className="py-1">
                  <button type="button" aria-expanded={on} onClick={() => setOpen(on ? null : m.n)} className="flex min-h-[44px] w-full items-center justify-between gap-3 text-left text-[17px] hover:underline">
                    {m.title}<Icon.plus className={`h-4 w-4 shrink-0 transition-transform ${on ? "rotate-45" : ""}`} />
                  </button>
                  {on && (
                    <ul className="mb-3 mt-1 space-y-1.5 border-l-2 border-sulfur pl-4">
                      {m.lessons.map(([t, k]) => <li key={t} className="flex justify-between gap-4 text-[15px] text-ink-soft"><span>{t}</span><span className="font-mono text-[11px] text-ink-mute">{TYPE_LABEL[k]}</span></li>)}
                    </ul>
                  )}
                </td>
                <td className="py-3 text-right font-mono text-[13px]">{m.lessons.length}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

export default function SchoolProspectus() {
  useTitle("Prospectus — Herbal Physician Certification | Mount Kailash School");
  const [plan, setPlan] = useState("full");
  const [cur, setCur] = useState("glance");
  const p = PLANS.find((x) => x.id === plan)!;

  useEffect(() => {
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && setCur(e.target.id)), { rootMargin: "-30% 0px -65% 0px" });
    TOC.forEach(([id]) => { const el = document.getElementById(id); if (el) io.observe(el); });
    return () => io.disconnect();
  }, []);
  const go = (id: string) => (e: React.MouseEvent) => { e.preventDefault(); document.getElementById(id)?.scrollIntoView({ behavior: "smooth" }); };

  return (
    <>
      {/* cover */}
      <section className="wrap pb-12 pt-8">
        <Crumbs items={[{ to: "/", label: "Home" }, { to: "/school", label: "School" }, { label: "Prospectus" }]} />
        <div className="mt-8 grid gap-0 border-2 border-ink bg-card lg:grid-cols-[1.5fr_1fr]">
          <div className="p-7 sm:p-12">
            <div className="flex flex-wrap justify-between gap-4 font-mono text-[12px] uppercase tracking-[0.08em] text-ink-soft"><span>Herbal School of Esoteric Knowledge</span><span>Prospectus · Level 1</span></div>
            <h1 className="h-display mt-10 text-[clamp(48px,6.4vw,100px)]">Herbal Physician Certification.</h1>
            <p className="mt-6 max-w-[620px] text-[19px] leading-[1.6] text-ink-soft">A blended programme in two parts: online theory, then an immersive in-person practical at Mount Kailash Rejuvenation Centre, Saint Lucia. Admittance by application only.</p>
            <div className="mt-9 flex flex-wrap gap-3">
              <a href={ENROL} target="_blank" rel="noreferrer" className="btn-ink">Apply now <Icon.external className="h-4 w-4" /></a>
              <a href={BROCHURE} target="_blank" rel="noreferrer" className="btn-line">Brochure <span className="font-mono text-[11px]">PDF</span></a>
              <button type="button" onClick={() => window.print()} className="btn-line"><Icon.print className="h-4 w-4" /> Print</button>
            </div>
          </div>
          <dl className="grid grid-cols-2 border-t-2 border-ink lg:grid-cols-1 lg:border-l-2 lg:border-t-0">
            {[["Credential", "Level 1 Herbal Physician"], ["Format", "Online + 10 days in person"], ["Tuition", "$7,400 in full · list $8,300"], ["Intake", COHORT.replace("Next cohort: ", "")]].map(([k, v], i) => (
              <div key={k} className={`p-5 sm:p-6 ${i % 2 ? "border-l border-ink/30 lg:border-l-0" : ""} ${i > 1 ? "border-t border-ink/30" : ""} ${i === 1 ? "lg:border-t lg:border-ink/30" : ""}`}>
                <dt className="font-mono text-[11px] uppercase tracking-[0.08em] text-ink-mute">{k}</dt>
                <dd className="mt-1 font-display text-[22px] leading-[1.15]">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <div className="wrap grid gap-12 pb-24 lg:grid-cols-[240px_1fr]">
        {/* contents */}
        <nav aria-label="Contents" className="sticky top-24 hidden h-max lg:block print:hidden">
          <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-ink-mute">Contents</p>
          <ol className="mt-3 border-l border-ink/25">
            {TOC.map(([id, t], i) => (
              <li key={id}><a href={`#${id}`} onClick={go(id)} aria-current={cur === id ? "location" : undefined}
                className={`-ml-px flex min-h-[36px] items-center gap-3 border-l-2 pl-4 text-[15px] transition-colors ${cur === id ? "border-moss text-ink" : "border-transparent text-ink-mute hover:text-ink"}`}>
                <span className="font-mono text-[11px]">§{i + 1}</span>{t}</a></li>
            ))}
          </ol>
          <a href={ENROL} target="_blank" rel="noreferrer" className="btn-ink mt-8 w-full justify-center">Apply</a>
        </nav>

        <div className="min-w-0">
          <Sec id="glance" n={1} title="The programme at a glance">
            <p className="max-w-[760px] text-[18px] leading-[1.7] text-ink-soft">The Level 1 Herbal Physician Course blends the knowledge of traditional medicine, esoteric herbs and astrology with modern scientific approaches to health and healing. You will learn to use laboratory equipment, examine patients, identify herbs in the wild, and formulate herbal products.</p>
            <div className="mt-8 grid gap-8 md:grid-cols-2">
              <div><h3 className="font-mono text-[12px] uppercase tracking-[0.08em] text-moss">Outcomes</h3>
                <ul className="mt-3 space-y-2">{ABILITIES.map((a) => <li key={a} className="flex gap-3 text-[17px]"><Icon.check className="mt-1 h-4 w-4 shrink-0 text-moss" />{a}</li>)}</ul></div>
              <div><h3 className="font-mono text-[12px] uppercase tracking-[0.08em] text-moss">Included</h3>
                <ul className="mt-3 space-y-2">{INCLUDES.map((a) => <li key={a} className="flex gap-3 text-[17px]"><Icon.check className="mt-1 h-4 w-4 shrink-0 text-moss" />{a}</li>)}</ul></div>
            </div>
          </Sec>

          <Sec id="admission" n={2} title="Admission">
            <div className="grid gap-8 md:grid-cols-[1.4fr_1fr]">
              <div className="space-y-4 text-[17px] leading-[1.7] text-ink-soft">
                <p>Admittance is by application only. Each application is reviewed to ensure cohort quality and diverse global representation.</p>
                <p>No prior experience is required. The programme is designed for beginners, career changers, healthcare professionals expanding their toolkit, and anyone passionate about plant medicine.</p>
              </div>
              <div className="border border-ink/30 bg-card p-5">
                <h3 className="font-mono text-[12px] uppercase tracking-[0.08em] text-moss">Course requirements</h3>
                <ul className="mt-3 space-y-1.5 text-[15px]">{PACKING.map((x) => <li key={x}>— {x}</li>)}</ul>
              </div>
            </div>
          </Sec>

          <Sec id="structure" n={3} title="Structure & schedule">
            <div className="grid gap-px border border-ink bg-ink md:grid-cols-2">
              <div className="bg-card p-6">
                <p className="font-mono text-[12px] text-moss">Part 1 · Online theory</p>
                <p className="mt-2 font-display text-[28px]">20 modules</p>
                <ul className="mt-4 space-y-2 text-[16px] text-ink-soft">
                  <li>Live Zoom sessions every Wednesday, 90 minutes: lectures, Q&A and demonstrations</li>
                  <li>Graded presentations on Sundays</li>
                  <li>About 10–15 hours a week including self-paced study</li>
                  <li>All sessions recorded</li>
                </ul>
              </div>
              <div className="bg-card p-6">
                <p className="font-mono text-[12px] text-moss">Part 2 · In-person practical</p>
                <p className="mt-2 font-display text-[28px]">10 days, full time</p>
                <ul className="mt-4 space-y-2 text-[16px] text-ink-soft">
                  <li>At the campus in Marc, Castries, Saint Lucia</li>
                  <li>Accommodation and meals included</li>
                  <li>Offered more than once a year; deferral to a later date at no extra cost</li>
                  <li>Vitals, examination, product making, wild herb identification</li>
                </ul>
              </div>
            </div>
            <p className="mt-4 font-mono text-[12px] text-ink-mute">{COHORT}. Ask admissions for the current calendar.</p>
          </Sec>

          <Sec id="curriculum" n={4} title="Curriculum">
            <ModuleTable part="Part 1 — Online theory" mods={PART1} />
            <ModuleTable part="Part 2 — In-person practical" mods={PART2} />
          </Sec>

          <Sec id="courses" n={5} title="Course descriptions">
            <dl className="grid gap-x-10 gap-y-7 md:grid-cols-2">
              {DESCRIPTIONS.map(([t, d]) => <div key={t}><dt className="font-display text-[21px]">{t}</dt><dd className="mt-1.5 text-[16px] leading-[1.65] text-ink-soft">{d}</dd></div>)}
            </dl>
          </Sec>

          <Sec id="faculty" n={6} title="Faculty">
            <div className="grid gap-8 md:grid-cols-2">
              {FACULTY.map((f) => (
                <div key={f.name} className="flex gap-5">
                  <Img src={liveAssets[f.img]} alt={f.name} className="h-32 w-24 shrink-0 object-cover grayscale" />
                  <div><p className="font-mono text-[11px] uppercase tracking-[0.08em] text-moss">{f.role}</p><h3 className="mt-1 font-display text-[24px] leading-[1.1]">{f.name}</h3><p className="mt-1 text-[15px] text-ink-soft">{f.title}</p></div>
                </div>
              ))}
            </div>
          </Sec>

          <Sec id="assessment" n={7} title="Assessment & graduation">
            <div className="grid items-center gap-8 md:grid-cols-[1fr_auto]">
              <div>
                <p className="text-[17px] leading-[1.7] text-ink-soft">Graduates receive the <strong className="text-ink">Level 1 Herbal Physician Certification</strong> from the Herbal School of Esoteric Knowledge. Requirements:</p>
                <ol className="mt-4 list-decimal space-y-2 pl-5 text-[17px]">{REQUIREMENTS.map((r) => <li key={r}>{r}</li>)}</ol>
                <h3 className="mt-8 font-mono text-[12px] uppercase tracking-[0.08em] text-moss">Work you will produce</h3>
                <ul className="mt-3 space-y-2 text-[16px]">{CREATES.map((c) => <li key={c.title}><strong>{c.title}</strong> <span className="text-ink-soft">— {c.text}</span></li>)}</ul>
              </div>
              <Seal text="HERBAL SCHOOL OF ESOTERIC KNOWLEDGE · " center="L1" size={150} className="mx-auto" />
            </div>
          </Sec>

          <Sec id="tuition" n={8} title="Tuition & payment plans">
            <p className="max-w-[720px] text-[17px] leading-[1.7] text-ink-soft">List price <strong className="text-ink">$8,300</strong>: Part 1 online $3,900 + Part 2 in person $4,400 (includes accommodation and meals). All plans are interest-free with no credit check.</p>
            <fieldset className="mt-6">
              <legend className="sr-only">Choose a payment plan</legend>
              <div className="overflow-hidden border border-ink">
                {PLANS.map((x, i) => (
                  <label key={x.id} className={`flex min-h-[64px] cursor-pointer flex-wrap items-center gap-x-5 gap-y-1 px-5 py-4 transition-colors ${i ? "border-t border-ink/30" : ""} ${plan === x.id ? "bg-sulfur-soft" : "bg-card hover:bg-paper"}`}>
                    <input type="radio" name="plan" value={x.id} checked={plan === x.id} onChange={() => setPlan(x.id)} className="h-5 w-5 accent-[#1F3A2B]" />
                    <span className="min-w-[140px] font-display text-[22px]">{x.name}</span>
                    <span className="flex-1 text-[15px] text-ink-soft">{x.sched}</span>
                    {x.flag && <span className="rounded-full border border-ink px-2.5 py-0.5 font-mono text-[11px] uppercase">{x.flag}</span>}
                    <span className="w-full text-right font-mono text-[18px] sm:w-auto">{money(x.per)}{x.count > 1 && <span className="text-[12px] text-ink-mute"> × {x.count}</span>}</span>
                  </label>
                ))}
              </div>
            </fieldset>
            <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-2 border-ink bg-card p-5">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-ink-mute">Total programme cost</p>
                <p className="font-display text-[40px] leading-none">{money(p.total)}</p>
                <p className="mt-1 text-[14px] text-ink-soft">{p.sched}{p.note && ` · ${p.note}`}</p>
              </div>
              <a href={ENROL} target="_blank" rel="noreferrer" className="btn-ink">Enrol — {money(p.per)}{p.count > 1 ? " today" : ""} <Icon.external className="h-4 w-4" /></a>
            </div>
            <p className="mt-3 font-mono text-[12px] text-ink-mute">Payment is taken on the school's enrolment site. Nothing is charged here.</p>
          </Sec>

          <Sec id="faq" n={9} title="Questions"><Accordion items={FAQS} /></Sec>

          <Sec id="apply" n={10} title="How to apply">
            <ol className="grid gap-5 md:grid-cols-3">
              {[["Apply", "Complete the application on the school's enrolment site and choose a payment plan."], ["Speak to admissions", "Questions about dates, deferral or plans go to admissions on WhatsApp."], ["Begin Part 1", "Your student portal opens and the online modules begin with Orientation."]].map(([t, d], i) => (
                <li key={t} className="border border-ink/30 bg-card p-5"><p className="font-mono text-[12px] text-moss">Step {i + 1}</p><p className="mt-2 font-display text-[24px]">{t}</p><p className="mt-2 text-[15px] text-ink-soft">{d}</p></li>
              ))}
            </ol>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={ENROL} target="_blank" rel="noreferrer" className="btn-ink">Start your application <Icon.external className="h-4 w-4" /></a>
              <a href={admissions} target="_blank" rel="noreferrer" className="btn-line"><Icon.whatsapp className="h-5 w-5" /> Admissions</a>
            </div>
          </Sec>
        </div>
      </div>
    </>
  );
}
