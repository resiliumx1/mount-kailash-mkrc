import { Link } from "react-router-dom";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { media, site, sm } from "@shared/lib/site";
import { useConsultationServices, useProducts, useRetreatVideos } from "@shared/lib/data";
import { useStore } from "@shared/lib/store";
import { isBestSeller, shopLinks } from "@shared/lib/policy";
import { I, ProductCard, Reveal, SectionHead, Words } from "../components/ui";
import { useTitle } from "../lib/util";

export default function Home() {
  useTitle("Mount Kailash Rejuvenation Centre — Clinical Wellness Medicine, Retreats & Herbal School, Saint Lucia");
  const products = useProducts();
  const services = useConsultationServices();
  const consult = services.find((s) => s.slug === "mkrc-consultation") ?? services[0];
  const { formatPrice } = useStore();
  const best = products.filter(isBestSeller);
  const featured = (best.length >= 4 ? best : products.filter((p) => p.is_featured && p.product_type !== "book")).slice(0, 8);
  const remedies = products.filter((p) => p.product_type !== "raw_herb" || !/bulk/.test(p.slug)).length;

  return (
    <div className="overflow-x-clip">
      {/* Masthead */}
      <div className="wrap flex items-center justify-center gap-[clamp(12px,2vw,28px)] pb-2 pt-6">
        <img decoding="async" src={media.logoCream} alt="" className="h-[clamp(56px,7vw,110px)] w-[clamp(56px,7vw,110px)]" />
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
          <div className="flex flex-wrap items-center gap-x-6 gap-y-4">
            <Link to="/shop" className="btn-gold px-8">Shop the remedies {I.arrow({ size: 18 })}</Link>
            <Link to={shopLinks.bestSellers} className="link-u text-[16px]">See the best sellers</Link>
          </div>
          <nav aria-label="Other ways in" className="flex flex-wrap gap-x-5 gap-y-2 border-t border-cream/15 pt-5 text-[16px] text-mist">
            <span className="text-mist">Or:</span>
            <Link to="/consultations" className="link-u">Book a consultation</Link>
            <Link to="/retreats" className="link-u">Retreats</Link>
            <Link to="/school" className="link-u">The school</Link>
          </nav>
        </div>
        <div className="h-[460px] max-w-full flex-[1_1_420px] overflow-hidden rounded-photo sm:h-[680px]">
          <img decoding="async" src={media.symposiumPoster} alt="Priest Kailash in a red robe, golden sunset over the hills and sea" className="kb h-full w-full object-cover" style={{ objectPosition: "50% 30%" }} loading="eager" fetchPriority="high" />
        </div>
      </section>

      {/* Four ways in */}
      <section className="on-cream bg-cream px-0 py-24 text-green">
        <div className="wrap">
          <Reveal><h2 className="h-sec m-0 mb-10">Four ways in</h2></Reveal>
          <div className="no-scrollbar -mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 sm:mx-0 sm:grid sm:grid-cols-2 sm:gap-7 sm:overflow-visible sm:px-0 lg:grid-cols-4">
            {[
              { to: "/consultations", img: sm(media.healerRootCalabash), alt: "Priest Kailash with a calabash bowl", t: "Sit with Priest Kailash", b: consult ? `A consultation, online, ${consult.duration_display_label ?? "30–45 minutes"}. From ${formatPrice(consult)}.` : "A consultation, online, one to one." },
              { to: "/retreats", img: sm(media.gardenTourWide), alt: "Group outside the wooden cabins", t: "Stay for a detox", b: "Seven days with the group, or 3 to 14 nights alone in the cabins, fed from the kitchen.", pos: "40% 50%" },
              { to: "/school", img: sm(media.chefSlicingBake), alt: "Chef in a robe cutting a tray bake", t: "Train at the school", b: "The Herbal Physician School, Level 1. Next cohort: dates on enquiry." },
              { to: "/shop", img: sm(media.trayOfPatties), alt: "A tray of baked patties from the kitchen", t: "Take it home", b: `${remedies} remedies, made on the island. Pickup, island delivery or international shipping.` },
            ].map((c, i) => (
              <Reveal key={c.t} delay={i * 0.08} className="w-[76vw] flex-none snap-start sm:w-auto">
                <Link to={c.to} className="group flex flex-col gap-3.5 text-green">
                  <div className="zoom"><img decoding="async" src={c.img} alt={c.alt} loading="lazy" className="aspect-[3/4] w-full object-cover" style={{ objectPosition: c.pos }} /></div>
                  <span className="font-serif text-[34px] leading-none">{c.t}</span>
                  <span className="text-[17px] leading-[1.5] text-ink-soft">{c.b}</span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Best sellers */}
      <section className="wrap py-24">
        <SectionHead title={<>Best <i className="text-gold">sellers</i></>} link={{ to: shopLinks.bestSellers, label: "All best sellers" }} />
        <div className="grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3 lg:grid-cols-4">
          {featured.map((p, i) => (
            <Reveal key={p.id} delay={(i % 4) * 0.06}><ProductCard p={p} compact /></Reveal>
          ))}
        </div>
        <p className="mt-8 text-[16px] text-mist">Looking for something specific? <Link to={shopLinks.byCondition} className="link-u">Shop by condition</Link>.</p>
      </section>

      <Bleed />

      {/* Kitchen */}
      <section className="bg-green-deep py-24">
        <div className="wrap flex flex-wrap items-center gap-14">
          <div className="flex flex-[1_1_380px] flex-col gap-5">
            <span className="eyebrow">The kitchen</span>
            <h2 className="h-sec m-0">What we eat is <i className="text-gold">medicine too.</i></h2>
            <p className="m-0 text-[19px] leading-[1.6] text-mist">Plant-based, island-grown and cooked over wood. Breadfruit, callaloo, dal, turmeric patties. Every retreat is fed from this fire.</p>
            <Link to="/retreats" className="link-u w-fit text-[16px]">Eat with us on retreat in Soufrière</Link>
          </div>
          <div className="grid min-w-0 flex-[1_1_560px] grid-cols-3 gap-3">
            {[
              [media.skilletWoodfire, "Skillet over a smoking fire"],
              [media.quinoaDalCallaloo, "Quinoa, callaloo and dal"],
              [media.kitchenChefsPatties, "Two chefs with patties and salad"],
            ].map(([src, alt], i) => (
              <Reveal key={src} delay={i * 0.1} y={60}>
                <img decoding="async" src={sm(src)} alt={alt} loading="lazy" className="aspect-[2/3] w-full rounded-photo object-cover" />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <Symposium />
    </div>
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
            <img decoding="async" src={sm(media.symposiumElderSpeaker)} alt="Elder speaker in an orange turban at the microphone" loading="lazy" className="h-full w-full object-cover" style={{ objectPosition: "50% 25%" }} />
          </figure>
          <div className="col-span-2 flex flex-col justify-between gap-4 rounded-photo bg-green-deep p-6 sm:p-7 lg:col-span-1 lg:col-start-4 lg:row-start-2">
            <span className="font-serif text-[26px] leading-[1.1] sm:text-[30px]">A fire talk, from the retreat</span>
            {fire ? (
              <a href={fire.video_url} target="_blank" rel="noreferrer" className="flex items-center gap-3">
                <span className="grid h-11 w-11 flex-none place-items-center rounded-full border-[1.5px] border-gold text-gold">{I.play({ size: 16 })}</span>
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
          <p className="m-0 mt-4 max-w-lg text-[16px] text-cream/90">A garden tour outside the retreat cabins. Every plant on the walk has a use, and a story.</p>
        </div>
      </motion.div>
    </section>
  );
}
