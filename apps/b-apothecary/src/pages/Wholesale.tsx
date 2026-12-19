import { useState } from "react";
import { Link } from "react-router-dom";
import { useProducts } from "@shared/lib/data";
import { media, site, sm } from "@shared/lib/site";
import type { Product } from "@shared/lib/types";
import { Field, Plate, PreviewSent, Reveal, scrollBehavior } from "../components/bits";
import { ColourTiles, Faq, PageHero, SectionHead } from "../components/Page";
import { Icon, WhatsAppIcon } from "../components/Icon";
import { SECTION, palette } from "../lib/colour";
import { useProductMeta, useTitle } from "../lib/ui";

const C = SECTION.wholesale;
const WA = "Hi, I'm interested in wholesale botanicals from St. Lucia for my business. Can you help with availability and custom pricing?";
/** What the enquiry is about. Buttons around the page open the form with one of these preselected. */
const REQUESTS = ["Wholesale quote", "Wholesale catalogue", "Compliance documents", "Sample request", "Shipping information", "Private label or custom formulation"] as const;
type Req = (typeof REQUESTS)[number];
const FAQ = [
  { q: "What does Mount Kailash Rejuvenation Centre supply at wholesale?", a: "Saint Lucia botanicals: herbal tinctures, sea moss preparations, syrups, capsules, teas and selected raw herbs, for clinics, practitioners, dispensaries and wellness retailers." },
  { q: "Who can open a wholesale account?", a: "Practitioners, clinics, spas, retailers and wellness brands. Each partnership starts with a short conversation about your customers rather than a fixed online form." },
  { q: "How long does wholesale shipping take?", a: "Freight is quoted per shipment and depends on destination, volume and customs. Ask for shipping information with the form below and we will confirm options and timing for your address." },
  { q: "Can I get documents for my own compliance records?", a: "Ask for the documents you need with the form (choose “Compliance documents”) and the team will confirm what is available for each product." },
  { q: "Is private label or white label production available?", a: "Yes. Mount Kailash Rejuvenation Centre produces private-label formulations under your own brand, including bespoke blends developed with Rt. Hon. Priest Kailash K. Leonce." },
  { q: "How is wholesale pricing structured?", a: "Pricing is tiered by volume across the catalogue. You receive a written quote for your specific mix after the first conversation." },
];
const CATS: { c: ReturnType<typeof palette>; title: string; match: RegExp; items: string[] }[] = [
  { c: palette("#2BA6C9"), title: "Ocean botanicals", match: /sea-?moss|bladder|seamoss/, items: ["Golden seamoss and bladderwrack", "Sea moss capsules", "Handcrafted seamoss soaps"] },
  { c: palette("#4E9A4F"), title: "Traditional wellness medicine", match: /anamu|soursop|guinea|vervain|gully/, items: ["Soursop leaves, whole and powder", "Guinea hen weed (Anamu)", "Gully root, blue vervain, cassia"] },
  { c: palette("#E2B52C", 0.24), title: "Formulations", match: /the-answer/, items: ["The Answer", "Prosperity (men’s vitality)", "Feminine Balance, Gut Balance, Nerve Tonic"] },
  { c: palette("#D4607A"), title: "Single herbs and teas", match: /tea/, items: ["Vervine and bitter melon", "Red raspberry leaf, patchouli", "Wellness tea blends"] },
];
const TYPES = ["Wellness clinic or practitioner", "Herbal apothecary or store", "Retail boutique", "E-commerce or online retail", "White label or private brand", "Distributor or reseller", "Other"];
const VOLUMES = ["Sample or trial order", "Under 50 units a month", "50 to 200 units a month", "200 to 1,000 units a month", "1,000+ units a month", "Not sure yet"];
const INTEREST = ["The Answer", "Kingly Tea Bundle", "Anamu", "Blue Vervain", "Soursop Leaves", "Full catalogue", "White label or custom formulation"];

export default function Wholesale() {
  useTitle("Wholesale Caribbean Botanicals");
  const products = useProducts();
  const { pal } = useProductMeta();
  const [req, setReq] = useState<Req>("Wholesale quote");
  const ask = (r: Req) => { setReq(r); window.setTimeout(() => document.getElementById("quote-form")?.scrollIntoView({ behavior: scrollBehavior(), block: "start" }), 0); };
  const pick = (re: RegExp) => products.find((p) => re.test(p.slug) && p.image_url) as Product | undefined;
  const lineup = ["the-answer", "pure-gold", "pure-green", "colax"].map((sl) => products.find((p) => p.slug.startsWith(sl) && p.image_url)).filter(Boolean) as Product[];

  return (
    <>
      <PageHero c={C} kicker="Professional supply" title="Wholesale botanicals from Saint Lucia."
        lede="Tinctures, sea moss, teas and raw herbs for clinics, practitioners and retailers, with pricing built around your volume."
        img={media.gardenTourWide} imgAlt="Priest Kailash leading a garden tour outside the cabins in Saint Lucia">
        <button type="button" onClick={() => ask("Wholesale catalogue")} className="btn-deep">Request the wholesale catalogue</button>
        <a href={site.whatsappLink(WA)} target="_blank" rel="noreferrer" className="btn-line"><WhatsAppIcon size={18} />Speak with the team</a>
      </PageHero>

      <section className="wrap py-20">
        <Reveal className="grid gap-6 lg:grid-cols-[1fr_2fr]">
          <p className="eyebrow m-0 pt-3" style={{ color: C.ink }}>What does Mount Kailash wholesale offer?</p>
          <p className="m-0 text-[clamp(20px,2.4vw,32px)] leading-[1.35] tracking-[-0.01em]">Caribbean botanicals from Saint Lucia (herbal tinctures, sea moss, syrups, capsules, teas and selected raw herbs) for clinics, practitioners and wellness retailers. Pricing is tiered by volume and quoted in writing; freight is quoted per shipment.</p>
        </Reveal>
        <div className="mt-10 flex flex-wrap gap-3" role="group" aria-label="Wholesale requests">
          <button type="button" onClick={() => ask("Compliance documents")} className="btn-line">Compliance documents</button>
          <button type="button" onClick={() => ask("Sample request")} className="btn-line">Sample request</button>
          <Link to="/terms-and-conditions#shipping" className="btn-line">Shipping info</Link>
          <button type="button" onClick={() => ask("Private label or custom formulation")} className="btn-line">Private label</button>
        </div>
      </section>

      <section className="bg-deep py-20 text-cream">
        <div className="wrap">
          <div className="mb-10 flex max-w-[760px] flex-col gap-4"><span className="eyebrow text-[#a9c3f0]">Product categories</span><h2 className="h-lg m-0">Caribbean botanicals, sourced at origin</h2><p className="m-0 text-[18px] text-[#d7e2da]">Herbs from Saint Lucia, prepared by hand at Mount Kailash.</p></div>
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {CATS.map((k, i) => {
              const pr = pick(k.match);
              return (
                <Reveal key={k.title} delay={i * 0.05}>
                  <article className="lift flex h-full flex-col overflow-hidden rounded-[26px]" style={{ background: k.c.tint, color: "#193325" }}>
                    <Plate src={pr?.image_url} alt={pr ? pr.name : k.title} tint={pr ? pal(pr).tint : k.c.tint} ratio="4/3" imgClass="w-[62%]" round="rounded-xl" />
                    <div className="flex flex-1 flex-col gap-3 p-6">
                      <span className="text-[22px] leading-tight">{k.title}</span>
                      <ul className="m-0 flex list-none flex-col gap-1.5 p-0 text-[15px] text-moss">{k.items.map((x) => <li key={x} className="flex gap-2"><span className="mt-2 h-1.5 w-1.5 flex-none rounded-full" style={{ background: k.c.solid }} />{x}</li>)}</ul>
                      <button type="button" onClick={() => ask("Wholesale quote")} className="mt-auto inline-flex min-h-[44px] items-center gap-2 pt-2 text-left font-medium" style={{ color: k.c.ink }}>Request a quote<Icon name="arrow" size={16} /></button>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="wrap py-20">
        <SectionHead kicker="How it works" title="From first call to first delivery" c={C} />
        <ColourTiles cols={4} items={[
          { c: palette("#3567B5"), kicker: "Step 1", title: "Tell us your needs", body: "A brief conversation to understand your product requirements and volume." },
          { c: palette("#0F7F93"), kicker: "Step 2", title: "Receive a custom quote", body: "Pricing and availability in writing, built around your volume." },
          { c: palette("#6A4BA8"), kicker: "Step 3", title: "Try samples", body: "Ask for samples with the form and evaluate before you commit." },
          { c: palette("#2F7D3A"), kicker: "Step 4", title: "Delivery", body: "Shipping options and freight quoted for your address." },
        ]} />
      </section>

      <section className="wrap grid items-center gap-12 pb-20 lg:grid-cols-2">
        <Reveal>
          {lineup.length > 1 ? (
            <div className="grid grid-cols-2 gap-3">
              {lineup.map((p) => <Plate key={p.id} src={p.image_url} alt={p.name} tint={pal(p).tint} ratio="1" className="rounded-[24px]" imgClass="w-[72%]" round="rounded-xl" />)}
            </div>
          ) : (
            <div className="aspect-[4/3] overflow-hidden rounded-[32px]" style={{ background: C.tint }}><img src={sm(media.handsChoppingChives)} alt="Hands preparing fresh herbs" loading="lazy" decoding="async" className="h-full w-full object-cover" /></div>
          )}
        </Reveal>
        <Reveal delay={0.08} className="flex flex-col gap-5">
          <span className="eyebrow" style={{ color: C.ink }}>Private label and custom manufacturing</span>
          <h2 className="h-lg m-0">Your formulations, made in Saint Lucia</h2>
          <p className="m-0 text-[18px] leading-relaxed text-moss">Bring your own blend to market, or develop a bespoke formulation with Rt. Hon. Priest Kailash K. Leonce. Minimum quantities and packaging options are confirmed with your quote.</p>
          <button type="button" onClick={() => ask("Private label or custom formulation")} className="btn-deep self-start">Discuss custom manufacturing</button>
        </Reveal>
      </section>

      <LeadForm req={req} setReq={setReq} />

      <Faq items={FAQ} c={C} title="Wholesale, frequently asked" />
    </>
  );
}

function LeadForm({ req, setReq }: { req: Req; setReq: (r: Req) => void }) {
  const [f, setF] = useState({ company: "", email: "", type: "", volume: "", note: "" });
  const [picks, setPicks] = useState<string[]>([]);
  const [touched, setTouched] = useState(false);
  const [sent, setSent] = useState(false);
  const e: Record<string, string> = {};
  if (!f.company.trim()) e.company = "Please enter your business name.";
  if (!/^\S+@\S+\.\S+$/.test(f.email)) e.email = "Please enter a valid email.";
  if (!f.type) e.type = "Please choose a business type.";
  if (f.note.trim().length < 5) e.note = "Tell us a little about your goals.";
  const err = (k: string) => (touched ? e[k] : undefined);
  const msg = `Hello Mount Kailash, wholesale inquiry (${req})\nBusiness: ${f.company}\nEmail: ${f.email}\nBusiness type: ${f.type}\nEstimated volume: ${f.volume || "Not given"}\nProducts of interest: ${picks.join(", ") || "Not given"}\nNotes: ${f.note}`;
  return (
    <section id="quote-form" className="wash scroll-mt-20 py-20" style={{ background: C.tint }}>
      <div className="wrap grid gap-10 lg:grid-cols-[1fr_1.4fr]">
        <div className="flex flex-col gap-4">
          <span className="eyebrow" style={{ color: C.ink }}>{req}</span>
          <h2 className="h-lg m-0">Partner with Mount Kailash</h2>
          <p className="m-0 text-[18px] leading-relaxed text-moss">Wholesale and white-label access to Caribbean botanical formulations. Custom supply solutions for clinics, apothecaries and conscious retailers.</p>
          <p className="m-0 text-[15px] text-muted">The team replies by email or WhatsApp.</p>
        </div>
        {sent ? (
          <PreviewSent title="Your inquiry would now be saved and WhatsApp would open." tint="#fff" ink={C.ink} onReset={() => { setSent(false); setTouched(false); }}>
            On the live site the lead is saved and WhatsApp opens with your message ready to send. Nothing was saved from this preview. You can still send it yourself:
            <a href={site.whatsappLink(msg)} target="_blank" rel="noreferrer" className="btn mt-4 text-white" style={{ background: C.solid }}><WhatsAppIcon size={18} />Open WhatsApp with this message</a>
          </PreviewSent>
        ) : (
          <form noValidate onSubmit={(ev) => { ev.preventDefault(); setTouched(true); if (!Object.keys(e).length) setSent(true); }} className="grid gap-4 rounded-[28px] bg-white p-6 sm:grid-cols-2 sm:p-8">
            <Field label="What do you need?" className="sm:col-span-2"><select className="input" value={req} onChange={(x) => setReq(x.target.value as Req)}>{REQUESTS.map((r) => <option key={r}>{r}</option>)}</select></Field>
            <Field label="Business or practice name" error={err("company")}><input className="input" placeholder="Your business name" value={f.company} onChange={(x) => setF({ ...f, company: x.target.value })} aria-invalid={!!err("company")} /></Field>
            <Field label="Email" error={err("email")} hint="Preferably your business domain"><input className="input" type="email" placeholder="your@company.com" value={f.email} onChange={(x) => setF({ ...f, email: x.target.value })} aria-invalid={!!err("email")} /></Field>
            <Field label="Business type" error={err("type")}><select className="input" value={f.type} onChange={(x) => setF({ ...f, type: x.target.value })} aria-invalid={!!err("type")}><option value="">Select your business type</option>{TYPES.map((t) => <option key={t}>{t}</option>)}</select></Field>
            <Field label="Estimated monthly volume"><select className="input" value={f.volume} onChange={(x) => setF({ ...f, volume: x.target.value })}><option value="">Select volume range</option>{VOLUMES.map((t) => <option key={t}>{t}</option>)}</select></Field>
            <fieldset className="sm:col-span-2">
              <legend className="mb-2 text-[14px] text-muted">Products of interest</legend>
              <div className="flex flex-wrap gap-2">{INTEREST.map((x) => { const on = picks.includes(x); return <button key={x} type="button" aria-pressed={on} onClick={() => setPicks(on ? picks.filter((y) => y !== x) : [...picks, x])} className="min-h-[42px] rounded-full border-[1.5px] px-4 text-[15px] transition-colors" style={on ? { background: C.solid, borderColor: C.solid, color: "#fff" } : { borderColor: "#ddd5cb" }}>{x}</button>; })}</div>
            </fieldset>
            <Field label="Short note" error={err("note")} className="sm:col-span-2"><textarea className="input" rows={4} placeholder="Briefly tell us your goals, timeline, or any custom requirements…" value={f.note} onChange={(x) => setF({ ...f, note: x.target.value })} aria-invalid={!!err("note")} /></Field>
            <div className="flex flex-wrap items-center gap-4 sm:col-span-2"><button className="btn text-white" style={{ background: C.solid }}>Send via WhatsApp<Icon name="arrow" size={18} /></button><span className="text-[14px] text-muted">Preview: nothing is saved.</span></div>
          </form>
        )}
      </div>
    </section>
  );
}
