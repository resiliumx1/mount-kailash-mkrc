import { useState } from "react";
import { liveAssets, site } from "@shared/lib/site";
import { useTitle } from "@/lib/hooks";
import { Botanical } from "@/components/Botanical";
import { Icon, Img, Seal } from "@/components/ui";

const NAME = "Goddess R Itopia Archer";
const UBUNTU = "goddessitopia@theubuntumovement.com";
const US = site.phones[0];
const ROLES = [
  { area: "Community", org: "The Ubuntu Movement", role: "Founder & President", line: "“I am because we are” — the African philosophy of interconnectedness.", tone: "bg-[#E08A2E]" },
  { area: "Commerce", org: "Mount Kailash Rejuvenation Centre", role: "Managing Director", line: "Nature's answer for optimum health and well being.", tone: "bg-moss" },
  { area: "Education", org: "Mount Kailash Herbal School of Esoteric Knowledge", role: "Academic Coordinator", line: "Bridging ancient wisdom with modern herbal medicine training.", tone: "bg-sulfur" },
];

function vcard() {
  const v = ["BEGIN:VCARD", "VERSION:3.0", `FN:${NAME}`, `N:Archer;Goddess R Itopia;;;`, `ORG:${site.name}`, "TITLE:Managing Director",
    `TEL;TYPE=WORK,VOICE,PREF:${US.tel}`, `TEL;TYPE=WORK,VOICE:${site.phones[1].tel}`, `EMAIL;TYPE=INTERNET:${UBUNTU}`, `EMAIL;TYPE=INTERNET:${site.serviceEmail}`, "URL:https://mountkailashslu.com", "END:VCARD"].join("\r\n");
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([v], { type: "text/vcard" }));
  a.download = "goddess-itopia-archer.vcf"; a.click();
  window.setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}

export default function Goddess() {
  useTitle(`${NAME} · Mount Kailash`);
  const [copied, setCopied] = useState(false);
  const share = async () => {
    const url = window.location.href;
    if (navigator.share) { try { await navigator.share({ title: NAME, text: "Digital Business Card — Managing Director, Mount Kailash Rejuvenation Centre", url }); } catch { /* cancelled */ } return; }
    try { await navigator.clipboard.writeText(url); setCopied(true); window.setTimeout(() => setCopied(false), 2000); } catch { /* */ }
  };
  const actions = [
    { label: "Call", href: `tel:${US.tel}`, icon: Icon.phone },
    { label: "Email", href: `mailto:${site.serviceEmail}`, icon: Icon.mail },
    { label: "WhatsApp", href: `https://wa.me/${US.tel.replace("+", "")}`, icon: Icon.whatsapp },
  ];

  return (
    <section className="px-4 pb-20 pt-6">
      <div className="mx-auto max-w-[480px]">
        {/* the specimen label for a person */}
        <div className="relative overflow-hidden bg-card shadow-[0_24px_60px_rgba(29,42,34,.18)]">
          <div className="on-dark relative bg-canopy-deep px-6 pb-24 pt-6 text-paper">
            <div className="flex justify-between font-mono text-[11px] text-paper/85"><span>Card No. 001</span><span>Marc, Castries · Saint Lucia</span></div>
            <Botanical kind="fern" seed={66} sway className="pointer-events-none absolute -right-4 top-2 h-56 w-32 text-paper/20" />
            <Botanical kind="vervain" seed={18} sway className="pointer-events-none absolute -left-6 top-10 h-48 w-28 text-paper/15" />
          </div>
          <div className="relative -mt-20 flex flex-col items-center px-6 text-center">
            <div className="relative">
              <div className="h-40 w-40 overflow-hidden rounded-full border-[6px] border-card bg-paper shadow-lg"><Img src={liveAssets.goddessItopia} alt={NAME} eager className="h-full w-full object-cover" /></div>
              <Seal text="SOVEREIGN MATRIARCH · HEALER · " center="" size={64} className="absolute -bottom-1 -right-3" />
            </div>
            <h1 className="mt-5 font-display text-[36px] leading-[1.05]">{NAME}</h1>
            <p className="mt-2 font-mono text-[12px] uppercase tracking-[0.08em] text-moss">Sovereign Matriarch · Community Transformer · Healer</p>
          </div>
          <div className="mx-6 mt-6 grid grid-cols-4 border-y border-ink/20">
            {actions.map((a) => <a key={a.label} href={a.href} target={a.label === "WhatsApp" ? "_blank" : undefined} rel="noreferrer" className="flex min-h-[72px] flex-col items-center justify-center gap-1.5 text-[13px] hover:bg-paper"><a.icon className="h-5 w-5 text-moss" />{a.label}</a>)}
            <button type="button" onClick={share} className="flex min-h-[72px] flex-col items-center justify-center gap-1.5 text-[13px] hover:bg-paper"><Icon.external className="h-5 w-5 text-moss" />{copied ? "Copied!" : "Share"}</button>
          </div>
          <div className="space-y-4 px-6 py-7 text-[16px] leading-[1.65] text-ink-soft">
            <p>{NAME.replace(" R ", " R. ")} is a <strong className="text-ink">Sovereign Matriarch</strong> — a visionary leader devoted to community transformation, sacred feminine empowerment, and generational legacy-building.</p>
            <p>As Founder of The Ubuntu Movement, Managing Director of Mount Kailash Rejuvenation Centre, and Academic Coordinator of Mount Kailash Herbal School of Esoteric Knowledge, she architects spaces where wellness, education, culture, and economic empowerment converge.</p>
            <blockquote className="border-l-2 border-sulfur pl-4 font-display text-[21px] italic text-ink">She does not simply lead initiatives — she cultivates ecosystems.</blockquote>
          </div>
        </div>

        <h2 className="mt-12 font-mono text-[12px] uppercase tracking-[0.08em] text-ink-mute">Roles & organisations</h2>
        <ul className="mt-4 grid gap-3">
          {ROLES.map((r) => (
            <li key={r.org} className="relative overflow-hidden border border-ink/20 bg-card p-5 pl-7">
              <span className={`absolute inset-y-0 left-0 w-2 ${r.tone}`} aria-hidden />
              <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-ink-mute">{r.area}</p>
              <p className="mt-1 font-display text-[22px] leading-[1.15]">{r.org}</p>
              <p className="mt-1 text-[15px] font-medium text-moss">{r.role}</p>
              <p className="mt-2 text-[15px] text-ink-soft">{r.line}</p>
            </li>
          ))}
        </ul>

        <h2 className="mt-12 font-mono text-[12px] uppercase tracking-[0.08em] text-ink-mute">Contact</h2>
        <dl className="mt-4 divide-y divide-ink/15 border-y border-ink/20">
          {[["US / Main", US.display, `tel:${US.tel}`], ["Saint Lucia", site.phones[1].display, `tel:${site.phones[1].tel}`], ["Ubuntu Movement", UBUNTU, `mailto:${UBUNTU}`], ["Mount Kailash", site.serviceEmail, `mailto:${site.serviceEmail}`], ["Website", "mountkailashslu.com", "/"]].map(([k, v, h]) => (
            <div key={k} className="flex min-h-[56px] items-center justify-between gap-4"><dt className="font-mono text-[12px] text-ink-mute">{k}</dt><dd className="truncate text-right"><a href={h} className="link-u">{v}</a></dd></div>
          ))}
        </dl>

        <div className="mt-10 grid gap-3">
          <button type="button" onClick={vcard} className="btn-ink justify-center">Save to contacts</button>
          <div className="grid grid-cols-2 gap-3">
            <button type="button" onClick={share} className="btn-line justify-center">{copied ? "Link copied" : "Share card"}</button>
            <a href={`https://wa.me/${US.tel.replace("+", "")}`} target="_blank" rel="noreferrer" className="btn-sulfur justify-center"><Icon.whatsapp className="h-5 w-5" /> WhatsApp</a>
          </div>
        </div>
        <p className="mt-10 text-center font-mono text-[11px] text-ink-mute">The Ubuntu Movement · Mount Kailash Rejuvenation Centre</p>
      </div>
    </section>
  );
}
