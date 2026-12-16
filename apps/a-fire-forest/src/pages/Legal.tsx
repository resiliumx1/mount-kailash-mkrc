import { Fragment, useEffect, type ReactNode } from "react";
import { Link, useLocation } from "react-router-dom";
import { delivery, returnsPolicy } from "@shared/lib/policy";
import { legal } from "../lib/legal";
import { Eyebrow, useTitle, scrollBehavior } from "../lib/ui";

/** Inline: **bold**, emails and the site domain become links. */
function inline(s: string): ReactNode[] {
  return s.split(/(\*\*[^*]+\*\*|[\w.+-]+@[\w-]+\.[\w.]+)/g).filter(Boolean).map((part, i) => {
    if (part.startsWith("**")) return <strong key={i} className="font-medium text-cream">{part.slice(2, -2)}</strong>;
    if (/^[\w.+-]+@[\w-]+\.[\w.]+$/.test(part)) return <a key={i} href={`mailto:${part}`} className="link-u">{part}</a>;
    return <Fragment key={i}>{part}</Fragment>;
  });
}

function render(md: string) {
  const blocks = md.split(/\n{2,}/);
  const toc: { id: string; t: string }[] = [];
  const nodes = blocks.map((b, i) => {
    const lines = b.split("\n");
    if (b.startsWith("# ")) return null; // page title rendered separately
    if (b.startsWith("## ")) {
      const [h, ...rest] = lines;
      const t = h.slice(3);
      // Stable anchors for the sections other pages link to (review S5 / L5).
      const id = /shipping/i.test(t) ? "shipping" : /returns/i.test(t) ? "returns" : `s-${toc.length + 1}`;
      toc.push({ id, t });
      return (
        <Fragment key={i}>
          <h2 id={id} className="mb-4 mt-14 scroll-mt-32 text-[clamp(24px,2.4vw,32px)] font-light leading-tight text-cream">{t}</h2>
          {id === "shipping" && <Summary title="Delivery options at checkout" items={[...delivery.options.map((o) => `${o.label}: ${o.price}. ${o.detail}.`), delivery.defaultNote]} />}
          {id === "returns" && <Summary title="Returns in short" items={returnsPolicy.points} />}
          {rest.length > 0 && renderLines(rest, `${i}r`)}
        </Fragment>
      );
    }
    return <Fragment key={i}>{renderLines(lines, String(i))}</Fragment>;
  });
  return { nodes, toc };
}

function Summary({ title, items }: { title: string; items: string[] }) {
  return (
    <div className="my-6 rounded-[20px] bg-moss p-5 sm:p-6">
      <p className="m-0 mb-2 text-[17px] text-cream">{title}</p>
      <ul className="m-0 flex list-disc flex-col gap-1.5 pl-5 text-[16px] marker:text-ember">{items.map((x) => <li key={x}>{inline(x)}</li>)}</ul>
    </div>
  );
}

function renderLines(lines: string[], key: string) {
  if (lines.every((l) => l.startsWith("- "))) return <ul key={key} className="my-4 flex list-disc flex-col gap-1.5 pl-6 marker:text-ember">{lines.map((l, j) => <li key={j}>{inline(l.slice(2))}</li>)}</ul>;
  const firstList = lines.findIndex((l) => l.startsWith("- "));
  if (firstList > 0) return <Fragment key={key}>{renderLines(lines.slice(0, firstList), key + "a")}{renderLines(lines.slice(firstList), key + "b")}</Fragment>;
  return <p key={key} className="my-4">{lines.map((l, j) => <Fragment key={j}>{j > 0 && <br />}{inline(l)}</Fragment>)}</p>;
}

export default function Legal({ kind }: { kind: "privacy" | "terms" }) {
  const md = legal[kind];
  const title = kind === "privacy" ? "Privacy Policy" : "Terms and Conditions";
  useTitle(`${title} | Mount Kailash Rejuvenation Centre`, kind === "privacy" ? "How Mount Kailash Rejuvenation Centre collects, uses, stores, and protects your personal information." : "The terms that apply when you use mountkailashslu.com, buy products or book services.");
  const { nodes, toc } = render(md);
  const { hash } = useLocation();
  // Links like /terms-and-conditions#shipping land on the section.
  useEffect(() => {
    if (!hash) return;
    const t = window.setTimeout(() => document.getElementById(hash.slice(1))?.scrollIntoView({ block: "start" }), 60);
    return () => window.clearTimeout(t);
  }, [hash, kind]);
  return (
    <div className="wrap pb-24 pt-8 lg:pt-14">
      <div className="grid gap-12 lg:grid-cols-[260px_1fr]">
        <aside className="hidden lg:block">
          <nav aria-label="Sections" className="sticky top-[120px] flex max-h-[calc(100vh-160px)] flex-col overflow-y-auto border-l border-line">
            {toc.map((t) => <a key={t.id} href={`#${t.id}`} onClick={(e) => { e.preventDefault(); document.getElementById(t.id)?.scrollIntoView({ behavior: scrollBehavior() }); }} className="py-1.5 pl-5 text-[14px] leading-snug text-ash no-underline hover:text-ember">{t.t}</a>)}
          </nav>
        </aside>
        <article className="max-w-[760px] text-[17px] leading-[1.75] text-body">
          <Eyebrow>{kind === "privacy" ? "Your information" : "Using this site"}</Eyebrow>
          <h1 className="m-0 mt-3 text-[clamp(44px,6vw,84px)] font-light leading-[0.95] tracking-[-0.03em] text-cream">{title}</h1>
          {nodes}
          <div className="mt-14 flex flex-wrap gap-6 border-t border-line pt-6 text-[16px]">
            <Link to={kind === "privacy" ? "/terms-and-conditions" : "/privacy-policy"} className="link-u inline-flex min-h-[44px] items-center">{kind === "privacy" ? "Terms and Conditions" : "Privacy Policy"}</Link>
            <Link to="/" className="link-u inline-flex min-h-[44px] items-center">Back to home</Link>
          </div>
        </article>
      </div>
    </div>
  );
}
