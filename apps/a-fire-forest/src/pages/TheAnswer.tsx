import { useState } from "react";
import { useProduct, useReviewStats } from "@shared/lib/data";
import { liveAssets, media } from "@shared/lib/site";
import { useStore } from "@shared/lib/store";
import { ArrowLink, Btn, Eyebrow, Faq, Fda, FireBackdrop, HerbMarquee, Plate, Price, Reveal, Stars, Words, useTitle, scrollBehavior } from "../lib/ui";
import { answerFaqs } from "../lib/content";
import { IArrow, IBag, ICheck, IChevron, IFlame } from "../lib/icons";
/* Review T1: one discount (from discount() via <Price/>), review count from useReviewStats (same as the shop card),
   support wording only (no disease or cure claims), FDA disclaimer on the page, and readable FAQ text. */
import { useToast } from "../lib/toast";

const HERBS = [
  { name: "Anamu", latin: "Petiveria alliacea", tag: "The backbone of the blend", short: "Used for generations across the Caribbean in traditional practice. Known locally as Foy Duran or gully root.", more: "Traditionally harvested from wild stands in Saint Lucia's rainforest, it forms the backbone of The Answer.", tags: ["Traditional herb", "Wildcrafted"] },
  { name: "Vervain", latin: "Verbena officinalis", tag: "The cleansing herb", short: "Valued throughout the Caribbean in traditional cleansing practice. A staple of island herbal tradition.", more: "Used for generations as a traditional cleansing and calming herb. Wildcrafted in Saint Lucia.", tags: ["Traditional use", "Wildcrafted"] },
  { name: "Soursop leaves", latin: "Annona muricata", tag: "The everyday leaf", short: "Widely used across the Caribbean and Latin America as a daily leaf tea and tonic.", more: "Hand-selected from trees growing in Saint Lucia's mineral-rich soil.", tags: ["Daily tonic", "Hand-selected"] },
];
const CRAFT = [
  ["Selection", "Roots, leaves and bark hand-selected from trusted Caribbean sources."],
  ["Cleaning", "Every herb cleaned and prepared by hand."],
  ["Steeping", "Steeped in cane alcohol and water to draw out the whole plant."],
  ["21 days in oak", "The tincture rests in oak barrels for three weeks."],
  ["Liquid tincture", "Bottled as a liquid for easy absorption. One dose, daily."],
];
const RITUAL = [
  ["Mix with dawn", "Use the built-in dropper. Add to a ceramic cup of warm water and watch the golden swirl dissolve."],
  ["Or take it bold", "Place directly under the tongue. The earthy warmth is the oak and roots speaking. Let it sit for 30 seconds."],
  ["Make it sacred", "Consistency is the covenant. One dose, every morning. Let it become the ritual your body expects."],
];
const CERTS = ["Hand-selected", "Wildcrafted", "Made in Saint Lucia"];

export default function TheAnswer() {
  useTitle("The Answer Tincture: Anamu, Vervain & Soursop | Mount Kailash", "Mount Kailash's flagship Caribbean tincture of Anamu, Vervain and Soursop leaf, oak-aged 21 days in Saint Lucia.");
  const p = useProduct("the-answer");
  const reviewStats = useReviewStats();
  const rs = p ? reviewStats[p.id] : undefined;
  const { add } = useStore();
  const toast = useToast();
  const [open, setOpen] = useState<number | null>(null);
  const buy = () => { if (!p) return; add(p.id, 1); toast({ title: "Added to cart", body: p.name, to: "/cart", action: "View cart" }); };

  return (
    <>
      {/* hero */}
      <section className="relative flex min-h-[100svh] items-end overflow-hidden pb-16 pt-32 lg:items-center lg:pb-0">
        <FireBackdrop src={media.coconutMilkWoodfire} alt="" embers={20} eager position="50% 60%" overlay="linear-gradient(90deg, rgba(13,18,14,.92) 0%, rgba(13,18,14,.7) 45%, rgba(13,18,14,.35) 100%), linear-gradient(180deg, rgba(13,18,14,.5), transparent 30%, #0d120e 100%)" />
        <div className="wrap relative grid w-full items-center gap-12 lg:grid-cols-[1.1fr_1fr]">
          <div className="flex flex-col gap-6">
            <Eyebrow>Caribbean tincture for immune support</Eyebrow>
            <h1 className="sr-only">The Answer, Caribbean immune tincture by Mount Kailash</h1>
            <Words as="p" text="The Answer." glowLast className="m-0 text-[clamp(72px,11vw,176px)] font-light leading-[0.88] tracking-[-0.04em]" />
            <p className="fade m-0 max-w-xl text-[20px] leading-relaxed text-cream" style={{ animationDelay: ".8s" }}>Daily support from a Caribbean wellness tradition: Anamu and Soursop leaf, wildcrafted in Saint Lucia and hand-selected by Priest Kailash.</p>
            <div className="fade flex flex-wrap items-center gap-5" style={{ animationDelay: "1s" }}>
              {p && <Price p={p} size="lg" />}
              {rs && <span className="flex items-center gap-2 text-[16px] text-body"><Stars value={rs.avg} size={15} />{rs.avg.toFixed(1)} · {rs.count} review{rs.count === 1 ? "" : "s"}</span>}
            </div>
            <div className="fade flex flex-wrap gap-3" style={{ animationDelay: "1.1s" }}>
              <Btn onClick={buy} size="lg"><IBag size={20} /> Add to cart</Btn>
              <Btn v="ghost" size="lg" onClick={() => document.getElementById("herbs")?.scrollIntoView({ behavior: scrollBehavior() })}>Meet the herbs <IChevron size={18} /></Btn>
            </div>
          </div>
          <Reveal className="relative mx-auto hidden w-full max-w-[520px] lg:block">
            {p && <Plate p={p} size="hero" glow floating eager />}
          </Reveal>
        </div>
      </section>

      {/* direct answer */}
      <section className="wrap grid gap-8 py-24 lg:grid-cols-[1fr_1.4fr]">
        <Reveal as="h2" className="m-0 text-[clamp(34px,3.6vw,52px)] font-light leading-tight">What is The Answer?</Reveal>
        <Reveal delay={1} as="p" className="m-0 text-[clamp(20px,1.8vw,24px)] font-light leading-relaxed text-soft">Mount Kailash's flagship Caribbean botanical tincture: Foy Duran (Anamu) and Soursop leaves with a herbal blend, prepared in Saint Lucia. Adults take the dropper measure on the label daily, in water or on its own, as part of a steady traditional wellness routine. It supports the body's natural defences; it is not a medicine and does not treat or cure any disease.</Reveal>
      </section>

      <HerbMarquee items={["Anamu", "Vervain", "Soursop leaf", "Oak", "21 days", "Saint Lucia"]} />

      {/* herbs */}
      <section id="herbs" className="wrap scroll-mt-24 py-24">
        <Eyebrow>Meet the herbs</Eyebrow>
        <h2 className="m-0 mb-4 mt-3 text-[clamp(40px,5vw,76px)] font-light leading-[0.98] tracking-[-0.02em]">Three herbs.<br />Centuries of use.</h2>
        <p className="m-0 mb-12 max-w-2xl text-[19px] leading-relaxed text-ash">Every drop holds a blend of Caribbean herbs, each chosen by the herbalist for its place in the old island tradition.</p>
        <div className="grid gap-4 md:grid-cols-3">
          {HERBS.map((h, i) => (
            <Reveal key={h.name} delay={(i + 1) as 1 | 2 | 3} className="card flex flex-col gap-4 rounded-[28px] bg-moss p-8">
              <span className="text-[15px] text-ember">0{i + 1} · {h.tag}</span>
              <h3 className="m-0 text-[34px] font-light leading-none">{h.name}</h3>
              <span className="text-[16px] italic text-stone">{h.latin}</span>
              <p className="m-0 text-[17px] leading-relaxed text-body">{h.short}</p>
              {open === i && <p className="fade m-0 text-[17px] leading-relaxed text-body">{h.more}</p>}
              <div className="mt-auto flex flex-wrap gap-2 pt-2">{h.tags.map((t) => <span key={t} className="rounded-full border border-line2 px-3 py-1 text-[13px] text-ash">{t}</span>)}</div>
              <button type="button" aria-expanded={open === i} onClick={() => setOpen(open === i ? null : i)} className="link-u w-fit min-h-[44px] text-[16px]">{open === i ? "Less" : "Discover more"}</button>
            </Reveal>
          ))}
        </div>
      </section>

      {/* craft */}
      <section className="bg-moss2 px-site py-24">
        <div className="mx-auto max-w-[1248px]">
          <Eyebrow>The craft</Eyebrow>
          <h2 className="m-0 mb-4 mt-3 text-[clamp(40px,5vw,76px)] font-light leading-none tracking-[-0.02em]">From root to remedy.</h2>
          <p className="m-0 mb-12 max-w-2xl text-[19px] leading-relaxed text-ash">Every batch is hand-selected, carefully steeped and aged in oak barrels for 21 days. No shortcuts. Just nature, patience and care.</p>
          <ol className="m-0 grid list-none gap-4 p-0 sm:grid-cols-2 lg:grid-cols-5">
            {CRAFT.map(([t, d], i) => (
              <Reveal as="li" key={t} delay={(Math.min(i, 4)) as 0 | 1 | 2 | 3 | 4} className="relative flex flex-col gap-3 rounded-[24px] bg-night p-6">
                <span className="text-[44px] font-light leading-none text-ember">0{i + 1}</span>
                <span className="text-[22px] font-light">{t}</span>
                <span className="text-[16px] leading-relaxed text-ash">{d}</span>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* ritual */}
      <section className="wrap grid items-center gap-14 py-24 lg:grid-cols-[1fr_1fr]">
        <Reveal className="relative">
          <div className="glow ph overflow-hidden rounded-[400px_400px_28px_28px]"><img src={liveAssets.answerTincture} alt="The Answer tincture bottle by Mount Kailash" loading="lazy" decoding="async" className="aspect-[4/5] w-full object-cover" style={{ background: "#2a1d13" }} /></div>
          <span className="absolute bottom-6 left-6 inline-flex items-center gap-2 rounded-full bg-night px-4 py-2 text-[15px] text-flame"><IFlame size={16} /> 21 days steeped in oak</span>
        </Reveal>
        <div>
          <Eyebrow>The ritual</Eyebrow>
          <h2 className="m-0 mb-3 mt-3 text-[clamp(40px,5vw,76px)] font-light leading-none tracking-[-0.02em]">Simple. Daily.</h2>
          <p className="m-0 mb-10 text-[19px] text-ash">One dose. Every morning.</p>
          <ol className="m-0 flex list-none flex-col border-t border-line p-0">
            {RITUAL.map(([t, d], i) => (
              <li key={t} className="row grid grid-cols-[56px_1fr] gap-4 border-b border-line py-7">
                <span className="text-[28px] font-light text-ember">{i + 1}</span>
                <span className="t flex flex-col gap-2"><span className="text-[26px] font-light leading-tight">{t}</span><span className="text-[17px] leading-relaxed text-body">{d}</span></span>
              </li>
            ))}
          </ol>
          <div className="mt-8 flex flex-wrap gap-2">{CERTS.map((c) => <span key={c} className="inline-flex items-center gap-1.5 rounded-full bg-moss px-3.5 py-1.5 text-[14px] text-soft"><ICheck size={14} className="text-ember" />{c}</span>)}</div>
        </div>
      </section>

      {/* covenant */}
      <section className="relative overflow-hidden px-site py-28">
        <FireBackdrop src={media.skilletWoodfire} alt="" embers={14} overlay="linear-gradient(180deg, #0d120e 0%, rgba(13,18,14,.82) 30%, rgba(13,18,14,.82) 70%, #0d120e 100%)" />
        <div className="relative mx-auto flex max-w-3xl flex-col items-center gap-6 text-center">
          <Eyebrow>The covenant</Eyebrow>
          <Reveal as="h2" className="m-0 text-[clamp(40px,5.4vw,84px)] font-light italic leading-[0.98] tracking-[-0.02em]">Your body deserves The Answer.</Reveal>
          <p className="m-0 text-[20px] text-body">One dose. Every morning.</p>
          {p && <div className="flex justify-center"><Price p={p} size="lg" /></div>}
          <div className="flex flex-wrap justify-center gap-3">
            <Btn onClick={buy} size="lg"><IBag size={20} /> Add to cart</Btn>
            <Btn v="ghost" size="lg" to="/shop/the-answer">Full details and reviews <IArrow size={18} /></Btn>
          </div>
          <Fda className="max-w-2xl text-center" />
        </div>
      </section>

      <div className="wrap py-24"><Faq title="The Answer: questions" items={answerFaqs} /></div>

      <section className="wrap grid gap-4 pb-24 md:grid-cols-2">
        <div className="flex flex-col gap-3 rounded-[28px] bg-moss p-8">
          <span className="text-[30px] font-light">Not sure it's right for you?</span>
          <p className="m-0 text-[17px] leading-relaxed text-ash">A consultation with Priest Kailash builds a protocol around your own history.</p>
          <ArrowLink to="/consultations">Book a consultation</ArrowLink>
        </div>
        <div className="flex flex-col gap-3 rounded-[28px] bg-moss p-8">
          <span className="text-[30px] font-light">For clinics and stores</span>
          <p className="m-0 text-[17px] leading-relaxed text-ash">The Answer is available at wholesale for clinics, practitioners and stores.</p>
          <ArrowLink to="/wholesale">Wholesale enquiries</ArrowLink>
        </div>
      </section>
    </>
  );
}
