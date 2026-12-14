import { Link, useParams } from "react-router-dom";
import { useArticles } from "@shared/lib/data";
import { fmtDate, useTitle } from "@/lib/hooks";
import { Botanical } from "@/components/Botanical";
import { Crumbs, Icon, Img } from "@/components/ui";
import { Markdown } from "@/components/Markdown";

type Row = { slug: string; title: string; excerpt: string | null; author: string | null; published_date: string | null; updated_date?: string | null; cover_image: string | null; body_markdown?: string | null };

export default function LearnArticle() {
  const { slug } = useParams();
  const a = (useArticles() as unknown as Row[]).find((x) => x.slug === slug);
  useTitle(a ? `${a.title} | Mount Kailash Learn`.slice(0, 70) : "Article not found | Mount Kailash Learn", !a);

  if (!a) return (
    <section className="wrap grid min-h-[60vh] items-center gap-10 py-16 lg:grid-cols-[1.3fr_1fr]">
      <div>
        <Crumbs items={[{ to: "/learn", label: "Learn" }, { label: "Unwritten page" }]} />
        <p className="mt-10 font-mono text-[13px] text-seal">Entry not found</p>
        <h1 className="h-display mt-3 text-[clamp(44px,6vw,88px)]">This page of the journal hasn't been written.</h1>
        <p className="lede mt-5 max-w-[560px]">There is no published article at this address. The journal is still being filled; the recordings archive is open in the meantime.</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link to="/learn" className="btn-ink"><Icon.back className="h-4 w-4" /> All articles</Link>
          <Link to="/webinars" className="btn-line">Watch the webinars</Link>
        </div>
      </div>
      <Botanical kind="leaf" seed={5} className="mx-auto h-[380px] w-[260px] text-moss" sway label="" />
    </section>
  );

  const body = a.body_markdown ?? "";
  return (
    <article className="wrap max-w-[860px] pb-24 pt-8">
      <Link to="/learn" className="inline-flex min-h-[44px] items-center gap-2 font-mono text-[13px] hover:underline"><Icon.back className="h-4 w-4" /> All articles</Link>
      <h1 className="h-display mt-6 text-[clamp(40px,5vw,72px)]">{a.title}</h1>
      <p className="mt-5 font-mono text-[13px] text-ink-soft">By {a.author ?? "Mount Kailash"}
        {a.published_date && ` · Published ${fmtDate(a.published_date, { month: "long", day: "numeric", year: "numeric" })}`}
        {a.updated_date && a.updated_date !== a.published_date && ` · Updated ${fmtDate(a.updated_date, { month: "long", day: "numeric", year: "numeric" })}`}</p>
      {a.cover_image && <Img src={a.cover_image} alt="" eager className="mt-10 max-h-[440px] w-full object-cover" />}
      <div className="prose-field mt-10 text-[18px] leading-[1.75]"><Markdown src={body} /></div>
    </article>
  );
}
