import { Link } from "react-router-dom";
import { LEGAL } from "../lib/legal";
import { SECTION, palette } from "../lib/colour";
import { useTitle } from "../lib/ui";
import { Icon } from "../components/Icon";
import { Jump } from "../components/bits";
import { Markdown } from "../components/Markdown";
import { delivery, returnsPolicy } from "@shared/lib/policy";

/** Stable anchors for the sections other pages link to (/terms-and-conditions#shipping and #returns). */
const anchor = (kind: string, n: number | string, title: string) =>
  kind === "terms" && /shipping/i.test(title) ? "shipping" : kind === "terms" && /return/i.test(title) ? "returns" : `s-${n}`;

const RAINBOW = ["#2F7D3A", "#0F7F93", "#6A4BA8", "#C8571B", "#B83A6F", "#3567B5", "#A87A0C", "#C0392B"].map((c) => palette(c));

export default function Legal({ kind }: { kind: "privacy" | "terms" }) {
  const doc = LEGAL[kind];
  const title = kind === "privacy" ? "Privacy Policy" : "Terms and Conditions";
  useTitle(title);
  const C = SECTION.account;
  return (
    <>
      <section className="wash" style={{ background: C.tint }}>
        <div className="wrap flex flex-col gap-4 pb-10 pt-10 sm:pt-14">
          <span className="chip self-start" style={{ color: C.ink, borderColor: C.ink }}><Icon name="lock" size={14} />Legal</span>
          <h1 className="h-xl m-0">{title}</h1>
          <div className="flex flex-wrap gap-3">
            <button type="button" onClick={() => window.print()} className="btn btn-line no-print"><Icon name="print" size={16} /> Print</button>
            <Link to={kind === "privacy" ? "/terms-and-conditions" : "/privacy-policy"} className="btn btn-ghost no-print">{kind === "privacy" ? "Terms and Conditions" : "Privacy Policy"} <Icon name="arrow" size={16} /></Link>
          </div>
        </div>
      </section>
      <div className="wrap grid gap-10 py-14 lg:grid-cols-[280px_1fr]">
        <nav aria-label="Sections" className="no-print hidden lg:block">
          <ol className="sticky top-28 m-0 flex list-none flex-col gap-0.5 p-0">
            {doc.sections.map((s, i) => {
              const c = RAINBOW[i % RAINBOW.length];
              return (
                <li key={s.n}>
                  <Jump to={anchor(kind, s.n, s.title)} className="flex min-h-[40px] w-full items-center gap-3 rounded-[12px] px-3 text-left text-[15px] hover:bg-cream">
                    <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full font-mono text-[11px] text-white" style={{ background: c.solid }}>{s.n}</span>{s.title}
                  </Jump>
                </li>
              );
            })}
          </ol>
        </nav>
        <article className="max-w-[760px] text-[17px] leading-relaxed">
          <div className="mb-10 rounded-[22px] bg-white p-6" style={{ boxShadow: "inset 0 0 0 1px #e6e0d8" }}><Markdown src={doc.intro} /></div>
          {doc.sections.map((s, i) => {
            const c = RAINBOW[i % RAINBOW.length];
            return (
              <section key={s.n} id={anchor(kind, s.n, s.title)} className="mb-10 scroll-mt-28">
                <h2 className="mb-4 flex items-center gap-3 text-[26px] font-normal leading-tight tracking-[-0.01em]">
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full font-mono text-[14px] text-white" style={{ background: c.solid }}>{s.n}</span>{s.title}
                </h2>
                <div className="border-l-[3px] pl-5" style={{ borderColor: c.base }}>
                  {anchor(kind, s.n, s.title) === "shipping" && (
                    <div className="mb-5 rounded-[18px] bg-white p-5" style={{ boxShadow: "inset 0 0 0 1px #e6e0d8" }}>
                      <p className="m-0 mb-3 font-medium">Delivery options and costs</p>
                      <ul className="m-0 flex list-none flex-col gap-2 p-0 text-[16px]">
                        {delivery.options.map((o) => <li key={o.id}><b className="font-medium">{o.label}: {o.price}.</b> {o.detail}</li>)}
                      </ul>
                      <p className="m-0 mt-3 text-[15px] text-moss">{delivery.defaultNote}</p>
                    </div>
                  )}
                  {anchor(kind, s.n, s.title) === "returns" && (
                    <ul className="mb-5 mt-0 flex list-disc flex-col gap-1.5 rounded-[18px] bg-white p-5 pl-9 text-[16px]" style={{ boxShadow: "inset 0 0 0 1px #e6e0d8" }}>
                      {returnsPolicy.points.map((x) => <li key={x}>{x}</li>)}
                    </ul>
                  )}
                  <Markdown src={s.md} />
                </div>
              </section>
            );
          })}
          <Link to="/" className="btn btn-line no-print"><Icon name="back" size={16} /> Back to home</Link>
        </article>
      </div>
    </>
  );
}
