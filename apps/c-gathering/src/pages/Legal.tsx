import { useMemo } from "react";
import { Link } from "react-router-dom";
import { Markdown, slugify } from "../components/Markdown";
import { I } from "../components/ui";
import { PRIVACY, TERMS } from "../lib/legal";
import { delivery, returnsPolicy } from "@shared/lib/policy";
import { site } from "@shared/lib/site";
import { useTitle } from "../lib/util";

export default function Legal({ kind }: { kind: "privacy" | "terms" }) {
  const doc = kind === "privacy" ? PRIVACY : TERMS;
  useTitle(kind === "privacy" ? "Privacy Policy | Mount Kailash Rejuvenation Centre" : "Terms and Conditions | Mount Kailash Rejuvenation Centre");
  const { intro, rest, heads, effective, forLine } = useMemo(() => {
    const lines = doc.body.split("\n");
    const forLine = lines[0];
    const eff = doc.body.match(/\*\*Effective Date:\*\*\s*(.+)/)?.[1] ?? "";
    const firstH = doc.body.indexOf("\n## ");
    const intro = doc.body.slice(0, firstH).split("\n").slice(1).join("\n").replace(/\*\*Effective Date:\*\*.*\n?/, "").trim();
    const rest = doc.body.slice(firstH).trim();
    const heads = [...rest.matchAll(/^##\s+(.+)$/gm)].map((m) => m[1]);
    return { intro, rest, heads, effective: eff, forLine };
  }, [doc]);
  const go = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });

  return (
    <div className="on-cream bg-cream text-green">
      <header className="border-b border-green/15">
        <div className="wrap grid gap-8 pb-12 pt-12 lg:grid-cols-[1.4fr_1fr] lg:items-end lg:pt-16">
          <div>
            <span className="eyebrow !text-green-leaf">The small print, kept plain</span>
            <h1 className="mt-4 mb-0 font-serif text-[clamp(56px,8vw,128px)] font-normal leading-[0.9]">{doc.title.split(" ").slice(0, -1).join(" ")} <i>{doc.title.split(" ").slice(-1)}</i></h1>
            <p className="mt-4 text-[18px] text-ink-soft">{forLine}</p>
          </div>
          <dl className="m-0 grid grid-cols-2 gap-px overflow-hidden rounded-2xl bg-green/15 text-[15px]">
            <div className="bg-cream-card p-4"><dt className="text-[12px] uppercase tracking-[0.16em] text-green-leaf">Effective</dt><dd className="m-0 mt-1 font-serif text-[22px]">{effective}</dd></div>
            <div className="bg-cream-card p-4"><dt className="text-[12px] uppercase tracking-[0.16em] text-green-leaf">Sections</dt><dd className="m-0 mt-1 font-serif text-[22px]">{heads.length}</dd></div>
            <div className="col-span-2 bg-cream-card p-4"><dt className="text-[12px] uppercase tracking-[0.16em] text-green-leaf">Also read</dt><dd className="m-0 mt-1">{kind === "privacy" ? <Link to="/terms-and-conditions" className="link-u">Terms and Conditions</Link> : <Link to="/privacy-policy" className="link-u">Privacy Policy</Link>}</dd></div>
          </dl>
        </div>
      </header>
      <div className="wrap grid gap-12 py-14 lg:grid-cols-[260px_1fr] lg:gap-16">
        <nav aria-label="Sections" className="hidden lg:sticky lg:top-[92px] lg:block lg:self-start">
          <p className="m-0 mb-3 text-[12px] uppercase tracking-[0.16em] text-green-leaf">Contents</p>
          <ol className="m-0 list-none border-l border-green/15 p-0">
            {heads.map((h) => (
              <li key={h}><button type="button" onClick={() => go(slugify(h))} className="flex min-h-[40px] w-full items-center px-4 text-left text-[15px] text-ink-soft hover:text-green">{h}</button></li>
            ))}
          </ol>
        </nav>
        <article className="prose-mk max-w-[760px] text-[18px] leading-[1.75] text-ink [&_h2]:scroll-mt-[92px]">
          <div className="mb-10 font-serif text-[clamp(24px,2.2vw,30px)] leading-[1.3] text-green"><Markdown src={intro} /></div>
          {kind === "terms" && <AtAGlance />}
          <Markdown src={rest} />
          <div className="mt-14 flex flex-wrap gap-3 border-t border-green/15 pt-8 not-prose">
            <Link to="/" className="btn btn-green ![text-decoration:none]">{I.arrowL({ size: 16 })} Back to home</Link>
            <a href={`mailto:${site.serviceEmail}`} className="btn btn-ghost-dark ![text-decoration:none]">{I.mail({ size: 16 })} {site.serviceEmail}</a>
          </div>
        </article>
      </div>
    </div>
  );
}

/** Plain-language shipping and returns, linked from the product page, cart, checkout and footer (review S5, L5). */
function AtAGlance() {
  return (
    <div className="mb-14 grid gap-6 not-prose">
      <section id="shipping" aria-labelledby="shipping-h" className="scroll-mt-[92px] rounded-[24px] bg-cream-card p-6 sm:p-8">
        <h2 id="shipping-h" className="!mt-0">Shipping and delivery</h2>
        <ul>
          {delivery.options.map((o) => <li key={o.id}><b>{o.label}: {o.price}.</b> {o.detail}.</li>)}
        </ul>
        <p className="!mb-0 text-[16px] text-ink-soft">{delivery.defaultNote}</p>
      </section>
      <section id="returns" aria-labelledby="returns-h" className="scroll-mt-[92px] rounded-[24px] bg-cream-card p-6 sm:p-8">
        <h2 id="returns-h" className="!mt-0">Returns and refunds</h2>
        <ul className="!mb-0">{returnsPolicy.points.map((x) => <li key={x}>{x}</li>)}</ul>
      </section>
    </div>
  );
}
