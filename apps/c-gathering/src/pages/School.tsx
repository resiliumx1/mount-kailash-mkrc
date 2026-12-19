import { Link } from "react-router-dom";
import { liveAssets } from "@shared/lib/site";
import { I, PulseDot, Reveal, Words } from "../components/ui";
import { ExploreAlso } from "../components/Explore";
import { PART1, PART2, SCHOOL, admissionsLink } from "../lib/school";
import { useTitle } from "../lib/util";
import { To } from "../components/Shell";

const WAYS = [
  {
    to: "/school/herbal-physician", k: "A", name: "Learn in the circle", it: "the circle", kind: "The story",
    img: liveAssets.pillarSchool, alt: "Students and faculty gathered at Mount Kailash",
    lede: "A long photo-essay that follows a cohort: the weekly rhythm, four chapters of study, the practical on the mountain, the people and the closing ceremony.",
    has: ["The week as a calendar: Wednesdays live, Sundays presenting", "The curriculum told as four chapters", "Moments from the in-person practical", "Lead teachers in portrait, with the wider faculty", "Testimonies: real recordings and graduate posts"],
    suits: "People deciding with their heart first: is this my circle?",
  },
  {
    to: "/school/variant-b", k: "B", name: "The prospectus", it: "prospectus", kind: "The facts",
    img: liveAssets.schoolFacultyCeremony, alt: "Faculty at a Mount Kailash school ceremony",
    lede: "A structured admissions document on cream: numbered sections, a contents rail, every module and lesson, a faculty table, the intake and fees section and the FAQ.",
    has: ["Key facts on the cover", "Format and time, side by side in a table", `All ${PART1.length + PART2.length} modules, expandable to each lesson`, "Intake, class size and fees: confirmed on enquiry", "Printable, with a link to the brochure"],
    suits: "People deciding with their head first: what exactly do I get?",
  },
];

export default function School() {
  useTitle("Mount Kailash School of Wellness Medicine | Herbal Physician");
  return (
    <div className="overflow-x-clip">
      <section className="wrap grid items-end gap-10 pb-14 pt-10 lg:grid-cols-[1.25fr_1fr] lg:pt-14">
        <div className="flex flex-col gap-6">
          <span className="eyebrow">The School · Herbal School of Esoteric Knowledge</span>
          <h1 className="h-hero m-0"><Words text="One school, two ways in." italicFrom={2} /></h1>
          <p className="lede m-0 max-w-[560px]">The Level 1 Herbal Physician Certification, led by Rt. Hon. Priest Kailash K. Leonce and Goddess Ronda Itopia Archer. Online with your cohort, then in person on the mountain in Saint Lucia. Two pages tell it two ways. Pick one, or read both.</p>
          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-2 rounded-full border border-cream/30 px-4 py-2 text-[14px]"><PulseDot off /> {SCHOOL.facts}</span>
            <a href={admissionsLink()} target="_blank" rel="noreferrer" className="btn btn-ghost">{I.whatsapp({ size: 16 })} Ask admissions</a>
          </div>
        </div>
        <ul className="m-0 grid list-none grid-cols-2 gap-px overflow-hidden rounded-2xl bg-cream/15 p-0 text-[15px]">
          {[
            ["Credential", "Level 1 Herbal Physician"],
            ["Format", "Online + in Saint Lucia"],
            ["Curriculum", `${PART1.length} + ${PART2.length} modules`],
            ["Intake and fees", "On enquiry"],
          ].map(([k, v]) => (
            <li key={k} className="bg-green p-4 sm:p-5"><span className="block text-[12px] uppercase tracking-[0.16em] text-gold">{k}</span><span className="mt-1 block font-serif text-[21px] leading-tight sm:text-[24px]">{v}</span></li>
          ))}
        </ul>
      </section>

      <section className="pb-20 sm:pb-28">
        <div className="wrap grid gap-6 lg:grid-cols-2">
          {WAYS.map((w, i) => (
            <Reveal key={w.k} delay={i * 0.1}>
              <article className={`flex h-full flex-col overflow-hidden rounded-[28px] ${i === 0 ? "bg-green-deep" : "bg-cream text-green"}`}>
                <Link to={w.to} className="group relative block overflow-hidden" aria-label={`Open ${w.name}`}>
                  <img decoding="async" src={w.img} alt={w.alt} loading={i === 0 ? "eager" : "lazy"} className="aspect-[16/10] w-full bg-green-soft object-cover transition-transform duration-700 group-hover:scale-[1.04]" />
                  <span className="absolute left-5 top-5 rounded-full bg-gold px-3 py-1 text-[13px] font-medium text-green">Take {w.k} · {w.kind}</span>
                </Link>
                <div className="flex flex-1 flex-col gap-5 p-7 sm:p-9">
                  <h2 className="m-0 font-serif text-[clamp(40px,4vw,64px)] font-normal leading-[0.95]">{w.name.replace(w.it, "")}<i className={i === 0 ? "text-gold" : ""}>{w.it}</i></h2>
                  <p className={`m-0 text-[17px] leading-relaxed ${i === 0 ? "text-mist" : "text-ink-soft"}`}>{w.lede}</p>
                  <ul className="m-0 list-none space-y-2 p-0 text-[16px]">
                    {w.has.map((h) => <li key={h} className="flex gap-3"><span className={`mt-1 ${i === 0 ? "text-gold" : "text-green-leaf"}`}>{I.check({ size: 16 })}</span>{h}</li>)}
                  </ul>
                  <p className={`m-0 border-t pt-4 font-serif text-[22px] italic leading-snug ${i === 0 ? "border-cream/15" : "border-green/15"}`}>{w.suits}</p>
                  <div className="mt-auto pt-2">
                    <Link to={w.to} className={`btn ${i === 0 ? "btn-gold" : "btn-green"}`}>Open take {w.k} {I.arrow({ size: 16 })}</Link>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="on-cream bg-cream text-green">
        <div className="wrap py-20 sm:py-24">
          <span className="eyebrow !text-green-leaf">Side by side</span>
          <Reveal><h2 className="h-sec mt-4 mb-10">Same school, <i>different telling.</i></h2></Reveal>
          <div className="overflow-x-auto rounded-2xl border border-green/15">
            <table className="w-full min-w-[640px] border-collapse text-left text-[16px]">
              <thead className="bg-green text-cream">
                <tr><th className="p-5 font-normal" scope="col"><span className="sr-only">Aspect</span></th><th className="p-5 font-serif text-[22px] font-normal" scope="col">A · Learn in the circle</th><th className="p-5 font-serif text-[22px] font-normal" scope="col">B · The prospectus</th></tr>
              </thead>
              <tbody>
                {[
                  ["Voice", "Narrative, warm, photo-led", "Plain, complete, document-like"],
                  ["Structure", "Hero → week → chapters → the mountain → people → testimonies → ceremony", "Cover facts → 9 numbered sections with a contents rail"],
                  ["Curriculum", "Grouped into four chapters; lessons on demand", "Every module and lesson, expandable"],
                  ["Applying", "Short application form at the end, no payment", "Same application form, after the FAQ"],
                  ["Palette", "Deep green, gold, photography", "Cream paper, green ink"],
                  ["Best for", "Inspiring a first visit", "Answering a serious applicant"],
                ].map(([k, a, b]) => (
                  <tr key={k} className="border-t border-green/15 odd:bg-cream-card"><th scope="row" className="p-5 font-medium text-green-leaf">{k}</th><td className="p-5">{a}</td><td className="p-5">{b}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-6 max-w-2xl text-[15px] text-ink-mute">Both pages use the same facts: {SCHOOL.credential}, issued by the {SCHOOL.issuer}. {SCHOOL.facts} You apply first; enrolment and payment only come after admissions confirms your place.</p>
          <To to="/school/herbal-physician" anchor="apply" className="btn btn-green mt-6">Apply now {I.arrow({ size: 15 })}</To>
        </div>
      </section>

      <ExploreAlso items={[
        { to: "/webinars", t: "Webinars", b: "Free sessions with Priest Kailash, before you commit." },
        { to: "/retreats", t: "Retreats", b: "Come to the mountain for a week first." },
        { to: "/consultations", t: "Consultations", b: "One to one, Tuesdays and Thursdays." },
      ]} />
    </div>
  );
}
