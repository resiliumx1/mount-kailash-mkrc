import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { liveAssets, media, site, sm } from "@shared/lib/site";
import { useProduct, useReviewStats } from "@shared/lib/data";
import { delivery, discount } from "@shared/lib/policy";
import { useStore } from "@shared/lib/store";
import { Accordion, Caption, FDA, I, Jump, ProductPlate, Reveal, Stars, Words, cx } from "../components/ui";
import { ExploreAlso } from "../components/Explore";
import { useTitle } from "../lib/util";

const FAQ = [
  { q: "What is The Answer tincture from Mount Kailash Rejuvenation Centre?", a: "The Answer is the flagship botanical tincture of Mount Kailash Rejuvenation Centre in Saint Lucia, formulated by Rt. Hon. Priest Kailash K. Leonce. It is a wildcrafted extraction steeped for 21 days in oak barrels and taken as a daily tonic for immune support, in the St. Lucian wellness tradition." },
  { q: "What are the ingredients in The Answer?", a: "The formulation is built on Foy Duran (Anamu), Vervain and Soursop leaves, all wildcrafted in Saint Lucia. Nothing synthetic is added — the liquid is plant material, extraction medium and time." },
  { q: "How do I take The Answer, and how much?", a: "The standard adult serving is one capful or the dropper measure stated on the bottle, taken once or twice daily in a little water, away from heavy food. Begin at half the serving for the first three days so the body can adjust." },
  { q: "How long does one bottle last?", a: "At one serving per day a bottle typically lasts about four weeks. Everyone is different, and The Answer is a traditional wellness tonic, not a treatment for any disease." },
  { q: "Is The Answer safe to take with other supplements or medication?", a: "The Answer is a food-grade botanical preparation and is commonly taken alongside other herbs. If you are pregnant, nursing, or on prescription medication, review it with your physician first or book a consultation with the Mount Kailash Rejuvenation Centre team." },
  { q: "Do you ship The Answer to the United States and internationally?", a: `Yes. ${delivery.options.map((o) => `${o.label}: ${o.price} (${o.detail.charAt(0).toLowerCase() + o.detail.slice(1)})`).join(". ")}. You choose at checkout, and the full cost shows before you pay.` },
];

const HERBS = [
  { n: "Anamu", l: "Petiveria alliacea", k: "Also called Foy Duran", s: "Used for generations across the Caribbean as a traditional immune-support herb.", m: "Traditionally harvested from wild populations in St. Lucia, this herb forms the backbone of The Answer.", tags: ["Traditional use", "Wildcrafted"], c: "#8E44AD" },
  { n: "Vervain", l: "Verbena officinalis", k: "The sacred cleansing herb", s: "Valued throughout the Caribbean as a cleansing herb. A staple in traditional herbal practice.", m: "Used for generations in traditional practice as a cleansing and calming herb. Wildcrafted on the island.", tags: ["Traditional use", "Wildcrafted"], c: "#7E6BB0" },
  { n: "Soursop leaves", l: "Annona muricata", k: "The leaf, not the fruit", s: "Widely used across the Caribbean and Latin America as a traditional tonic.", m: "The leaves are hand-selected from trees growing in Saint Lucia.", tags: ["Traditional use", "Hand-selected"], c: "#4E9A4F" },
];

const CRAFT = [
  ["01", "Selection", "Roots, leaves and bark hand-selected from trusted island sources.", media.handsChoppingChives],
  ["02", "Cleaning", "Every herb meticulously cleaned and prepared by hand.", media.healerRootCalabash],
  ["03", "Steeping", "Steeped to extract the full spectrum of the plant.", media.coconutMilkWoodfire],
  ["04", "21 days in oak", "The tincture rests in oak barrels for three weeks of maturation.", media.skilletWoodfire],
  ["05", "Liquid tincture", "Delivered in liquid form for easy absorption. One dose. Daily.", media.splitPeaPot],
] as const;

export default function TheAnswer() {
  useTitle("The Answer Tincture — Anamu & Soursop | Mount Kailash");
  const p = useProduct("the-answer");
  const { formatPrice, add, currency } = useStore();
  const allStats = useReviewStats();
  const stats = p ? allStats[p.id] : undefined;
  const off = p ? discount(p) : null;
  const [added, setAdded] = useState(false);
  const buy = () => { if (p) { add(p.id); setAdded(true); window.setTimeout(() => setAdded(false), 2000); } };
  const orig = p ? (currency === "XCD" ? p.original_price_xcd : p.original_price_usd) : null;
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const days = useTransform(scrollYProgress, [0.15, 0.6], reduce ? [21, 21] : [1, 21]);
  const dayText = useTransform(days, (v) => String(Math.round(v)));

  return (
    <div className="overflow-x-clip">
      {/* Hero */}
      <section className="wrap grid items-center gap-10 pb-16 pt-10 lg:grid-cols-[1.1fr_1fr] lg:pt-14">
        <div className="flex flex-col gap-6">
          <span className="eyebrow">Caribbean immune-support tincture · 21 days oak-aged</span>
          <h1 className="m-0 font-serif text-[clamp(84px,13vw,220px)] font-normal leading-[0.82] tracking-[-0.02em]"><span className="sr-only">The Answer — Caribbean immune tincture by Mount Kailash. </span>The <i className="text-gold">Answer.</i></h1>
          <p className="lede m-0 max-w-[520px]">A daily ritual, steeped in oak and roots. Anamu, Vervain and Soursop leaves, hand-selected on the island and oak-aged for twenty-one days.</p>
          <div className="flex flex-wrap items-center gap-3">
            <button type="button" onClick={buy} className="btn-gold">{added ? <>{I.check({ size: 18 })} Added to cart</> : <>Start your 21-day ritual · {p ? formatPrice(p) : ""}</>}</button>
            <Jump to="herbs" className="btn-ghost">Meet the herbs</Jump>
          </div>
          <p className="m-0 flex flex-wrap items-center gap-x-3 gap-y-1 text-[15px] text-mist">
            {off && <span className="rounded-full bg-gold px-3 py-0.5 text-[13px] text-ink">{off.pct} off</span>}
            {stats && <Link to="/shop/the-answer#reviews" className="flex items-center gap-2 hover:text-gold"><Stars value={stats.avg} size={14} /> {stats.count} review{stats.count === 1 ? "" : "s"}</Link>}
            <span>Endorsed by Chronixx</span>
          </p>
        </div>
        <div className="grid grid-cols-[1fr_0.7fr] gap-3">
          {p ? <ProductPlate p={p} shape="arch" size="hero" eager className="aspect-[3/4] w-full" /> : <div className="arch aspect-[3/4] bg-gold/20" />}
          <div className="flex flex-col gap-3 pt-20">
            <img src={liveAssets.answerChronixxBottle} alt="The Answer tincture bottle" loading="eager" decoding="async" className="aspect-[3/4] w-full rounded-photo bg-green-soft object-cover" />
            <span className="text-[14px] text-mist-dim">The bottle, on tour</span>
          </div>
        </div>
      </section>

      {/* Direct answer */}
      <section className="on-cream bg-cream text-green">
        <div className="wrap grid gap-8 py-20 lg:grid-cols-[300px_1fr] lg:gap-16 lg:py-28">
          <span className="eyebrow !text-green-leaf">What is The Answer tincture?</span>
          <Reveal><p className="m-0 font-serif text-[clamp(28px,3.1vw,48px)] leading-[1.12]">Mount Kailash's flagship Caribbean botanical tincture: Foy Duran (Anamu), Vervain and Soursop leaves, hand-extracted in Saint Lucia and <i>oak-aged for twenty-one days</i>. A small dropper measure once or twice a day, as a steady traditional wellness ritual for immune support.</p></Reveal>
        </div>
      </section>

      {/* Herbs */}
      <section id="herbs" className="wrap scroll-mt-24 py-24">
        <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
          <h2 className="h-sec m-0">Three herbs. <i className="text-gold">Centuries of use.</i></h2>
          <p className="m-0 max-w-sm text-[17px] text-mist">Three Caribbean herbs, each chosen for its traditional role in supporting the body.</p>
        </div>
        <div className="grid gap-5 lg:grid-cols-3">
          {HERBS.map((h, i) => <Herb key={h.n} h={h} i={i} />)}
        </div>
      </section>

      {/* Craft */}
      <section ref={ref} className="bg-green-deep py-24">
        <div className="wrap">
          <div className="mb-12 grid items-end gap-8 lg:grid-cols-[1fr_auto]">
            <div>
              <span className="eyebrow">The craft</span>
              <h2 className="h-sec m-0 mt-3">From root <i className="text-gold">to remedy.</i></h2>
              <p className="m-0 mt-4 max-w-lg text-[17px] text-mist">Every batch is hand-selected, carefully steeped, and aged in oak barrels for 21 days.</p>
            </div>
            <div className="flex items-end gap-3" aria-label="Twenty-one days in oak">
              <motion.span className="font-serif text-[clamp(120px,14vw,220px)] leading-[0.75] text-gold">{dayText}</motion.span>
              <span className="pb-3 text-[16px] text-mist">days<br />in oak</span>
            </div>
          </div>
          <div className="strip" tabIndex={0} aria-label="The five steps">
            {CRAFT.map(([n, t, b, img]) => (
              <figure key={n} className="m-0 flex flex-col gap-3">
                <img src={sm(img)} alt="" loading="lazy" decoding="async" className="aspect-[4/5] w-full rounded-photo object-cover" />
                <Caption when={`Step ${n}`} title={t} />
                <p className="m-0 text-[15px] leading-relaxed text-mist">{b}</p>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* Ritual */}
      <section className="wrap grid items-center gap-12 py-24 lg:grid-cols-[1fr_1.2fr] lg:gap-20">
        <div className="relative">
          <img src={liveAssets.answerTincture} alt="The Answer tincture bottle" loading="lazy" decoding="async" className="aspect-[4/5] w-full rounded-photo bg-green-soft object-cover" />
          <span className="absolute left-5 top-5 rounded-full bg-gold px-4 py-2 text-[14px] text-ink">21 days steeped in oak</span>
        </div>
        <div>
          <span className="eyebrow">The ritual</span>
          <h2 className="h-sec m-0 mt-3">Simple. <i className="text-gold">Daily.</i></h2>
          <ol className="m-0 mt-10 list-none p-0">
            {[
              ["Mix with dawn", "Use the built-in dropper. Add to a cup of warm water and watch the golden swirl dissolve."],
              ["Or take it bold", "Place directly under the tongue. The earthy warmth is the oak and roots speaking. Let it sit for 30 seconds."],
              ["Make it sacred", "Consistency is the covenant. One dose, every morning. Let it become the ritual your body expects."],
            ].map(([t, b], i) => (
              <Reveal as="li" key={t} delay={i * 0.08} className="grid grid-cols-[56px_1fr] gap-4 border-t border-cream/15 py-6">
                <span className="font-serif text-[40px] leading-none text-gold">{i + 1}</span>
                <span><span className="block font-serif text-[30px] leading-tight">{t}</span><span className="mt-2 block text-[16px] leading-relaxed text-mist">{b}</span></span>
              </Reveal>
            ))}
          </ol>
          <ul className="m-0 mt-6 flex list-none flex-wrap gap-2 p-0 text-[14px]">
            {["Hand-selected", "Oak-aged 21 days", "Made in Saint Lucia"].map((c) => <li key={c} className="flex items-center gap-1.5 rounded-full border border-cream/25 px-3 py-1.5 text-mist"><span className="text-gold">{I.check({ size: 14 })}</span>{c}</li>)}
          </ul>
        </div>
      </section>

      {/* Covenant */}
      <section className="relative overflow-hidden bg-gold text-ink">
        <div className="wrap grid items-center gap-10 py-20 lg:grid-cols-[1.3fr_1fr]">
          <div>
            <span className="text-[13px] uppercase tracking-[0.22em]">The covenant</span>
            <h2 className="m-0 mt-4 font-serif text-[clamp(44px,5.6vw,88px)] font-normal italic leading-[0.95]"><Words text="A daily ritual for immune support." /></h2>
            <p className="m-0 mt-5 text-[19px]">One dose. Every morning.</p>
          </div>
          <div className="flex flex-col gap-4 rounded-[28px] bg-cream p-7 text-green">
            <div className="flex items-baseline gap-3"><span className="font-serif text-[56px] leading-none">{p ? formatPrice(p) : ""}</span>{off && orig ? <s className="text-[18px] text-ink-soft">{currency === "XCD" ? "EC$" : "US$"}{orig.toFixed(2)}</s> : null}{off && <span className="rounded-full bg-gold px-3 py-1 text-[13px] text-ink">{off.pct} off</span>}</div>
            <p className="m-0 text-[15px] text-ink-soft">{p?.size_info ?? "4oz amber glass bottle with dropper"}</p>
            <button type="button" onClick={buy} className={cx("btn-green w-full")}>{added ? <>{I.check({ size: 18 })} Added to cart</> : <>{I.cart({ size: 18 })} Begin the ritual</>}</button>
            <Link to="/shop/the-answer" className="text-center text-[15px] underline underline-offset-4">Full product details and reviews</Link>
          </div>
        </div>
      </section>

      {/* Challenge */}
      <section className="wrap grid gap-10 py-24 lg:grid-cols-[1fr_1.4fr]">
        <div>
          <span className="eyebrow">Community challenge</span>
          <h2 className="h-sec m-0 mt-3">Share your <i className="text-gold">Answer story</i></h2>
          <p className="m-0 mt-4 text-[17px] text-mist">Show how The Answer fits your wellness journey, and win a 3-month supply.</p>
          <a href={site.instagram} target="_blank" rel="noreferrer" className="btn-gold mt-6">{I.instagram({ size: 18 })} Enter the challenge</a>
          <p className="m-0 mt-4 text-[14px] text-mist">Challenge runs monthly. Winners announced on our social media. Must be 18+ to enter. Open worldwide.</p>
        </div>
        <ol className="m-0 grid list-none gap-4 p-0 sm:grid-cols-3">
          {[["Record", "Film a short video (30–90 seconds) of you using The Answer and sharing your ritual."], ["Share", "Post it on TikTok or Instagram with #MyAnswerStory and tag @mountkailashslu."], ["Win", "The team picks a winner each month: a free 3-month supply shipped to your door."]].map(([t, b], i) => (
            <li key={t} className="rounded-[24px] bg-green-deep p-6"><span className="text-[14px] text-gold">0{i + 1}</span><p className="m-0 mt-3 font-serif text-[30px]">{t}</p><p className="m-0 mt-2 text-[15px] leading-relaxed text-mist">{b}</p></li>
          ))}
        </ol>
      </section>

      <section className="on-cream bg-cream text-green">
        <div className="wrap grid gap-12 py-24 lg:grid-cols-[1fr_1.6fr]">
          <div>
            <h2 className="h-sec m-0">The Answer, <i>asked</i></h2>
            <img src={sm(media.handsChoppingChives)} alt="" className="mt-10 hidden aspect-[4/5] w-full max-w-sm rounded-photo object-cover lg:block" loading="lazy" decoding="async" />
          </div>
          <div>
            <Accordion items={FAQ} tone="light" />
            <FDA className="mt-8 text-ink" />
          </div>
        </div>
      </section>

      <ExploreAlso items={[
        { to: "/shop", t: "The apothecary", b: "Every formula from the mountain, from tonics to teas." },
        { to: "/retreats", t: "Retreats", b: "Stay at the retreat in Soufrière, fed from the kitchen." },
        { to: "/school", t: "The School", b: "Learn the medicine behind the bottle." },
      ]} />
    </div>
  );
}

function Herb({ h, i }: { h: (typeof HERBS)[number]; i: number }) {
  const [open, setOpen] = useState(false);
  return (
    <Reveal delay={i * 0.08} className="on-cream flex flex-col rounded-[28px] bg-cream p-7 text-green sm:p-8">
      <span className="flex items-center gap-2 text-[14px] text-ink-soft"><span className="h-3 w-3 rounded-full" style={{ background: h.c }} />{h.k}</span>
      <h3 className="m-0 mt-6 font-serif text-[52px] font-normal leading-[0.9]">{h.n}</h3>
      <p className="m-0 mt-1 font-serif text-[22px] italic text-green-leaf">{h.l}</p>
      <p className="m-0 mt-5 text-[16px] leading-relaxed text-ink-soft">{h.s}</p>
      {open && <p className="m-0 mt-3 text-[16px] leading-relaxed text-ink-soft">{h.m}</p>}
      <ul className="m-0 mt-5 flex list-none flex-wrap gap-2 p-0 text-[13px]">{h.tags.map((t) => <li key={t} className="rounded-full border border-green/20 px-3 py-1">{t}</li>)}</ul>
      <button type="button" onClick={() => setOpen((o) => !o)} aria-expanded={open} className="mt-auto flex min-h-[44px] items-center gap-2 pt-6 text-[15px] font-medium">{open ? "Less" : "Discover more"} <span className={cx("transition-transform", open && "rotate-45")}>{I.plus({ size: 16 })}</span></button>
    </Reveal>
  );
}
