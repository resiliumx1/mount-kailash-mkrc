import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { useConsultationServices, useProducts } from "@shared/lib/data";
import { useStore } from "@shared/lib/store";
import { liveAssets, media, sm } from "@shared/lib/site";
import type { Product } from "@shared/lib/types";
import { Dot, Marquee, Plate, Reveal } from "../components/bits";
import { ProductCard } from "../components/ProductCard";
import { Icon } from "../components/Icon";
import { NEED_SHORT, SECTION, needPalette, tintOf } from "../lib/colour";
import { useProductMeta, useTitle } from "../lib/ui";

const HOME_NEEDS = ["inflammation-pain", "gut-health", "immune-defense", "stress-sleep", "womens-health", "mens-health"];

export function useNeedIndex() {
  const products = useProducts();
  const { conds } = useProductMeta();
  return useMemo(() => {
    const map = new Map<string, Product[]>();
    for (const c of conds.conditions) {
      const ids = new Set(conds.assignments.filter((a) => a.condition_id === c.id).map((a) => a.product_id));
      map.set(c.slug, products.filter((p) => ids.has(p.id)));
    }
    return { conditions: conds.conditions, map };
  }, [products, conds]);
}

export default function Home() {
  useTitle("");
  const products = useProducts();
  const { formatPrice, format, currency } = useStore();
  const { pal } = useProductMeta();
  const { conditions, map } = useNeedIndex();
  const [cur, setCur] = useState<string>("all");
  const services = useConsultationServices();
  const consult = services[0];

  const answer = products.find((p) => p.slug === "the-answer");
  const tiles = HOME_NEEDS.map((s) => conditions.find((c) => c.slug === s)).filter(Boolean) as typeof conditions;
  const pills = conditions.filter((c) => (map.get(c.slug)?.length ?? 0) > 0);
  const curPal = cur === "all" ? null : needPalette(cur);
  const curName = conditions.find((c) => c.slug === cur)?.name;

  const shown = useMemo(() => {
    const list = cur === "all" ? products.filter((p) => p.is_featured) : (map.get(cur) ?? []);
    return list.slice(0, 8);
  }, [cur, products, map]);

  const bundles = ["super-female-wellness-package", "male-potency-kit", "queenly-tea-bundle", "immunity-kit-bundle", "kingly-tea-bundle", "detox-bundle"]
    .map((s) => products.find((p) => p.slug === s)).filter(Boolean) as Product[];

  const doors = [
    { to: "/retreats", c: SECTION.retreats, kicker: "Sacred immersions", title: "Seven days on the mountain", body: "Stress recovery retreats in the rainforest of Saint Lucia, with Priest Kailash.", img: sm(media.gardenTourWide), alt: "Priest Kailash leading a garden tour outside the cabins" },
    { to: "/school", c: SECTION.school, kicker: "Herbal Physician School", title: "Train as an herbal physician", body: "Level 1 certification, online and in person in Saint Lucia.", img: sm(media.healerRootCalabash), alt: "An elder healer scraping root into a calabash" },
    { to: "/wholesale", c: SECTION.wholesale, kicker: "Professional supply", title: "For practitioners and retailers", body: "Clinical documentation, volume pricing and private labelling.", img: liveAssets.bottleLineupWholesale, alt: "Amber bottles lined up for wholesale" },
    { to: "/webinars", c: SECTION.webinars, kicker: "Free webinars", title: "Learn with Priest Kailash", body: "Talks on wellness medicine, herbs and the body, free to watch.", img: sm(media.symposiumNightSpeaker), alt: "A speaker at the Caribbean Wellness symposium at night" },
  ];

  return (
    <>
      {/* ---------- 1. Hero: the colour wash follows the need you pick ---------- */}
      <div className="wash" style={{ backgroundColor: curPal ? curPal.tint : "#FBF9F6" }}>
        <section className="wrap flex flex-col gap-10 pb-12 pt-10 sm:pt-16 lg:flex-row lg:items-stretch lg:gap-12">
          <div className="flex flex-1 flex-col justify-between gap-8 lg:max-w-[600px]">
            <div className="flex flex-col gap-6">
              <span className="eyebrow text-muted">Mount Kailash Apothecary · Saint Lucia</span>
              <h1 className="h-xl m-0">Find what your body is asking for.</h1>
              <p className="lede m-0 max-w-[480px]">Every Mount Kailash remedy wears a colour. Pick the colour for what you are dealing with and the shop, the bundles and the advice all follow it.</p>
            </div>
            {answer && (
              <Link to="/the-answer" className="lift flex max-w-[520px] items-center gap-4 rounded-[20px] border border-line bg-white p-3.5 no-underline">
                <Plate src={answer.image_url} alt="The Answer tincture" tint={pal(answer).tint} ratio="1" className="bob w-[88px] flex-none rounded-[14px]" imgClass="w-[92%]" round="rounded-xl" eager />
                <span className="flex flex-1 flex-col gap-1"><span className="text-[18px] font-medium">The Answer</span><span className="text-[15px] text-muted">Our flagship tincture of Anamu, Vervain and Soursop</span></span>
                <span className="text-right text-[18px] font-medium">{formatPrice(answer)}</span>
              </Link>
            )}
          </div>
          <div className="grid flex-1 grid-cols-2 gap-3 lg:min-w-[520px]" role="group" aria-label="Shop by need">
            {tiles.map((c, i) => {
              const cp = needPalette(c.slug);
              const pick = map.get(c.slug)?.find((p) => p.image_url);
              const on = cur === c.slug;
              return (
                <button key={c.id} type="button" onClick={() => setCur(on ? "all" : c.slug)} aria-pressed={on}
                  className="tile pop flex min-h-[150px] justify-between gap-3 rounded-[24px] border-2 p-4 text-left sm:p-5"
                  style={{ background: cp.tint, borderColor: on ? cp.solid : "transparent", color: "#1b241e", animationDelay: `${i * 60}ms` }}>
                  <span className="flex flex-col gap-1.5">
                    <span className="text-[19px] font-medium leading-[1.1] sm:text-[22px]">{c.name.replace(/&/g, "and")}</span>
                    <span className="text-[14px] opacity-80 sm:text-[15px]">{NEED_SHORT[c.slug]}</span>
                    <span className="mt-auto text-[13px] font-medium" style={{ color: cp.ink }}>{map.get(c.slug)?.length ?? 0} remedies</span>
                  </span>
                  <span className="tile-img hidden h-[72px] w-[72px] flex-none self-end overflow-hidden rounded-full bg-white/70 sm:block">
                    {pick && <img src={pick.image_url!} alt="" loading="lazy" className="h-full w-full object-contain mix-blend-multiply" />}
                  </span>
                </button>
              );
            })}
          </div>
        </section>
      </div>

      {/* ---------- 2. Filter pills + collectable grid ---------- */}
      <section className="wrap pb-16 pt-10" aria-labelledby="home-grid">
        <h2 id="home-grid" className="sr-only">Remedies</h2>
        <div className="no-scrollbar -mx-5 mb-7 flex gap-2 overflow-x-auto px-5 sm:mx-0 sm:flex-wrap sm:px-0">
          <button type="button" onClick={() => setCur("all")} aria-pressed={cur === "all"}
            className="min-h-[44px] flex-none rounded-full border-[1.5px] border-deep px-[18px] text-[15px] transition-colors"
            style={{ background: cur === "all" ? "#193325" : "#fff", color: cur === "all" ? "#fff" : "#193325" }}>Favourites</button>
          {pills.map((c) => {
            const cp = needPalette(c.slug), on = cur === c.slug;
            return (
              <button key={c.id} type="button" onClick={() => setCur(c.slug)} aria-pressed={on}
                className="min-h-[44px] flex-none rounded-full border-[1.5px] px-[18px] text-[15px] transition-colors"
                style={{ borderColor: cp.solid, background: on ? cp.solid : "#fff", color: on ? "#fff" : cp.ink }}>{c.name.replace(/&/g, "and")}</button>
            );
          })}
        </div>
        <div key={cur} className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 xl:grid-cols-4">
          {shown.map((p, i) => <ProductCard key={p.id} p={p} index={i} />)}
        </div>
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
          <p className="m-0 text-[17px] text-moss">{cur === "all" ? "Hand-picked favourites from the apothecary." : `${map.get(cur)?.length ?? 0} remedies for ${curName?.replace(/&/g, "and").toLowerCase()}.`}</p>
          <Link to={cur === "all" ? "/shop" : `/shop?need=${cur}`} className="btn-line">{cur === "all" ? `See all ${products.length} remedies` : `Shop ${curName?.replace(/&/g, "and")}`}<Icon name="arrow" size={18} /></Link>
        </div>
      </section>

      {/* ---------- 3. Photo band ---------- */}
      <section className="mx-3 sm:mx-8 lg:mx-12">
        <div className="zoom relative mx-auto flex min-h-[520px] max-w-[1344px] items-end overflow-hidden rounded-[32px]">
          <img src={media.handsChoppingChives} alt="Weathered hands chopping fresh chives on a wooden board" loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-[rgba(25,51,37,.9)] via-[rgba(25,51,37,.35)] to-transparent" />
          <Reveal className="relative flex max-w-[760px] flex-col gap-4 p-7 text-white sm:p-12 lg:p-14">
            <span className="eyebrow text-white/80">The protocol</span>
            <h2 className="h-lg m-0">Every bottle starts as a leaf on the mountain.</h2>
            <p className="m-0 text-[19px] leading-[1.5] text-white/90">Wildcrafted and prepared by hand in Saint Lucia. Our wildcrafters harvest at dawn when concentrations peak, and each batch is processed by hand in our St. Lucia facility.</p>
          </Reveal>
        </div>
      </section>

      <div className="py-8">
        <Marquee className="text-[clamp(22px,2.4vw,32px)] text-deep/80" items={[
          "Wildcrafted in St. Lucia", <Dot key="1" color="#E2B52C" />, "Non-GMO and vegan", <Dot key="2" color="#2BA6C9" />, "3-day US delivery", <Dot key="3" color="#D4607A" />, "COA documentation", <Dot key="4" color="#4E9A4F" />, "Made by hand on the mountain", <Dot key="5" color="#7E6BB0" />,
        ]} />
      </div>

      {/* ---------- 4. Bundles ---------- */}
      {bundles.length > 0 && (
        <section className="wrap py-16 sm:py-20" aria-labelledby="bundles">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <h2 id="bundles" className="h-md m-0 max-w-[620px] sm:text-[48px]">Bundles that do the choosing for you</h2>
            <Link to="/shop?form=Bundle" className="btn-ghost px-0">All bundles <Icon name="arrow" size={18} /></Link>
          </div>
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {bundles.map((b, i) => {
              const c = pal(b);
              return (
                <Reveal key={b.id} delay={(i % 3) * 0.06}>
                  <Link to={`/shop/${b.slug}`} className="pc group flex h-full items-center gap-5 rounded-[28px] p-5 no-underline sm:p-7" style={{ background: c.tint }}>
                    <Plate src={b.image_url} alt={b.name} tint="rgba(255,255,255,.55)" ratio="1" className="w-[110px] flex-none rounded-[20px] sm:w-[120px]" imgClass="w-[90%]" round="rounded-2xl" />
                    <span className="flex flex-col gap-1.5">
                      <span className="text-[20px] font-medium leading-tight sm:text-[21px]">{b.name.replace(/\/.*/, "")}</span>
                      <span className="text-[17px]">{formatPrice(b)}</span>
                      <span className="mt-1 inline-flex items-center gap-1.5 text-[14px] font-medium" style={{ color: c.ink }}>See what’s inside <Icon name="arrow" size={16} className="transition-transform group-hover:translate-x-1" /></span>
                    </span>
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </section>
      )}

      {/* ---------- 5. Four doors, each in its own colour ---------- */}
      <section className="wrap pb-20" aria-labelledby="doors">
        <h2 id="doors" className="h-md m-0 mb-8 max-w-[680px] sm:text-[48px]">More than a shop: come to the mountain</h2>
        <div className="grid gap-4 md:grid-cols-2">
          {doors.map((d, i) => (
            <Reveal key={d.to} delay={(i % 2) * 0.08}>
              <Link to={d.to} className="lift group grid h-full overflow-hidden rounded-[28px] no-underline sm:grid-cols-[1fr_1.05fr]" style={{ background: d.c.tint }}>
                <span className="relative block aspect-[4/3] overflow-hidden sm:aspect-auto sm:min-h-[280px]" style={{ background: tintOf(d.c.base, 0.35) }}>
                  <img src={d.img} alt={d.alt} loading="lazy" className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1.2s] ease-spring group-hover:scale-105" />
                </span>
                <span className="flex flex-col gap-3 p-6 sm:p-7">
                  <span className="chip" style={{ color: d.c.ink, borderColor: d.c.ink }}>{d.kicker}</span>
                  <span className="text-[28px] leading-[1.05] tracking-[-0.01em]">{d.title}</span>
                  <span className="text-[17px] leading-relaxed text-moss">{d.body}</span>
                  <span className="mt-auto inline-flex items-center gap-2 pt-2 font-medium" style={{ color: d.c.ink }}>Explore <Icon name="arrow" size={18} className="transition-transform group-hover:translate-x-1" /></span>
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ---------- 6. Consultation ---------- */}
      <section className="grid bg-deep text-cream md:grid-cols-2">
        <img src={media.gardenTourAlt} alt="Priest Kailash with a group outside the cabins" loading="lazy" className="h-[360px] w-full object-cover sm:h-[460px] md:h-full md:min-h-[520px]" />
        <Reveal className="flex flex-col justify-center gap-5 px-6 py-14 sm:p-[clamp(32px,5vw,72px)]">
          <span className="chip border-[#cbbbe9] text-[#e4daf6]"><Dot color="#B9A3E8" size={8} />Consultations</span>
          <h2 className="h-lg m-0">Not sure which colour is yours?</h2>
          <p className="m-0 max-w-[520px] text-[19px] leading-[1.55] text-[#d7e2da]">
            Book a consultation with Rt. Hon. Priest Kailash. Sessions are held one to one, online{consult ? `, ${consult.duration_display_label ?? `${consult.duration_minutes} minutes`}, from ${format(currency === "XCD" ? Number(consult.price_xcd) : Number(consult.price_usd))}` : ""}.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link to="/consultations" className="btn-cream">Book a consultation</Link>
            <Link to="/the-answer" className="btn border border-cream/40 text-cream hover:bg-cream/10">Start with The Answer</Link>
          </div>
        </Reveal>
      </section>
    </>
  );
}
