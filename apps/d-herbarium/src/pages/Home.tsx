import { Link } from "react-router-dom";
import { media, sm } from "@shared/lib/site";
import { useConsultationServices, useRetreatTypes, useSoloTiers } from "@shared/lib/data";
import { useStore } from "@shared/lib/store";
import { useCatalogue, plateFor } from "@/lib/catalog";
import { useTitle, usd } from "@/lib/hooks";
import { SpecimenCard } from "@/components/Specimen";
import { Botanical, Ridge } from "@/components/Botanical";
import { Icon, Reveal } from "@/components/ui";
import { shopLinks } from "@shared/lib/policy";

// The Answer has its own section below, so it is not repeated in the collection grid.
const PICKS = ["blue-vervaine", "gut-balance", "restful-tea", "bulk-gully-root-anamu-leaves", "queenly-tea-bundle", "pure-green", "tranquility", "colax"];

export default function Home() {
  useTitle("Mount Kailash Rejuvenation Centre — Clinical Wellness Medicine, Retreats & Herbal School, Saint Lucia");
  const { products, no, needs } = useCatalogue();
  const picks = PICKS.map((s) => products.find((p) => p.slug === s)).filter(Boolean) as typeof products;
  const answer = products.find((p) => p.slug === "the-answer");
  const services = useConsultationServices();
  const consult = services.find((s) => s.display_order === 1) ?? services[0];
  const types = useRetreatTypes();
  const group = types.find((t) => t.slug === "group-immersion");
  const tiers = useSoloTiers() as unknown as { nightly_rate_usd?: number; price_per_night_usd?: number }[];
  const fromNight = Math.min(...tiers.map((t) => Number(t.nightly_rate_usd ?? t.price_per_night_usd ?? 9999)));
  const { formatPrice } = useStore();

  return (
    <>
      {/* ---------- hero ---------- */}
      <section className="wrap pt-4 sm:pt-6" aria-labelledby="hero-title">
        <div className="flex flex-wrap items-end gap-12">
          <div className="flex min-w-0 flex-[1_1_480px] flex-col gap-6 pb-6 sm:pb-10">
            <span className="font-mono text-[14px] text-moss">Saint Lucia · 13.9° N, 61.0° W</span>
            <h1 id="hero-title" className="h-display text-[clamp(50px,7vw,112px)]">
              <span className="sr-only">Mount Kailash Rejuvenation Centre: </span>
              Collected on the ridge. Prepared by hand.
            </h1>
            <p className="max-w-[520px] text-[19px] leading-[1.55] text-ink-soft sm:text-[20px]">Remedies wildcrafted from the forest around the centre, written up like specimens so you know exactly what is in the bottle and where it grew.</p>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
              <Link to="/shop" className="btn-ink">Shop the collection <Icon.arrow className="h-5 w-5" /></Link>
              <Link to="/consultations" className="link-u inline-flex min-h-[44px] items-center text-[16px]">or book a consultation</Link>
            </div>
          </div>
          <div className="relative flex flex-[1_1_420px] justify-center">
            <img src={media.chefFoldingPatties} srcSet={`${sm(media.chefFoldingPatties)} 900w, ${media.chefFoldingPatties} 1800w`} sizes="(min-width: 1024px) 460px, 90vw"
              alt="The centre's cook folding patties, rainforest through the window" loading="eager" fetchPriority="high"
              decoding="async" className="aspect-[5/4] w-[min(100%,460px)] border-[10px] sm:aspect-[4/5] sm:border-[12px] border-card object-cover shadow-[0_20px_40px_rgba(29,42,34,0.18)]" />
          </div>
        </div>
        <Ridge className="mt-12 h-[90px] sm:h-[120px]" />
      </section>

      {/* ---------- the collection ---------- */}
      <section className="on-dark bg-canopy text-paper" aria-labelledby="collection-title">
        <div className="wrap pb-24 pt-16 sm:pt-[72px]">
          <div className="mb-9 flex flex-wrap items-baseline justify-between gap-4">
            <h2 id="collection-title" className="h-display text-[clamp(40px,4.5vw,68px)]">The collection</h2>
            <span className="flex flex-wrap gap-x-6 gap-y-2">
              <Link to={shopLinks.bestSellers} className="font-medium text-sulfur underline underline-offset-4">Best sellers</Link>
              <Link to={shopLinks.byCondition} className="font-medium text-sulfur underline underline-offset-4">Shop by condition</Link>
              <Link to="/shop" className="font-medium text-sulfur underline underline-offset-4">All {products.length} products</Link>
            </span>
          </div>
          <div className="grid grid-cols-2 gap-3 sm:gap-5 sm:[grid-template-columns:repeat(auto-fill,minmax(260px,1fr))]">
            {picks.map((p, i) => (
              <Reveal key={p.id} delay={(i % 4) * 0.08} className="h-full"><SpecimenCard p={p} no={no(p)} needs={needs(p)} dark /></Reveal>
            ))}
          </div>
          <p className="mt-8 max-w-[640px] font-mono text-[13px] leading-[1.6] text-paper/90">Turn any label over for its field note: the plant, the form, how it is traditionally taken. Catalogue numbers follow the order of the cabinet.</p>
        </div>
      </section>

      {/* ---------- the protocol: a specimen sheet ---------- */}
      <section className="wrap grid items-center gap-14 py-24 lg:grid-cols-[1.05fr_1fr]" aria-labelledby="protocol-title">
        <Reveal className="relative">
          <div className="relative mx-auto max-w-[560px] bg-card p-6 shadow-[0_24px_50px_rgba(29,42,34,.14)] sm:p-9">
            <span className="tape -top-2.5 left-10" aria-hidden />
            <span className="tape -top-2.5 right-10 rotate-[5deg]" aria-hidden />
            <div className="flex items-start justify-between font-mono text-[12px] text-ink-soft">
              <span>HERBARIUM · MOUNT KAILASH</span><span>Sheet 01</span>
            </div>
            <div className="relative mx-auto mt-2 aspect-[2/3] w-[78%]">
              <Botanical kind="sprig" seed={11} className="h-full w-full text-ink" sway label="Line drawing of a soursop sprig" />
            </div>
            <div className="mt-4 grid grid-cols-[1fr_auto] border border-ink font-mono text-[12px]">
              <span className="border-b border-r border-ink px-3 py-2">Annona muricata · <span className="text-ink-soft">soursop leaf</span></span>
              <span className="border-b border-ink px-3 py-2">No. {answer ? no(answer) : "—"}</span>
              <span className="border-r border-ink px-3 py-2">Wildcrafted, Saint Lucia</span>
              <span className="px-3 py-2">Det. P. Kailash</span>
            </div>
          </div>
        </Reveal>
        <div className="flex flex-col gap-6">
          <span className="eyebrow">The idea behind the remedies</span>
          <h2 id="protocol-title" className="h-display text-[clamp(38px,4.4vw,64px)]">What we mean by cellular terrain</h2>
          <p className="lede">“Terrain” is the body’s inner environment: what you eat, the minerals you take in, how well you are hydrated and how well the body clears waste. The idea is that this environment shapes how the body copes, so the remedies and retreats work on it, alongside your own doctor’s care.</p>
          <p className="text-[17px] leading-[1.65] text-ink-soft">It is an old idea. In the 19th century the physiologist Claude Bernard described the <i>milieu intérieur</i>, the stable inner environment the body keeps in balance.</p>
          <Link to="/learn" className="btn-line self-start">Read more in the articles <Icon.arrow className="h-5 w-5" /></Link>
        </div>
      </section>

      {/* ---------- field notes ---------- */}
      <section className="wrap pb-24" aria-labelledby="notes-title">
        <h2 id="notes-title" className="h-display mb-3 text-[clamp(40px,4.5vw,68px)]">Field notes</h2>
        <p className="mb-9 max-w-[620px] text-[19px] leading-[1.55] text-ink-soft">How a day on the mountain goes, in photographs from the centre.</p>
        <div className="grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-4">
          {[
            [media.handsChoppingChives, "Chopping chives over calabash bowls", "Morning · herbs cut for the pot"],
            [media.coconutMilkWoodfire, "Coconut milk poured into a skillet over wood fire", "Midday · coconut milk on the wood fire"],
            [media.healerRootCalabash, "Priest Kailash scraping a root into a calabash bowl", "Afternoon · Priest Kailash, calabash in hand"],
            [media.plantPlateBox, "Breadfruit, stewed peas, plantain and salad", "Evening · breadfruit, beans, plantain"],
          ].map(([src, alt, cap], i) => (
            <Reveal as="figure" key={src} delay={i * 0.08} className="fn m-0 flex flex-col gap-2.5 overflow-hidden">
              <div className="overflow-hidden"><img src={sm(src)} alt={alt} loading="lazy" decoding="async" className="aspect-[3/4] w-full object-cover" /></div>
              <figcaption className="font-mono text-[12px] leading-snug text-ink-soft sm:text-[13px]">{cap}</figcaption>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ---------- specimen 001: the answer ---------- */}
      {answer && (
        <section className="relative overflow-hidden py-24" style={{ background: plateFor("the-answer").wash }} aria-labelledby="answer-title">
          <div className="wrap grid items-center gap-12 lg:grid-cols-[1fr_1.1fr]">
            <div className="flex flex-col gap-6">
              <span className="eyebrow">Specimen No. {no(answer)} · the flagship</span>
              <h2 id="answer-title" className="h-display text-[clamp(44px,5.6vw,88px)]">The Answer</h2>
              <p className="lede max-w-[540px]">Anamu and soursop leaf, wildcrafted in Saint Lucia’s rainforest. A tincture traditionally taken to support the body’s natural defences.</p>
              <div className="flex flex-wrap items-center gap-3">
                <Link to="/the-answer" className="btn-ink">Read its story</Link>
                <Link to={`/shop/${answer.slug}`} className="btn-line">{formatPrice(answer)} · buy</Link>
              </div>
            </div>
            <div className="mx-auto grid w-full max-w-[460px] grid-cols-2 gap-3 sm:gap-5">
              {[
                { k: "root" as const, n: "Anamu", l: "Petiveria alliacea", s: 3 },
                { k: "sprig" as const, n: "Soursop leaf", l: "Annona muricata", s: 21 },
              ].map((b, i) => (
                <Reveal key={b.n} delay={i * 0.12} className="flex flex-col bg-card p-3 shadow-[0_10px_24px_rgba(29,42,34,.1)] sm:p-4">
                  <Botanical kind={b.k} seed={b.s} delay={0.2 + i * 0.3} className="aspect-[2/3] w-full text-ink" label={`Line drawing of ${b.n}`} />
                  <span className="mt-2 border-t border-ink pt-2 font-display text-[17px] leading-tight sm:text-[20px]">{b.n}</span>
                  <i className="font-mono text-[11px] not-italic text-ink-soft sm:text-[12px]">{b.l}</i>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ---------- visit / consult / learn ---------- */}
      <section className="wrap grid gap-5 py-24 md:grid-cols-3" aria-label="Visit, consult and learn">
        <Reveal className="flex flex-col gap-4 rounded-tag bg-sulfur p-[clamp(28px,4vw,48px)]">
          <span className="font-mono text-[14px]">Visit</span>
          <h3 className="font-display text-[clamp(36px,3.4vw,44px)] leading-none">Seven days on the mountain</h3>
          <p className="text-[18px] leading-[1.55]">At the rainforest venue in Soufrière. The Bush Medicine Immersion is a seven-day group stay{group?.base_price_usd ? `, ${usd(group.base_price_usd)} per person` : ""}. Solo detox stays run 3 to 14 nights in a private rainforest cabin{isFinite(fromNight) ? `, from ${usd(fromNight)} a night` : ""}.</p>
          <Link to="/retreats" className="mt-auto inline-flex min-h-[44px] items-center gap-2 font-semibold underline underline-offset-4">See dates <Icon.arrow className="h-4 w-4" /></Link>
        </Reveal>
        <Reveal delay={0.08} className="flex flex-col gap-4 rounded-tag bg-card p-[clamp(28px,4vw,48px)]">
          <span className="font-mono text-[14px]">Consult</span>
          <h3 className="font-display text-[clamp(36px,3.4vw,44px)] leading-none">Sit with Priest Kailash</h3>
          <p className="text-[18px] leading-[1.55] text-ink-soft">One to one by video, {consult?.duration_display_label ?? "30–45 minutes"}{consult?.price_usd ? `, from ${usd(consult.price_usd)}` : ""}. In person in Saint Lucia by arrangement on WhatsApp.</p>
          <Link to="/consultations" className="mt-auto inline-flex min-h-[44px] items-center gap-2 font-semibold underline underline-offset-4">Book a time <Icon.arrow className="h-4 w-4" /></Link>
        </Reveal>
        <Reveal delay={0.16} className="on-dark flex flex-col gap-4 rounded-tag bg-canopy p-[clamp(28px,4vw,48px)] text-paper">
          <span className="font-mono text-[14px]">Learn</span>
          <h3 className="font-display text-[clamp(36px,3.4vw,44px)] leading-none">Herbal Physician School</h3>
          <p className="text-[18px] leading-[1.55] text-paper/90">Level 1 programme: online theory, then an in-person practical in Saint Lucia. Admission by application. Next intake, class size and fees confirmed on enquiry.</p>
          <Link to="/school" className="mt-auto inline-flex min-h-[44px] items-center gap-2 font-semibold text-sulfur underline underline-offset-4">About the school <Icon.arrow className="h-4 w-4" /></Link>
        </Reveal>
      </section>

      {/* ---------- practitioners: one line, details live on the wholesale page ---------- */}
      <section className="wrap pb-28" aria-labelledby="trade-title">
        <div className="flex flex-wrap items-center justify-between gap-6 border-t border-ink pt-10">
          <div className="max-w-[640px]">
            <span className="eyebrow">For practitioners and retailers</span>
            <h2 id="trade-title" className="h-display mt-3 text-[clamp(32px,3.4vw,48px)]">Stock Mount Kailash formulas</h2>
          </div>
          <Link to="/wholesale" className="btn-line">Wholesale enquiries <Icon.arrow className="h-5 w-5" /></Link>
        </div>
      </section>
    </>
  );
}

