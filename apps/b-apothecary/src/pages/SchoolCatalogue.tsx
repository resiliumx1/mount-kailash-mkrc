import { useState } from "react";
import { Link } from "react-router-dom";
import { liveAssets } from "@shared/lib/site";
import { SECTION, palette } from "../lib/colour";
import { useTitle } from "../lib/ui";
import { Icon } from "../components/Icon";
import { Jump, Reveal } from "../components/bits";
import { Faq, SectionHead } from "../components/Page";
import {
  ADMISSIONS, BROCHURE_URL, COHORT, CREATE, CREDENTIAL, ENROL_URL, FACULTY, FAMILY, FAQ, GRADUATION, INCLUDES,
  LIST_PRICE, OUTCOMES, PART1, PART2, PLANS, PRACTICAL_TOPICS, SCHOOL_NAME, money, type Module,
} from "../lib/school";

const C = SECTION.school;
const TABS = [["overview", "Overview"], ["curriculum", "Curriculum"], ["schedule", "Schedule"], ["faculty", "Faculty"], ["tuition", "Tuition"], ["faq", "FAQ"]] as const;

function ModuleCard({ m, part, open, onToggle }: { m: Module; part: string; open: boolean; onToggle: () => void }) {
  const f = FAMILY[m.fam];
  return (
    <div className="flex flex-col overflow-hidden rounded-[22px] bg-white" style={{ boxShadow: `inset 0 0 0 1px ${open ? f.c.base : "#e6e0d8"}` }}>
      <button type="button" onClick={onToggle} aria-expanded={open} className="flex min-h-[112px] w-full items-stretch gap-4 p-4 text-left">
        <span className="grid w-14 shrink-0 place-items-center rounded-[14px] font-mono text-[20px]" style={{ background: f.c.tint, color: f.c.ink }}>{String(m.n).padStart(2, "0")}</span>
        <span className="flex flex-1 flex-col justify-center gap-1">
          <span className="font-mono text-[11px] uppercase tracking-wider" style={{ color: f.c.ink }}>{part} · {f.label}</span>
          <span className="text-[18px] leading-snug">{m.title}</span>
          <span className="text-[13px] text-muted">{m.lessons.length} {m.lessons.length === 1 ? "item" : "items"}</span>
        </span>
        <span className={`grid h-9 w-9 shrink-0 self-center place-items-center rounded-full transition-transform duration-300 ${open ? "rotate-45" : ""}`} style={{ background: f.c.tint, color: f.c.ink }}><Icon name="plus" size={16} /></span>
      </button>
      {open && (
        <ul className="fade m-0 flex list-none flex-col gap-2 border-t border-line px-5 py-4">
          {m.lessons.map((l) => (
            <li key={l} className="flex items-start gap-3 text-[15px]"><span className="mt-[7px] inline-block h-2 w-2 shrink-0 rounded-full" style={{ background: f.c.base }} />{l}</li>
          ))}
        </ul>
      )}
    </div>
  );
}

function PlanPicker() {
  const [sel, setSel] = useState("full");
  const plan = PLANS.find((p) => p.id === sel)!;
  return (
    <div className="grid gap-6 lg:grid-cols-[1.3fr_1fr]">
      <div role="radiogroup" aria-label="Payment plan" className="flex flex-col gap-3">
        {PLANS.map((p) => {
          const on = p.id === sel;
          return (
            <button key={p.id} type="button" role="radio" aria-checked={on} onClick={() => setSel(p.id)}
              className="flex min-h-[84px] items-center gap-4 rounded-[20px] bg-white p-5 text-left transition-shadow"
              style={{ boxShadow: on ? `inset 0 0 0 2px ${C.solid}` : "inset 0 0 0 1px #e6e0d8" }}>
              <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full border-2" style={{ borderColor: on ? C.solid : "#c9c2b8" }}>{on && <span className="h-3 w-3 rounded-full" style={{ background: C.solid }} />}</span>
              <span className="flex flex-1 flex-col">
                <span className="flex flex-wrap items-center gap-2 text-[18px]">{p.name}{p.badge && <span className="rounded-full px-2 py-0.5 font-mono text-[11px] uppercase tracking-wider text-white" style={{ background: C.solid }}>{p.badge}</span>}</span>
                <span className="text-[14px] text-muted">{p.note}</span>
              </span>
              <span className="text-right">
                <span className="block font-mono text-[20px]">{money(p.per)}</span>
                {p.count > 1 && <span className="block text-[13px] text-muted">× {p.count}</span>}
              </span>
            </button>
          );
        })}
      </div>
      <div className="flex flex-col gap-4 rounded-[26px] p-7 text-white" style={{ background: C.solid }}>
        <span className="eyebrow text-white/80">Total programme cost</span>
        <span className="font-mono text-[44px] leading-none">{money(plan.total)}</span>
        <span className="text-white/85">{plan.count === 1 ? "One payment." : `${plan.count} payments of ${money(plan.per)}.`} List price {money(LIST_PRICE)}. No credit check, no interest.</span>
        <a href={ENROL_URL} target="_blank" rel="noreferrer" className="btn mt-auto bg-white text-deep">Enrol: {money(plan.per)}{plan.count > 1 ? " today" : ""} <Icon name="external" size={16} /></a>
        <span className="text-[13px] text-white/75">Enrolment and payment happen on the school's own site.</span>
      </div>
    </div>
  );
}

export default function SchoolCatalogue() {
  useTitle("Herbal Physician Certification · Prospectus");
  const [open, setOpen] = useState<string | null>("1-5");
  const [fam, setFam] = useState<string | null>(null);
  const list = fam ? PART1.filter((m) => m.fam === fam) : PART1;

  return (
    <>
      {/* Hero: a prospectus cover */}
      <section className="wash" style={{ background: C.tint }}>
        <div className="wrap grid gap-10 pb-14 pt-10 sm:pt-14 lg:grid-cols-[1.25fr_1fr] lg:items-start lg:pb-20">
          <div className="flex flex-col gap-6">
            <nav aria-label="Breadcrumb" className="pop flex flex-wrap items-center gap-2 text-[14px] text-moss">
              <Link to="/school" className="inline-flex min-h-[44px] items-center underline-offset-4 hover:underline">School</Link><span aria-hidden>/</span><span>Prospectus</span>
            </nav>
            <span className="chip pop self-start" style={{ color: C.ink, borderColor: C.ink }}><span className="inline-block h-2 w-2 rounded-full" style={{ background: C.base }} />Prospectus · Level 1</span>
            <h1 className="h-xl pop m-0" style={{ animationDelay: "60ms" }}>Herbal Physician Certification</h1>
            <p className="lede pop m-0 max-w-[620px] text-[#2c4a3a]" style={{ animationDelay: "120ms" }}>
              A blended programme from the {SCHOOL_NAME} at Mount Kailash: online theory first, then an immersive in-person practical in Saint Lucia. It blends traditional medicine, esoteric herbs and astrology with modern scientific approaches to health and healing.
            </p>
            <dl className="pop m-0 grid grid-cols-2 gap-px overflow-hidden rounded-[20px] bg-line sm:grid-cols-4" style={{ animationDelay: "180ms" }}>
              {[["Format", "Blended"], ["Part 1", "Online, live + recorded"], ["Part 2", "In person, Saint Lucia"], ["Admission", "By application"]].map(([k, v]) => (
                <div key={k} className="flex flex-col gap-1 bg-paper p-4">
                  <dt className="font-mono text-[11px] uppercase tracking-wider" style={{ color: C.ink }}>{k}</dt>
                  <dd className="m-0 text-[16px] leading-snug">{v}</dd>
                </div>
              ))}
            </dl>
          </div>
          <aside className="pop flex flex-col gap-5 rounded-[28px] bg-white p-6 sm:p-8" style={{ animationDelay: "120ms", boxShadow: "0 24px 60px -30px rgba(25,51,37,.35)" }}>
            <span className="flex items-center gap-2 font-mono text-[12px] uppercase tracking-wider" style={{ color: C.ink }}><span className="ping inline-block h-2 w-2 rounded-full" style={{ background: C.base }} />{COHORT}</span>
            <div className="flex items-end gap-3">
              <span className="font-mono text-[40px] leading-none">{money(7400)}</span>
              <span className="pb-1 text-[16px] text-muted line-through">{money(LIST_PRICE)}</span>
            </div>
            <span className="text-[15px] text-moss">Pay in full and save US$900, or spread it over up to four payments from {money(2075)}.</span>
            <div className="flex flex-col gap-3">
              <a href={ENROL_URL} target="_blank" rel="noreferrer" className="btn text-white" style={{ background: C.solid }}>Apply now <Icon name="external" size={16} /></a>
              <a href={ADMISSIONS} target="_blank" rel="noreferrer" className="btn btn-line">Speak to admissions</a>
            </div>
            <ul className="m-0 flex list-none flex-col gap-2 border-t border-line p-0 pt-5">
              {INCLUDES.map((x) => <li key={x} className="flex items-start gap-3 text-[15px]"><span className="mt-0.5" style={{ color: C.ink }}><Icon name="check" size={18} /></span>{x}</li>)}
            </ul>
          </aside>
        </div>
      </section>

      {/* Sticky index */}
      <div className="sticky top-[72px] z-30 border-b border-line bg-paper/95 backdrop-blur">
        <div className="wrap no-scrollbar flex gap-1 overflow-x-auto py-2">
          {TABS.map(([id, label], i) => (
            <Jump key={id} to={id} className="inline-flex min-h-[44px] shrink-0 items-center gap-2 rounded-full px-4 text-[15px] hover:bg-cream">
              <span className="font-mono text-[12px]" style={{ color: C.ink }}>{String(i + 1).padStart(2, "0")}</span>{label}
            </Jump>
          ))}
          <a href={BROCHURE_URL} target="_blank" rel="noreferrer" className="ml-auto inline-flex min-h-[44px] shrink-0 items-center gap-2 rounded-full px-4 text-[15px]" style={{ color: C.ink }}><Icon name="download" size={16} /> Brochure (PDF)</a>
        </div>
      </div>

      {/* 01 Overview */}
      <section id="overview" className="wrap scroll-mt-36 py-20">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.2fr]">
          <Reveal className="flex flex-col gap-4">
            <span className="eyebrow" style={{ color: C.ink }}>01 · Overview</span>
            <h2 className="h-lg m-0">How do you become a herbal physician?</h2>
          </Reveal>
          <Reveal className="flex flex-col gap-4 text-[18px] leading-relaxed text-moss">
            <p className="m-0">At Mount Kailash, by completing a cohort-based certification led by Rt. Hon. Priest Kailash K. Leonce. The blended curriculum covers Caribbean materia medica, formulation, case-taking and a supervised practical in Saint Lucia.</p>
            <p className="m-0">You will learn to use laboratory equipment, examine patients, identify herbs in the wild and formulate herbal products, from traditional wisdom to modern scientific practice. Graduates consult and formulate within their own community's legal scope of practice.</p>
          </Reveal>
        </div>
        <div className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {OUTCOMES.map((o, i) => {
            const c = Object.values(FAMILY)[i % 6].c;
            return (
              <Reveal key={o} delay={(i % 3) * 0.05}>
                <div className="tile flex min-h-[120px] items-end justify-between gap-4 rounded-[22px] p-6" style={{ background: c.tint }}>
                  <span className="text-[21px] leading-tight">{o}</span>
                  <span className="tile-img grid h-10 w-10 shrink-0 place-items-center rounded-full text-white" style={{ background: c.solid }}><Icon name="check" size={18} /></span>
                </div>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* 02 Curriculum */}
      <section id="curriculum" className="scroll-mt-36 bg-cream/60 py-20">
        <div className="wrap">
          <SectionHead kicker="02 · Curriculum" title="Twenty-three modules, colour-coded." lede="Part 1 is twenty modules of online theory. Part 2 is the practical, a research proposal and the final exam. Tap a colour to see one subject family." c={C} />
          <div className="no-scrollbar -mx-5 mb-8 flex gap-2 overflow-x-auto px-5" role="group" aria-label="Filter by subject family">
            <button type="button" aria-pressed={!fam} onClick={() => setFam(null)} className="chip shrink-0" style={!fam ? { background: "#193325", color: "#fff", borderColor: "#193325" } : { borderColor: "#e6e0d8" }}>All subjects</button>
            {Object.entries(FAMILY).map(([k, f]) => {
              const on = fam === k;
              return (
                <button key={k} type="button" aria-pressed={on} onClick={() => setFam(on ? null : k)} className="chip shrink-0 whitespace-nowrap" style={on ? { background: f.c.solid, color: "#fff", borderColor: f.c.solid } : { borderColor: "#e6e0d8" }}>
                  <span className="inline-block h-2.5 w-2.5 rounded-full" style={{ background: on ? "#fff" : f.c.base }} />{f.label}
                </button>
              );
            })}
          </div>
          <h3 className="mb-4 flex items-center gap-3 text-[22px] font-normal"><span className="rounded-full bg-deep px-3 py-1 font-mono text-[12px] uppercase tracking-wider text-cream">Part 1</span>Online theory</h3>
          <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
            {list.map((m) => <ModuleCard key={m.n} m={m} part="Part 1" open={open === `1-${m.n}`} onToggle={() => setOpen(open === `1-${m.n}` ? null : `1-${m.n}`)} />)}
          </div>
          <h3 className="mb-4 mt-12 flex items-center gap-3 text-[22px] font-normal"><span className="rounded-full px-3 py-1 font-mono text-[12px] uppercase tracking-wider text-white" style={{ background: C.solid }}>Part 2</span>In-person practical, Saint Lucia</h3>
          <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
            {PART2.map((m) => <ModuleCard key={m.n} m={m} part="Part 2" open={open === `2-${m.n}`} onToggle={() => setOpen(open === `2-${m.n}` ? null : `2-${m.n}`)} />)}
          </div>
        </div>
      </section>

      {/* 03 Schedule */}
      <section id="schedule" className="wrap scroll-mt-36 py-20">
        <SectionHead kicker="03 · Schedule" title="Two parts, one rhythm." c={C} />
        <div className="grid gap-5 lg:grid-cols-2">
          <Reveal>
            <div className="flex h-full flex-col gap-5 rounded-[28px] bg-white p-7" style={{ boxShadow: "inset 0 0 0 1px #e6e0d8" }}>
              <span className="flex items-center justify-between"><span className="eyebrow" style={{ color: C.ink }}>Part 1 · Online</span><Icon name="globe" /></span>
              <h3 className="m-0 text-[28px] font-normal leading-tight">A typical week</h3>
              <div className="grid grid-cols-7 gap-1.5" aria-hidden>
                {["M", "T", "W", "T", "F", "S", "S"].map((d, i) => {
                  const live = i === 2, pres = i === 6;
                  return <span key={i} className="flex aspect-square flex-col items-center justify-center rounded-[12px] font-mono text-[13px]" style={{ background: live ? C.solid : pres ? palette("#6A4BA8").solid : "#F4EFEA", color: live || pres ? "#fff" : "#536b5d" }}>{d}</span>;
                })}
              </div>
              <ul className="m-0 flex list-none flex-col gap-3 p-0">
                <li className="flex gap-3"><span className="mt-1.5 inline-block h-3 w-3 shrink-0 rounded-full" style={{ background: C.solid }} /><span><strong className="font-medium">Wednesday:</strong> live Zoom session, 90 minutes. Lecture, Q&amp;A and practical demonstration.</span></li>
                <li className="flex gap-3"><span className="mt-1.5 inline-block h-3 w-3 shrink-0 rounded-full" style={{ background: palette("#6A4BA8").solid }} /><span><strong className="font-medium">Sunday:</strong> graded presentations.</span></li>
                <li className="flex gap-3"><span className="mt-1.5 inline-block h-3 w-3 shrink-0 rounded-full bg-sand" /><span><strong className="font-medium">Your own time:</strong> self-paced modules and weekly assignments. Every class is recorded.</span></li>
              </ul>
            </div>
          </Reveal>
          <Reveal delay={0.06}>
            <div className="flex h-full flex-col gap-5 overflow-hidden rounded-[28px] p-7" style={{ background: C.tint }}>
              <span className="flex items-center justify-between"><span className="eyebrow" style={{ color: C.ink }}>Part 2 · Saint Lucia</span><Icon name="mountain" /></span>
              <h3 className="m-0 text-[28px] font-normal leading-tight">The practical, full time at Mount Kailash</h3>
              <p className="m-0 text-moss">Accommodation and meals are included. You attend to clients, take and record vitals, make herbal products by hand, and prepare treatments such as poultices, steams and herbal baths.</p>
              <ol className="m-0 grid list-none gap-2 p-0 sm:grid-cols-2">
                {PRACTICAL_TOPICS.map((t, i) => (
                  <li key={t} className="flex items-start gap-3 rounded-[14px] bg-white/70 p-3 text-[15px]"><span className="font-mono text-[12px]" style={{ color: C.ink }}>{String(i + 1).padStart(2, "0")}</span>{t}</li>
                ))}
              </ol>
              <p className="m-0 font-mono text-[12px] uppercase tracking-wider text-muted">{COHORT}</p>
            </div>
          </Reveal>
        </div>
        <div className="mt-14">
          <h3 className="mb-5 text-[24px] font-normal">What you'll create</h3>
          <div className="grid gap-3 md:grid-cols-3">
            {CREATE.map((x, i) => (
              <Reveal key={x.title} delay={i * 0.05}>
                <div className="tile flex h-full flex-col gap-3 rounded-[22px] p-6" style={{ background: x.c.tint }}>
                  <span className="eyebrow" style={{ color: x.c.ink }}>{x.tag}</span>
                  <span className="text-[24px] leading-tight">{x.title}</span>
                  <span className="text-moss">{x.body}</span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 04 Faculty */}
      <section id="faculty" className="scroll-mt-36 bg-deep py-20 text-cream">
        <div className="wrap">
          <Reveal className="mb-10 flex max-w-[760px] flex-col gap-4">
            <span className="eyebrow text-[#f0b38a]">04 · Faculty</span>
            <h2 className="h-lg m-0 text-cream">Your lead instructors</h2>
          </Reveal>
          <div className="grid gap-5 md:grid-cols-2">
            {FACULTY.map((f, i) => (
              <Reveal key={f.name} delay={i * 0.06}>
                <div className="grid h-full gap-5 rounded-[28px] bg-white/5 p-5 sm:grid-cols-[180px_1fr]">
                  <img src={f.img} alt={f.name} loading="lazy" className="aspect-square w-full rounded-[20px] object-cover sm:aspect-[4/5]" />
                  <div className="flex flex-col gap-3">
                    <span className="text-[24px] leading-tight">{f.name}</span>
                    <span className="font-mono text-[12px] uppercase tracking-wider text-[#f0b38a]">{f.role}</span>
                    <p className="m-0 text-cream/85">{i === 0 ? <>“{f.quote}”</> : f.quote}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
          <div className="mt-10 grid gap-5 lg:grid-cols-2 lg:items-center">
            <img src={liveAssets.schoolFacultyCeremony} alt="Mount Kailash faculty at a school ceremony" loading="lazy" className="aspect-[16/9] w-full rounded-[28px] object-cover" />
            <div className="flex flex-col gap-4">
              <h3 className="m-0 text-[26px] font-normal">Graduation and certification</h3>
              <p className="m-0 text-cream/85">On successful completion you receive the {CREDENTIAL} from the {SCHOOL_NAME}. To graduate you need:</p>
              <ul className="m-0 flex list-none flex-col gap-2 p-0">
                {GRADUATION.map((g) => <li key={g} className="flex gap-3"><span className="text-[#f0b38a]"><Icon name="check" size={18} /></span>{g}</li>)}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 05 Tuition */}
      <section id="tuition" className="wrap scroll-mt-36 py-20">
        <SectionHead kicker="05 · Tuition" title="Investment and payment plans" lede={`List price ${money(LIST_PRICE)}: Part 1 online ${money(3900)}, Part 2 in person ${money(4400)} including accommodation and meals.`} c={C} />
        <PlanPicker />
      </section>

      {/* 06 FAQ */}
      <div id="faq" className="scroll-mt-36 border-t border-line">
        <Faq items={FAQ} c={C} title="Before you apply" />
      </div>

      {/* Closing */}
      <section className="px-3 pb-3 sm:px-5 sm:pb-5">
        <div className="wrap flex flex-col items-start gap-6 rounded-[32px] py-16 lg:flex-row lg:items-center lg:justify-between" style={{ background: C.tint }}>
          <div className="flex flex-col gap-3">
            <span className="eyebrow" style={{ color: C.ink }}>Admittance by application only</span>
            <h2 className="h-lg m-0 max-w-[720px]">“Come learn to heal yourself that you can heal others.”</h2>
          </div>
          <div className="flex flex-wrap gap-3">
            <a href={ENROL_URL} target="_blank" rel="noreferrer" className="btn text-white" style={{ background: C.solid }}>Apply now <Icon name="external" size={16} /></a>
            <Link to="/school/variant-b" className="btn btn-line">See the ascent version</Link>
          </div>
        </div>
      </section>

      {/* Mobile bottom bar */}
      <div className="no-print fixed inset-x-0 bottom-0 z-40 flex items-center justify-between gap-3 border-t border-line bg-paper/95 px-4 py-3 backdrop-blur md:hidden">
        <span className="flex flex-col leading-tight"><span className="text-[13px] text-muted">From</span><span className="font-mono text-[18px]">{money(2075)}</span></span>
        <a href={ENROL_URL} target="_blank" rel="noreferrer" className="btn text-white" style={{ background: C.solid }}>Apply now</a>
      </div>
    </>
  );
}
