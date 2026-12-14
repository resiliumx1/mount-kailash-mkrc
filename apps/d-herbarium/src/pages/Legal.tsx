import { useMemo } from "react";
import { Link } from "react-router-dom";
import { privacyMd, termsMd } from "@/content/legal";
import { useTitle } from "@/lib/hooks";
import { Markdown, parse } from "@/components/Markdown";
import { Botanical } from "@/components/Botanical";
import { Icon } from "@/components/ui";

const slug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

export default function Legal({ kind }: { kind: "privacy" | "terms" }) {
  const privacy = kind === "privacy";
  useTitle(privacy ? "Privacy Policy | Mount Kailash Rejuvenation Centre" : "Terms & Conditions | Mount Kailash Rejuvenation Centre");
  const src = privacy ? privacyMd : termsMd;
  const [title, sub] = src.split("\n");
  const body = src.split("\n").slice(2).join("\n");
  const sections = useMemo(() => parse(body).filter((b) => b.t === "h2").map((b) => b.lines[0]), [body]);
  // Split the body at each "## " heading so every section gets an anchor.
  const parts = useMemo(() => body.split(/\n(?=## )/), [body]);

  return (
    <>
      <section className="wrap pb-10 pt-8">
        <p className="tag-mono text-ink-soft">The fine print · {privacy ? "Document P-01" : "Document T-01"}</p>
        <div className="mt-6 flex flex-wrap items-end justify-between gap-8">
          <div>
            <h1 className="h-display text-[clamp(52px,7vw,108px)]">{title.replace(/^#\s*/, "")}</h1>
            <p className="mt-3 font-display text-[22px] italic text-ink-soft">{sub}</p>
          </div>
          <div className="flex flex-wrap gap-3 print:hidden">
            <Link to={privacy ? "/terms-and-conditions" : "/privacy-policy"} className="btn-line">{privacy ? "Terms & Conditions" : "Privacy Policy"}</Link>
            <button type="button" className="btn-line" onClick={() => window.print()}><Icon.print className="h-4 w-4" /> Print</button>
          </div>
        </div>
      </section>
      <div className="wrap grid gap-12 pb-24 lg:grid-cols-[260px_1fr]">
        <nav aria-label="Sections" className="sticky top-24 hidden h-max max-h-[calc(100vh-120px)] overflow-auto lg:block print:hidden">
          <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-ink-mute">Sections</p>
          <ol className="mt-3 space-y-1 border-l border-ink/25">
            {sections.map((s) => (
              <li key={s}><a href={`#${slug(s)}`} onClick={(e) => { e.preventDefault(); document.getElementById(slug(s))?.scrollIntoView({ behavior: "smooth" }); }}
                className="-ml-px block border-l-2 border-transparent py-1 pl-4 text-[14px] text-ink-soft hover:border-moss hover:text-ink">{s}</a></li>
            ))}
          </ol>
        </nav>
        <article className="relative max-w-[780px] border border-ink/20 bg-card px-6 py-10 shadow-[0_18px_40px_rgba(29,42,34,.08)] sm:px-12">
          <Botanical kind="leaf" seed={8} className="pointer-events-none absolute -right-4 -top-10 hidden h-40 w-28 text-moss/50 sm:block" />
          <div className="prose-field text-[17px] leading-[1.75] text-ink-soft [&_h2]:text-ink">
            {parts.map((p, i) => {
              const h = p.match(/^## (.*)/);
              return <div key={i} id={h ? slug(h[1]) : undefined} className="scroll-mt-24"><Markdown src={p} /></div>;
            })}
          </div>
          <Link to="/" className="mt-10 inline-flex min-h-[44px] items-center gap-2 font-mono text-[13px] hover:underline"><Icon.back className="h-4 w-4" /> Back to home</Link>
        </article>
      </div>
    </>
  );
}
