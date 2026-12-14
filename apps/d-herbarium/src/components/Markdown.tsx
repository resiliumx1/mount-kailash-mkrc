import { Fragment, type ReactNode } from "react";
import { Link } from "react-router-dom";

/** Small, safe Markdown subset: headings, lists, quotes, rules, paragraphs, **bold**, *italic*, [links](url). */
export function inline(s: string): ReactNode[] {
  const out: ReactNode[] = [];
  const re = /(\*\*[^*]+\*\*|\*[^*\s][^*]*\*|\[[^\]]+\]\([^)]+\))/g;
  let last = 0; let m: RegExpExecArray | null; let k = 0;
  while ((m = re.exec(s))) {
    if (m.index > last) out.push(s.slice(last, m.index));
    const t = m[0];
    if (t.startsWith("**")) out.push(<strong key={k++} className="font-semibold text-ink">{t.slice(2, -2)}</strong>);
    else if (t.startsWith("*")) out.push(<em key={k++}>{t.slice(1, -1)}</em>);
    else { const [, label, href] = t.match(/\[([^\]]+)\]\(([^)]+)\)/)!; out.push(href.startsWith("/") ? <Link key={k++} to={href} className="link-u">{label}</Link> : <a key={k++} href={href} target="_blank" rel="noreferrer" className="link-u">{label}</a>); }
    last = m.index + t.length;
  }
  if (last < s.length) out.push(s.slice(last));
  return out;
}

type Block = { t: "h1" | "h2" | "h3" | "p" | "ul" | "ol" | "quote" | "hr"; lines: string[] };
export function parse(src: string): Block[] {
  const blocks: Block[] = [];
  let cur: Block | null = null;
  const push = (b: Block) => { blocks.push(b); cur = b; };
  for (const raw of src.replace(/\r/g, "").split("\n")) {
    const l = raw.trimEnd();
    if (!l.trim()) { cur = null; continue; }
    let m;
    if ((m = l.match(/^(#{1,3})\s+(.*)$/))) { push({ t: (["h1", "h2", "h3"] as const)[m[1].length - 1], lines: [m[2]] }); cur = null; continue; }
    if (/^---+$/.test(l)) { push({ t: "hr", lines: [] }); cur = null; continue; }
    if ((m = l.match(/^\s*[-*]\s+(.*)$/))) { if ((cur as Block | null)?.t === "ul") cur!.lines.push(m[1]); else push({ t: "ul", lines: [m[1]] }); continue; }
    if ((m = l.match(/^\s*\d+\.\s+(.*)$/))) { if ((cur as Block | null)?.t === "ol") cur!.lines.push(m[1]); else push({ t: "ol", lines: [m[1]] }); continue; }
    if ((m = l.match(/^>\s?(.*)$/))) { if ((cur as Block | null)?.t === "quote") cur!.lines.push(m[1]); else push({ t: "quote", lines: [m[1]] }); continue; }
    if ((cur as Block | null)?.t === "p") cur!.lines.push(l); else push({ t: "p", lines: [l] });
  }
  return blocks;
}

export function Markdown({ src, skipH1 = false }: { src: string; skipH1?: boolean }) {
  return <>{parse(src).map((b, i) => {
    switch (b.t) {
      case "h1": return skipH1 ? null : <h2 key={i}>{inline(b.lines[0])}</h2>;
      case "h2": return <h2 key={i}>{inline(b.lines[0])}</h2>;
      case "h3": return <h3 key={i}>{inline(b.lines[0])}</h3>;
      case "hr": return <hr key={i} className="my-8 border-ink/25" />;
      case "ul": return <ul key={i} className="my-3 list-disc space-y-1.5 pl-6">{b.lines.map((l, j) => <li key={j}>{inline(l)}</li>)}</ul>;
      case "ol": return <ol key={i} className="my-3 list-decimal space-y-1.5 pl-6">{b.lines.map((l, j) => <li key={j}>{inline(l)}</li>)}</ol>;
      case "quote": return <blockquote key={i} className="my-6 border-l-2 border-sulfur pl-5 font-display text-[22px] italic">{inline(b.lines.join(" "))}</blockquote>;
      default: return <p key={i}>{b.lines.map((l, j) => <Fragment key={j}>{j > 0 && <br />}{inline(l)}</Fragment>)}</p>;
    }
  })}</>;
}
