import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { liveAssets, media, sm } from "@shared/lib/site";
import { useTitle } from "@/lib/hooks";
import { ABILITIES, BROCHURE, CAMPS, COHORT, CREATES, ENROL, FACULTY, FAQS, PACKING, PART2, REQUIREMENTS, admissions, mod } from "@/lib/school";
import { Botanical, Ridge } from "@/components/Botanical";
import { Accordion, Icon, Img, Reveal, Seal, Stamp } from "@/components/ui";

function useActiveCamp(n: number) {
  const refs = useRef<(HTMLElement | null)[]>([]);
  const [active, setActive] = useState(0);
  useEffect(() => {
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.i)); }), { rootMargin: "-45% 0px -50% 0px" });
    refs.current.slice(0, n).forEach((r) => r && io.observe(r));
    return () => io.disconnect();
  }, [n]);
  return { refs, active };
}

export default function SchoolNotebook() {
  useTitle("Herbal Physician Certification | Mount Kailash School");
  const { refs, active } = useActiveCamp(CAMPS.length);

  return (
    <>
      {/* hero: the mountain from below */}
      <section className="on-dark relative overflow-hidden bg-canopy-deep text-paper">
        <div className="wrap relative z-[1] pb-48 pt-14 sm:pb-64">
          <p className="tag-mono text-sulfur">Field notebook · Level 1 Herbal Physician Certification · HSEK</p>
          <h1 className="h-display mt-6 max-w-[1100px] text-[clamp(56px,8.6vw,136px)]">Become a herbal <em className="text-sulfur">physician.</em></h1>
          <p className="mt-6 max-w-[620px] font-display text-[clamp(22px,2.2vw,30px)] italic leading-[1.3] text-paper/85">“Come learn to heal yourself that you can heal others.”</p>
          <p className="mt-2 font-mono text-[13px] text-paper/60">— Rt Hon Priest Kailash K Leonce</p>
          <div className="mt-9 flex flex-wrap gap-3">
            <a href={ENROL} target="_blank" rel="noreferrer" className="btn-sulfur">Apply to the school <Icon.external className="h-4 w-4" /></a>
            <a href={admissions} target="_blank" rel="noreferrer" className="btn-line-light"><Icon.whatsapp className="h-5 w-5" /> Speak to admissions</a>
          </div>
          <ul className="mt-10 flex flex-wrap gap-x-8 gap-y-2 font-mono text-[13px] text-paper/70">
            <li>Admittance by application only</li><li>Part 1 · online</li><li>Part 2 · 10 days in Saint Lucia</li><li>{COHORT}</li>
          </ul>
        </div>
        <Ridge className="absolute bottom-0 left-0 w-full" fill="#E9E6DF" />
        <Botanical kind="fern" seed={77} sway className="pointer-events-none absolute right-[6%] top-16 hidden h-[340px] w-[200px] text-paper/30 lg:block" />
      </section>

      {/* first page */}
      <section className="wrap -mt-6 pb-20">
        <div className="relative grid gap-0 shadow-[0_24px_60px_rgba(29,42,34,.14)] lg:grid-cols-2">
          <div className="ruled relative bg-card px-7 py-10 sm:px-12">
            <span aria-hidden className="absolute bottom-0 left-6 top-0 border-l border-seal/40 sm:left-9" />
            <p className="font-mono text-[12px] uppercase tracking-[0.08em] text-ink-mute">p. 1 · Why we climb</p>
            <p className="mt-5 font-display text-[clamp(24px,2.4vw,32px)] leading-[1.3]">Learn how to use laboratory equipment, examine patients, identify herbs in the wild, and formulate herbal products.</p>
            <p className="mt-5 text-[17px] leading-[1.7] text-ink-soft">The Level 1 Herbal Physician Course blends traditional medicine, esoteric herbs and astrology with modern scientific approaches to health and healing. It is delivered in two parts — online theory, then an immersive in-person practical in Saint Lucia — and prepares you to consult and formulate within your own community's legal scope of practice.</p>
          </div>
          <div className="relative bg-paper px-7 py-10 sm:px-12">
            <p className="font-mono text-[12px] uppercase tracking-[0.08em] text-ink-mute">p. 2 · At the summit you will</p>
            <ul className="mt-5 divide-y divide-ink/20 border-y border-ink/20">
              {ABILITIES.map((a, i) => (
                <Reveal as="li" key={a} delay={i * 0.08} className="flex items-center gap-4 py-3.5 text-[18px]">
                  <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full border border-moss text-moss"><Icon.check className="h-3.5 w-3.5" /></span>{a}
                </Reveal>
              ))}
            </ul>
            <Seal text="HERBAL SCHOOL OF ESOTERIC KNOWLEDGE · LEVEL 1 · " center="HSEK" size={120} className="absolute -bottom-10 right-6 hidden sm:block" />
          </div>
        </div>
      </section>

      {/* the ascent */}
      <section className="relative pb-10">
        <div className="wrap mb-14">
          <p className="eyebrow">The route</p>
          <h2 className="h-display mt-3 max-w-[900px] text-[clamp(42px,5.4vw,84px)]">Five camps from the valley to the summit.</h2>
          <p className="mt-5 max-w-[640px] text-[18px] leading-[1.6] text-ink-soft">Four camps are climbed online: live Zoom on Wednesdays, graded presentations on Sundays, about 10–15 hours a week, every session recorded. The fifth is the island itself.</p>
        </div>
        <div className="wrap grid gap-10 lg:grid-cols-[200px_1fr]">
          {/* altimeter */}
          <nav aria-label="Camps" className="sticky top-24 hidden h-max lg:block">
            <ol className="relative border-l-2 border-ink/20 pl-6">
              <span aria-hidden className="absolute -left-[2px] bottom-0 w-[2px] bg-moss transition-all duration-700" style={{ height: `${((active + 1) / CAMPS.length) * 100}%` }} />
              {CAMPS.map((c, i) => (
                <li key={c.key} className="relative py-3">
                  <span aria-hidden className={`absolute -left-[33px] top-[18px] h-4 w-4 rounded-full border-2 transition-colors ${i <= active ? "border-moss bg-moss" : "border-ink/30 bg-ash"}`} />
                  <a href={`#camp-${c.key}`} onClick={(e) => { e.preventDefault(); document.getElementById(`camp-${c.key}`)?.scrollIntoView({ behavior: "smooth" }); }}
                    className={`block font-mono text-[12px] leading-tight transition-colors ${i === active ? "text-ink" : "text-ink-mute"}`}>
                    Camp {c.key}<span className="mt-1 block font-display text-[18px] normal-case">{c.name}</span>
                  </a>
                </li>
              )).reverse()}
            </ol>
            <p className="mt-4 font-mono text-[11px] text-ink-mute">Read from the bottom up.</p>
          </nav>

          <div className="flex flex-col gap-16">
            {CAMPS.map((c, i) => {
              const summit = c.part === 2;
              const mods = summit ? PART2 : c.modules.map(mod);
              return (
                <article key={c.key} id={`camp-${c.key}`} data-i={i} ref={(el) => { refs.current[i] = el; }} className="scroll-mt-24">
                  <div className={`grid overflow-hidden shadow-[0_18px_44px_rgba(29,42,34,.12)] md:grid-cols-[1.25fr_1fr] ${summit ? "on-dark bg-canopy text-paper" : ""}`}>
                    <div className={`relative px-7 py-9 sm:px-10 ${summit ? "" : "ruled bg-card"}`}>
                      <div className="flex items-center justify-between font-mono text-[12px]">
                        <span className={summit ? "text-sulfur" : "text-moss"}>Camp {c.key} · {summit ? "Part 2 · in person" : "Part 1 · online"}</span>
                        <span className={summit ? "text-paper/60" : "text-ink-mute"}>{String(i + 1).padStart(2, "0")} / 05</span>
                      </div>
                      <h3 className="h-display mt-4 text-[clamp(34px,3.6vw,54px)]">{c.name}</h3>
                      <p className={`mt-3 font-display text-[21px] italic ${summit ? "text-paper/80" : "text-ink-soft"}`}>“{c.line}”</p>
                      <ol className={`mt-7 border-t ${summit ? "border-paper/25" : "border-ink/25"}`}>
                        {mods.map((m) => (
                          <li key={m.n} className={`flex items-baseline gap-4 border-b py-3 ${summit ? "border-paper/20" : "border-ink/15"}`}>
                            <span className={`w-14 shrink-0 font-mono text-[12px] ${summit ? "text-sulfur" : "text-moss"}`}>{summit ? "P2" : "M"}.{String(m.n).padStart(2, "0")}</span>
                            <span className="flex-1 text-[17px]">{m.title}</span>
                            <span className={`font-mono text-[11px] ${summit ? "text-paper/60" : "text-ink-mute"}`}>{m.lessons.length} items</span>
                          </li>
                        ))}
                      </ol>
                    </div>
                    <div className={`relative grid min-h-[300px] place-items-center ${summit ? "" : "bg-paper"}`}>
                      {summit ? (
                        <>
                          <Img src={media.gardenTourWide} alt="A garden tour at Mount Kailash, Saint Lucia" className="absolute inset-0 h-full w-full object-cover" />
                          <span className="absolute inset-0 bg-gradient-to-t from-canopy-deep/80 to-transparent" />
                          <p className="absolute bottom-5 left-6 right-6 font-mono text-[12px] text-paper/90">Marc, Castries · Saint Lucia</p>
                        </>
                      ) : (
                        <Botanical kind={c.kind} seed={i * 11 + 4} delay={0.15} className="h-[280px] w-[190px] text-ink" sway label={`Field sketch for camp ${c.key}`} />
                      )}
                      <Stamp className="absolute right-5 top-5" rotate={i % 2 ? 7 : -8}>Camp {c.key} reached</Stamp>
                    </div>
                  </div>
                  {summit && (
                    <div className="grid gap-6 bg-canopy-deep px-7 py-9 text-paper sm:px-10 md:grid-cols-3">
                      {[["Attend to clients", "Take and record vitals, examine patients, work through clinical case studies."], ["Make the medicine", "Daily hands-on sessions creating herbal products: poultices, yoni steams, herbal baths, tinctures, labelling."], ["Walk the land", "Wild herb identification on the island's mountains and forests, and a wellness-medicine walk with Priest Kailash."]].map(([t, d]) => (
                        <div key={t}><p className="font-display text-[24px]">{t}</p><p className="mt-2 text-[16px] leading-[1.6] text-paper/75">{d}</p></div>
                      ))}
                      <p className="font-mono text-[12px] text-paper/60 md:col-span-3">Accommodation and meals are included in Part 2. Part 2 dates are offered more than once a year; if you cannot make one, you may defer to the next at no extra cost.</p>
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* packing list + what you carry down */}
      <section className="wrap grid gap-10 py-24 lg:grid-cols-[1fr_2fr]">
        <Reveal className="relative self-start bg-card p-7 shadow-[0_14px_30px_rgba(29,42,34,.12)]">
          <span className="tape absolute -top-3 left-8 h-7 w-24 rotate-[-5deg]" aria-hidden />
          <p className="font-mono text-[12px] uppercase tracking-[0.08em] text-seal">Packing list</p>
          <h2 className="mt-2 font-display text-[32px] leading-none">Bring with you</h2>
          <ul className="mt-5 space-y-2.5">
            {PACKING.map((p) => <li key={p} className="flex gap-3 text-[16px]"><span className="mt-1.5 h-3 w-3 shrink-0 border border-ink" aria-hidden />{p}</li>)}
          </ul>
        </Reveal>
        <div>
          <p className="eyebrow">What you carry down</p>
          <h2 className="h-display mt-3 text-[clamp(38px,4.4vw,64px)]">Three pieces of work you'll make.</h2>
          <div className="mt-8 grid gap-5 sm:grid-cols-3">
            {CREATES.map((c, i) => (
              <Reveal key={c.title} delay={i * 0.1} className="lift relative flex flex-col border border-ink/25 bg-paper p-6" style={{ transform: `rotate(${[-1, 0.6, -0.4][i]}deg)` }}>
                <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-moss">Sheet {i + 1} · {c.tag}</p>
                <h3 className="mt-3 font-display text-[28px] leading-none">{c.title}</h3>
                <p className="mt-3 text-[16px] leading-[1.6] text-ink-soft">{c.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* guides */}
      <section className="bg-paper">
        <div className="wrap py-24">
          <p className="eyebrow">Your guides</p>
          <h2 className="h-display mt-3 text-[clamp(38px,4.4vw,64px)]">Who leads the climb.</h2>
          <div className="mt-12 grid gap-12 md:grid-cols-2">
            {FACULTY.map((f, i) => (
              <Reveal key={f.name} delay={i * 0.12} className="grid gap-6 sm:grid-cols-[200px_1fr]">
                <div className="relative self-start bg-card p-2.5 pb-9 shadow-[0_14px_30px_rgba(29,42,34,.14)]" style={{ transform: `rotate(${i ? 2 : -2}deg)` }}>
                  <Img src={liveAssets[f.img]} alt={f.name} className="aspect-[4/5] w-full object-cover" />
                  <p className="absolute bottom-2.5 left-3 font-mono text-[11px] text-ink-soft">{f.role}</p>
                </div>
                <div>
                  <h3 className="font-display text-[30px] leading-[1.05]">{f.name}</h3>
                  <p className="mt-2 font-mono text-[12px] text-moss">{f.title}</p>
                  <p className={`mt-4 text-[17px] leading-[1.6] text-ink-soft ${i === 0 ? "font-display text-[20px] italic" : ""}`}>{i === 0 ? `“${f.quote}”` : f.quote}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* graduation */}
      <section className="wrap grid items-center gap-12 py-24 lg:grid-cols-[1.3fr_1fr]">
        <div>
          <p className="eyebrow">Graduation & certification</p>
          <h2 className="h-display mt-3 text-[clamp(38px,4.4vw,64px)]">The summit register.</h2>
          <p className="mt-4 max-w-[600px] text-[18px] leading-[1.6] text-ink-soft">On completion you receive the Level 1 Herbal Physician Certification from the Herbal School of Esoteric Knowledge. To sign the register you will need:</p>
          <ol className="mt-7 border-t border-ink/30">
            {REQUIREMENTS.map((r, i) => (
              <Reveal as="li" key={r} delay={i * 0.08} className="flex items-center gap-5 border-b border-ink/30 py-4">
                <span className="font-mono text-[12px] text-moss">{String(i + 1).padStart(2, "0")}</span><span className="flex-1 text-[18px]">{r}</span>
              </Reveal>
            ))}
          </ol>
        </div>
        <div className="relative mx-auto grid aspect-square w-full max-w-[420px] place-items-center rounded-full border border-dashed border-ink/30">
          <Seal text="LEVEL 1 · HERBAL PHYSICIAN · CERTIFIED · HSEK · " center="L1" size={260} />
        </div>
      </section>

      {/* cost + faq */}
      <section className="on-dark bg-canopy text-paper">
        <div className="wrap grid gap-12 py-24 lg:grid-cols-[1fr_1.4fr]">
          <div>
            <p className="eyebrow text-sulfur">The cost of the climb</p>
            <p className="mt-4 font-display text-[clamp(60px,7vw,104px)] leading-none">$7,400</p>
            <p className="mt-2 font-mono text-[13px] text-paper/70">paid in full · list price $8,300 · save $900</p>
            <p className="mt-6 max-w-[440px] text-[17px] leading-[1.6] text-paper/80">Or spread it across 2, 3 or 4 interest-free payments from $2,075. No credit check. Part 2 includes accommodation and meals.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={ENROL} target="_blank" rel="noreferrer" className="btn-sulfur">Apply now <Icon.external className="h-4 w-4" /></a>
              <Link to="/school/variant-b#tuition" className="btn-line-light">See every plan</Link>
            </div>
          </div>
          <Accordion items={FAQS} dark />
        </div>
      </section>

      {/* closing */}
      <section className="relative overflow-hidden">
        <div className="wrap grid items-center gap-10 py-24 lg:grid-cols-[1.4fr_1fr]">
          <div>
            <h2 className="h-display text-[clamp(44px,6vw,96px)]">The world needs healers.</h2>
            <p className="mt-5 max-w-[600px] font-display text-[24px] italic leading-[1.35] text-ink-soft">“All disease is dis-ease. When the body is at ease, health flows naturally through the power of plants.”</p>
            <div className="mt-9 flex flex-wrap gap-3">
              <a href={ENROL} target="_blank" rel="noreferrer" className="btn-ink">Begin your application <Icon.external className="h-4 w-4" /></a>
              <a href={BROCHURE} target="_blank" rel="noreferrer" className="btn-line">Brochure <span className="font-mono text-[11px]">PDF</span></a>
              <a href={admissions} target="_blank" rel="noreferrer" className="btn-line"><Icon.whatsapp className="h-5 w-5" /> Admissions</a>
            </div>
            <p className="mt-6 font-mono text-[12px] text-ink-mute">Applications and payment are handled on the school's enrolment site. {COHORT}.</p>
          </div>
          <div className="relative">
            <Img src={sm(media.healerRootCalabash)} alt="A healer holding roots in a calabash" className="tilt-img aspect-[4/5] w-full object-cover shadow-[0_24px_50px_rgba(29,42,34,.2)]" />
            <Stamp className="absolute -bottom-4 -left-4" rotate={-7}>Admittance by application</Stamp>
          </div>
        </div>
      </section>
    </>
  );
}
