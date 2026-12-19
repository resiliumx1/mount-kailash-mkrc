import { Link } from "react-router-dom";
import { useConditions, useConsultationServices, useProducts, useRetreatDates, useRetreatTypes } from "@shared/lib/data";
import { useStore } from "@shared/lib/store";
import { media, site, sm } from "@shared/lib/site";
import { shopLinks } from "@shared/lib/policy";
import { ArrowLink, Btn, Eyebrow, FireBackdrop, HerbMarquee, Plate, Price, ProductCard, Reveal, SectionHead, Words, fmtDate, useTitle } from "../lib/ui";
import { IArrow, IClock, ILeaf, IVideo } from "../lib/icons";
import { useToast } from "../lib/toast";

export default function Home() {
  useTitle("Mount Kailash Rejuvenation Centre — Remedies, Retreats & Herbal School, Saint Lucia", "Wildcrafted remedies, plant-based food and healing stays from the hills of Saint Lucia.");
  const products = useProducts();
  const { conditions, assignments } = useConditions();
  const { add } = useStore();
  const toast = useToast();
  const answer = products.find((p) => p.slug === "the-answer");
  const featured = products.filter((p) => p.is_featured && p.slug !== "the-answer").slice(0, 8);
  const types = useRetreatTypes();
  const dates = useRetreatDates();
  const group = types.find((t) => t.slug === "group-immersion");
  const solo = types.find((t) => t.slug === "solo-detox");
  const nextGroup = dates.find((d) => d.retreat_type_id === group?.id);
  const consult = useConsultationServices().find((s) => s.slug === "mkrc-consultation");

  const needRows = conditions
    .map((c) => ({ c, items: assignments.filter((a) => a.condition_id === c.id).map((a) => products.find((p) => p.id === a.product_id)).filter(Boolean) }))
    .filter((r) => r.items.length > 0)
    .slice(0, 6);

  return (
    <>
      {/* 1. The fire */}
      <section className="relative flex min-h-[max(640px,100svh)] flex-col overflow-hidden lg:min-h-[860px]">
        <FireBackdrop src={media.coconutMilkWoodfire} alt="Coconut milk poured into a skillet over a wood fire" position="50% 62%" embers={18} eager
          overlay="linear-gradient(180deg, rgba(13,18,14,0.6) 0%, rgba(13,18,14,0.15) 30%, rgba(13,18,14,0.62) 58%, #0d120e 96%), linear-gradient(90deg, rgba(13,18,14,.35), transparent 60%)" />
        <div className="px-site relative mt-auto flex flex-wrap items-end justify-between gap-10 pb-16 pt-40 lg:pb-[72px]">
          <Words text="Medicine starts at the fire." glowLast className="m-0 max-w-[1000px] text-[clamp(56px,9vw,148px)] font-light leading-[0.92] tracking-[-0.035em]" />
          <div className="fade flex max-w-[380px] flex-col gap-5" style={{ animationDelay: "1.1s" }}>
            <p className="m-0 text-[19px] leading-normal text-cream">Wildcrafted remedies, plant-based food and healing stays from the hills of Saint Lucia.</p>
            {/* One primary action (review D5); the services stay secondary as quiet text links. */}
            <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
              <Btn to="/shop" size="lg">Shop remedies</Btn>
              <span className="flex flex-wrap gap-x-4 text-[16px] text-cream">
                <Link to="/retreats" className="link-u inline-flex min-h-[44px] items-center">Retreats</Link>
                <Link to="/consultations" className="link-u inline-flex min-h-[44px] items-center">Consultations</Link>
              </span>
            </div>
          </div>
        </div>
      </section>

      <HerbMarquee />

      {/* 2. The flagship */}
      {answer && (
        <section className="mx-auto flex max-w-[1320px] flex-wrap items-center gap-14 px-site py-24">
          <Reveal className="relative flex-[1_1_420px]">
            <div className="glow relative mx-auto grid aspect-square w-full max-w-[600px] place-items-center rounded-full" style={{ background: "radial-gradient(circle at 50% 55%, #6a3a1a 0%, #2a1a10 45%, #0d120e 72%)" }}>
              <img src={answer.image_url ?? ""} alt="The Answer tincture in its amber bottle" loading="lazy" decoding="async" className="float aspect-square w-[62%] rounded-full bg-[#2a1a10] object-cover" />
            </div>
          </Reveal>
          <div className="flex flex-[1_1_420px] flex-col gap-5">
            <Eyebrow>The flagship</Eyebrow>
            <h2 className="m-0 text-[clamp(44px,5vw,80px)] font-light leading-none tracking-[-0.02em]">The Answer</h2>
            <p className="m-0 text-[20px] leading-[1.55] text-body">Anamu and soursop leaf, wildcrafted in Saint Lucia. A daily tincture for immune support from Priest Kailash’s own practice.</p>
            <Price p={answer} />
            <div className="flex flex-wrap items-center gap-3">
              <button type="button" onClick={() => { add(answer.id); toast({ title: "Added to cart", body: answer.name, to: "/cart", action: "View cart" }); }} className="btn-cream min-h-[50px] rounded-full px-7 text-[17px] font-medium">Add to cart</button>
              <ArrowLink to="/the-answer" className="px-2">How it is made</ArrowLink>
            </div>
          </div>
        </section>
      )}

      {/* 3. By need: rows that slide */}
      <section className="mx-auto max-w-[1320px] px-site pb-24">
        <h2 className="m-0 mb-8 text-[22px] font-normal text-ash">What are you dealing with?</h2>
        <div className="flex flex-col border-t border-line">
          {needRows.map(({ c, items }) => (
            <Link key={c.id} to={`/shop?condition=${c.slug}`} className="row flex flex-wrap items-center justify-between gap-6 border-b border-line py-6 no-underline sm:py-7">
              <span className="t text-[clamp(34px,4.5vw,64px)] font-light leading-none tracking-[-0.02em]">{c.name.replace("&", "and")}</span>
              <span className="flex items-center gap-2">
                <span className="mr-2 hidden text-[15px] text-stone sm:inline">{items.length} remedies</span>
                {items.slice(0, 3).map((p) => <img key={p!.id} src={p!.image_url ?? ""} alt="" loading="lazy" decoding="async" className="thumb h-14 w-14 rounded-full bg-[#2a2219] object-cover sm:h-16 sm:w-16" />)}
                <IArrow className="arrow ml-2 text-ember" />
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* 4. Made this season */}
      <section className="mx-auto max-w-[1320px] px-site pb-28">
        <SectionHead title="Made this season" link="Best sellers" to={shopLinks.bestSellers} />
        <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {featured.map((p, i) => <Reveal key={p.id} className="h-full" delay={(i % 4) as 0 | 1 | 2 | 3}><ProductCard p={p} /></Reveal>)}
        </div>
      </section>

      {/* 5. The kitchen */}
      <section className="grid lg:grid-cols-2">
        <div className="ph relative h-[520px] lg:h-[760px]"><img src={media.chefFoldingPatties} alt="A chef folding patties, with the rainforest behind" loading="lazy" decoding="async" className="h-full w-full object-cover" /></div>
        <div className="flex flex-col justify-center gap-6 bg-moss2 p-[clamp(28px,5vw,80px)]">
          <Reveal as="h2" className="m-0 text-[clamp(40px,4.5vw,68px)] font-light leading-none tracking-[-0.02em]">The kitchen is part of the cure.</Reveal>
          <p className="m-0 text-[19px] leading-relaxed text-body2">Turmeric patties, breadfruit, callaloo, dal from the pot. Every stay is fed ital and plant-based from the kitchen, cooked on wood where it can be, from produce grown in mineral rich soil.</p>
          <div className="grid grid-cols-3 gap-2.5">
            {[[media.trayOfPatties, "A tray of baked patties"], [media.plantPlateBox, "A plant-based plate with breadfruit"], [media.splitPeaPot, "Split peas cooking with bay leaf"]].map(([s, a], i) => (
              <Reveal key={s} delay={(i + 1) as 1 | 2 | 3} className="ph rounded-xl"><img src={sm(s)} alt={a} loading="lazy" decoding="async" className="aspect-square w-full rounded-xl object-cover" /></Reveal>
            ))}
          </div>
          <ArrowLink to="/story">A day on the mountain</ArrowLink>
        </div>
      </section>

      {/* 6. Stay on the mountain */}
      <section className="relative flex min-h-[640px] items-end overflow-hidden">
        <FireBackdrop src={media.gardenTourWide} alt="Priest Kailash leading a group outside the cabins" heat={false} variant={2}
          overlay="linear-gradient(90deg, rgba(13,18,14,0.9) 0%, rgba(13,18,14,0.45) 55%, rgba(13,18,14,0.1) 100%), linear-gradient(0deg, rgba(13,18,14,.7), transparent 50%)" />
        {/* On a phone the copy runs the full width, over the light right-hand side of the photo: darken it evenly (contrast, D4). */}
        <div aria-hidden="true" className="absolute inset-0 bg-night/60 sm:hidden" />
        <div className="px-site relative flex max-w-[680px] flex-col gap-5 py-16">
          <Eyebrow>Retreats</Eyebrow>
          <h2 className="m-0 text-[clamp(44px,5vw,80px)] font-light leading-[0.95]">Stay on the mountain.</h2>
          <p className="m-0 text-[19px] leading-relaxed text-cream">Seven-day Bush Medicine Immersions with the group, or a private Solo Deep Detox of three to fourteen nights in a rainforest cabin, at the retreat venue in Soufrière. Fed from the kitchen, guided by Priest Kailash.</p>
          <dl className="m-0 flex flex-wrap gap-x-10 gap-y-3 text-[16px]">
            {group && <div><dt className="text-stone">Group immersion</dt><dd className="m-0 text-[22px] font-light">US${group.base_price_usd?.toLocaleString()} <span className="text-[15px] text-ash">per person</span></dd></div>}
            {solo && <div><dt className="text-stone">Solo detox</dt><dd className="m-0 text-[22px] font-light">from US${solo.base_price_usd} <span className="text-[15px] text-ash">a night</span></dd></div>}
            <div><dt className="text-stone">Next group dates</dt><dd className="m-0 text-[22px] font-light">{nextGroup ? fmtDate(nextGroup.start_date, { month: "long", day: "numeric" }) : "Coming soon"}</dd></div>
          </dl>
          <div className="flex flex-wrap gap-3 pt-1">
            <Btn to="/retreats" v="cream">See the stays</Btn>
            <Btn href={site.whatsappLink("Hello, I'd like to ask about a retreat at Mount Kailash.")} ext v="ghost">Ask a question</Btn>
          </div>
        </div>
      </section>

      {/* 7. The herbalist */}
      <section className="mx-auto flex max-w-[1320px] flex-wrap items-center gap-14 px-site py-28">
        <Reveal className="ph mx-auto w-full max-w-[460px] flex-[1_1_340px] rounded-[240px_240px_24px_24px]">
          <img src={sm(media.healerRootCalabash)} alt="A healer scraping a root into a calabash bowl" loading="lazy" decoding="async" className="aspect-[4/5] w-full rounded-[240px_240px_24px_24px] object-cover" />
        </Reveal>
        <div className="flex flex-[1_1_420px] flex-col gap-5">
          <Eyebrow>The herbalist</Eyebrow>
          <h2 className="m-0 text-[clamp(40px,4.5vw,68px)] font-light leading-none">Priest Kailash</h2>
          <p className="m-0 text-[19px] leading-relaxed text-body">Rt. Hon. Priest Kailash K. Leonce is a herbal physician and the founder of Mount Kailash Rejuvenation Centre. He has spent decades working with the island’s mineral rich soil and its botanicals, guiding people through fortification and rejuvenation rooted in traditional practice.</p>
          <ul className="m-0 flex list-none flex-wrap gap-x-6 gap-y-2 p-0 text-[16px] text-ash">
            <li className="flex items-center gap-2"><IClock size={18} className="text-ember" />{consult?.duration_display_label ?? "30–45 minutes"}, one to one</li>
            <li className="flex items-center gap-2"><ILeaf size={18} className="text-ember" />From US${consult?.price_usd ?? 300}</li>
            <li className="flex items-center gap-2"><IVideo size={18} className="text-ember" />Online video room</li>
          </ul>
          <div className="flex flex-wrap items-center gap-3 pt-1">
            <Btn to="/consultations" v="cream">Book a consultation</Btn>
          </div>
        </div>
      </section>

      {/* 8. Other paths */}
      <section className="bg-moss2 py-24">
        <div className="mx-auto max-w-[1320px] px-site">
          <h2 className="m-0 mb-8 text-[22px] font-normal text-ash">More from the mountain</h2>
          <div className="flex flex-col border-t border-line2">
            {[
              ["Herbal Physician School", "Train with Priest Kailash. Online theory, then the practical in Saint Lucia.", "/school"],
              ["Free webinars", "Years of replays on food, herbs and the body.", "/webinars"],
              ["Wholesale", "Single-origin botanicals for clinics, practitioners and retailers.", "/wholesale"],
              ["Our story", "The hillside, the kitchen, the symposium.", "/story"],
            ].map(([t, d, to]) => (
              <Link key={to} to={to} className="row grid items-center gap-2 border-b border-line2 py-7 no-underline sm:grid-cols-[1.2fr_1fr_auto] sm:gap-8">
                <span className="t text-[clamp(30px,3.6vw,52px)] font-light leading-none tracking-[-0.02em]">{t}</span>
                <span className="text-[17px] leading-relaxed text-ash">{d}</span>
                <IArrow size={26} className="arrow hidden text-ember sm:block" />
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
