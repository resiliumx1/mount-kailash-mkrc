import { useState } from "react";
import { Link } from "react-router-dom";
import { useAdmin, type ContentItem, type ATestimonial } from "../store";
import { Btn, Card, Chip, DataTable, Dialog, Input, Notice, PageHead, Select, Toggle, ViewTabs, btn, fmtDate, useDialog, useParam, type Col } from "../ui";

const SECTIONS = ["Hero and welcome", "Four main destinations", "The Answer", "Shop by need", "Retreats", "School", "Consultations", "Testimonials", "Wholesale"];

export default function Content() {
  const { s, patch, done } = useAdmin();
  const [tab] = useParam("tab", "pages");
  const versions = useDialog<ContentItem>();
  const status = useDialog<ContentItem>();
  const [sections, setSections] = useState(SECTIONS.map((n, i) => ({ n, on: i !== 8 })));
  const cols: Col<ContentItem>[] = [
    { key: "t", label: "Title", sort: (c) => c.title, cell: (c) => <span><span className="font-medium">{c.title}</span><span className="block font-mono text-[11.5px] text-ink-mute">{c.path}</span></span> },
    { key: "k", label: "Kind", sort: (c) => c.kind, cell: (c) => <span className="text-[13.5px]">{c.kind}</span> },
    { key: "s", label: "Status", sort: (c) => c.status, cell: (c) => <span><Chip tone={c.status === "Published" ? "good" : c.status === "Scheduled" ? "info" : "neutral"}>{c.status}</Chip>{c.scheduledFor && <span className="mt-1 block font-mono text-[11.5px] text-ink-soft">{fmtDate(c.scheduledFor)}</span>}</span> },
    { key: "u", label: "Updated", sort: (c) => c.updatedAt, cell: (c) => <span className="font-mono text-[12.5px]">{fmtDate(c.updatedAt)}<span className="block text-ink-mute">{c.author}</span></span> },
    { key: "a", label: "Actions", srLabel: "Actions", cell: (c) => <span className="flex flex-wrap gap-1">
      <Link to={c.path} target="_blank" className={btn("line", true)}>Preview<span className="sr-only"> {c.title} (opens a new tab)</span></Link>
      <Btn small onClick={() => status.open(c)}>Publishing</Btn>
      <Btn small kind="ghost" onClick={() => versions.open(c)}>Versions ({c.versions.length})</Btn>
    </span> },
  ];
  const tcols: Col<ATestimonial>[] = [
    { key: "q", label: "Quote", cell: (t) => <span className="block min-w-[260px] max-w-[420px] whitespace-normal text-[13.5px] leading-snug">“{t.quote.slice(0, 140)}{t.quote.length > 140 ? "…" : ""}”</span> },
    { key: "a", label: "Author", sort: (t) => t.author_name, cell: (t) => <span className="text-[13.5px]">{t.author_name}<span className="block text-ink-mute">{t.author_title}</span></span> },
    { key: "aud", label: "Audience", cell: (t) => <span className="text-[13.5px]">{t.audience === "b2b" ? "Practitioners and shops" : t.audience === "retreat" ? "Retreat guests" : "Customers"}</span> },
    { key: "p", label: "Permission on file", sort: (t) => (t.permission ? 0 : 1), cell: (t) => <label className="inline-flex min-h-[34px] items-center gap-2 text-[13.5px]"><input type="checkbox" className="h-4 w-4 accent-canopy" checked={t.permission} onChange={(e) => { patch("testimonials", (x) => x.id === t.id, () => ({ permission: e.target.checked, is_featured: e.target.checked ? x_feat(t) : false })); done(`${e.target.checked ? "Recorded" : "Removed"} permission for testimonial from ${t.author_name}`); }} /><span>{t.permission ? "Yes" : "No"}<span className="sr-only"> for {t.author_name}</span></span></label> },
    { key: "f", label: "Shown on site", sort: (t) => (t.is_featured ? 0 : 1), cell: (t) => <Btn small disabled={!t.permission} title={t.permission ? undefined : "Record permission first"} onClick={() => { patch("testimonials", (x) => x.id === t.id, (x) => ({ is_featured: !x.is_featured })); done(`${t.is_featured ? "Hid" : "Showed"} testimonial from ${t.author_name}`); }}>{t.is_featured ? "Shown · hide" : "Hidden · show"}</Btn> },
  ];
  return (
    <>
      <PageHead code="No. 16" group="Website" title="Pages and content" intro="Every page and article is a draft, scheduled or published, with its version history. Testimonials appear only with the person’s permission on file." />
      <ViewTabs name="tab" fallback="pages" label="Content sections" items={[{ v: "pages", label: "Pages and articles", count: s.content.length }, { v: "testimonials", label: "Testimonials", count: s.testimonials.length }, { v: "home", label: "Homepage sections" }]} />
      {tab === "pages" && <DataTable caption="Pages and articles" rows={s.content} cols={cols} rowKey={(c) => c.id} initialSort={{ key: "u", dir: -1 }} />}
      {tab === "testimonials" && <>
        <div className="mb-3"><Notice>{s.testimonials.filter((t) => !t.permission).length} testimonials have no permission on file and cannot be shown until it is recorded.</Notice></div>
        <DataTable caption="Testimonials" rows={s.testimonials} cols={tcols} rowKey={(t) => t.id} />
      </>}
      {tab === "home" && (
        <Card className="max-w-[640px] p-4">
          <p className="mb-3 text-[14px] text-ink-soft">Order and visibility of the homepage sections. Use the arrows to reorder.</p>
          <ol className="flex flex-col gap-1.5">
            {sections.map((x, i) => (
              <li key={x.n} className="flex items-center gap-3 rounded-tag border border-ink/20 bg-paper px-3 py-1.5">
                <span className="w-6 font-mono text-[12px] text-ink-mute">{String(i + 1).padStart(2, "0")}</span>
                <span className="flex-1"><Toggle label={x.n} checked={x.on} onChange={(b) => setSections(sections.map((y) => (y.n === x.n ? { ...y, on: b } : y)))} /></span>
                <Btn small kind="ghost" disabled={i === 0} aria-label={`Move ${x.n} up`} onClick={() => { const n = sections.slice(); [n[i - 1], n[i]] = [n[i], n[i - 1]]; setSections(n); }}>↑</Btn>
                <Btn small kind="ghost" disabled={i === sections.length - 1} aria-label={`Move ${x.n} down`} onClick={() => { const n = sections.slice(); [n[i + 1], n[i]] = [n[i], n[i + 1]]; setSections(n); }}>↓</Btn>
              </li>
            ))}
          </ol>
          <Btn kind="primary" className="mt-4" onClick={() => done("Saved homepage sections")}>Save homepage</Btn>
        </Card>
      )}
      {versions.value && (
        <Dialog title={`Versions of ${versions.value.title}`} onClose={versions.close}>
          <ol className="flex flex-col gap-2">
            {versions.value.versions.map((v, i) => (
              <li key={i} className="flex items-center gap-3 rounded-tag border border-ink/15 bg-card px-3 py-2">
                <span className="flex-1"><span className="block text-[14.5px]">{v.note}</span><span className="font-mono text-[11.5px] text-ink-mute">{fmtDate(v.at, true)} · {v.by}</span></span>
                {i === 0 ? <Chip tone="good">Current</Chip> : <Btn small onClick={() => { done(`Restored earlier version of ${versions.value!.title}`); versions.close(); }}>Restore</Btn>}
              </li>
            ))}
          </ol>
        </Dialog>
      )}
      {status.value && <Publishing c={status.value} onClose={status.close} onSave={(st, when) => {
        const c = status.value!;
        patch("content", (x) => x.id === c.id, (x) => ({ status: st, scheduledFor: st === "Scheduled" ? when : null, updatedAt: new Date().toISOString(), versions: [{ at: new Date().toISOString(), by: "You (sample owner)", note: st === "Scheduled" ? `Scheduled for ${when}` : st }, ...x.versions] }));
        done(`${st === "Scheduled" ? `Scheduled ${c.title} for ${when}` : `Set ${c.title} to ${st}`} (website)`);
      }} />}
    </>
  );
}
const x_feat = (t: ATestimonial) => t.is_featured;

function Publishing({ c, onClose, onSave }: { c: ContentItem; onClose: () => void; onSave: (s: ContentItem["status"], when: string) => void }) {
  const [st, setSt] = useState(c.status);
  const [when, setWhen] = useState(c.scheduledFor ?? "");
  return (
    <Dialog title={`Publishing: ${c.title}`} onClose={onClose} footer={<><Btn onClick={onClose}>Cancel</Btn><Btn kind="primary" disabled={st === "Scheduled" && !when} onClick={() => { onSave(st, when); onClose(); }}>Save</Btn></>}>
      <div className="flex flex-col gap-4">
        <Select label="Status" value={st} onChange={(e) => setSt(e.target.value as ContentItem["status"])} options={["Draft", "Scheduled", "Published"]} />
        {st === "Scheduled" && <Input label="Publish on" type="date" value={when} onChange={(e) => setWhen(e.target.value)} />}
      </div>
    </Dialog>
  );
}
