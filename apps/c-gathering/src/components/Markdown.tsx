import { Fragment, type ReactNode } from "react";
import { Link } from "react-router-dom";

/** Small Markdown subset, line based: #/##/### headings, - lists, **bold**, *italic*, [links](url), paragraphs. */
function inline(s: string): ReactNode[] {
  const out: ReactNode[] = [];
  const re = /(\*\*[^*]+\*\*|\*[^*]+\*|\[[^\]]+\]\([^)]+\))/g;
  let last = 0; let m: RegExpExecArray | null; let k = 0;
  while ((m = re.exec(s))) {
    if (m.index > last) out.push(s.slice(last, m.index));
    const t = m[0];
    if (t.startsWith("**")) out.push(<b key={k++}>{t.slice(2, -2)}</b>);
    else if (t.startsWith("*")) out.push(<i key={k++}>{t.slice(1, -1)}</i>);
    else {
      const [, label, href] = t.match(/\[([^\]]+)\]\(([^)]+)\)/)!;
      out.push(href.startsWith("/") ? <Link key={k++} to={href}>{label}</Link> : <a key={k++} href={href} target="_blank" rel="noreferrer">{label}</a>);
    }
    last = m.index + t.length;
  }
  if (last < s.length) out.push(s.slice(last));
  return out;
}
export const slugify = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

export function Markdown({ src }: { src: string }) {
  const lines = src.replace(/\r/g, "").split("\n");
  const out: ReactNode[] = [];
  let para: string[] = []; let list: string[] = []; let k = 0;
  const flush = () => {
    if (para.length) { const p = para; out.push(<p key={k++}>{p.map((l, j) => <Fragment key={j}>{j > 0 && <br />}{inline(l)}</Fragment>)}</p>); para = []; }
    if (list.length) { const l = list; out.push(<ul key={k++}>{l.map((x, j) => <li key={j}>{inline(x)}</li>)}</ul>); list = []; }
  };
  for (const raw of lines) {
    const t = raw.trim();
    if (!t) { flush(); continue; }
    const h = t.match(/^(#{1,3})\s+(.*)$/);
    if (h) { flush(); const txt = h[2]; out.push(h[1].length === 3 ? <h3 key={k++}>{inline(txt)}</h3> : <h2 key={k++} id={slugify(txt)}>{inline(txt)}</h2>); continue; }
    if (/^[-*]\s+/.test(t)) { if (para.length) { const p = para; para = []; out.push(<p key={k++}>{p.map((l, j) => <Fragment key={j}>{j > 0 && <br />}{inline(l)}</Fragment>)}</p>); } list.push(t.replace(/^[-*]\s+/, "")); continue; }
    if (list.length) flush();
    para.push(t);
  }
  flush();
  return <>{out}</>;
}
