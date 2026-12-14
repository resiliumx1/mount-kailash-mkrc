import { useState } from "react";
import { Link } from "react-router-dom";
import { useProduct, useReviews } from "@shared/lib/data";
import { liveAssets, media, site, sm } from "@shared/lib/site";
import { FDA, Plate, Price, Reveal, Stars } from "../components/bits";
import { Jump } from "../components/bits";
import { Faq, PageHero, SectionHead } from "../components/Page";
import { Icon } from "../components/Icon";
import { SECTION, palette } from "../lib/colour";
import { onSale, salePct, useTitle, useUI } from "../lib/ui";

const C = SECTION.answer;
const FAQ = [
  { q: "What is The Answer tincture from Mount Kailash Rejuvenation Centre?", a: "The Answer is the flagship botanical tincture of Mount Kailash Rejuvenation Centre in Saint Lucia, formulated by Rt. Hon. Priest Kailash K. Leonce. It is a wildcrafted extraction steeped for 21 days in oak barrels and used as a daily cellular support and cleansing tonic." },
  { q: "What are the ingredients in The Answer?", a: "The formulation is built on Foy Duran (Anamu), Vervain and Soursop leaves, all wildcrafted in Saint Lucia. Nothing synthetic is added: the liquid is plant material, extraction medium and time." },
  { q: "How do I take The Answer, and how much?", a: "The standard adult serving is one capful or the dropper measure stated on the bottle, taken once or twice daily in a little water, away from heavy food. Begin at half the serving for the first three days so the body can adjust." },
  { q: "How long does one bottle last and when will I notice a difference?", a: "At one serving per day a bottle typically lasts about four weeks. Most people report changes in digestion, energy and sleep within the first two to three weeks of consistent use." },
  { q: "Is The Answer safe to take with other supplements or medication?", a: "The Answer is a food-grade botanical preparation and is commonly taken alongside other herbs. If you are pregnant, nursing, or on prescription medication, review it with your physician first or book a consultation with the Mount Kailash Rejuvenation Centre team." },
  { q: "Do you ship The Answer to the United States and internationally?", a: "Yes. Orders ship from Saint Lucia and from a Miami fulfilment point, with most United States deliveries arriving in about three business days, and international shipping is available at checkout." },
];
const HERBS = [
  { c: palette("#8E44AD"), name: "Anamu", latin: "Petiveria alliacea", tag: "The Caribbean’s secret weapon", short: "Used for centuries across the Caribbean to fortify the immune system. Rich in dibenzyl trisulphide, a rare organic sulphur compound.", more: "Traditionally harvested from wild populations in St. Lucia’s tropical rainforest, this herb forms the backbone of The Answer’s immune-fortifying power.", tags: ["Antimicrobial", "Immunomodulatory", "Anti-inflammatory"] },
  { c: palette("#2BA6C9"), name: "Vervain", latin: "Verbena officinalis", tag: "The sacred cleansing herb", short: "Revered throughout the Caribbean for its cleansing and immune-supporting properties. A staple in traditional herbal practice.", more: "Used for generations to cleanse the blood, calm the nerves, and strengthen the body’s resistance. Wildcrafted within 6 hours of harvest for maximum alkaloid retention.", tags: ["Antibacterial", "Blood cleanser", "Nerve tonic"] },
  { c: palette("#4E9A4F"), name: "Soursop leaves", latin: "Annona muricata", tag: "Nature’s cellular guardian", short: "Widely used across the Caribbean and Latin America to support immunity and cellular health.", more: "The leaves are hand-selected at peak potency from trees growing in St. Lucia’s mineral rich soil, providing an antioxidant shield.", tags: ["Immune support", "Antioxidant", "Cellular health"] },
];

export default function TheAnswer() {
  useTitle("The Answer Tincture: Anamu & Soursop");
  const p = useProduct("the-answer");
  const reviews = useReviews(p?.id);
  const { addToCart } = useUI();
  const [open, setOpen] = useState<number | null>(null);
  const avg = reviews.length ? reviews.reduce((s, r) => s + r.rating, 0) / reviews.length : 0;

  const Buy = ({ light = false }: { light?: boolean }) => p ? (
    <div className="flex flex-wrap items-center gap-4">
      <button type="button" onClick={() => addToCart(p)} className={light ? "btn-cream min-h-[54px] px-7 text-[17px]" : "btn-deep min-h-[54px] px-7 text-[17px]"}>Start your 21-day ritual</button>
      <Price p={p} className="text-[28px]" strikeClass="text-[18px] opacity-60" />
      {onSale(p) && <span className="rounded-full px-3 py-1 text-[14px] font-medium" style={{ background: light ? "rgba(244,239,234,.15)" : C.solid, color: "#fff" }}>Save {salePct(p)}%</span>}
    </div>
  ) : null;

  return (
    <>
      <PageHero c={C} kicker="Our flagship · Immune support" title={<>The Answer.</>}
        lede={<>The Caribbean immune elixir, 21 days oak-aged. Daily defence, steeped in oak and roots: Foy Duran (Anamu), Vervain and Soursop leaves, hand-extracted in Saint Lucia.</>}
        imgNode={
          <div className="relative mx-auto aspect-square w-full max-w-[560px]">
            <svg className="ring-spin absolute inset-0 h-full w-full" viewBox="0 0 400 400" aria-hidden>
              <defs><path id="ans-ring" d="M200 200 m-176 0 a176 176 0 1 1 352 0 a176 176 0 1 1 -352 0" /></defs>
              <text fontFamily="IBM Plex Mono" fontSize="14" fill={C.ink}><textPath href="#ans-ring" textLength="1100" lengthAdjust="spacing">ANAMU · VERVAIN · SOURSOP · 21 DAYS IN OAK · SAINT LUCIA · </textPath></text>
            </svg>
            <div className="bob absolute inset-[16%] overflow-hidden rounded-full bg-white shadow-[0_30px_60px_rgba(226,181,44,.35)]">
              <img src={liveAssets.answerChronixxBottle} alt="The Answer, oak-aged Caribbean immune elixir bottle" className="h-full w-full object-cover" />
            </div>
          </div>
        }>
        <Buy />
      </PageHero>

      <div className="border-b border-line bg-paper py-5">
        <div className="wrap flex flex-wrap items-center gap-x-8 gap-y-2 text-[16px] text-moss">
          {reviews.length > 0 && <Jump to="reviews" className="inline-flex items-center gap-2 no-underline"><Stars value={avg} />{avg.toFixed(1)} from {reviews.length} reviews</Jump>}
          <span>Vegan · Non-GMO · Made in Saint Lucia</span>
          <span>Endorsed by Chronixx</span>
          <span>Ships from Saint Lucia and Miami</span>
        </div>
      </div>

      <section className="wrap py-20">
        <Reveal className="grid gap-6 lg:grid-cols-[1fr_2fr]">
          <p className="eyebrow m-0 pt-3" style={{ color: C.ink }}>What is The Answer?</p>
          <p className="m-0 text-[clamp(22px,2.4vw,32px)] leading-[1.3] tracking-[-0.01em]">Mount Kailash’s flagship Caribbean botanical tincture: Foy Duran (Anamu), Vervain and Soursop leaves, hand-extracted in Saint Lucia and oak-aged for twenty-one days. Adults take a small dropper measure once or twice a day as part of a steady traditional wellness ritual, with no fillers, synthetic flavours or preservatives.</p>
        </Reveal>
      </section>

      {/* herbs: each herb wears its own colour */}
      <section id="meet-the-herbs" className="wrap pb-20">
        <SectionHead kicker="Meet the herbs" title="Three powerhouse herbs. Centuries of use." c={C} lede="Every drop contains a precise blend of Caribbean medicinal herbs, each chosen for its ability to fortify and protect." />
        <div className="grid gap-4 lg:grid-cols-3">
          {HERBS.map((h, i) => (
            <Reveal key={h.name} delay={i * 0.07}>
              <article className="tile flex h-full flex-col gap-4 rounded-[28px] p-7" style={{ background: h.c.tint }}>
                <span className="flex items-center justify-between"><span className="font-mono text-[13px] tracking-[0.1em]" style={{ color: h.c.ink }}>No. 0{i + 1}</span><span className="tile-img block h-12 w-12 rounded-full" style={{ background: h.c.base }} aria-hidden /></span>
                <h3 className="m-0 text-[34px] font-normal leading-none tracking-[-0.02em]">{h.name}</h3>
                <span className="font-mono text-[14px] italic" style={{ color: h.c.ink }}>{h.latin} · {h.tag}</span>
                <p className="m-0 text-[17px] leading-relaxed text-moss">{h.short}</p>
                {open === i && <p className="fade m-0 text-[17px] leading-relaxed text-moss">{h.more}</p>}
                <div className="mt-auto flex flex-wrap gap-2 pt-2">{h.tags.map((t) => <span key={t} className="chip" style={{ color: h.c.ink, borderColor: h.c.ink }}>{t}</span>)}</div>
                <button type="button" onClick={() => setOpen(open === i ? null : i)} aria-expanded={open === i} className="inline-flex min-h-[44px] items-center gap-2 self-start font-medium" style={{ color: h.c.ink }}>{open === i ? "Less" : "Discover more"}<Icon name={open === i ? "minus" : "plus"} size={16} /></button>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* the craft */}
      <section className="bg-deep py-20 text-cream">
        <div className="wrap">
          <div className="mb-12 grid gap-6 lg:grid-cols-2 lg:items-end">
            <div className="flex flex-col gap-4"><span className="eyebrow text-[#F0D27A]">The craft</span><h2 className="h-lg m-0">From root to remedy.</h2></div>
            <p className="m-0 text-[18px] leading-relaxed text-[#c9d6ce]">Every batch is hand-selected, carefully steeped, and aged in oak barrels for 21 days. No shortcuts. No chemicals. Just nature, patience, and precision.</p>
          </div>
          <ol className="m-0 grid list-none gap-4 p-0 sm:grid-cols-2 lg:grid-cols-5">
            {[["Selection", "Roots, leaves, and bark hand-selected from trusted Caribbean sources."], ["Cleaning", "Every herb meticulously cleaned and prepared by hand."], ["Steeping", "Steeped in organic barley alcohol, extracting full-spectrum compounds."], ["21 days in oak", "The tincture rests in oak barrels for three weeks of maturation."], ["Liquid tincture", "Delivered in liquid form for absorption. One dose. Daily."]].map(([t, b], i) => (
              <Reveal as="li" key={t} delay={i * 0.06} className="relative flex flex-col gap-3 rounded-[24px] bg-white/[.06] p-6">
                <span className="text-[44px] leading-none" style={{ color: ["#E8B84B", "#2BA6C9", "#4E9A4F", "#E08A2E", "#D4607A"][i] }}>0{i + 1}</span>
                <span className="text-[21px]">{t}</span>
                <span className="text-[15px] leading-relaxed text-[#c9d6ce]">{b}</span>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* ritual */}
      <section className="wrap grid items-center gap-12 py-20 lg:grid-cols-2">
        <Reveal className="relative">
          <div className="aspect-[4/5] overflow-hidden rounded-[32px]" style={{ background: C.tint }}>
            <img src={liveAssets.answerTincture} alt="The Answer tincture bottle" loading="lazy" className="h-full w-full object-cover" />
          </div>
          <span className="absolute -bottom-4 left-6 rounded-full px-5 py-3 text-[15px] font-medium text-white shadow-lg" style={{ background: C.solid }}>21 days steeped in oak</span>
        </Reveal>
        <div className="flex flex-col gap-6">
          <SectionHead kicker="The ritual" title="Simple. Powerful. Daily." c={C} className="!mb-2" lede="You don’t need to be sick to use The Answer. One dose each morning builds a foundation that compounds over time." />
          {[["Mix with dawn", "Use the built-in dropper. Add to a cup of warm water and watch the golden swirl dissolve."], ["Or take it bold", "Place directly under the tongue. The earthy warmth is the oak and roots speaking. Let it sit for 30 seconds."], ["Make it sacred", "Consistency is the covenant. One dose. Every morning. Let it become the ritual your body expects."]].map(([t, b], i) => (
            <Reveal key={t} delay={i * 0.06} className="flex gap-5">
              <span className="grid h-12 w-12 flex-none place-items-center rounded-full text-[18px] font-medium" style={{ background: C.tint, color: C.ink }}>{i + 1}</span>
              <span className="flex flex-col gap-1"><span className="text-[22px]">{t}</span><span className="text-[17px] leading-relaxed text-moss">{b}</span></span>
            </Reveal>
          ))}
          <div className="flex flex-wrap gap-2 pt-2">{["Vegan", "Non-GMO", "Hand-selected", "Chemical-free", "Made in Saint Lucia"].map((t) => <span key={t} className="chip" style={{ color: C.ink, borderColor: C.ink }}><Icon name="check" size={14} />{t}</span>)}</div>
        </div>
      </section>

      {/* reviews (real, from the shop) */}
      {reviews.length > 0 && (
        <section id="reviews" className="border-y border-line bg-white py-20">
          <div className="wrap">
            <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
              <div className="flex flex-col gap-3"><span className="eyebrow" style={{ color: C.ink }}>From the shop</span><h2 className="h-lg m-0">What customers say</h2></div>
              <span className="inline-flex items-center gap-3 text-[17px]"><Stars value={avg} size={20} />{avg.toFixed(1)} · {reviews.length} reviews</span>
            </div>
            <div className="no-scrollbar -mx-5 flex snap-x gap-4 overflow-x-auto px-5 pb-2 sm:mx-0 sm:px-0">
              {reviews.slice(0, 8).map((r) => (
                <figure key={r.id} className="m-0 flex w-[300px] flex-none snap-start flex-col gap-3 rounded-[24px] p-6" style={{ background: C.tint }}>
                  <Stars value={r.rating} />
                  {r.title && <span className="text-[19px] font-medium">{r.title}</span>}
                  <blockquote className="m-0 text-[16px] leading-relaxed text-moss">{r.content}</blockquote>
                  <figcaption className="mt-auto text-[14px] text-muted">{r.user_name}</figcaption>
                </figure>
              ))}
            </div>
            <Link to="/shop/the-answer#reviews" className="btn-ghost mt-6 px-0">Read every review on the product page<Icon name="arrow" size={18} /></Link>
          </div>
        </section>
      )}

      {/* challenge */}
      <section className="wrap py-20">
        <div className="grid overflow-hidden rounded-[32px] md:grid-cols-2" style={{ background: C.tint }}>
          <img src={sm(media.symposiumElderSpeaker)} alt="An elder speaking at the Caribbean Wellness symposium" loading="lazy" className="h-[300px] w-full object-cover md:h-full" />
          <div className="flex flex-col gap-5 p-7 sm:p-10">
            <span className="eyebrow" style={{ color: C.ink }}>Community challenge</span>
            <h2 className="h-md m-0">Share your Answer story</h2>
            <ol className="m-0 flex list-none flex-col gap-3 p-0 text-[17px] leading-relaxed text-moss">
              <li><b className="font-medium text-deep">Record.</b> Film a short video (30 to 90 seconds) of you using The Answer and sharing how it fits your day.</li>
              <li><b className="font-medium text-deep">Share.</b> Post it on TikTok or Instagram with #MyAnswerStory and tag @mountkailashslu.</li>
              <li><b className="font-medium text-deep">Win.</b> The team picks a winner each month: a 3-month supply of The Answer.</li>
            </ol>
            <a href={site.instagram} target="_blank" rel="noreferrer" className="btn-deep self-start">Enter on Instagram<Icon name="external" size={16} /></a>
            <span className="text-[13px] text-muted">Challenge runs monthly. Winners announced on social media. Must be 18+ to enter.</span>
          </div>
        </div>
      </section>

      {/* covenant */}
      <section className="bg-deep py-20 text-cream">
        <div className="wrap flex flex-col items-start gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-col gap-4">
            <span className="eyebrow text-[#F0D27A]">The covenant</span>
            <h2 className="h-lg m-0 max-w-[680px]">Your immune system deserves The Answer.</h2>
            <p className="m-0 text-[19px] text-[#c9d6ce]">One dose. Every morning.</p>
          </div>
          <div className="flex flex-col items-start gap-4">
            {p && <span className="flex items-center gap-4"><Plate src={p.image_url} alt="" tint={C.tint} ratio="1" className="w-20 rounded-2xl" imgClass="w-[90%]" round="rounded-xl" /><span className="text-[18px]">The Answer · {p.size_info}</span></span>}
            <Buy light />
          </div>
        </div>
      </section>

      <Faq items={FAQ} c={C} title="The Answer, frequently asked" />
      <div className="wrap pb-16"><FDA className="max-w-[760px]" /></div>
    </>
  );
}
