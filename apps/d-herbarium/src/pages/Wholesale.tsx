import { useState, type FormEvent } from "react";
import { liveAssets, site } from "@shared/lib/site";
import { useTitle } from "@/lib/hooks";
import { Botanical } from "@/components/Botanical";
import { Accordion, Icon, Img, PreviewDone, PreviewRibbon, Reveal, SectionHead, Stamp } from "@/components/ui";

/** What the enquiry is about. Buttons around the page open the form with one of these preselected. */
const REQUESTS = ["General wholesale enquiry", "Wholesale catalogue and price list", "Sample request", "Compliance documents", "Shipping information", "Private label / custom formulation"] as const;
type Req = (typeof REQUESTS)[number];
const HELLO = "Hi, I'm interested in wholesale botanicals from St. Lucia for my business. Can you help with availability and custom pricing?";

const PROBLEMS = [
  { p: "Unknown origin", s: "Single-origin Saint Lucian herbs. Ask where and how your batch was gathered.", img: liveAssets.bushMedicineBasket },
  { p: "Paperwork surprises", s: "Tell us what your country or customer needs and we confirm which documents we can supply before you order.", img: liveAssets.bottleLineupWholesale },
  { p: "Unclear lead times", s: "Freight is quoted per shipment, so you know the route and the cost before you commit.", img: liveAssets.miamiWarehouse },
];
const DRAWERS = [
  { t: "Ocean botanicals", code: "OB", img: liveAssets.oceanBotanicals, items: ["Golden seamoss & bladderwrack", "Full spectrum sea capsules", "Handcrafted seamoss soaps"] },
  { t: "Traditional wellness medicine", code: "TW", img: liveAssets.bushMedicineBasket, items: ["Soursop leaves, whole & powder", "Guinea hen weed (Anamu)", "Gully root, blue vervaine, cassia"] },
  { t: "Clinical formulations", code: "CF", img: liveAssets.bottleLineupWholesale, items: ["The Answer (immune protocol)", "Prosperity (men's vitality)", "Feminine Balance, Gut Balance, Nerve Tonic"] },
  { t: "Single herbs & teas", code: "SH", img: liveAssets.herbProcessing, items: ["Vervine & bitter melon", "Red raspberry leaf, patchouli", "Curated wellness tea blends"] },
];
const STEPS = [
  ["Tell us your needs", "A brief consultation to understand your product requirements and volume."],
  ["Receive a custom quote", "Tailored pricing and availability built around your specific volume."],
  ["Sample approval", "Ask for samples to evaluate before you commit."],
  ["Delivery", "Shipped from Saint Lucia; freight is quoted per shipment."],
];
const DOCS = [
  ["Batch and origin details", "Harvest origin and batch identifiers for your own records."],
  ["Documents you need", "Tell us what your importer or regulator asks for; we confirm what we can supply before you order."],
  ["Labelling", "Ingredients and directions as on our retail labels; private-label wording agreed with you."],
];
const GUARANTEES = [
  ["Samples first", "Evaluate quality before committing to a volume."],
  ["Saint Lucian origin", "Herbs gathered and prepared in Saint Lucia."],
  ["One contact", "The sales team, led by Goddess Itopia Archer, handles your account."],
];
const TYPES = ["Wellness Clinic / Practitioner", "Herbal Apothecary / Store", "Retail Boutique / Brick & Mortar", "E-commerce / Online Retail", "White Label / Private Brand", "Distributor / Reseller", "Other"];
const VOLUMES = ["Sample / Trial order", "Under 50 units / month", "50 – 200 units / month", "200 – 1,000 units / month", "1,000+ units / month", "Not sure yet"];
const INTEREST = ["The Answer", "Kingly Tea Bundle", "Anamu (Foy Duran)", "Blue Vervaine", "Soursop leaves", "Full catalogue", "White label / custom formulation"];
export const wholesaleFaqs = [
  { q: "What does Mount Kailash Rejuvenation Centre supply at wholesale?", a: "Mount Kailash Rejuvenation Centre wholesales single-origin Saint Lucia botanicals: herbal tinctures, sea moss preparations, syrups, capsules, teas and selected raw herbs. Supply is aimed at clinics, practitioners, dispensaries and wellness retailers." },
  { q: "Who can open a wholesale account?", a: "Licensed practitioners, clinics, spas, retailers and wellness brands can open an account. Each partnership starts with a short conversation about your patient or customer base rather than a fixed online form." },
  { q: "How long do wholesale orders take to arrive?", a: "It depends on the destination and the freight method, so every shipment is quoted individually. You see the route, the cost and an estimated time before you confirm." },
  { q: "What documentation can you provide?", a: "Harvest origin and batch identifiers for your records. If your importer or regulator needs specific documents, choose \"Compliance documents\" in the enquiry form and we confirm what we can supply before you order." },
  { q: "Is private label or white label production available?", a: "Yes. Mount Kailash Rejuvenation Centre produces private-label formulations under your own brand, including bespoke blends developed with Rt. Hon. Priest Kailash K. Leonce." },
  { q: "How is wholesale pricing structured?", a: "Pricing is tiered and scales with case volume across the catalogue rather than published as a single public rate card. You receive a written quote for your specific mix after the first conversation." },
];

function LeadForm({ req, setReq }: { req: Req; setReq: (r: Req) => void }) {
  const [f, setF] = useState({ name: "", email: "", type: "", volume: "", note: "" });
  const [picks, setPicks] = useState<string[]>([]);
  const [err, setErr] = useState<Record<string, string>>({});
  const [done, setDone] = useState(false);
  const set = (k: keyof typeof f) => (e: { target: { value: string } }) => setF({ ...f, [k]: e.target.value });
  const msg = ["Hello Mount Kailash — wholesale inquiry", `Request: ${req}`, `Business: ${f.name}`, `Email: ${f.email}`, `Business type: ${f.type}`, `Estimated volume: ${f.volume || "—"}`, `Products of interest: ${picks.join(", ") || "—"}`, `Notes: ${f.note}`].join("\n");
  const submit = (e: FormEvent) => {
    e.preventDefault();
    const x: Record<string, string> = {};
    if (!f.name.trim()) x.name = "Add your business or practice name.";
    if (!/^\S+@\S+\.\S+$/.test(f.email)) x.email = "Add an email we can reply to.";
    if (!f.type) x.type = "Choose the closest business type.";
    if (!f.note.trim()) x.note = "A line about your goals helps us quote.";
    setErr(x);
    if (Object.keys(x).length) { document.getElementById(`wl-${Object.keys(x)[0]}`)?.focus(); return; }
    setDone(true);
  };
  if (done) return (
    <PreviewDone title="Inquiry ready for the partnership team" onReset={() => { setDone(false); }}
      cta={<a href={site.whatsappLink(msg)} target="_blank" rel="noreferrer" className="btn-ink"><Icon.whatsapp className="h-5 w-5" /> Open in WhatsApp</a>}>
      <p>On the live site this saves your inquiry and opens WhatsApp with the message below filled in. In this preview nothing was saved or sent. You can still open WhatsApp yourself.</p>
      <pre className="mt-4 whitespace-pre-wrap rounded-tag bg-paper p-4 font-mono text-[13px] leading-[1.6] text-ink">{msg}</pre>
    </PreviewDone>
  );
  return (
    <form onSubmit={submit} noValidate className="grid gap-5 sm:grid-cols-2">
      <label className="field sm:col-span-2"><span>What do you need? *</span>
        <select id="wl-req" className="input" value={req} onChange={(e) => setReq(e.target.value as Req)}>{REQUESTS.map((r) => <option key={r}>{r}</option>)}</select></label>
      <label className="field sm:col-span-2"><span>Business / practice name *</span>
        <input id="wl-name" className="input" value={f.name} onChange={set("name")} placeholder="Your business name" aria-invalid={!!err.name} aria-describedby={err.name ? "wl-name-e" : undefined} />
        {err.name && <span id="wl-name-e" className="err">{err.name}</span>}</label>
      <label className="field"><span>Email *</span>
        <input id="wl-email" type="email" autoComplete="email" className="input" value={f.email} onChange={set("email")} placeholder="your@company.com" aria-invalid={!!err.email} aria-describedby="wl-email-h" />
        <span id="wl-email-h" className={err.email ? "err" : "font-mono text-[12px] text-ink-mute"}>{err.email ?? "Preferably your business domain"}</span></label>
      <label className="field"><span>Business type *</span>
        <select id="wl-type" className="input" value={f.type} onChange={set("type")} aria-invalid={!!err.type}>
          <option value="">Select your business type</option>{TYPES.map((t) => <option key={t}>{t}</option>)}
        </select>{err.type && <span className="err">{err.type}</span>}</label>
      <label className="field sm:col-span-2"><span>Estimated monthly volume</span>
        <select className="input" value={f.volume} onChange={set("volume")}>
          <option value="">Select volume range</option>{VOLUMES.map((t) => <option key={t}>{t}</option>)}
        </select></label>
      <fieldset className="sm:col-span-2">
        <legend className="mb-2 text-[15px] font-medium">Products of interest</legend>
        <div className="flex flex-wrap gap-2">
          {INTEREST.map((t) => {
            const on = picks.includes(t);
            return <button key={t} type="button" aria-pressed={on} onClick={() => setPicks(on ? picks.filter((x) => x !== t) : [...picks, t])}
              className={`min-h-[44px] rounded-full border px-4 text-[15px] transition-colors ${on ? "border-canopy bg-canopy text-paper" : "border-ink/40 hover:border-ink"}`}>{on && "✓ "}{t}</button>;
          })}
        </div>
      </fieldset>
      <label className="field sm:col-span-2"><span>Short intent note *</span>
        <textarea id="wl-note" rows={4} className="input" value={f.note} onChange={set("note")} placeholder="Briefly tell us your goals, timeline, or any custom requirements..." aria-invalid={!!err.note} />
        {err.note && <span className="err">{err.note}</span>}</label>
      <div className="flex flex-wrap items-center gap-4 sm:col-span-2">
        <button className="btn-ink">Send via WhatsApp <Icon.arrow className="h-4 w-4" /></button>
        <PreviewRibbon>Preview: this shows the message and sends nothing.</PreviewRibbon>
      </div>
    </form>
  );
}

export default function Wholesale() {
  useTitle("Wholesale Caribbean Botanicals | Mount Kailash");
  const [req, setReq] = useState<Req>(REQUESTS[0]);
  const toForm = (r: Req = REQUESTS[0]) => { setReq(r); document.getElementById("quote-form")?.scrollIntoView({ behavior: "smooth" }); };

  return (
    <>
      {/* hero: an export docket */}
      <section className="relative overflow-hidden">
        <div className="wrap grid items-center gap-12 pb-20 pt-8 lg:grid-cols-[1.15fr_1fr]">
          <div>
            <p className="tag-mono mb-6 text-ink-soft">Trade docket · Wholesale & private label</p>
            <h1 className="h-display text-[clamp(52px,7.4vw,112px)]">
              <span className="sr-only">Wholesale Caribbean Botanicals & Wellness Medicine Supplier — </span>
              Caribbean botanicals, <em className="text-moss">from source.</em>
            </h1>
            <p className="lede mt-6 max-w-[560px]">Herbs, tinctures, teas and sea moss from Saint Lucia for clinics, practitioners and retailers. Pricing and freight quoted for your volume.</p>
            <ul className="mt-6 flex flex-wrap gap-2">
              {["Single origin, Saint Lucia", "Samples on request", "Private label"].map((t) => <li key={t} className="rounded-full border border-ink/40 px-3 py-1.5 font-mono text-[12px] uppercase tracking-[0.06em]">{t}</li>)}
            </ul>
            <div className="mt-9 flex flex-wrap gap-3">
              <a href={site.whatsappLink(HELLO)} target="_blank" rel="noreferrer" className="btn-ink"><Icon.whatsapp className="h-5 w-5" /> Speak with our sourcing team</a>
              <button type="button" onClick={() => toForm("Wholesale catalogue and price list")} className="btn-line">Request the wholesale catalogue</button>
            </div>
          </div>
          <div className="relative">
            <div className="tilt-img relative bg-card p-3 pb-14 shadow-[0_24px_50px_rgba(29,42,34,.18)]">
              <Img src={liveAssets.wholesaleWarehouseHero} alt="Priest Kailash with guests in the garden outside the cabin" eager className="aspect-[4/3] w-full object-cover" />
              <div className="absolute bottom-3 left-4 right-4 flex justify-between font-mono text-[12px] text-ink-soft"><span>From Saint Lucia</span><span>Trade docket</span></div>
            </div>
            <span className="tape absolute -top-3 left-10 h-7 w-28 rotate-[-4deg]" aria-hidden />
          </div>
        </div>
      </section>

      {/* direct answer */}
      <section className="border-y border-ink/20 bg-paper">
        <div className="wrap grid gap-6 py-14 md:grid-cols-[280px_1fr]">
          <p className="font-mono text-[13px] uppercase tracking-[0.08em] text-moss">What does Mount Kailash wholesale offer?</p>
          <p className="max-w-[880px] font-display text-[clamp(22px,2.4vw,32px)] leading-[1.3]">Mount Kailash wholesales single-origin Caribbean botanicals from Soufrière, Saint Lucia — herbal tinctures, sea moss, syrups, capsules, teas and selected raw herbs — to clinics, practitioners and wellness retailers. Pricing scales with volume and freight is quoted per shipment.</p>
        </div>
      </section>

      {/* problem / solution */}
      <section className="wrap py-24">
        <SectionHead eyebrow="Why partner with us" title={<>Your sourcing challenges, <em className="text-moss">solved.</em></>} intro="We understand the pain of unreliable supply chains. Here's how we're different." />
        <div className="grid gap-6 md:grid-cols-3">
          {PROBLEMS.map((x, i) => (
            <Reveal key={x.p} delay={i * 0.1} className="lift flex flex-col bg-card p-4 shadow-[0_12px_28px_rgba(29,42,34,.1)]">
              <Img src={x.img} alt="" className="aspect-[4/3] w-full object-cover" />
              <div className="relative flex flex-1 flex-col gap-3 px-2 pb-3 pt-5">
                <p className="font-mono text-[12px] uppercase tracking-[0.08em] text-ink-mute">The problem</p>
                <h3 className="font-display text-[28px] leading-none text-ink-mute line-through decoration-seal decoration-2">{x.p}</h3>
                <p className="mt-3 font-mono text-[12px] uppercase tracking-[0.08em] text-moss">Our solution</p>
                <p className="text-[17px] leading-[1.6]">{x.s}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* drawers */}
      <section className="on-dark bg-canopy text-paper">
        <div className="wrap py-24">
          <SectionHead dark eyebrow={<span className="text-sulfur">Product categories</span>} title="Caribbean botanicals, sourced at origin." intro="Single-origin Saint Lucian herbs and formulas. Ask for the catalogue and price list for the full range." />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {DRAWERS.map((d, i) => (
              <Reveal key={d.t} delay={i * 0.08} className="drawer-pull group flex flex-col border border-paper/25 bg-canopy-deep">
                <div className="flex items-center justify-between border-b border-paper/20 px-4 py-3 font-mono text-[12px] text-paper/70"><span>Drawer {d.code}</span><span>{String(i + 1).padStart(2, "0")} / 04</span></div>
                <Img src={d.img} alt="" className="aspect-[5/4] w-full object-cover opacity-90 transition-opacity group-hover:opacity-100" />
                <div className="flex flex-1 flex-col p-5">
                  <h3 className="font-display text-[28px] leading-[1.05]">{d.t}</h3>
                  <ul className="mt-4 flex-1 space-y-2 text-[16px] text-paper/80">{d.items.map((it) => <li key={it} className="flex gap-2"><span className="text-sulfur" aria-hidden>—</span>{it}</li>)}</ul>
                  <button type="button" onClick={() => toForm()} className="mt-5 inline-flex min-h-[44px] items-center gap-2 self-start font-medium text-sulfur underline-offset-4 hover:underline">Request a quote <Icon.arrow className="h-4 w-4" /></button>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* process */}
      <section className="wrap py-24">
        <SectionHead eyebrow="How it works" title="From first call to first delivery." />
        <ol className="relative grid gap-8 md:grid-cols-4">
          <span aria-hidden className="absolute left-0 right-0 top-[22px] hidden border-t-2 border-dashed border-ink/25 md:block" />
          {STEPS.map(([t, d], i) => (
            <Reveal as="li" key={t} delay={i * 0.12} className="relative">
              <span className="relative z-[1] grid h-11 w-11 place-items-center rounded-full border-2 border-ink bg-ash font-mono text-[14px]">{i + 1}</span>
              <p className="mt-5 font-mono text-[12px] uppercase tracking-[0.08em] text-moss">Step {i + 1}</p>
              <h3 className="mt-1 font-display text-[28px] leading-[1.05]">{t}</h3>
              <p className="mt-2 text-[17px] leading-[1.6] text-ink-soft">{d}</p>
            </Reveal>
          ))}
        </ol>
      </section>

      {/* compliance + private label */}
      <section className="bg-paper">
        <div className="wrap grid gap-14 py-24 lg:grid-cols-2">
          <div>
            <SectionHead eyebrow="Documents and shipping" title="Ask before you order." intro="Tell us what your importer, regulator or customer needs and we confirm what we can provide." />
            <dl className="ruled border-t border-ink/30">
              {DOCS.map(([t, d]) => (
                <div key={t} className="grid gap-1 border-b border-ink/30 py-4 sm:grid-cols-[220px_1fr]">
                  <dt className="flex items-center gap-2 font-medium"><Icon.check className="h-4 w-4 text-moss" />{t}</dt>
                  <dd className="text-ink-soft">{d}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-6 flex flex-wrap gap-3">
              <button type="button" onClick={() => toForm("Compliance documents")} className="btn-line !min-h-[44px]">Compliance documents</button>
              <button type="button" onClick={() => toForm("Sample request")} className="btn-line !min-h-[44px]">Sample request</button>
              <button type="button" onClick={() => toForm("Shipping information")} className="btn-line !min-h-[44px]">Shipping information</button>
            </div>
          </div>
          <div id="private-label" className="relative scroll-mt-28 bg-card p-6 shadow-[0_18px_40px_rgba(29,42,34,.12)] sm:p-9">
            <Img src={liveAssets.bottleLineupWholesale} alt="Hands chopping fresh herbs over calabash bowls" className="aspect-[16/10] w-full object-cover" />
            <p className="eyebrow mt-7">Private label & custom manufacturing</p>
            <h2 className="h-display mt-3 text-[clamp(34px,3.6vw,52px)]">Your formulations, our infrastructure.</h2>
            <p className="mt-4 text-[17px] leading-[1.6] text-ink-soft">Work with the Mount Kailash team in Saint Lucia to bring your own blend to market under your brand.</p>
            <ul className="mt-5 grid gap-2 sm:grid-cols-2">
              {["Custom blends", "Your own label", "Minimums agreed with you", "Samples before production"].map((t) => <li key={t} className="flex items-center gap-2 text-[16px]"><Icon.check className="h-4 w-4 text-moss" />{t}</li>)}
            </ul>
            <button type="button" onClick={() => toForm("Private label / custom formulation")} className="btn-line mt-7">Discuss custom manufacturing</button>
            <Botanical kind="fern" seed={41} className="pointer-events-none absolute -right-6 -top-10 hidden h-48 w-28 text-moss/60 sm:block" sway label="" />
          </div>
        </div>
      </section>

      {/* lead form */}
      <section id="quote-form" className="scroll-mt-24">
        <div id="pricing" className="wrap grid gap-12 py-24 lg:grid-cols-[1fr_1.4fr]">
          <div>
            <p className="eyebrow">Partnership enquiry</p>
            <h2 className="h-display mt-3 text-[clamp(40px,4.6vw,68px)]">Partner with Mount Kailash.</h2>
            <p className="mt-5 text-[18px] leading-[1.6] text-ink-soft">Wholesale & white-label access to Caribbean botanical formulations.</p>
            <p className="mt-2 font-display text-[20px] italic text-ink-soft">Custom supply solutions for clinics, apothecaries and conscious retailers.</p>
            <div className="mt-8 space-y-3 border-t border-ink/25 pt-6 text-[16px]">
              <p className="flex items-center gap-2"><Icon.mail className="h-4 w-4 text-moss" /> <a className="link-u break-all" href={`mailto:${site.serviceEmail}`}>{site.serviceEmail}</a></p>
              {site.phones.map((p) => <p key={p.tel} className="flex items-center gap-2"><Icon.phone className="h-4 w-4 text-moss" /> <a className="link-u" href={`tel:${p.tel}`}>{p.display}</a> <span className="font-mono text-[12px] text-ink-mute">{p.label}</span></p>)}
              <p className="font-mono text-[12px] leading-[1.7] text-ink-soft">{site.places.registered} · WhatsApp any time</p>
            </div>
          </div>
          <div id="coa" className="relative scroll-mt-28 border border-ink/25 bg-card p-6 sm:p-9">
            <span className="absolute -top-3 left-6 bg-ash px-2 font-mono text-[12px] uppercase tracking-[0.08em] text-ink-soft">Form W-01 · Wholesale enquiry</span>
            <LeadForm req={req} setReq={setReq} />
          </div>
        </div>
      </section>

      {/* guarantees */}
      <section className="on-dark bg-canopy-deep text-paper">
        <div className="wrap py-20">
          <p className="eyebrow text-sulfur">Our commitment</p>
          <h2 className="h-display mt-3 text-[clamp(40px,4.6vw,68px)]">A low-risk start.</h2>
          <div className="mt-10 grid gap-px bg-paper/20 md:grid-cols-3">
            {GUARANTEES.map(([t, d], i) => (
              <Reveal key={t} delay={i * 0.1} className="bg-canopy-deep p-7">
                <p className="font-mono text-[12px] text-sulfur">{String(i + 1).padStart(2, "0")}</p>
                <h3 className="mt-3 font-display text-[28px]">{t}</h3>
                <p className="mt-2 text-[17px] leading-[1.6] text-paper/90">{d}</p>
              </Reveal>
            ))}
          </div>
          <p className="mt-10 max-w-[760px] font-mono text-[12px] leading-[1.7] text-paper/85">For manufacturing and formulation use only. Not for retail consumer resale without proper labelling. Custom pricing subject to availability.</p>
        </div>
      </section>

      {/* faq */}
      <section className="wrap grid gap-10 py-24 lg:grid-cols-[1fr_1.6fr]">
        <SectionHead className="self-start" eyebrow="Questions" title="Wholesale — frequently asked." />
        <Accordion items={wholesaleFaqs} />
      </section>
    </>
  );
}
