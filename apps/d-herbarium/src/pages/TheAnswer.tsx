import { useState } from "react";
import { Link } from "react-router-dom";
import { useStore, USD_TO_XCD } from "@shared/lib/store";
import { useReviewStats } from "@shared/lib/data";
import { delivery } from "@shared/lib/policy";
import { site } from "@shared/lib/site";
import { plateFor, saleOf, useCatalogue } from "@/lib/catalog";
import { useTitle } from "@/lib/hooks";
import { useUI } from "@/lib/ui-state";
import { Botanical, type Kind } from "@/components/Botanical";
import { Accordion, FDA, Icon, Img, Reveal, Stamp, Jump } from "@/components/ui";

const HERBS: { name: string; latin: string; tag: string; short: string; more: string; tags: string[]; kind: Kind }[] = [
  { name: "Anamu", latin: "Petiveria alliacea", tag: "The Caribbean's secret weapon", kind: "root", short: "Used for centuries across the Caribbean to fortify the immune system. The backbone of the formula.", more: "Traditionally harvested from wild populations in St. Lucia's tropical rainforest, this herb, known locally as Foy Duran or gully root, forms the backbone of The Answer.", tags: ["Traditional immune support", "Wildcrafted", "Gully root"] },
  { name: "Vervain", latin: "Verbena officinalis", tag: "The sacred cleansing herb", kind: "vervain", short: "Revered throughout the Caribbean for its cleansing and immune-supporting properties. A staple in traditional herbal practice.", more: "Used for generations in Caribbean bush medicine as a cleansing and calming herb. Wildcrafted in Saint Lucia.", tags: ["Traditional cleanser", "Calming", "Wildcrafted"] },
  { name: "Soursop leaf", latin: "Annona muricata", tag: "Nature's cellular guardian", kind: "sprig", short: "Widely used across the Caribbean and Latin America to support immunity.", more: "Traditionally valued in the Caribbean as a supportive leaf tea. The leaves are hand-selected from trees growing in Saint Lucia.", tags: ["Immune support", "Hand-selected", "Saint Lucia"] },
];
const CRAFT = [["Selection", "Roots, leaves, and bark hand-selected from trusted Caribbean sources."], ["Cleaning", "Every herb meticulously cleaned and prepared by hand."], ["Steeping", "Steeped in organic cane alcohol and distilled water."], ["21 days in oak", "The tincture rests in oak barrels for three weeks of maturation."], ["Liquid tincture", "Delivered in liquid form for absorption. One dose. Daily."]];
const RITUAL = [["Mix with dawn", "Use the built-in dropper. Add to a ceramic cup of warm water and watch the golden swirl dissolve."], ["Or take it bold", "Place directly under the tongue. The earthy warmth is the oak and roots speaking. Let it sit for 30 seconds."], ["Make it sacred", "Consistency is the covenant. One dose. Every morning. Let it become the ritual your body expects."]];
export const answerFaqs = [
  { q: "What is The Answer tincture from Mount Kailash Rejuvenation Centre?", a: "The Answer is the flagship botanical tincture of Mount Kailash Rejuvenation Centre in Saint Lucia, formulated by Rt. Hon. Priest Kailash K. Leonce. It is a wildcrafted extraction steeped for 21 days in oak barrels and used as a daily cellular support and cleansing tonic." },
  { q: "What are the ingredients in The Answer?", a: "The formulation is built on Foy Duran (Anamu), Vervain and Soursop leaves, all wildcrafted in Saint Lucia. Nothing synthetic is added — the liquid is plant material, extraction medium and time." },
  { q: "How do I take The Answer, and how much?", a: "Follow the dropper measure on the bottle. It can be taken diluted in water or undiluted, once a day. If you are unsure, ask the team before you start." },
  { q: "How long does one bottle last?", a: "The bottle holds 4oz (118ml). How long it lasts depends on your daily measure; at one dropper a day it lasts several weeks. Results differ from person to person, and The Answer is not a treatment for any disease." },
  { q: "Is The Answer safe to take with other supplements or medication?", a: "The Answer is a food-grade botanical preparation and is commonly taken alongside other herbs. If you are pregnant, nursing, or on prescription medication, review it with your physician first or book a consultation with the Mount Kailash Rejuvenation Centre team." },
  { q: "Do you ship The Answer to the United States and internationally?", a: `Yes. ${delivery.options.map((o) => `${o.label}: ${o.price}`).join("; ")}. International parcels are tracked and take 5 to 15 business days depending on the country; customs fees may apply. You choose the method at checkout and see the full cost before you pay.` },
];

function HerbCard({ h, i }: { h: (typeof HERBS)[number]; i: number }) {
  const [open, setOpen] = useState(false);
  return (
    <Reveal delay={i * 0.12} className="flex flex-col bg-card p-5 shadow-[0_14px_30px_rgba(29,42,34,.1)]">
      <div className="flex justify-between font-mono text-[12px] text-ink-soft"><span>Plate {String(i + 1).padStart(2, "0")}</span><span>Ingredient</span></div>
      <Botanical kind={h.kind} seed={i * 7 + 3} delay={0.2 + i * 0.25} className="mx-auto my-2 aspect-[2/3] w-[72%] text-ink" label={`Line drawing of ${h.name}`} />
      <div className="border-t border-ink pt-3">
        <h3 className="font-display text-[30px] leading-none">{h.name}</h3>
        <p className="mt-1 font-display text-[18px] italic text-ink-soft">{h.latin}</p>
        <p className="mt-1 font-mono text-[12px] text-seal">{h.tag}</p>
        <p className="mt-3 text-[16px] leading-[1.6]">{h.short}</p>
        <div className={`grid transition-[grid-template-rows] duration-500 ${open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}><div className="overflow-hidden"><p className="pt-3 text-[16px] leading-[1.6] text-ink-soft">{h.more}</p></div></div>
        <div className="mt-4 flex flex-wrap gap-1.5">{h.tags.map((t) => <span key={t} className="rounded-full border border-ink/40 px-2.5 py-1 font-mono text-[11px]">{t}</span>)}</div>
        <button type="button" aria-expanded={open} onClick={() => setOpen(!open)} className="mt-4 inline-flex min-h-[44px] items-center gap-2 font-medium underline underline-offset-4">{open ? "Less" : "Discover more"}</button>
      </div>
    </Reveal>
  );
}

export default function TheAnswer() {
  useTitle("The Answer Tincture — Anamu & Soursop | Mount Kailash");
  const { products, no } = useCatalogue();
  const p = products.find((x) => x.slug === "the-answer");
  const { formatPrice, format, currency, add } = useStore();
  const rev = useReviewStats()[p?.id ?? ""];
  const { toast } = useUI();
  const t = plateFor("the-answer");
  const sale = p ? saleOf(p) : null;
  const buy = () => { if (p) { add(p.id); toast({ title: "The Answer is in your cart", action: { label: "View cart", to: "/cart" } }); } };

  return (
    <>
      <section style={{ background: t.wash }}>
        <div className="wrap grid items-center gap-12 pb-20 pt-6 lg:grid-cols-[1.1fr_1fr]">
          <div className="flex flex-col gap-6">
            <span className="eyebrow">Monograph · Specimen No. {p ? no(p) : "—"} · the flagship</span>
            <h1 className="h-display text-[clamp(64px,10vw,168px)]"><span className="sr-only">The Answer, Caribbean immune tincture by Mount Kailash: </span>The <i>Answer.</i></h1>
            <p className="font-mono text-[15px]">The Caribbean immune elixir · 21 days oak-aged</p>
            <p className="lede max-w-[540px]">Daily defense, steeped in oak and roots. Nature's most potent immune-fortifying herbs from the Caribbean, hand-selected and oak-aged.</p>
            <div className="flex flex-wrap items-center gap-3">
              <button type="button" onClick={buy} className="btn-ink">Start your 21-day ritual · {p ? formatPrice(p) : ""}</button>
              <Jump to="herbs" className="btn-line">Meet the herbs</Jump>
            </div>
            {p && (
              <p className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[14px]">
                <span className="text-[18px]">{formatPrice(p)}</span>
                {sale && <s className="text-ink-soft">{format(currency === "XCD" ? Number(p.original_price_xcd ?? Number(p.original_price_usd) * USD_TO_XCD) : Number(p.original_price_usd))}</s>}
                {sale && <span className="rounded-tag border border-seal px-2 py-0.5 text-seal">Save {sale.pct}</span>}
                {rev && rev.count > 0 && <Link to="/shop/the-answer#reviews" className="link-u text-ink-soft">★ {rev.avg.toFixed(1)} · {rev.count} review{rev.count === 1 ? "" : "s"}</Link>}
              </p>
            )}
          </div>
          <div className="relative mx-auto w-full max-w-[520px]">
            <div className="relative bg-card p-5 shadow-[0_24px_50px_rgba(29,42,34,.16)]">
              <span className="tape -top-2.5 left-10" aria-hidden />
              <div className="relative aspect-[4/5] overflow-hidden" style={{ background: t.plate }}>
                <Botanical kind="sprig" seed={21} className="absolute -left-[10%] bottom-0 h-full opacity-40" stroke={t.deep} sway />
                <Img src={p?.image_url} alt="The Answer, oak-aged Caribbean immune elixir, in an amber bottle" eager contain className="absolute inset-[8%] h-[84%] w-[84%] mix-blend-multiply" />
              </div>
              <div className="mt-3 grid grid-cols-3 border border-ink font-mono text-[12px]">
                <span className="border-r border-ink px-2.5 py-2">Anamu</span><span className="border-r border-ink px-2.5 py-2">Vervain</span><span className="px-2.5 py-2">Soursop</span>
              </div>
            </div>
            <Stamp now delay={0.9} className="absolute -right-3 top-12" rotate={8}>21 days in oak</Stamp>
          </div>
        </div>
      </section>

      <div className="border-y border-ink bg-card"><p className="wrap flex flex-wrap justify-center gap-x-10 gap-y-2 py-4 text-center font-mono text-[13px]"><span>{p ? formatPrice(p) : ""} · 4oz (118ml)</span><span>Wildcrafted in Saint Lucia</span><span>Vegan · non-GMO</span><Link to="/terms-and-conditions#shipping" className="link-u">Shipping and returns</Link></p></div>

      <section className="on-dark bg-canopy text-paper">
        <div className="wrap grid gap-8 py-20 lg:grid-cols-[1fr_1.5fr]">
          <h2 className="font-display text-[clamp(32px,3.4vw,48px)] leading-[1.05]">What is The Answer tincture?</h2>
          <p className="text-[19px] leading-[1.65] text-paper sm:text-[21px]">Mount Kailash's flagship Caribbean botanical tincture: Foy Duran (Anamu), Vervain and Soursop leaves, hand-extracted in Saint Lucia and oak-aged for twenty-one days. Adults take the dropper measure on the bottle once a day, diluted or straight, as part of a steady traditional wellness ritual. It supports the body; it does not treat or cure disease.</p>
        </div>
      </section>

      <section id="herbs" className="wrap scroll-mt-[80px] py-24">
        <span className="eyebrow">Meet the herbs</span>
        <h2 className="h-display mt-3 text-[clamp(40px,4.8vw,74px)]">Three powerhouse herbs. Centuries of use.</h2>
        <p className="lede mb-12 mt-4 max-w-[620px]">Every drop of The Answer contains a blend of Caribbean medicinal herbs, each chosen for its place in the island's tradition of fortifying and protecting.</p>
        <div className="grid gap-6 md:grid-cols-3">{HERBS.map((h, i) => <HerbCard key={h.name} h={h} i={i} />)}</div>
      </section>

      <section className="bg-paper py-24">
        <div className="wrap">
          <span className="eyebrow">The craft</span>
          <h2 className="h-display mt-3 text-[clamp(40px,4.8vw,74px)]">From root to remedy</h2>
          <p className="lede mt-4 max-w-[640px]">Every batch is hand-selected, carefully steeped, and aged in oak barrels for 21 days. No shortcuts. No chemicals. Just nature, patience, and precision.</p>
          <ol className="relative mt-14 grid gap-8 md:grid-cols-5">
            <span className="absolute left-0 right-0 top-[22px] hidden border-t-2 border-dashed border-ink/40 md:block" aria-hidden />
            {CRAFT.map(([k, d], i) => (
              <Reveal as="li" key={k} delay={i * 0.1} className="relative flex gap-4 md:flex-col">
                <span className={`relative grid h-11 w-11 shrink-0 place-items-center rounded-full border-2 border-ink font-mono text-[13px] ${i === 3 ? "bg-sulfur" : "bg-paper"}`}>{String(i + 1).padStart(2, "0")}</span>
                <div><h3 className="font-display text-[26px] leading-tight">{k}</h3><p className="mt-1 text-[15px] leading-[1.6] text-ink-soft">{d}</p></div>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section className="wrap grid gap-12 py-24 lg:grid-cols-[1fr_1.2fr]">
        <div>
          <span className="eyebrow">Why The Answer</span>
          <h2 className="h-display mt-3 text-[clamp(40px,4.6vw,70px)]">Daily immune support.</h2>
          <p className="lede mt-4">The Answer is a daily tonic, taken as part of a steady routine to support the body's natural defences.</p>
          <ul className="mt-8 flex flex-wrap gap-2">{["Vegan", "Non-GMO", "Hand-selected", "Made in Saint Lucia"].map((c) => <li key={c} className="flex items-center gap-1.5 rounded-full border border-ink px-3 py-1.5 font-mono text-[13px]"><Icon.check className="h-3.5 w-3.5" />{c}</li>)}</ul>
        </div>
        <dl className="grid gap-px overflow-hidden rounded-tag border border-ink bg-ink sm:grid-cols-2">
          {[["Immune support", "Traditionally taken to support the body's natural defences."], ["Traditional cleanser", "Anamu and Vervain have long been part of Caribbean cleansing traditions."], ["Easy absorption", "Liquid tincture format. Take diluted in water or straight."], ["A daily habit", "One measure each day, as part of the way you eat and live."]].map(([k, d], i) => (
            <Reveal key={k} delay={i * 0.06} className="bg-card p-7"><dt className="font-display text-[26px] leading-tight">{k}</dt><dd className="mt-2 text-[16px] leading-[1.6] text-ink-soft">{d}</dd></Reveal>
          ))}
        </dl>
      </section>

      <section className="on-dark bg-canopy py-24 text-paper">
        <div className="wrap grid items-center gap-12 lg:grid-cols-[1fr_1fr]">
          <div>
            <span className="eyebrow">The ritual</span>
            <h2 className="h-display mt-3 text-[clamp(40px,4.8vw,74px)]">Simple. Powerful. Daily.</h2>
            <p className="mt-3 font-mono text-[15px] text-sulfur">One dose. Every morning.</p>
            <ol className="mt-10 flex flex-col gap-8">
              {RITUAL.map(([k, d], i) => (
                <Reveal as="li" key={k} delay={i * 0.1} className="grid grid-cols-[56px_1fr] gap-4">
                  <span className="font-display text-[44px] leading-none text-sulfur">{i + 1}</span>
                  <div><h3 className="font-display text-[28px]">{k}</h3><p className="mt-1 text-[17px] leading-[1.6] text-paper/90">{d}</p></div>
                </Reveal>
              ))}
            </ol>
          </div>
          <div className="relative rounded-tag bg-sulfur p-8 text-ink sm:p-12">
            <p className="font-mono text-[13px]">The covenant</p>
            <p className="mt-3 font-display text-[clamp(36px,4vw,56px)] italic leading-[1.02]">Your immune system deserves The Answer.</p>
            <p className="mt-6 font-mono text-[28px]">{p ? formatPrice(p) : ""}</p>
            <div className="mt-6 flex flex-wrap gap-3"><button type="button" onClick={buy} className="btn-ink">Begin the ritual</button><Link to="/shop/the-answer" className="btn-line">Read the full sheet</Link></div>
            <FDA className="mt-6 !text-ink" />
          </div>
        </div>
      </section>

      <section className="wrap grid items-center gap-10 py-20 md:grid-cols-[1fr_1.4fr]">
        <div><span className="eyebrow">Community challenge</span><h2 className="h-display mt-3 text-[clamp(34px,3.8vw,54px)]">Share your Answer story</h2></div>
        <div className="flex flex-col gap-4">
          <p className="text-[17px] leading-[1.6] text-ink-soft">Film a short video (30–90 seconds) of you using The Answer and sharing how it's part of your wellness journey. Post it on TikTok or Instagram with #MyAnswerStory and tag @mountkailashslu. The team picks a winner each month for a free 3-month supply. Must be 18+ to enter.</p>
          <a href={site.instagram} target="_blank" rel="noreferrer" className="btn-line self-start">Enter on Instagram <Icon.external className="h-4 w-4" /></a>
        </div>
      </section>

      <section className="wrap grid gap-10 border-t border-ink pb-24 pt-16 lg:grid-cols-[1fr_1.6fr]">
        <div><span className="eyebrow">Questions</span><h2 className="h-display mt-3 text-[clamp(34px,4vw,56px)]">The Answer, frequently asked</h2></div>
        <Accordion items={answerFaqs} />
      </section>
    </>
  );
}
