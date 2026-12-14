import { useMemo } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { useArticles, useWebinars } from "@shared/lib/data";
import { latinPlants, useCatalogue } from "@/lib/catalog";
import { fmtDate, useTitle } from "@/lib/hooks";
import { Botanical } from "@/components/Botanical";
import { Crumbs, Icon, Img, Reveal } from "@/components/ui";

type Row = { slug: string; title: string; excerpt: string | null; author: string | null; published_date: string | null; cover_image: string | null; body_markdown?: string | null };

export default function Learn() {
  useTitle("Caribbean Herbal Medicine Articles | Mount Kailash");
  const articles = useArticles() as unknown as Row[];
  const webinars = useWebinars();
  const { products } = useCatalogue();
  const [params, setParams] = useSearchParams();
  const q = (params.get("q") ?? "").trim();
  const list = useMemo(() => {
    const s = q.toLowerCase();
    return articles.filter((a) => !s || `${a.title} ${a.excerpt ?? ""} ${a.body_markdown ?? ""}`.toLowerCase().includes(s));
  }, [articles, q]);

  // A real herb index from the catalogue's labelled plants (common + Latin names on our own product data).
  const herbs = useMemo(() => {
    const m = new Map<string, { common: string; latin: string; slug: string }>();
    products.forEach((p) => latinPlants(p).forEach((h) => { if (!m.has(h.latin)) m.set(h.latin, { ...h, slug: p.slug }); }));
    return [...m.values()].sort((a, b) => a.common.localeCompare(b.common)).slice(0, 12);
  }, [products]);

  return (
    <>
      <section className="wrap pb-10 pt-8">
        <Crumbs items={[{ to: "/", label: "Home" }, { label: "Learn" }]} />
        <div className="mt-8 grid items-end gap-10 lg:grid-cols-[1.4fr_1fr]">
          <div>
            <p className="tag-mono mb-5 text-ink-soft">Field journal · Vol. I</p>
            <h1 className="h-display text-[clamp(64px,9vw,140px)]">Learn.</h1>
            <p className="lede mt-5 max-w-[620px]">Plain-language articles on Caribbean clinical wellness medicine, herbal formulations and traditional wellness practice, from the team at Mount Kailash.</p>
          </div>
          <form role="search" onSubmit={(e) => { e.preventDefault(); const v = new FormData(e.currentTarget).get("q") as string; setParams(v ? { q: v } : {}); }} className="flex gap-2">
            <label className="relative flex-1"><span className="sr-only">Search articles</span>
              <Icon.search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-mute" />
              <input name="q" defaultValue={q} type="search" placeholder="Search the journal" className="input pl-10" />
            </label>
            <button className="btn-ink">Search</button>
          </form>
        </div>
      </section>

      <section className="wrap pb-24">
        {list.length > 0 ? (
          <ul className="border-t border-ink">
            {list.map((a, i) => (
              <Reveal as="li" key={a.slug} delay={i * 0.05} className="border-b border-ink/30">
                <Link to={`/learn/${a.slug}`} className="group grid gap-6 py-8 md:grid-cols-[120px_1fr_280px]">
                  <span className="font-mono text-[13px] text-moss">Entry {String(i + 1).padStart(2, "0")}</span>
                  <div>
                    <h2 className="font-display text-[clamp(28px,3vw,40px)] leading-[1.1] group-hover:underline">{a.title}</h2>
                    {a.excerpt && <p className="mt-3 max-w-[640px] text-[17px] leading-[1.6] text-ink-soft">{a.excerpt}</p>}
                    <p className="mt-3 font-mono text-[12px] text-ink-mute">{a.author ?? "Mount Kailash"}{a.published_date && ` · ${fmtDate(a.published_date, { month: "long", day: "numeric", year: "numeric" })}`}</p>
                  </div>
                  {a.cover_image && <Img src={a.cover_image} alt="" className="aspect-[4/3] w-full object-cover" />}
                </Link>
              </Reveal>
            ))}
          </ul>
        ) : (
          <div className="grid gap-10 lg:grid-cols-[1.3fr_1fr]">
            {/* the blank notebook */}
            <div className="ruled relative min-h-[460px] overflow-hidden border border-ink/25 bg-card px-8 pb-10 pt-12 shadow-[0_18px_40px_rgba(29,42,34,.1)] sm:px-12">
              <span aria-hidden className="absolute bottom-0 left-12 top-0 border-l border-seal/40" />
              <p className="font-mono text-[12px] uppercase tracking-[0.08em] text-ink-mute">{q ? "Search" : "Page 1"}</p>
              <p className="mt-4 font-display text-[clamp(30px,3.4vw,46px)] leading-[1.1]">{q ? <>No articles matched “{q}”.</> : "No articles published yet. Check back soon."}</p>
              <p className="mt-5 max-w-[460px] text-[17px] leading-[1.65] text-ink-soft">The journal's first pages are still blank. Until they are written, the teaching lives in the recordings and in the field notes on each remedy.</p>
              {q && <button type="button" className="btn-line mt-6" onClick={() => setParams({})}>Clear search</button>}
              <Botanical kind="vervain" seed={21} className="pointer-events-none absolute -bottom-6 right-2 h-64 w-40 text-moss/70" sway label="" />
            </div>
            <div className="flex flex-col gap-5">
              <Link to="/webinars" className="lift group block bg-canopy p-7 text-paper">
                <p className="font-mono text-[12px] text-sulfur">Sound archive</p>
                <p className="mt-3 font-display text-[34px] leading-none">{webinars.length} free recordings</p>
                <p className="mt-3 text-paper/80">Priest Kailash's webinars on fertility, nutrition, detox and herbal medicine.</p>
                <span className="mt-5 inline-flex items-center gap-2 font-medium text-sulfur group-hover:underline">Open the archive <Icon.arrow className="h-4 w-4" /></span>
              </Link>
              <Link to="/the-answer" className="lift group block border border-ink/25 bg-card p-7">
                <p className="font-mono text-[12px] text-moss">Monograph</p>
                <p className="mt-3 font-display text-[30px] leading-none">The Answer, plate by plate</p>
                <p className="mt-3 text-ink-soft">Anamu, vervain and soursop leaf, and how the tincture is made.</p>
                <span className="mt-5 inline-flex items-center gap-2 font-medium group-hover:underline">Read the monograph <Icon.arrow className="h-4 w-4" /></span>
              </Link>
              <Link to="/school" className="lift group block border border-ink/25 bg-card p-7">
                <p className="font-mono text-[12px] text-moss">Formal study</p>
                <p className="mt-3 font-display text-[30px] leading-none">Herbal Physician School</p>
                <span className="mt-5 inline-flex items-center gap-2 font-medium group-hover:underline">See the programme <Icon.arrow className="h-4 w-4" /></span>
              </Link>
            </div>
          </div>
        )}
      </section>

      {herbs.length > 0 && (
        <section className="border-t border-ink/20 bg-paper">
          <div className="wrap py-20">
            <p className="eyebrow">Herb index</p>
            <h2 className="h-display mt-3 text-[clamp(36px,4vw,60px)]">Plants in the collection.</h2>
            <ul className="mt-10 grid gap-x-10 sm:grid-cols-2 lg:grid-cols-3">
              {herbs.map((h) => (
                <li key={h.latin} className="border-b border-ink/25">
                  <Link to={`/shop/${h.slug}`} className="group flex min-h-[64px] items-baseline justify-between gap-4 py-4">
                    <span className="font-display text-[24px] group-hover:underline">{h.common}</span>
                    <span className="text-right font-display text-[17px] italic text-ink-soft">{h.latin}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}
    </>
  );
}
