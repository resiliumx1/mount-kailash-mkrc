import { Link, Navigate, useParams } from "react-router-dom";
import { useArticles } from "@shared/lib/data";
import { Eyebrow, fmtDate, useTitle } from "../lib/ui";
import { IArrowLeft } from "../lib/icons";

/** Renders a published article as plain paragraphs (no markdown library). Unknown slugs go back to /learn, as on the live site. */
export default function LearnArticle() {
  const { slug } = useParams();
  const a = useArticles().find((x) => x.slug === slug);
  useTitle(a ? `${a.title} | Mount Kailash Learn`.slice(0, 70) : "Learn | Mount Kailash");
  if (!a) return <Navigate to="/learn" replace />;
  const body = (a.body ?? a.content ?? "").split(/\n{2,}/).map((s) => s.replace(/^#+\s*/, "").trim()).filter(Boolean);
  return (
    <article className="wrap max-w-[820px] pb-24 pt-8 lg:pt-14">
      <Link to="/learn" className="link-u inline-flex min-h-[44px] items-center gap-2 text-[16px]"><IArrowLeft size={18} /> Learn</Link>
      <Eyebrow className="mt-6 block">{[a.author, a.published_date && fmtDate(a.published_date)].filter(Boolean).join(" · ")}</Eyebrow>
      <h1 className="m-0 mt-3 text-[clamp(40px,5.5vw,76px)] font-light leading-[0.98] tracking-[-0.02em]">{a.title}</h1>
      {a.cover_image && <img src={a.cover_image} alt="" className="mt-10 aspect-[16/9] w-full rounded-[24px] object-cover" />}
      <div className="prose-fire mt-10">{body.map((p, i) => <p key={i}>{p}</p>)}</div>
    </article>
  );
}
