import { useMemo } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { useArticles, useConditions } from "@shared/lib/data";
import { SECTION, needPalette, NEED_SHORT } from "../lib/colour";
import { useTitle, fmtDate } from "../lib/ui";
import { Icon } from "../components/Icon";
import { Reveal } from "../components/bits";

const C = SECTION.learn;

export default function Learn() {
  useTitle("Caribbean herbal medicine articles");
  const articles = useArticles();
  const { conditions } = useConditions();
  const [params, setParams] = useSearchParams();
  const q = (params.get("q") ?? "").trim();
  const list = useMemo(() => {
    const s = q.toLowerCase();
    return articles.filter((a) => !s || `${a.title} ${a.excerpt ?? ""} ${a.body ?? a.content ?? ""}`.toLowerCase().includes(s));
  }, [articles, q]);

  return (
    <>
      <section className="wash" style={{ background: C.tint }}>
        <div className="wrap flex flex-col gap-6 pb-14 pt-12 sm:pt-16">
          <span className="chip pop self-start" style={{ color: C.ink, borderColor: C.ink }}><span className="inline-block h-2 w-2 rounded-full" style={{ background: C.base }} />Learn</span>
          <h1 className="h-xl pop m-0 max-w-[900px]">The reading room.</h1>
          <p className="lede pop m-0 max-w-[640px] text-[#2c4a3a]">Plain-language articles on Caribbean clinical wellness medicine, herbal formulations and traditional wellness practice, from the team at Mount Kailash.</p>
        </div>
      </section>

      <section className="wrap py-16">
        {q && (
          <div className="mb-8 flex flex-wrap items-center gap-3">
            <span className="chip" style={{ background: C.tint, color: C.ink, borderColor: "transparent" }}>Search: “{q}”</span>
            <button type="button" className="btn btn-ghost !min-h-[44px]" onClick={() => setParams({})}>Clear search</button>
          </div>
        )}
        {list.length > 0 ? (
          <div className="grid gap-5 md:grid-cols-2">
            {list.map((a, i) => (
              <Reveal key={a.id} delay={(i % 2) * 0.05}>
                <Link to={`/learn/${a.slug}`} className="lift flex h-full flex-col overflow-hidden rounded-[26px] bg-white">
                  {a.cover_image && <img src={a.cover_image} alt="" loading="lazy" className="aspect-[16/9] w-full object-cover" />}
                  <span className="flex flex-1 flex-col gap-3 p-6">
                    <span className="text-[26px] leading-tight tracking-[-0.01em]">{a.title}</span>
                    {a.excerpt && <span className="text-moss">{a.excerpt}</span>}
                    <span className="mt-auto font-mono text-[12px] uppercase tracking-wider text-muted">{[a.author, a.published_date && fmtDate(a.published_date)].filter(Boolean).join(" · ")}</span>
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        ) : (
          <div className="grid gap-10 lg:grid-cols-[1fr_1.3fr] lg:items-start">
            <Reveal className="flex flex-col gap-5 rounded-[28px] bg-white p-8 sm:p-10">
              <span className="grid h-14 w-14 place-items-center rounded-full text-white" style={{ background: C.solid }}><Icon name="book" /></span>
              <h2 className="h-md m-0">{q ? <>No articles matched “{q}”.</> : "The first articles are still being written."}</h2>
              <p className="m-0 text-moss">Nothing has been published here yet. Until it is, the webinar library holds hours of free teaching from Priest Kailash, and every formula page carries its own field notes.</p>
              <div className="flex flex-wrap gap-3">
                <Link to="/webinars" className="btn text-white" style={{ background: SECTION.webinars.solid }}>Watch the webinars <Icon name="arrow" size={18} /></Link>
                <Link to="/the-answer" className="btn btn-line">Read about The Answer</Link>
              </div>
            </Reveal>
            <div className="flex flex-col gap-4">
              <span className="eyebrow" style={{ color: C.ink }}>Meanwhile, read the labels</span>
              <div className="grid gap-3 sm:grid-cols-2">
                {conditions.slice(0, 8).map((c, i) => {
                  const p = needPalette(c.slug);
                  return (
                    <Reveal key={c.id} delay={(i % 2) * 0.04}>
                      <Link to={`/shop?condition=${c.slug}`} className="tile flex min-h-[96px] items-center justify-between gap-3 rounded-[22px] p-5" style={{ background: p.tint }}>
                        <span className="flex flex-col">
                          <span className="text-[19px] leading-tight">{c.name.replace(/\s*&\s*/g, " and ")}</span>
                          <span className="text-[14px] text-moss">{NEED_SHORT[c.slug] ?? ""}</span>
                        </span>
                        <span className="tile-img grid h-10 w-10 shrink-0 place-items-center rounded-full text-white" style={{ background: p.solid }}><Icon name="arrow" size={16} /></span>
                      </Link>
                    </Reveal>
                  );
                })}
              </div>
            </div>
          </div>
        )}
      </section>
    </>
  );
}
