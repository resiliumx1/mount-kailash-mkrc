import { useState } from "react";
import { Link } from "react-router-dom";
import { media, site, sm } from "@shared/lib/site";
import { Accordion, Field, I, PreviewDone, Reveal, SectionHead, cx } from "../components/ui";
import { ExploreAlso } from "../components/Explore";
import { emailOk, useTitle } from "../lib/util";

const FAQ = [
  { q: "What does Mount Kailash Rejuvenation Centre supply at wholesale?", a: "Mount Kailash Rejuvenation Centre wholesales single-origin Saint Lucia botanicals: herbal tinctures, sea moss preparations, syrups, capsules, teas and selected raw herbs. Supply is aimed at clinics, practitioners, dispensaries and wellness retailers." },
  { q: "Who can open a wholesale account?", a: "Licensed practitioners, clinics, spas, retailers and wellness brands can open an account. Each partnership starts with a short conversation about your patient or customer base rather than a fixed online form." },
  { q: "How is wholesale shipping handled?", a: "Wholesale freight is quoted per shipment, depending on destination and volume. Retail shipping rates are on the terms page." },
  { q: "What product documentation is available?", a: "Ask for the documents you need for your market using the enquiry form (choose “Product documentation”). The team tells you what is available for each product before you order." },
  { q: "Is private label or white label production available?", a: "Yes. Mount Kailash Rejuvenation Centre produces private-label formulations under your own brand, including bespoke blends developed with Rt. Hon. Priest Kailash K. Leonce." },
  { q: "How is wholesale pricing structured?", a: "Pricing is tiered and scales with case volume across the catalogue rather than published as a single public rate card. You receive a written quote for your specific mix after the first conversation." },
];
const REQUESTS = ["General wholesale enquiry", "Request the wholesale catalogue", "Sample request", "Product documentation", "Private label / custom formulation"];
const TYPES = ["Wellness Clinic / Practitioner", "Herbal Apothecary / Store", "Retail Boutique / Brick & Mortar", "E-commerce / Online Retail", "White Label / Private Brand", "Distributor / Reseller", "Other"];
const VOLUMES = ["Sample / Trial order", "Under 50 units / month", "50 – 200 units / month", "200 – 1,000 units / month", "1,000+ units / month", "Not sure yet"];
const PRODUCTS = ["The Answer", "Kingly Tea Bundle", "Anamu (Gully Root)", "Blue Vervain", "Soursop Leaves", "Full catalogue", "White label / custom formulation"];
const WA = "Hi, I'm interested in wholesale botanicals from St. Lucia for my business. Can you help with availability and custom pricing?";

export default function Wholesale() {
  useTitle("Wholesale Caribbean Botanicals | Mount Kailash");
  const [req, setReq] = useState(REQUESTS[0]);
  const ask = (r: string) => { setReq(r); document.getElementById("quote")?.scrollIntoView({ behavior: "smooth", block: "start" }); };
  return (
    <div className="overflow-x-clip">
      <section className="relative">
        <div className="wrap grid items-end gap-10 pb-16 pt-10 lg:grid-cols-[1.15fr_1fr] lg:pt-14">
          <div className="flex flex-col gap-6">
            <span className="eyebrow">Wholesale · for practitioners and shops</span>
            <h1 className="h-hero m-0"><span className="sr-only">Wholesale Caribbean botanicals and wellness medicine supplier. </span>Saint Lucia botanicals, <i className="text-gold">for your practice.</i></h1>
            <p className="lede m-0 max-w-[540px]">Tinctures, teas and raw herbs from Mount Kailash, for clinics, practitioners and shops. Pricing is quoted for your volume.</p>
            <div className="flex flex-wrap gap-3">
              <button type="button" onClick={() => ask("Request the wholesale catalogue")} className="btn-gold">Request the wholesale catalogue</button>
              <a href={site.whatsappLink(WA)} target="_blank" rel="noreferrer" className="btn-ghost">{I.whatsapp({ size: 18 })} Speak with the team</a>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <img decoding="async" src={sm(media.gardenTourWide)} alt="Priest Kailash leading a garden tour outside the wooden cabins" className="col-span-2 aspect-[16/10] w-full rounded-photo bg-green-soft object-cover" />
            <img decoding="async" src={sm(media.handsChoppingChives)} alt="Herbs prepared by hand" className="aspect-square w-full rounded-photo object-cover" />
            <img decoding="async" src={sm(media.healerRootCalabash)} alt="A root scraped into a calabash bowl" className="aspect-square w-full rounded-photo bg-green-soft object-cover" />
          </div>
        </div>
      </section>

      <section className="on-cream bg-cream text-green">
        <div className="wrap grid gap-8 py-20 lg:grid-cols-[300px_1fr] lg:gap-16 lg:py-28">
          <span className="eyebrow !text-green-leaf">What does Mount Kailash wholesale offer?</span>
          <Reveal><p className="m-0 font-serif text-[clamp(26px,2.9vw,46px)] leading-[1.14]">Single-origin Caribbean botanicals from Saint Lucia: herbal tinctures, sea moss, syrups, capsules, teas and selected raw herbs, for clinics, practitioners and wellness retailers. Pricing is <i>quoted for your volume</i>, and freight is quoted per shipment.</p></Reveal>
        </div>
      </section>

      <section className="wrap py-24">
        <SectionHead title={<>What you can <i className="text-gold">ask for</i></>} />
        <div className="grid gap-5 md:grid-cols-3">
          {([
            ["Sample request", "Try the products before you commit. Tell us what you would like to sample.", () => ask("Sample request"), "Request samples"],
            ["Product documentation", "Ask which documents are available for the products and market you need.", () => ask("Product documentation"), "Ask about documents"],
            ["Shipping info", "Retail shipping rates and returns are on the terms page; wholesale freight is quoted per order.", null, "Read shipping terms"],
          ] as const).map(([t, b, go, cta], i) => (
            <Reveal key={t} delay={i * 0.08} className="flex flex-col gap-3 rounded-[24px] bg-green-deep p-7">
              <p className="m-0 font-serif text-[30px] leading-tight">{t}</p>
              <p className="m-0 text-[16px] leading-relaxed text-mist">{b}</p>
              {go ? <button type="button" onClick={go} className="link-u mt-auto w-fit pt-3 text-[15px] text-gold">{cta}</button>
                : <Link to="/terms-and-conditions#shipping" className="link-u mt-auto w-fit pt-3 text-[15px] text-gold">{cta}</Link>}
            </Reveal>
          ))}
        </div>
      </section>

      <section className="bg-green-deep py-24">
        <div className="wrap">
          <SectionHead title={<>Caribbean botanicals, <i className="text-gold">sourced at origin</i></>} aside={<span className="text-[15px] text-mist-dim">Scroll sideways</span>} />
          <div className="strip" tabIndex={0}>
            {[
              ["Ocean botanicals", sm(media.coconutMilkWoodfire), ["Golden seamoss and bladderwrack", "Full spectrum sea capsules", "Handcrafted seamoss soaps"]],
              ["Traditional wellness medicine", sm(media.handsChoppingChives), ["Soursop leaves (whole and powder)", "Guinea hen weed (Anamu)", "Gully root, blue vervain, cassia"]],
              ["Formulations", sm(media.healerRootCalabash), ["The Answer (immune protocol)", "Prosperity (men's vitality)", "Feminine Balance, Gut Balance, Nerve Tonic"]],
              ["Single herbs and teas", sm(media.skilletWoodfire), ["Vervine and bitter melon", "Red raspberry leaf, patchouli", "Curated wellness tea blends"]],
            ].map(([t, img, list]) => (
              <figure key={t as string} className="m-0 flex flex-col gap-4">
                <img src={img as string} alt="" loading="lazy" decoding="async" className="aspect-[4/5] w-full rounded-photo bg-green-soft object-cover" />
                <figcaption className="flex flex-col gap-2">
                  <span className="font-serif text-[30px] leading-tight">{t as string}</span>
                  <ul className="m-0 list-none p-0 text-[15px] leading-relaxed text-mist">{(list as string[]).map((x) => <li key={x}>{x}</li>)}</ul>
                  <button type="button" onClick={() => ask("General wholesale enquiry")} className="link-u mt-2 w-fit text-[15px] text-gold">Request a quote</button>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="wrap py-24">
        <SectionHead title={<>From first call to <i className="text-gold">first delivery</i></>} />
        <ol className="m-0 grid list-none gap-0 p-0 md:grid-cols-4">
          {[["Tell us your needs", "Brief consultation to understand your product requirements and volume."], ["Receive a custom quote", "Tailored pricing and availability built around your specific volume."], ["Sample approval", "Samples on request, so you can evaluate before you commit."], ["Delivery", "Freight quoted per shipment to your door."]].map(([t, b], i) => (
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
          <img src={sm(media.handsChoppingChives)} alt="Herbs chopped by hand on a wooden board" loading="lazy" decoding="async" className="aspect-[4/3] w-full rounded-photo bg-green/10 object-cover" />
          <div className="flex flex-col gap-5">
            <span className="eyebrow !text-green-leaf">Private label and custom manufacturing</span>
            <h2 className="h-sec m-0">Your formulations, <i>our infrastructure</i></h2>
            <p className="m-0 text-[18px] leading-relaxed text-ink-soft">Bespoke blends can be developed with Rt. Hon. Priest Kailash K. Leonce for your own brand. Tell us what you have in mind and the team will say what is possible.</p>
            <ul className="m-0 grid list-none gap-2 p-0 text-[16px] sm:grid-cols-2">{["Custom blends", "Your own label", "Minimums agreed with you", "Quoted per project"].map((x) => <li key={x} className="flex gap-2"><span className="text-green-leaf">{I.check({ size: 18 })}</span>{x}</li>)}</ul>
            <button type="button" onClick={() => ask("Private label / custom formulation")} className="btn-green w-fit">Discuss private label</button>
          </div>
        </div>
      </section>

      <LeadForm req={req} setReq={setReq} />


      <section className="wrap grid gap-12 pb-24 lg:grid-cols-[1fr_1.6fr]">
        <div>
          <h2 className="h-sec m-0">Wholesale, <i className="text-gold">asked</i></h2>
          <div className="mt-8 flex flex-col gap-1 text-[15px] text-mist">
            <span>{site.places.registered}</span>
            <a href={`mailto:${site.serviceEmail}`} className="w-fit hover:text-gold">{site.serviceEmail}</a>
            {site.phones.map((ph) => <a key={ph.tel} href={`tel:${ph.tel}`} className="w-fit hover:text-gold">{ph.label} {ph.display}</a>)}
            <p className="mt-5 text-[14px] leading-relaxed text-mist">Pricing subject to availability. Retail labelling rules in your country still apply.</p>
          </div>
        </div>
        <Accordion items={FAQ} />
      </section>
      <ExploreAlso items={[{ to: "/shop", t: "The apothecary", b: "The full retail catalogue, wildcrafted in Saint Lucia." }, { to: "/the-answer", t: "The Answer", b: "The oak-aged immune tincture of Anamu, Vervain and Soursop." }, { to: "/consultations", t: "Business consultation", b: "A one-to-one session focused on your business in the wellness economy." }]} />
    </div>
  );
}

function LeadForm({ req, setReq }: { req: string; setReq: (r: string) => void }) {
  const [f, setF] = useState({ biz: "", email: "", type: "", vol: "", note: "", products: [] as string[] });
  const [tried, setTried] = useState(false);
  const [done, setDone] = useState(false);
  const errs = { biz: f.biz.trim() ? "" : "Please enter your business name.", email: emailOk(f.email) ? "" : "Please enter a valid email.", type: f.type ? "" : "Please choose a business type.", note: f.note.trim().length > 3 ? "" : "Tell us a little about your goals." };
  const msg = `Hello Mount Kailash — wholesale inquiry\nRequest: ${req}\nBusiness: ${f.biz}\nEmail: ${f.email}\nBusiness type: ${f.type}\nEstimated volume: ${f.vol || "—"}\nProducts of interest: ${f.products.join(", ") || "—"}\nNotes: ${f.note}`;
  return (
    <section id="quote" className="scroll-mt-24 py-24">
      <div className="wrap grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
        <div className="flex flex-col gap-5">
          <span className="eyebrow">Request a quote</span>
          <h2 className="h-sec m-0">Partner with <i className="text-gold">Mount Kailash</i></h2>
          <p className="m-0 text-[18px] leading-relaxed text-mist">Wholesale and white-label access to Caribbean botanical formulations. Custom supply for clinics, apothecaries, and conscious retailers.</p>
          <img src={sm(media.kitchenChefsPatties)} alt="" loading="lazy" decoding="async" className="mt-4 hidden aspect-[4/3] w-full rounded-photo object-cover lg:block" />
        </div>
        {done ? (
          <PreviewDone title="Thank you." body={<>On the live site your inquiry would be saved and WhatsApp would open with your message ready to send to the partnership team. Nothing was sent from this preview.</>}>
            <a href={site.whatsappLink(msg)} target="_blank" rel="noreferrer" className="btn-gold">{I.whatsapp({ size: 18 })} Open WhatsApp yourself</a>
            <button type="button" className="btn-ghost" onClick={() => setDone(false)}>Edit the inquiry</button>
          </PreviewDone>
        ) : (
          <form noValidate onSubmit={(e) => { e.preventDefault(); setTried(true); if (!Object.values(errs).some(Boolean)) setDone(true); }} className="on-cream grid gap-5 rounded-[28px] bg-cream p-7 text-green sm:grid-cols-2 sm:p-10">
            <Field label="What do you need? *" className="sm:col-span-2"><select className="input" value={req} onChange={(e) => setReq(e.target.value)}>{REQUESTS.map((t) => <option key={t}>{t}</option>)}</select></Field>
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
