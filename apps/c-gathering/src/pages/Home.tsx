import { Link } from "react-router-dom";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { liveAssets, media, site, sm } from "@shared/lib/site";
import { useConsultationServices, useProducts, useRetreatVideos } from "@shared/lib/data";
import { useStore } from "@shared/lib/store";
import { Caption, I, Marquee, ProductCard, PulseDot, Reveal, SectionHead, Words } from "../components/ui";
import { To } from "../components/Shell";
import { useRhythm } from "../lib/rhythm";
import { d, dayName, fmtDay, monShort, useTitle } from "../lib/util";

export default function Home() {
  useTitle("Mount Kailash Rejuvenation Centre — Clinical Wellness Medicine, Retreats & Herbal School, Saint Lucia");
  const products = useProducts();
  const services = useConsultationServices();
  const consult = services.find((s) => s.slug === "mkrc-consultation") ?? services[0];
  const { formatPrice } = useStore();
  const featured = products.filter((p) => p.is_featured && p.product_type !== "book").slice(0, 8);
  const remedies = products.filter((p) => p.product_type !== "raw_herb" || !/bulk/.test(p.slug)).length;

  return (
    <div className="overflow-x-clip">
      {/* Masthead */}
      <div className="wrap flex items-center justify-center gap-[clamp(12px,2vw,28px)] pb-2 pt-6">
        <img src={media.logoCream} alt="" className="h-[clamp(56px,7vw,110px)] w-[clamp(56px,7vw,110px)]" />
        <span className="font-serif text-[clamp(52px,10.5vw,168px)] leading-none tracking-[-0.01em]" aria-hidden="true">
          <Words text="Mount Kailash" />
        </span>
      </div>

      {/* Hero */}
      <section className="wrap flex flex-wrap items-center gap-12 pb-24 pt-10">
        <div className="flex min-w-0 flex-[1_1_400px] flex-col gap-6">
          <h1 className="h-hero m-0">
            <span className="sr-only">Mount Kailash Rejuvenation Centre, Saint Lucia. </span>
            Love the life <i className="text-gold">you live.</i>
          </h1>
          <p className="m-0 max-w-[480px] text-[19px] leading-[1.55] text-mist sm:text-[20px]">
            A healing centre in the hills of Saint Lucia, led by Priest Kailash. Come for a consultation, stay for a retreat, train at the school, or take the remedies home.
          </p>
          <To to="/" anchor="symposium" className="group flex max-w-[520px] flex-wrap items-center justify-between gap-4 rounded-[20px] bg-gold px-6 py-[22px] text-ink transition-transform hover:-translate-y-0.5">
            <span className="flex flex-col gap-1">
              <b className="text-[18px] font-medium">Caribbean Wellness Saint Lucia 2026</b>
              <span className="text-[15px]">The symposium, held under the tent in October. The story so far.</span>
            </span>
            <span className="inline-flex items-center gap-2 font-medium">See the recap <span className="transition-transform group-hover:translate-x-1">{I.arrow({ size: 18 })}</span></span>
          </To>
        </div>
        <div className="h-[460px] max-w-full flex-[1_1_420px] overflow-hidden rounded-photo sm:h-[680px]">
          <img src={media.symposiumPoster} alt="Priest Kailash in a red robe, golden sunset over the hills and sea" className="kb h-full w-full object-cover" style={{ objectPosition: "50% 30%" }} loading="eager" fetchPriority="high" />
        </div>
      </section>

      <Marquee items={["Love the life you live", "Caribbean Wellness Saint Lucia", "Love the life you live", "Caribbean Wellness Saint Lucia"]} />

      {/* Four ways in */}
      <section className="on-cream bg-cream px-0 py-24 text-green">
        <div className="wrap">
          <Reveal><h2 className="h-sec m-0 mb-10">Four ways in</h2></Reveal>
          <div className="no-scrollbar -mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 sm:mx-0 sm:grid sm:grid-cols-2 sm:gap-7 sm:overflow-visible sm:px-0 lg:grid-cols-4">
            {[
              { to: "/consultations", img: sm(media.healerRootCalabash), alt: "Priest Kailash with a calabash bowl", t: "Sit with Priest Kailash", b: consult ? `A consultation, online, ${consult.duration_display_label ?? "30–45 minutes"}. From ${formatPrice(consult)}.` : "A consultation, online, one to one." },
              { to: "/retreats", img: sm(media.gardenTourWide), alt: "Group outside the wooden cabins", t: "Stay for a detox", b: "Seven days with the group, or 3 to 14 nights alone in the cabins, fed from the kitchen.", pos: "40% 50%" },
              { to: "/school", img: sm(media.chefSlicingBake), alt: "Chef in a robe cutting a tray bake", t: "Train at the school", b: "The Herbal Physician School, Level 1. Next cohort: dates on enquiry." },
              { to: "/shop", img: sm(media.trayOfPatties), alt: "A tray of baked patties from the kitchen", t: "Take it home", b: `${remedies} remedies, wildcrafted on the island and shipped to you.` },
            ].map((c, i) => (
              <Reveal key={c.t} delay={i * 0.08} className="w-[76vw] flex-none snap-start sm:w-auto">
                <Link to={c.to} className="group flex flex-col gap-3.5 text-green">
                  <div className="zoom"><img src={c.img} alt={c.alt} loading="lazy" className="aspect-[3/4] w-full object-cover" style={{ objectPosition: c.pos }} /></div>
                  <span className="font-serif text-[34px] leading-none">{c.t}</span>
                  <span className="text-[17px] leading-[1.5] text-ink-soft">{c.b}</span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <Bleed />
      <Calendar />
      <Symposium />

      {/* Kitchen */}
      <section className="bg-green-deep py-24">
        <div className="wrap flex flex-wrap items-center gap-14">
          <div className="flex flex-[1_1_380px] flex-col gap-5">
            <span className="eyebrow">The kitchen</span>
            <h2 className="h-sec m-0">What we eat is <i className="text-gold">medicine too.</i></h2>
            <p className="m-0 text-[19px] leading-[1.6] text-mist">Plant-based, island-grown and cooked over wood. Breadfruit, callaloo, dal, turmeric patties. Every retreat is fed from this fire.</p>
            <Link to="/retreats" className="link-u w-fit text-[16px]">Eat with us on retreat</Link>
          </div>
          <div className="grid min-w-0 flex-[1_1_560px] grid-cols-3 gap-3">
            {[
              [media.skilletWoodfire, "Skillet over a smoking fire"],
              [media.quinoaDalCallaloo, "Quinoa, callaloo and dal"],
              [media.kitchenChefsPatties, "Two chefs with patties and salad"],
            ].map(([src, alt], i) => (
              <Reveal key={src} delay={i * 0.1} y={60}>
                <img src={sm(src)} alt={alt} loading="lazy" className="aspect-[2/3] w-full rounded-photo object-cover" />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* A day on the mountain */}
      <section className="wrap py-24">
        <SectionHead title="A day on the mountain" aside={<span className="text-[15px] text-mist-dim">Scroll sideways</span>} />
        <div className="strip" tabIndex={0} aria-label="A day on the mountain, photo strip">
          {[
            [media.handsChoppingChives, "Chopping chives", "Morning", "Herbs cut for the pot"],
            [media.gardenTourAlt, "Priest Kailash with the group", "Mid-morning", "Teaching outside the cabins"],
            [media.coconutMilkWoodfire, "Coconut milk over the wood fire", "Midday", "Cooking on the fire"],
            [media.plantPlateBox, "Breadfruit, beans and plantain", "Lunch", "Breadfruit, beans, plantain"],
            [media.splitPeaPot, "A pot of yellow split peas", "Afternoon", "Split peas for the evening"],
            [media.symposiumNightSpeaker, "Evening talk", "Evening", "Talks and reasoning"],
          ].map(([src, alt, when, title]) => (
            <figure key={src} className="m-0 flex flex-col gap-3">
              <img src={sm(src)} alt={alt} loading="lazy" className="aspect-[3/4] w-full rounded-photo object-cover" />
              <Caption when={when} title={title} />
            </figure>
          ))}
        </div>
      </section>

      {/* Sit with Priest Kailash */}
      <section className="on-cream bg-cream text-green">
        <div className="wrap grid items-center gap-12 py-24 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
          <Reveal>
            <div className="relative">
              <img src={sm(media.healerRootCalabash)} alt="Priest Kailash scraping a root into a calabash bowl" loading="lazy" className="aspect-[4/5] w-full rounded-photo object-cover" />
              <span className="absolute -bottom-5 left-6 rounded-full bg-green px-5 py-3 text-[15px] text-cream shadow-lg sm:left-auto sm:right-6">
                <span className="mr-2 inline-block align-middle"><PulseDot /></span>Tuesdays and Thursdays, 2 to 5 pm
              </span>
            </div>
          </Reveal>
          <div className="flex flex-col gap-6">
            <span className="eyebrow !text-green-leaf">Consultations</span>
            <h2 className="h-sec m-0">Consult with <i>Rt. Hon. Priest Kailash</i></h2>
            <p className="m-0 max-w-xl text-[19px] leading-relaxed text-ink-soft">
              Priest Kailash has spent more than twenty-five years helping people heal and live in alignment with nature. His medical and herbal training spans several countries. Sessions are held one-to-one, online.
            </p>
            <ul className="m-0 flex list-none flex-wrap gap-2 p-0 text-[15px]">
              {[consult?.duration_display_label ? `${consult.duration_display_label}, one to one` : "One to one", consult ? `From ${formatPrice(consult)}` : null, "Online", "Saint Lucia practice"].filter(Boolean).map((c) => (
                <li key={c as string} className="rounded-full border border-green/25 px-4 py-2">{c}</li>
              ))}
            </ul>
            <div className="flex flex-wrap gap-3">
              <Link to="/consultations" className="btn-green">Book a consultation</Link>
              <Link to="/consultations" state={{ anchor: "rhythm" }} className="btn-ghost-dark">Times, fees and formats</Link>
            </div>
          </div>
        </div>
      </section>

      {/* School teaser */}
      <SchoolTeaser />

      {/* The apothecary */}
      <section className="wrap pb-24 pt-4">
        <SectionHead title={<>What we <i className="text-gold">make together</i></>} link={{ to: "/shop", label: "Shop all" }} />
        <p className="-mt-4 mb-10 max-w-xl text-[18px] leading-relaxed text-mist">The apothecary. Small-batch formulations, wildcrafted on the island, bottled by hand and shipped from Saint Lucia and Miami.</p>
        <div className="grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3 lg:grid-cols-4">
          {featured.map((p, i) => (
            <Reveal key={p.id} delay={(i % 4) * 0.06}><ProductCard p={p} compact /></Reveal>
          ))}
        </div>
      </section>
    </div>
  );
}

/* ---------- calendar rhythm ---------- */
function Calendar() {
  const { nextRetreat, nextConsult } = useRhythm();
  const rd = nextRetreat ? d(nextRetreat.start_date) : null;
  const cells = [
    { k: "Consultations", big: String(nextConsult.getDate()), small: `${monShort(nextConsult.getMonth())} · ${dayName(nextConsult.getDay())}`, note: "Every Tuesday and Thursday, 2 to 5 pm, St Lucia time. Online.", to: "/consultations", live: true, cta: "Choose a time" },
    rd
      ? { k: "Retreat", big: String(rd.getDate()), small: `${monShort(rd.getMonth())} · ${nextRetreat?.retreat_types?.name ?? "Group immersion"}`, note: "Seven days with the group in the cabins at Marc.", to: "/retreats", live: true, cta: "See the dates" }
      : { k: "Retreats", big: "3–14", small: "Nights · solo detox", note: "Solo stays in a private cabin, year-round. Group dates for the new season on enquiry.", to: "/retreats", live: false, cta: "Ask for dates" },
    { k: "School", big: "I", small: "Level 1 · Herbal Physician", note: "Next cohort: dates on enquiry. Blended online and in person in Saint Lucia.", to: "/school", live: false, cta: "Read the prospectus" },
    { k: "Symposium", big: "11", small: "Oct 2026 · held", note: "Caribbean Wellness Saint Lucia. The day is now an archive.", to: "/", anchor: "symposium", live: false, cta: "The recap" },
  ];
  return (
    <section className="wrap py-24" aria-labelledby="cal-h">
      <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
        <Reveal><h2 id="cal-h" className="h-sec m-0">The mountain <i className="text-gold">keeps time</i></h2></Reveal>
        <p className="m-0 max-w-sm text-[17px] leading-relaxed text-mist">Four rhythms run through the year. A gold pulse means the next date is open.</p>
      </div>
      <ol className="m-0 grid list-none gap-0 p-0 sm:grid-cols-2 lg:grid-cols-4">
        {cells.map((c, i) => (
          <Reveal as="li" key={c.k} delay={i * 0.08} className="border-t border-cream/20 sm:[&:nth-child(odd)]:border-r lg:border-r lg:last:border-r-0">
            <To to={c.to} anchor={c.anchor} className="group flex h-full flex-col gap-5 px-0 py-8 sm:px-6 lg:first:pl-0">
              <span className="flex items-center gap-3 text-[15px] text-mist">{c.live ? <PulseDot /> : <PulseDot off />}{c.k}</span>
              <span className="font-serif text-[clamp(88px,9vw,140px)] leading-[0.8] transition-colors group-hover:text-gold">{c.big}</span>
              <span className="text-[16px] text-gold">{c.small}</span>
              <span className="text-[16px] leading-relaxed text-mist">{c.note}</span>
              <span className="mt-auto inline-flex items-center gap-2 text-[15px]">{c.cta}<span className="transition-transform group-hover:translate-x-1">{I.arrow({ size: 16 })}</span></span>
            </To>
          </Reveal>
        ))}
      </ol>
    </section>
  );
}

/* ---------- symposium archive ---------- */
function Symposium() {
  const videos = useRetreatVideos();
  const fire = videos.find((v) => /fire/i.test(v.title ?? "")) ?? videos[0];
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y1 = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [40, -40]);
  const y2 = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [-20, 30]);
  return (
    <section id="symposium" className="scroll-mt-24 bg-green-deep/40 py-24" ref={ref}>
      <div className="wrap">
        <div className="mb-10 flex flex-wrap items-baseline justify-between gap-4">
          <div>
            <span className="eyebrow">Archive · October 2026</span>
            <Reveal><h2 className="h-sec m-0 mt-3">From the symposium</h2></Reveal>
          </div>
          <Link to="/retreats" state={{ anchor: "gallery" }} className="link-u text-[16px]">See the retreat gallery</Link>
        </div>
        <div className="grid auto-rows-[200px] grid-cols-2 gap-3 sm:auto-rows-[260px] lg:grid-cols-4">
          <figure className="relative col-span-1 row-span-2 m-0 overflow-hidden rounded-photo lg:col-start-1 lg:row-start-1">
            <motion.img style={{ y: y1, scale: 1.12 }} src={sm(media.symposiumTentStage)} alt="The symposium stage and banner under the white tent" loading="lazy" className="h-full w-full object-cover" />
            <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent p-4 pt-16 text-[14px] leading-snug text-cream">Under the tent: the stage, the banner, the morning session.</figcaption>
          </figure>
          <figure className="relative m-0 overflow-hidden rounded-photo lg:col-start-4 lg:row-start-1">
            <img src={sm(media.symposiumElderSpeaker)} alt="Elder speaker in an orange turban at the microphone" loading="lazy" className="h-full w-full object-cover" style={{ objectPosition: "50% 25%" }} />
          </figure>
          <div className="col-span-2 flex flex-col justify-between gap-4 rounded-photo bg-green-deep p-6 sm:p-7 lg:col-span-1 lg:col-start-4 lg:row-start-2">
            <span className="font-serif text-[26px] leading-[1.1] sm:text-[30px]">A fire talk, from the retreat</span>
            {fire ? (
              <a href={fire.video_url} target="_blank" rel="noreferrer" className="flex items-center gap-3">
                <span className="pulse grid h-11 w-11 flex-none place-items-center rounded-full border-[1.5px] border-gold text-gold">{I.play({ size: 16 })}</span>
                <span>Play the video</span>
              </a>
            ) : (
              <a href={site.youtube} target="_blank" rel="noreferrer" className="link-u w-fit">Watch on YouTube</a>
            )}
          </div>
          <figure className="relative col-span-2 row-span-2 m-0 overflow-hidden rounded-photo lg:col-start-2 lg:row-start-1">
            <motion.img style={{ y: y2, scale: 1.12, objectPosition: "50% 35%" }} src={sm(media.symposiumNightSpeaker)} alt="Evening speaker under the tent, the audience in the foreground" loading="lazy" className="h-full w-full object-cover" />
            <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent p-5 pt-20">
              <span className="block text-[14px] text-gold">Evening</span>
              <span className="font-serif text-[26px] leading-tight text-cream sm:text-[32px]">Talks and reasoning ran on after dark</span>
            </figcaption>
          </figure>
        </div>
        <div className="mt-14 grid gap-10 lg:grid-cols-[1fr_1.2fr]">
          <p className="m-0 font-serif text-[clamp(30px,3.2vw,48px)] italic leading-[1.1] text-cream">“Love the life you live.”<span className="mt-3 block font-sans text-[15px] not-italic text-mist">The banner over the stage, Caribbean Wellness Saint Lucia 2026</span></p>
          <ul className="m-0 grid list-none gap-0 p-0 sm:grid-cols-2">
            {["Keynote with Rt. Hon. Priest Kailash", "Visionary leader talks", "Physical and spiritual alignment", "Integrative health education", "Legacy and professional growth", "Closing ceremony"].map((x, i) => (
              <li key={x} className="flex items-baseline gap-4 border-t border-cream/15 py-4 text-[17px]"><span className="text-[13px] text-gold">{String(i + 1).padStart(2, "0")}</span>{x}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function SchoolTeaser() {
  return (
    <section className="relative overflow-hidden py-24">
      <div className="wrap grid items-end gap-12 lg:grid-cols-[1.1fr_1fr]">
        <div className="flex flex-col gap-6">
          <span className="eyebrow">The Herbal Physician School</span>
          <h2 className="h-sec m-0">Learn the medicine <i className="text-gold">in a circle.</i></h2>
          <p className="m-0 max-w-xl text-[19px] leading-relaxed text-mist">
            Level 1 Herbal Physician Certification with Priest Kailash and Goddess Itopia. Study online through the year, then gather in Saint Lucia for the in-person teaching on the land.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link to="/school" className="btn-gold">Two ways to read the school</Link>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <img src={sm(media.gardenTourWide)} alt="Students gathered outside the cabin for a garden lesson" loading="lazy" className="aspect-[3/4] w-full rounded-photo object-cover" style={{ objectPosition: "35% 50%" }} />
          <div className="flex flex-col gap-3 pt-14">
            <img src={liveAssets.schoolFacultyCeremony} alt="Practitioners in ceremonial red sashes at a certification ceremony" loading="lazy" className="aspect-[3/4] w-full rounded-photo bg-green-soft object-cover" />
            <span className="text-[14px] text-mist-dim">Certification ceremony</span>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- full-bleed photo essay moment ---------- */
function Bleed() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "center center"] });
  const inset = useTransform(scrollYProgress, [0, 1], reduce ? ["inset(0% 0% 0% 0% round 0px)", "inset(0% 0% 0% 0% round 0px)"] : ["inset(8% 4% 8% 4% round 24px)", "inset(0% 0% 0% 0% round 0px)"]);
  const scale = useTransform(scrollYProgress, [0, 1], reduce ? [1, 1] : [1.18, 1]);
  return (
    <section ref={ref} className="relative bg-cream" aria-label="The garden tour">
      <motion.div style={{ clipPath: inset }} className="relative h-[78vh] min-h-[480px] overflow-hidden">
        <motion.img style={{ scale }} src={media.gardenTourWide} alt="Priest Kailash leads a group of women on a garden tour outside a wooden cabin" loading="lazy" className="h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
        <div className="wrap absolute inset-x-0 bottom-0 pb-12 pl-[max(9vw,20px)] sm:pb-16">
          <p className="m-0 max-w-3xl font-serif text-[clamp(34px,4.6vw,72px)] leading-[1] text-cream">Phones out, feet in the grass. <i className="text-gold">Everyone learning.</i></p>
          <p className="m-0 mt-4 max-w-lg text-[16px] text-cream/90">The garden tour outside the cabins at Marc. Every plant on the walk has a use, and a story.</p>
        </div>
      </motion.div>
    </section>
  );
}
