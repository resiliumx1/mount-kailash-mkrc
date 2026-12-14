import { Link, useParams } from "react-router-dom";
import { useArticles } from "@shared/lib/data";
import { SECTION } from "../lib/colour";
import { useTitle, fmtDate } from "../lib/ui";
import { Icon } from "../components/Icon";
import { Markdown } from "../components/Markdown";

const C = SECTION.learn;

export default function LearnArticle() {
  const { slug } = useParams();
  const a = useArticles().find((x) => x.slug === slug);
  useTitle(a ? a.title : "Article not found");
  const body = a ? ((a as { body_markdown?: string | null }).body_markdown ?? a.body ?? a.content ?? "") : "";

  if (!a) {
    return (
      <section className="wrap flex min-h-[60vh] flex-col items-start justify-center gap-6 py-20">
        <span className="chip" style={{ color: C.ink, borderColor: C.ink }}>Learn</span>
        <h1 className="h-lg m-0 max-w-[720px]">This article isn't on the shelf.</h1>
        <p className="lede m-0 max-w-[560px]">It may not be published yet, or the link has changed. The reading room lists everything that is live.</p>
        <div className="flex flex-wrap gap-3">
          <Link to="/learn" className="btn btn-deep"><Icon name="back" size={18} /> All articles</Link>
          <Link to="/webinars" className="btn btn-line">Watch the webinars</Link>
        </div>
      </section>
    );
  }
  return (
    <article>
      <header className="wash" style={{ background: C.tint }}>
        <div className="mx-auto flex max-w-[820px] flex-col gap-5 px-5 pb-12 pt-10 sm:pt-14">
          <Link to="/learn" className="inline-flex min-h-[44px] items-center gap-2 self-start text-[15px]" style={{ color: C.ink }}><Icon name="back" size={16} /> All articles</Link>
          <h1 className="h-lg m-0">{a.title}</h1>
          <p className="m-0 font-mono text-[13px] uppercase tracking-wider text-muted">{[a.author && `By ${a.author}`, a.published_date && `Published ${fmtDate(a.published_date)}`].filter(Boolean).join(" · ")}</p>
        </div>
      </header>
      <div className="mx-auto max-w-[820px] px-5 py-12">
        {a.cover_image && <img src={a.cover_image} alt="" className="mb-10 max-h-[440px] w-full rounded-[24px] object-cover" />}
        {body ? <Markdown src={body} /> : <p className="lede">{a.excerpt}</p>}
      </div>
    </article>
  );
}
