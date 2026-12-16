import { Link, useParams } from "react-router-dom";
import { useArticles } from "@shared/lib/data";
import { media, sm } from "@shared/lib/site";
import { I } from "../components/ui";
import { Markdown } from "../components/Markdown";
import { fmtLong, useTitle } from "../lib/util";

type Art = { id: string; slug: string; title: string; excerpt: string | null; author: string | null; published_date: string | null; updated_date?: string | null; cover_image: string | null; body_markdown?: string | null; body?: string | null; content?: string | null };

export default function LearnArticle() {
  const { slug } = useParams();
  const a = (useArticles() as unknown as Art[]).find((x) => x.slug === slug);
  useTitle(a ? `${a.title} | Mount Kailash Learn`.slice(0, 70) : "Article not found | Mount Kailash Learn");

  if (!a) {
    return (
      <section className="wrap grid min-h-[70vh] items-center gap-12 py-16 lg:grid-cols-[1.2fr_1fr]">
        <div className="flex flex-col gap-6">
          <Link to="/learn" className="link-u inline-flex w-fit items-center gap-2 text-[15px]">{I.arrowL({ size: 14 })} All articles</Link>
          <span className="eyebrow">Not on the shelf</span>
          <h1 className="h-hero m-0">This page <i className="text-gold">isn't written yet.</i></h1>
          <p className="lede m-0 max-w-[520px]">There's no published article at this address. It may still be a draft, or the link may be old.</p>
          <div className="flex flex-wrap gap-3">
            <Link to="/learn" className="btn btn-gold">Back to Learn {I.arrow({ size: 16 })}</Link>
            <Link to="/webinars" className="btn btn-ghost">Watch the free webinars</Link>
          </div>
        </div>
        <img decoding="async" src={sm(media.healerRootCalabash)} alt="A healer holding a root over a calabash" loading="eager" className="aspect-[4/5] w-full rounded-photo bg-green-soft object-cover" />
      </section>
    );
  }

  const body = a.body_markdown ?? a.body ?? a.content ?? "";
  const updated = a.updated_date && a.published_date && a.updated_date.slice(0, 10) !== a.published_date.slice(0, 10) ? a.updated_date : null;
  return (
    <article>
      <header className="wrap max-w-[900px] pb-10 pt-10 sm:pt-14">
        <nav aria-label="Breadcrumb" className="mb-8 text-[14px] text-mist"><Link to="/learn" className="link-u">Learn</Link> <span aria-hidden>›</span> <span>{a.title}</span></nav>
        <h1 className="m-0 font-serif text-[clamp(44px,6vw,88px)] font-normal leading-[0.98]">{a.title}</h1>
        {a.excerpt && <p className="lede mt-6">{a.excerpt}</p>}
        <p className="mt-6 text-[15px] text-mist">{[a.author && `By ${a.author}`, a.published_date && `Published ${fmtLong(a.published_date)}`, updated && `Updated ${fmtLong(updated)}`].filter(Boolean).join(" · ")}</p>
      </header>
      {a.cover_image && <div className="wrap max-w-[1100px]"><img decoding="async" src={a.cover_image} alt="" loading="eager" className="max-h-[520px] w-full rounded-photo object-cover" /></div>}
      <div className="bg-cream text-green on-cream mt-12">
        <div className="prose-mk wrap max-w-[760px] py-16 text-[19px] leading-[1.75] text-ink sm:py-20"><Markdown src={body} /></div>
      </div>
      <div className="wrap flex flex-wrap items-center justify-between gap-4 py-14">
        <Link to="/learn" className="btn btn-ghost">{I.arrowL({ size: 16 })} All articles</Link>
        <Link to="/consultations" className="btn btn-gold">Talk it through in a consultation {I.arrow({ size: 16 })}</Link>
      </div>
    </article>
  );
}
