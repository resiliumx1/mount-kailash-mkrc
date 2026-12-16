import { useMemo } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { useArticles } from "@shared/lib/data";
import { media, sm } from "@shared/lib/site";
import { ArrowLink, Eyebrow, Words, fmtDate, useTitle } from "../lib/ui";
import { ILeaf } from "../lib/icons";

export default function Learn() {
  useTitle("Caribbean Herbal Medicine Articles | Mount Kailash", "Plain-language articles on Caribbean clinical wellness medicine, herbal formulations and traditional practice from Mount Kailash, Saint Lucia.");
  const articles = useArticles();
  const [params] = useSearchParams();
  const q = (params.get("q") ?? "").trim().toLowerCase();
  const list = useMemo(() => articles.filter((a) => !q || `${a.title} ${a.excerpt ?? ""}`.toLowerCase().includes(q)), [articles, q]);

  return (
    <div className="wrap max-w-[1100px] pb-24 pt-8 lg:pt-14">
      <Eyebrow>Learn</Eyebrow>
      <Words text="Notes from the mountain." className="m-0 mt-3 text-[clamp(48px,7vw,104px)] font-light leading-[0.95] tracking-[-0.03em]" />
      <p className="fade m-0 mt-6 max-w-2xl text-[20px] leading-relaxed text-body" style={{ animationDelay: ".7s" }}>Plain-language articles on Caribbean clinical wellness medicine, herbal formulations and traditional wellness practice, from the team at Mount Kailash.</p>

      {list.length ? (
        <ul className="m-0 mt-14 list-none border-t border-line p-0">
          {list.map((a) => (
            <li key={a.id} className="border-b border-line">
              <Link to={`/learn/${a.slug}`} className="row group grid gap-6 py-8 no-underline md:grid-cols-[260px_1fr]">
                {a.cover_image ? <img src={a.cover_image} alt="" loading="lazy" decoding="async" className="thumb aspect-[4/3] w-full rounded-[18px] object-cover" /> : <span className="hidden md:block" />}
                <span className="t flex flex-col gap-3">
                  <span className="text-[clamp(26px,2.6vw,36px)] font-light leading-tight">{a.title}</span>
                  {a.excerpt && <span className="text-[17px] leading-relaxed text-ash">{a.excerpt}</span>}
                  <span className="text-[15px] text-stone">{[a.author, a.published_date && fmtDate(a.published_date, { month: "long", day: "numeric", year: "numeric" })].filter(Boolean).join(" · ")}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      ) : (
        <section className="mt-14 grid items-center gap-10 overflow-hidden rounded-[32px] bg-moss p-8 sm:p-12 md:grid-cols-[1.2fr_1fr]">
          <div className="flex flex-col gap-4">
            <span className="grid h-14 w-14 place-items-center rounded-full bg-char text-ember"><ILeaf size={26} /></span>
            <h2 className="m-0 text-[clamp(30px,3vw,44px)] font-light leading-tight">{q ? `No articles matched "${q}".` : "No articles published yet. Check back soon."}</h2>
            <p className="m-0 text-[18px] leading-relaxed text-ash">The first pieces are still in the pot. Until then, the free webinars hold years of teaching from Priest Kailash.</p>
            <div className="flex flex-col gap-1">
              <ArrowLink to="/webinars">Watch the free webinars</ArrowLink>
              <ArrowLink to="/shop">Browse the remedies</ArrowLink>
            </div>
          </div>
          <div className="ph overflow-hidden rounded-[400px_400px_24px_24px]"><img src={sm(media.handsChoppingChives)} alt="Hands chopping chives on a wooden board" loading="lazy" decoding="async" className="aspect-[4/5] w-full object-cover" /></div>
        </section>
      )}
    </div>
  );
}
