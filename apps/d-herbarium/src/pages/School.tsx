import { Link } from "react-router-dom";
import { liveAssets } from "@shared/lib/site";
import { useTitle } from "@/lib/hooks";
import { CAMPS, COHORT, ENROL, PART1, PART2, PLANS, admissions, money } from "@/lib/school";
import { Botanical, Ridge } from "@/components/Botanical";
import { Icon, Img, Reveal, Stamp } from "@/components/ui";

/** Miniature of variant A: the notebook ascent. */
function MiniNotebook() {
  return (
    <div className="relative aspect-[4/3] overflow-hidden bg-canopy-deep" aria-hidden>
      <p className="absolute left-5 top-5 font-mono text-[10px] text-sulfur">Field notebook · Level 1</p>
      <p className="absolute left-5 top-10 font-display text-[clamp(26px,3vw,40px)] leading-[0.95] text-paper">Become a herbal<br /><em className="text-sulfur">physician.</em></p>
      <div className="absolute bottom-0 left-0 right-0 h-[46%]"><Ridge className="absolute bottom-0 w-full" fill="#E9E6DF" /></div>
      <ol className="absolute bottom-4 right-5 flex flex-col-reverse gap-1.5">
        {CAMPS.map((c, i) => <li key={c.key} className="flex items-center gap-2 font-mono text-[10px] text-ink"><span className={`h-2.5 w-2.5 rounded-full ${i < 3 ? "bg-moss" : "border border-ink/50"}`} />Camp {c.key}</li>)}
      </ol>
      <Botanical kind="fern" seed={9} className="absolute right-6 top-4 h-32 w-20 text-paper/40" />
    </div>
  );
}
/** Miniature of variant B: the formal prospectus. */
function MiniProspectus() {
  return (
    <div className="relative aspect-[4/3] overflow-hidden bg-card p-5" aria-hidden>
      <div className="flex h-full gap-4 border-2 border-ink p-4">
        <div className="flex w-[30%] flex-col gap-1.5 border-r border-ink/30 pr-3">
          {["Glance", "Admission", "Structure", "Curriculum", "Faculty", "Tuition", "Apply"].map((t, i) => <span key={t} className={`font-mono text-[9px] ${i === 3 ? "text-ink" : "text-ink-mute"}`}>§{i + 1} {t}</span>)}
        </div>
        <div className="flex-1">
          <p className="font-display text-[clamp(18px,2vw,26px)] leading-none">§4 Curriculum</p>
          <div className="mt-3 border-t-2 border-ink">
            {PART1.slice(0, 7).map((m) => <div key={m.n} className="flex justify-between border-b border-ink/20 py-1 font-mono text-[9px]"><span>{String(m.n).padStart(2, "0")} {m.title.slice(0, 26)}</span><span>{m.lessons.length}</span></div>)}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function School() {
  useTitle("Herbal Physician School | Mount Kailash");
  const items = [...PART1, ...PART2].reduce((s, m) => s + m.lessons.length, 0);
  const variants = [
    { to: "/school/herbal-physician", key: "A", name: "The field notebook", mini: <MiniNotebook />, text: "A long-form story. The curriculum is climbed as an ascent through five camps, from foundations to the summit in Saint Lucia, with the teachers, the land and the work you'll carry down.", best: "Best for: the visitor who is still deciding whether this calling is theirs." },
    { to: "/school/variant-b", key: "B", name: "The prospectus", mini: <MiniProspectus />, text: "A structured admissions document. Numbered sections, a sticky contents list, the full module table, course descriptions, a tuition table with plan selector, FAQ and apply steps.", best: "Best for: the applicant comparing details and ready to enrol." },
  ];

  return (
    <>
      <section className="wrap pb-14 pt-8">
        <p className="tag-mono text-ink-soft">Herbal School of Esoteric Knowledge · Mount Kailash</p>
        <div className="mt-6 grid items-end gap-10 lg:grid-cols-[1.5fr_1fr]">
          <h1 className="h-display text-[clamp(52px,7.4vw,116px)]">The Herbal Physician School, <em className="text-moss">two ways.</em></h1>
          <p className="lede">The same Level 1 certification, told as a journey and as a prospectus. Open each to compare; both use the same facts and lead to the same application.</p>
        </div>
      </section>

      <section className="wrap grid gap-8 pb-20 md:grid-cols-2">
        {variants.map((v, i) => (
          <Reveal key={v.key} delay={i * 0.12}>
            <Link to={v.to} className="group block">
              <div className="relative bg-card p-3 shadow-[0_18px_44px_rgba(29,42,34,.14)] transition-transform duration-500 group-hover:-translate-y-1.5" style={{ transform: `rotate(${i ? 0.8 : -0.8}deg)` }}>
                {v.mini}
                <div className="flex items-center justify-between px-1 pb-1 pt-3 font-mono text-[12px] text-ink-soft"><span>Variant {v.key}</span><span>{v.to}</span></div>
              </div>
              <div className="mt-7 flex items-baseline gap-4">
                <span className="font-display text-[56px] leading-none text-moss">{v.key}</span>
                <h2 className="font-display text-[clamp(30px,3vw,42px)] leading-none group-hover:underline">{v.name}</h2>
              </div>
              <p className="mt-4 max-w-[560px] text-[17px] leading-[1.6] text-ink-soft">{v.text}</p>
              <p className="mt-3 font-mono text-[12px] text-ink-mute">{v.best}</p>
              <span className="btn-ink mt-6">Open variant {v.key} <Icon.arrow className="h-4 w-4" /></span>
            </Link>
          </Reveal>
        ))}
      </section>

      <section className="on-dark bg-canopy text-paper">
        <div className="wrap grid gap-10 py-20 lg:grid-cols-[1fr_1.6fr]">
          <div>
            <p className="eyebrow text-sulfur">What both say</p>
            <h2 className="h-display mt-3 text-[clamp(36px,4vw,56px)]">One programme, one set of facts.</h2>
            <div className="relative mt-8 max-w-[320px]">
              <Img src={liveAssets.schoolFacultyCeremony} alt="Mount Kailash school faculty at a ceremony" className="aspect-[4/3] w-full object-cover" />
              <Stamp className="absolute -bottom-4 -right-4" rotate={6}>By application</Stamp>
            </div>
          </div>
          <dl className="grid gap-px self-start bg-paper/20 sm:grid-cols-2">
            {[
              ["Credential", "Level 1 Herbal Physician Certification, HSEK"],
              ["Format", "Part 1 online · Part 2 10 days in Saint Lucia"],
              ["Curriculum", `${PART1.length + PART2.length} modules · ${items} items`],
              ["Tuition", `${money(PLANS[0].total)} in full · from ${money(PLANS[3].per)} × 4`],
              ["Lead instructors", "Priest Kailash · Goddess Itopia Archer"],
              ["Intake", COHORT.replace("Next cohort: ", "Next cohort ")],
            ].map(([k, v]) => (
              <div key={k} className="bg-canopy p-5"><dt className="font-mono text-[11px] uppercase tracking-[0.08em] text-sulfur">{k}</dt><dd className="mt-1.5 text-[17px] text-paper/90">{v}</dd></div>
            ))}
          </dl>
        </div>
      </section>

      <section className="wrap flex flex-wrap items-center justify-between gap-6 py-16">
        <p className="max-w-[560px] font-display text-[26px] italic leading-[1.3] text-ink-soft">“Come learn to heal yourself that you can heal others.”</p>
        <div className="flex flex-wrap gap-3">
          <a href={ENROL} target="_blank" rel="noreferrer" className="btn-ink">Apply <Icon.external className="h-4 w-4" /></a>
          <a href={admissions} target="_blank" rel="noreferrer" className="btn-line"><Icon.whatsapp className="h-5 w-5" /> Admissions</a>
        </div>
      </section>
    </>
  );
}
