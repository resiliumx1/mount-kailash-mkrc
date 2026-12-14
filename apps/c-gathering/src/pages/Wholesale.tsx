import { useState } from "react";
import { liveAssets, media, site, sm } from "@shared/lib/site";
import { Accordion, Field, I, Jump, PreviewDone, Reveal, SectionHead, cx } from "../components/ui";
import { ExploreAlso } from "../components/Explore";
import { emailOk, useTitle } from "../lib/util";

const FAQ = [
  { q: "What does Mount Kailash Rejuvenation Centre supply at wholesale?", a: "Mount Kailash Rejuvenation Centre wholesales single-origin Saint Lucia botanicals: herbal tinctures, sea moss preparations, syrups, capsules, teas and selected raw herbs. Supply is aimed at clinics, practitioners, dispensaries and wellness retailers." },
  { q: "Who can open a wholesale account?", a: "Licensed practitioners, clinics, spas, retailers and wellness brands can open an account. Each partnership starts with a short conversation about your patient or customer base rather than a fixed online form." },
  { q: "How fast do wholesale orders reach the United States?", a: "Most United States wholesale orders arrive in roughly three business days from the Miami fulfilment point. Caribbean and international freight is quoted per shipment." },
  { q: "Do you provide certificates of analysis and batch documentation?", a: "Yes. Every batch ships with documentation, including certificate of analysis paperwork on request, plus harvest origin and batch identifiers for your own record-keeping." },
  { q: "Is private label or white label production available?", a: "Yes. Mount Kailash Rejuvenation Centre produces private-label formulations under your own brand, including bespoke blends developed with Rt. Hon. Priest Kailash K. Leonce." },
  { q: "How is wholesale pricing structured?", a: "Pricing is tiered and scales with case volume across the catalogue rather than published as a single public rate card. You receive a written quote for your specific mix after the first conversation." },
];
const TYPES = ["Wellness Clinic / Practitioner", "Herbal Apothecary / Store", "Retail Boutique / Brick & Mortar", "E-commerce / Online Retail", "White Label / Private Brand", "Distributor / Reseller", "Other"];
const VOLUMES = ["Sample / Trial order", "Under 50 units / month", "50 – 200 units / month", "200 – 1,000 units / month", "1,000+ units / month", "Not sure yet"];
const PRODUCTS = ["The Answer", "Kingly Tea Bundle", "Anamu (Gully Root)", "Blue Vervain", "Soursop Leaves", "Full catalogue", "White label / custom formulation"];
const WA = "Hi, I'm interested in wholesale botanicals from St. Lucia for my business. Can you help with availability and custom pricing?";

export default function Wholesale() {
  useTitle("Wholesale Caribbean Botanicals | Mount Kailash");
  return (
    <div className="overflow-x-clip">
      <section className="relative">
        <div className="wrap grid items-end gap-10 pb-16 pt-10 lg:grid-cols-[1.15fr_1fr] lg:pt-14">
          <div className="flex flex-col gap-6">
            <span className="eyebrow">Wholesale · for practitioners and shops</span>
            <h1 className="h-hero m-0"><span className="sr-only">Wholesale Caribbean botanicals and wellness medicine supplier. </span>Eliminate batch <i className="text-gold">variability.</i></h1>
            <p className="lede m-0 max-w-[540px]">Direct-from-farm Caribbean botanicals with full documentation and Miami warehousing. Custom solutions for your volume.</p>
            <ul className="m-0 flex list-none flex-wrap gap-2 p-0 text-[14px]">{["US & UK export ready", "Batch-level traceability", "Miami 3-day shipping"].map((t) => <li key={t} className="rounded-full border border-cream/25 px-4 py-2 text-mist">{t}</li>)}</ul>
            <div className="flex flex-wrap gap-3">
              <a href={site.whatsappLink(WA)} target="_blank" rel="noreferrer" className="btn-gold">{I.whatsapp({ size: 18 })} Speak with our sourcing team</a>
              <a href="https://mountkailashslu.com/mount-kailash-product-catalogue.pdf" target="_blank" rel="noreferrer" className="btn-ghost">Product catalogue (PDF)</a>
              <a href="https://mountkailashslu.com/__l5e/assets-v1/0a4588ab-bab4-40c5-9707-b650d7b0ba66/MKRC_Bulk_Pricing_Final.pdf" target="_blank" rel="noreferrer" className="btn-ghost">Bulk pricing (PDF)</a>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <img src={liveAssets.wholesaleWarehouseHero} alt="The Miami fulfilment warehouse" className="col-span-2 aspect-[16/10] w-full rounded-photo bg-green-soft object-cover" />
            <img src={sm(media.handsChoppingChives)} alt="Herbs prepared by hand" className="aspect-square w-full rounded-photo object-cover" />
            <img src={liveAssets.bottleLineupWholesale} alt="Mount Kailash tincture lineup" className="aspect-square w-full rounded-photo bg-green-soft object-cover" />
          </div>
        </div>
      </section>

      <section className="on-cream bg-cream text-green">
        <div className="wrap grid gap-8 py-20 lg:grid-cols-[300px_1fr] lg:gap-16 lg:py-28">
          <span className="eyebrow !text-green-leaf">What does Mount Kailash wholesale offer?</span>
          <Reveal><p className="m-0 font-serif text-[clamp(26px,2.9vw,46px)] leading-[1.14]">Single-origin Caribbean botanicals from Saint Lucia: herbal tinctures, sea moss, syrups, capsules, teas and selected raw herbs, for clinics, practitioners and wellness retailers. Every batch ships with documentation, tiered pricing scales with case volume, and most U.S. orders arrive in roughly <i>three business days</i> from our Miami fulfilment point.</p></Reveal>
        </div>
      </section>

      <section className="wrap py-24">
        <SectionHead title={<>Your sourcing challenges, <i className="text-gold">solved</i></>} />
        <div className="grid gap-5 md:grid-cols-3">
          {[
            ["Inconsistent quality", "Single-origin St. Lucian harvesting. Meet your farmer, inspect your batch.", liveAssets.herbProcessing],
            ["Documentation delays", "COAs and import documents prepared ahead, customs-ready.", liveAssets.bottleLineupWholesale],
            ["Unpredictable lead times", "Miami warehouse stock. Order today, receive this week.", liveAssets.miamiWarehouse],
          ].map(([t, b, img], i) => (
            <Reveal key={t} delay={i * 0.08} className="flex flex-col overflow-hidden rounded-[24px] bg-green-deep">
              <img src={img} alt="" loading="lazy" className="aspect-[16/10] w-full bg-green-soft object-cover" />
              <div className="flex flex-col gap-3 p-7">
                <span className="text-[13px] uppercase tracking-[0.2em] text-mist-dim">The problem</span>
                <p className="m-0 font-serif text-[30px] leading-tight line-through decoration-gold/60 decoration-1">{t}</p>
                <span className="mt-2 text-[13px] uppercase tracking-[0.2em] text-gold">Our solution</span>
                <p className="m-0 text-[16px] leading-relaxed text-mist">{b}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="bg-green-deep py-24">
        <div className="wrap">
          <SectionHead title={<>Caribbean botanicals, <i className="text-gold">sourced at origin</i></>} aside={<span className="text-[15px] text-mist-dim">Scroll sideways</span>} />
          <div className="strip" tabIndex={0}>
            {[
              ["Ocean botanicals", liveAssets.oceanBotanicals, ["Golden seamoss and bladderwrack", "Full spectrum sea capsules", "Handcrafted seamoss soaps"]],
              ["Traditional wellness medicine", liveAssets.bushMedicineBasket, ["Soursop leaves (whole and powder)", "Guinea hen weed (Anamu)", "Gully root, blue vervain, cassia"]],
              ["Clinical formulations", liveAssets.bottleLineupWholesale, ["The Answer (immune protocol)", "Prosperity (men's vitality)", "Feminine Balance, Gut Balance, Nerve Tonic"]],
              ["Single herbs and teas", liveAssets.herbProcessing, ["Vervine and bitter melon", "Red raspberry leaf, patchouli", "Curated wellness tea blends"]],
            ].map(([t, img, list]) => (
              <figure key={t as string} className="m-0 flex flex-col gap-4">
                <img src={img as string} alt="" loading="lazy" className="aspect-[4/5] w-full rounded-photo bg-green-soft object-cover" />
                <figcaption className="flex flex-col gap-2">
                  <span className="font-serif text-[30px] leading-tight">{t as string}</span>
                  <ul className="m-0 list-none p-0 text-[15px] leading-relaxed text-mist">{(list as string[]).map((x) => <li key={x}>{x}</li>)}</ul>
                  <Jump to="quote" className="link-u mt-2 w-fit text-[15px] text-gold">Request a quote</Jump>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="wrap py-24">
        <SectionHead title={<>From first call to <i className="text-gold">first delivery</i></>} />
        <ol className="m-0 grid list-none gap-0 p-0 md:grid-cols-4">
          {[["Tell us your needs", "Brief consultation to understand your product requirements and volume."], ["Receive a custom quote", "Tailored pricing and availability built around your specific volume."], ["Sample approval", "100g samples with full documentation. Evaluate before you commit."], ["Direct delivery", "Miami warehouse or farm-direct shipping to your door."]].map(([t, b], i) => (
            <Reveal as="li" key={t} delay={i * 0.08} className="border-t border-cream/20 py-7 md:pr-8">
              <span className="font-serif text-[64px] leading-none text-gold">{i + 1}</span>
              <p className="m-0 mt-4 font-serif text-[28px] leading-tight">{t}</p>
              <p className="m-0 mt-2 text-[15px] leading-relaxed text-mist">{b}</p>
            </Reveal>
          ))}
        </ol>
      </section>

      <section className="on-cream bg-cream text-green">
        <div className="wrap grid items-center gap-12 py-24 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
          <img src={liveAssets.bottleLineupWholesale} alt="Mount Kailash tincture lineup: Pure Gold, Pure Green, Colax, Male Balance, Anamu Syrup, Herbal Detox" loading="lazy" className="aspect-[4/3] w-full rounded-photo bg-green/10 object-cover" />
          <div className="flex flex-col gap-5">
            <span className="eyebrow !text-green-leaf">Private label and custom manufacturing</span>
            <h2 className="h-sec m-0">Your formulations, <i>our infrastructure</i></h2>
            <p className="m-0 text-[18px] leading-relaxed text-ink-soft">Bring your vision to market with our St. Lucian processing facility and decades of formulation experience, including bespoke blends developed with Rt. Hon. Priest Kailash K. Leonce.</p>
            <ul className="m-0 grid list-none gap-2 p-0 text-[16px] sm:grid-cols-2">{["Custom blends from 50 units", "White-label ready packaging", "Regulatory documentation support", "MOQ flexibility for growing brands"].map((x) => <li key={x} className="flex gap-2"><span className="text-green-leaf">{I.check({ size: 18 })}</span>{x}</li>)}</ul>
            <Jump to="quote" className="btn-green w-fit">Discuss custom manufacturing</Jump>
          </div>
        </div>
      </section>

      <LeadForm />

      <section className="wrap grid gap-5 pb-24 md:grid-cols-3">
        {[["Sample program", "Evaluate quality before committing. 100g samples with documentation."], ["Origin guarantee", "Every batch traceable to its harvest in Saint Lucia."], ["Dedicated support", "A Miami-based account contact for your business."]].map(([t, b]) => (
          <div key={t} className="rounded-[24px] border border-cream/15 p-7"><p className="m-0 font-serif text-[28px]">{t}</p><p className="m-0 mt-2 text-[15px] leading-relaxed text-mist">{b}</p></div>
        ))}
      </section>

      <section className="wrap grid gap-12 pb-24 lg:grid-cols-[1fr_1.6fr]">
        <div>
          <h2 className="h-sec m-0">Wholesale, <i className="text-gold">asked</i></h2>
          <div className="mt-8 flex flex-col gap-1 text-[15px] text-mist">
            <span>Miami, FL (fulfilment centre)</span><span>St. Lucia, West Indies (farm and processing)</span>
            <span className="mt-3">Miami office: Mon–Fri, 9 am – 5 pm EST · WhatsApp available 24/7</span>
            <p className="mt-5 text-[13px] leading-relaxed text-mist-dim">For manufacturing and formulation use only. Not for retail consumer resale without proper labelling. Custom pricing subject to availability and certification verification.</p>
          </div>
        </div>
        <Accordion items={FAQ} />
      </section>
      <ExploreAlso items={[{ to: "/shop", t: "The apothecary", b: "The full retail catalogue, wildcrafted in Saint Lucia." }, { to: "/the-answer", t: "The Answer", b: "The oak-aged immune tincture of Anamu, Vervain and Soursop." }, { to: "/consultations", t: "Business consultation", b: "A one-to-one session focused on your business in the wellness economy." }]} />
    </div>
  );
}

function LeadForm() {
  const [f, setF] = useState({ biz: "", email: "", type: "", vol: "", note: "", products: [] as string[] });
  const [tried, setTried] = useState(false);
  const [done, setDone] = useState(false);
  const errs = { biz: f.biz.trim() ? "" : "Please enter your business name.", email: emailOk(f.email) ? "" : "Please enter a valid email.", type: f.type ? "" : "Please choose a business type.", note: f.note.trim().length > 3 ? "" : "Tell us a little about your goals." };
  const msg = `Hello Mount Kailash — wholesale inquiry\nBusiness: ${f.biz}\nEmail: ${f.email}\nBusiness type: ${f.type}\nEstimated volume: ${f.vol || "—"}\nProducts of interest: ${f.products.join(", ") || "—"}\nNotes: ${f.note}`;
  return (
    <section id="quote" className="scroll-mt-24 py-24">
      <div className="wrap grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
        <div className="flex flex-col gap-5">
          <span className="eyebrow">Request a quote</span>
          <h2 className="h-sec m-0">Partner with <i className="text-gold">Mount Kailash</i></h2>
          <p className="m-0 text-[18px] leading-relaxed text-mist">Wholesale and white-label access to Caribbean botanical formulations. Custom supply for clinics, apothecaries, and conscious retailers.</p>
          <p className="m-0 text-[15px] text-mist-dim">The partnership team responds to inquiries within 24 business hours.</p>
          <img src={sm(media.kitchenChefsPatties)} alt="" loading="lazy" className="mt-4 hidden aspect-[4/3] w-full rounded-photo object-cover lg:block" />
        </div>
        {done ? (
          <PreviewDone title="Thank you." body={<>On the live site your inquiry would be saved and WhatsApp would open with your message ready to send to the partnership team. Nothing was sent from this preview.</>}>
            <a href={site.whatsappLink(msg)} target="_blank" rel="noreferrer" className="btn-gold">{I.whatsapp({ size: 18 })} Open WhatsApp yourself</a>
            <button type="button" className="btn-ghost" onClick={() => setDone(false)}>Edit the inquiry</button>
          </PreviewDone>
        ) : (
          <form noValidate onSubmit={(e) => { e.preventDefault(); setTried(true); if (!Object.values(errs).some(Boolean)) setDone(true); }} className="on-cream grid gap-5 rounded-[28px] bg-cream p-7 text-green sm:grid-cols-2 sm:p-10">
            <Field label="Business / practice name *" error={tried ? errs.biz || undefined : undefined}><input className="input" placeholder="Your business name" value={f.biz} onChange={(e) => setF({ ...f, biz: e.target.value })} aria-invalid={tried && !!errs.biz} /></Field>
            <Field label="Email *" hint="Preferably your business domain" error={tried ? errs.email || undefined : undefined}><input className="input" type="email" placeholder="your@company.com" value={f.email} onChange={(e) => setF({ ...f, email: e.target.value })} aria-invalid={tried && !!errs.email} /></Field>
            <Field label="Business type *" error={tried ? errs.type || undefined : undefined}><select className="input" value={f.type} onChange={(e) => setF({ ...f, type: e.target.value })} aria-invalid={tried && !!errs.type}><option value="">Select your business type</option>{TYPES.map((t) => <option key={t}>{t}</option>)}</select></Field>
            <Field label="Estimated monthly volume"><select className="input" value={f.vol} onChange={(e) => setF({ ...f, vol: e.target.value })}><option value="">Select volume range</option>{VOLUMES.map((t) => <option key={t}>{t}</option>)}</select></Field>
            <fieldset className="sm:col-span-2">
              <legend className="mb-2 text-[14px] text-ink-soft">Products of interest</legend>
              <div className="flex flex-wrap gap-2">{PRODUCTS.map((p) => { const on = f.products.includes(p); return <button key={p} type="button" aria-pressed={on} className={cx("chip")} onClick={() => setF({ ...f, products: on ? f.products.filter((x) => x !== p) : [...f.products, p] })}>{on && I.check({ size: 14 })}{p}</button>; })}</div>
            </fieldset>
            <Field label="Short intent note *" className="sm:col-span-2" error={tried ? errs.note || undefined : undefined}><textarea className="input min-h-[120px]" placeholder="Briefly tell us your goals, timeline, or any custom requirements..." value={f.note} onChange={(e) => setF({ ...f, note: e.target.value })} aria-invalid={tried && !!errs.note} /></Field>
            <div className="flex flex-wrap items-center gap-4 sm:col-span-2">
              <button type="submit" className="btn-green">Send via WhatsApp {I.arrow({ size: 18 })}</button>
              <span className="text-[14px] text-ink-soft">Preview: nothing is saved or sent.</span>
            </div>
          </form>
        )}
      </div>
    </section>
  );
}
