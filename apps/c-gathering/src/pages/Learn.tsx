import { useMemo } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { useArticles, useWebinars } from "@shared/lib/data";
import { media, sm } from "@shared/lib/site";
import { I, Reveal, Words } from "../components/ui";
import { ExploreAlso } from "../components/Explore";
import { fmtLong, useTitle } from "../lib/util";

type Art = { id: string; slug: string; title: string; excerpt: string | null; author: string | null; published_date: string | null; cover_image: string | null; body_markdown?: string | null };

const TOPICS = [
  { t: "Food of 7", q: "food of 7", b: "The nutrition teaching, session by session." },
  { t: "Fertility", q: "fertility", b: "Reproductive wellness for women and men." },
  { t: "Livity", q: "livity", b: "Open forums on how to live well." },
];

export default function Learn() {
  useTitle("Caribbean Herbal Medicine Articles | Mount Kailash");
  const articles = useArticles() as unknown as Art[];
  const webinars = useWebinars();
  const [params, setParams] = useSearchParams();
  const q = params.get("q") ?? "";
  const list = useMemo(() => {
    const n = q.trim().toLowerCase();
    return articles.filter((a) => !n || `${a.title} ${a.excerpt ?? ""} ${a.body_markdown ?? ""}`.toLowerCase().includes(n));
  }, [articles, q]);

  return (
    <div className="overflow-x-clip">
      <section className="wrap grid items-end gap-10 pb-14 pt-10 lg:grid-cols-[1.2fr_1fr] lg:pt-14">
        <div className="flex flex-col gap-6">
          <span className="eyebrow">Learn · writing from the mountain</span>
          <h1 className="h-hero m-0"><Words text="Read slowly, then practise." italicFrom={2} /></h1>
          <p className="lede m-0 max-w-[560px]">Plain-language articles on Caribbean clinical wellness medicine, herbal formulations and traditional practice, from the team at Mount Kailash.</p>
          <label className="relative block max-w-[460px]">
            <span className="sr-only">Search articles</span>
            <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-mist">{I.search({ size: 16 })}</span>
            <input className="input !pl-11" type="search" placeholder="Search articles" value={q}
              onChange={(e) => { const p = new URLSearchParams(params); if (e.target.value) p.set("q", e.target.value); else p.delete("q"); setParams(p, { replace: true }); }} />
          </label>
        </div>
        <Reveal>
          <figure className="m-0">
            <img decoding="async" src={sm(media.handsChoppingChives)} alt="Hands preparing herbs at the Mount Kailash kitchen" loading="eager" className="aspect-[5/4] w-full rounded-photo bg-green-soft object-cover" />
            <figcaption className="mt-3 text-[14px] text-mist">The kitchen, where most of the teaching starts.</figcaption>
          </figure>
        </Reveal>
      </section>

      <section className="bg-cream text-green on-cream">
        <div className="wrap py-20 sm:py-24">
          {list.length > 0 ? (
            <ol className="m-0 list-none divide-y divide-green/15 border-y border-green/15 p-0">
              {list.map((a, i) => (
                <li key={a.id}>
                  <Link to={`/learn/${a.slug}`} className="group grid gap-6 py-10 sm:grid-cols-[80px_1fr_260px] sm:items-start">
                    <span className="font-serif text-[40px] leading-none text-green-leaf">{String(i + 1).padStart(2, "0")}</span>
                    <span className="flex flex-col gap-3">
                      <span className="font-serif text-[clamp(30px,3vw,44px)] leading-[1.05] group-hover:underline group-hover:decoration-1 group-hover:underline-offset-4">{a.title}</span>
                      {a.excerpt && <span className="max-w-2xl text-[17px] leading-relaxed text-ink-soft">{a.excerpt}</span>}
                      <span className="text-[14px] text-ink-mute">{[a.author, fmtLong(a.published_date)].filter(Boolean).join(" · ")}</span>
                    </span>
                    {a.cover_image ? <img decoding="async" src={a.cover_image} alt="" loading="lazy" className="aspect-[4/3] w-full rounded-photo object-cover" /> : <span />}
                  </Link>
                </li>
              ))}
            </ol>
          ) : (
            <div className="grid gap-12 lg:grid-cols-[1.1fr_1fr] lg:items-center">
              <div className="flex flex-col gap-5">
                <span className="eyebrow !text-green-leaf">{q ? "No match" : "The first pages are still being written"}</span>
                <h2 className="h-sec m-0">{q ? <>No articles matched <i>“{q}”.</i></> : <>Nothing published <i>yet.</i></>}</h2>
                <p className="m-0 max-w-lg text-[18px] leading-relaxed text-ink-soft">
                  {q ? "Try a different word, or search the video library instead: most of the teaching lives there for now." : "Articles will appear here as the team writes them. Until then, the teaching lives in the free video library: " + webinars.length + " replays you can watch today."}
                </p>
                <div className="flex flex-wrap gap-3">
                  <Link to={q ? `/webinars?q=${encodeURIComponent(q)}` : "/webinars"} className="btn btn-green">{q ? `Search the webinars for “${q}”` : "Open the video library"} {I.arrow({ size: 16 })}</Link>
                  {q && <button type="button" className="btn btn-ghost-dark" onClick={() => setParams(new URLSearchParams(), { replace: true })}>Clear search</button>}
                </div>
              </div>
              <ul className="m-0 grid list-none gap-3 p-0">
                {TOPICS.map((t) => (
                  <li key={t.t}>
                    <Link to={`/webinars?q=${encodeURIComponent(t.q)}`} className="group flex min-h-[88px] items-center justify-between gap-6 rounded-2xl bg-cream-card px-6 py-5 shadow-[0_1px_0_rgba(25,51,37,.08)] transition-colors hover:bg-white">
                      <span>
                        <span className="block font-serif text-[28px] leading-tight">{t.t}</span>
                        <span className="text-[15px] text-ink-mute">{t.b}</span>
                      </span>
                      <span className="grid h-11 w-11 flex-none place-items-center rounded-full border border-green/25 transition-transform group-hover:translate-x-1">{I.arrow({ size: 16 })}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </section>

      <ExploreAlso items={[
        { to: "/webinars", t: "Webinars", b: "The free replay library, sorted by topic." },
        { to: "/school", t: "The School", b: "A year of study with the circle." },
        { to: "/shop", t: "The apothecary", b: "The remedies the articles talk about." },
      ]} />
    </div>
  );
}
