import { Fragment, type ReactNode } from "react";
import { Link } from "react-router-dom";

/** Tiny markdown subset (headings, lists, bold/italic, links, paragraphs); no extra dependency. */
function inline(s: string): ReactNode[] {
  const out: ReactNode[] = [];
  const re = /(\*\*[^*]+\*\*|\*[^*]+\*|\[[^\]]+\]\([^)]+\))/g;
  let last = 0; let m: RegExpExecArray | null; let k = 0;
  while ((m = re.exec(s))) {
    if (m.index > last) out.push(s.slice(last, m.index));
    const t = m[0];
    if (t.startsWith("**")) out.push(<strong key={k++}>{t.slice(2, -2)}</strong>);
    else if (t.startsWith("*")) out.push(<em key={k++}>{t.slice(1, -1)}</em>);
    else { const [, label, href] = /\[([^\]]+)\]\(([^)]+)\)/.exec(t)!; out.push(href.startsWith("/") ? <Link key={k++} to={href}>{label}</Link> : <a key={k++} href={href} target="_blank" rel="noreferrer">{label}</a>); }
    last = m.index + t.length;
  }
  if (last < s.length) out.push(s.slice(last));
  return out;
}
export function Markdown({ src }: { src: string }) {
  const blocks = src.replace(/\r/g, "").split(/\n\s*\n/).map((b) => b.trim()).filter(Boolean);
  return (
    <div className="prose-mk">
      {blocks.map((b, i) => {
        const h = /^(#{1,4})\s+(.*)$/.exec(b);
        if (h) return h[1].length <= 2 ? <h2 key={i}>{inline(h[2])}</h2> : <h3 key={i}>{inline(h[2])}</h3>;
        const lines = b.split("\n");
        if (lines.every((l) => /^\s*[-*]\s+/.test(l))) return <ul key={i}>{lines.map((l, j) => <li key={j}>{inline(l.replace(/^\s*[-*]\s+/, ""))}</li>)}</ul>;
        if (lines.every((l) => /^\s*\d+\.\s+/.test(l))) return <ol key={i}>{lines.map((l, j) => <li key={j}>{inline(l.replace(/^\s*\d+\.\s+/, ""))}</li>)}</ol>;
        if (b.startsWith(">")) return <blockquote key={i}>{inline(b.replace(/^>\s?/gm, ""))}</blockquote>;
        return <p key={i}>{lines.map((l, j) => <Fragment key={j}>{j > 0 && <br />}{inline(l)}</Fragment>)}</p>;
      })}
    </div>
  );
}

