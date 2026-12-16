import { useMemo, useState } from "react";
import { useAdmin, type Webinar } from "../store";
import { Btn, DataTable, FilterInput, Notice, PageHead, Select, Toolbar, fmtDate, useParam, type Col } from "../ui";
import { Thumb } from "./Products";

const CATS: [string, string][] = [["general", "Uncategorised (was “general”)"], ["herbal", "Herbal medicine"], ["nutrition", "Nutrition"], ["detox", "Detox"], ["women", "Women’s health"], ["men", "Men’s health"]];
const catLabel = (c: string) => CATS.find(([v]) => v === c)?.[1] ?? c;

export default function Webinars() {
  const { s, patch, done } = useAdmin();
  const [cat, setCat] = useParam("category", "any");
  const [q, setQ] = useState("");
  const rows = useMemo(() => s.webinars.filter((w) => (cat === "any" || w.category === cat) && (!q || w.title.toLowerCase().includes(q.toLowerCase()))), [s.webinars, cat, q]);
  const general = s.webinars.filter((w) => w.category === "general").length;
  const cols: Col<Webinar>[] = [
    { key: "img", label: "Thumbnail", srLabel: "Thumbnail", cell: (w) => <Thumb src={w.thumbnail_url?.replace("maxresdefault", "default")} /> },
    { key: "t", label: "Title", sort: (w) => w.title, cell: (w) => <span className="block max-w-[340px] whitespace-normal text-[14px] font-medium leading-snug">{w.title}</span> },
    { key: "d", label: "Published", sort: (w) => w.published_at, cell: (w) => <span className="font-mono text-[12.5px]">{fmtDate(w.published_at)}</span> },
    { key: "c", label: "Category", sort: (w) => w.category, cell: (w) => (
      <label className="block"><span className="sr-only">Category for {w.title}</span>
        <select value={w.category} onChange={(e) => { patch("webinars", (x) => x.id === w.id, () => ({ category: e.target.value })); done(`Set webinar category to ${catLabel(e.target.value)}`); }}
          className={`min-h-[34px] rounded-tag border bg-paper px-2 text-[13.5px] ${w.category === "general" ? "border-[#9a8a12] bg-sulfur-soft/40" : "border-ink/30"}`}>
          {CATS.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
        </select>
      </label>
    ) },
    { key: "f", label: "Featured", sort: (w) => (w.is_featured ? 0 : 1), cell: (w) => (
      <label className="inline-flex min-h-[34px] items-center gap-2 text-[13.5px]"><input type="checkbox" className="h-4 w-4 accent-canopy" checked={w.is_featured} onChange={(e) => { patch("webinars", (x) => x.id === w.id, () => ({ is_featured: e.target.checked })); done(`${e.target.checked ? "Featured" : "Unfeatured"} webinar ${w.title}`); }} /><span>Featured<span className="sr-only">: {w.title}</span></span></label>
    ) },
    { key: "y", label: "YouTube", cell: (w) => <a href={`https://www.youtube.com/watch?v=${w.youtube_video_id}`} target="_blank" rel="noreferrer" className="font-mono text-[12.5px] underline underline-offset-4">{w.youtube_video_id}<span className="sr-only"> (opens YouTube)</span></a> },
  ];
  return (
    <>
      <PageHead code="No. 14" group="Bookings & Education" title="Webinars" intro={`${s.webinars.length} replays synced from the YouTube channel. Choose a real category for each one; the public page groups them by category.`}
        actions={<Btn onClick={() => done("Synced webinars from YouTube", "YouTube sync checked", "Preview only: no new videos fetched.")}>Sync from YouTube</Btn>} />
      {general > 0 && <div className="mb-4"><Notice tone="warn">{general} replays are still in “general”, which the public page shows as one long unsorted list. <button type="button" className="underline underline-offset-4" onClick={() => setCat("general")}>Show only those</button></Notice></div>}
      <Toolbar>
        <FilterInput value={q} onChange={setQ} placeholder="Title" />
        <Select label="Category" value={cat} onChange={(e) => setCat(e.target.value)} options={[["any", "All categories"], ...CATS]} className="w-[240px]" />
      </Toolbar>
      <DataTable caption="Webinar replays" rows={rows} cols={cols} rowKey={(w) => w.id} initialSort={{ key: "d", dir: -1 }} pageSize={25} />
    </>
  );
}
