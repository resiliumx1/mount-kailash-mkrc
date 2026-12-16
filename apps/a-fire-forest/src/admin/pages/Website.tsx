import { useState } from "react";
import { Link } from "react-router-dom";
import { TODAY, productById, type AdminReview } from "@shared/admin/sample";
import { liveAssets, media } from "@shared/lib/site";
import reviewsSnap from "@shared/data/reviews.json";
import { audienceLabel } from "../data";
import { useAdmin, type Article, type Settings as TSettings } from "../store";
import {
  Button, Card, Check, Confirm, Dialog, Empty, Filter, Input, Note, Page, Select, Status, Tabs, Td, Th, TableWrap, Textarea, Toggle,
  fmtDate, plural, useQ,
} from "../ui";
import { IStar } from "../../lib/icons";

/* ================= Pages and content ================= */
export function Content() {
  const { s, set } = useAdmin();
  const [tab, setTab] = useQ("tab", "pages");
  const [hist, setHist] = useState<Article | null>(null);
  const [neu, setNeu] = useState(false);
  const [draft, setDraft] = useState({ title: "", status: "Draft" as Article["status"], when: "" });
  const [sections, setSections] = useState(s.sections);
  const dirty = JSON.stringify(sections) !== JSON.stringify(s.sections);
  const move = (i: number, d: number) => setSections((xs) => { const n = [...xs]; [n[i], n[i + d]] = [n[i + d], n[i]]; return n; });
  const ContentTable = ({ items, kind }: { items: Article[]; kind: "pages" | "articles" }) => (
    <TableWrap caption={kind === "pages" ? "Website pages" : "Articles"} empty={items.length === 0 && <Empty>Nothing here yet.</Empty>}>
      <thead><tr><Th>Title</Th><Th>Address</Th><Th>Status</Th><Th>Last change</Th><Th>Versions</Th><Th><span className="sr-only">Actions</span></Th></tr></thead>
      <tbody>{items.map((a) => (
        <tr key={a.id} className="hover:bg-hover">
          <Td className="min-w-[180px]">{a.title}</Td>
          <Td className="whitespace-nowrap text-ash">{kind === "pages" ? a.slug : `/learn/${a.slug}`}</Td>
          <Td><Status tone={a.status === "Published" ? "good" : a.status === "Scheduled" ? "info" : "neutral"}>{a.status}{a.status === "Scheduled" && a.when ? ` for ${fmtDate(a.when)}` : ""}</Status></Td>
          <Td className="whitespace-nowrap text-ash">{fmtDate(a.updated)}</Td>
          <Td><button type="button" className="link-u text-[14px]" onClick={() => setHist(a)}>{plural(a.versions.length, "version")}</button></Td>
          <Td className="whitespace-nowrap"><Button sm to={kind === "pages" ? a.slug : `/learn/${a.slug}`} target="_blank">Preview</Button>
            {kind === "articles" && a.status !== "Published" && <> <Button sm onClick={() => set("articles", (xs) => xs.map((x) => (x.id === a.id ? { ...x, status: "Published", updated: new Date().toISOString(), versions: [{ at: new Date().toISOString(), by: "You (preview)", note: "Published" }, ...x.versions] } : x)), `Published article “${a.title}”`)}>Publish</Button></>}
          </Td>
        </tr>
      ))}</tbody>
    </TableWrap>
  );
  return (
    <Page title="Pages and content" sub="Every page and article shows whether it is a draft, scheduled or live, with its version history."
      actions={tab === "articles" ? <Button v="primary" onClick={() => { setDraft({ title: "", status: "Draft", when: "" }); setNeu(true); }}>New article</Button> : undefined}>
      <Tabs label="Content types" value={tab} onChange={setTab} items={[{ id: "pages", label: "Pages", count: s.pages.length }, { id: "articles", label: "Articles", count: s.articles.length }, { id: "testimonials", label: "Testimonials", count: s.testimonials.length }, { id: "homepage", label: "Homepage sections" }]} />
      {tab === "pages" && <ContentTable items={s.pages} kind="pages" />}
      {tab === "articles" && <ContentTable items={s.articles} kind="articles" />}
      {tab === "testimonials" && <>
        <Note>A testimonial shows on the website only when it is switched on and the person's written permission is on file.</Note>
        <TableWrap caption="Testimonials">
          <thead><tr><Th>Person</Th><Th>Quote</Th><Th>Group</Th><Th>Permission on file</Th><Th>Show on website</Th></tr></thead>
          <tbody>{s.testimonials.map((t) => (
            <tr key={t.id} className="hover:bg-hover">
              <Td className="min-w-[160px]">{t.author_name}<span className="block text-[12.5px] text-stone">{t.author_title}</span></Td>
              <Td className="min-w-[260px] text-[13px] text-ash">“{t.quote.length > 140 ? t.quote.slice(0, 140) + "…" : t.quote}”</Td>
              <Td className="whitespace-nowrap text-ash">{audienceLabel[t.audience ?? ""] ?? "Other"}</Td>
              <Td><Check label={`Permission on file for ${t.author_name}`} hideLabel checked={t.permission} onChange={(v) => set("testimonials", (xs) => xs.map((x) => (x.id === t.id ? { ...x, permission: v } : x)), `${v ? "Recorded" : "Removed"} permission for testimonial from ${t.author_name}`)} /></Td>
              <Td>{t.permission ? <Toggle label={<span className="sr-only">Show {t.author_name}</span>} checked={t.visible} onChange={(v) => set("testimonials", (xs) => xs.map((x) => (x.id === t.id ? { ...x, visible: v } : x)), `${v ? "Showed" : "Hid"} testimonial from ${t.author_name}`)} /> : <Status tone="warn">Hidden until permission</Status>}</Td>
            </tr>
          ))}</tbody>
        </TableWrap>
      </>}
      {tab === "homepage" && (
        <Card title="Homepage sections, top to bottom" actions={<Button v="primary" disabled={!dirty} onClick={() => set("sections", () => sections, "Updated homepage sections")}>{dirty ? "Save order and visibility" : "Saved"}</Button>}>
          <ol className="m-0 flex list-none flex-col gap-2 p-0">
            {sections.map((x, i) => (
              <li key={x.id} className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-line bg-night2 px-3 py-2.5">
                <span className="flex items-center gap-3 text-[14px]"><span className="w-5 text-right text-stone">{i + 1}</span>{x.label}</span>
                <span className="flex items-center gap-2">
                  <Toggle label={<span className="text-[13px] text-ash">Shown</span>} checked={x.visible} onChange={(v) => setSections((xs) => xs.map((y) => (y.id === x.id ? { ...y, visible: v } : y)))} />
                  <Button sm disabled={i === 0} onClick={() => move(i, -1)} ariaLabel={`Move ${x.label} up`}>↑</Button>
                  <Button sm disabled={i === sections.length - 1} onClick={() => move(i, 1)} ariaLabel={`Move ${x.label} down`}>↓</Button>
                </span>
              </li>
            ))}
          </ol>
          <p className="m-0 mt-3 text-[13px] text-stone">One save for the whole list. Reordering here does not change the shop's product order.</p>
        </Card>
      )}
      <Dialog open={!!hist} onClose={() => setHist(null)} title={`Version history: ${hist?.title ?? ""}`}>
        <ul className="m-0 flex list-none flex-col gap-2 p-0">{hist?.versions.map((v, i) => (
          <li key={i} className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-line px-3 py-2.5 text-[14px]">
            <span><span className="block">{v.note}</span><span className="block text-[12.5px] text-stone">{fmtDate(v.at)} · {v.by}</span></span>
            {i === 0 ? <Status tone="good">Current</Status> : <Button sm onClick={() => { set(s.pages.some((p) => p.id === hist.id) ? "pages" : "articles", (xs) => xs.map((x) => (x.id === hist.id ? { ...x, updated: new Date().toISOString(), versions: [{ at: new Date().toISOString(), by: "You (preview)", note: `Restored version from ${fmtDate(v.at)}` }, ...x.versions] } : x)), `Restored “${hist.title}” to the version from ${fmtDate(v.at)}`); setHist(null); }}>Restore</Button>}
          </li>
        ))}</ul>
      </Dialog>
      <Dialog open={neu} onClose={() => setNeu(false)} title="New article"
        footer={<><Button onClick={() => setNeu(false)}>Cancel</Button><Button v="primary" disabled={!draft.title.trim() || (draft.status === "Scheduled" && !draft.when)} onClick={() => {
          const now = new Date().toISOString();
          set("articles", (xs) => [{ id: `art_${Date.now()}`, title: draft.title, slug: draft.title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, ""), status: draft.status, when: draft.when || null, updated: now, author: "You (preview)", versions: [{ at: now, by: "You (preview)", note: "First version" }] }, ...xs], `Created article “${draft.title}”`);
          setNeu(false);
        }}>Create</Button></>}>
        <div className="flex flex-col gap-4">
          <Input label="Title" value={draft.title} onChange={(e) => setDraft({ ...draft, title: e.target.value })} hint={draft.title ? `Address: /learn/${draft.title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")}` : "The web address is made from the title."} />
          <Select label="Status" value={draft.status} onChange={(v) => setDraft({ ...draft, status: v as Article["status"] })} options={["Draft", "Scheduled", "Published"]} />
          {draft.status === "Scheduled" && <Input label="Publish on" type="date" value={draft.when} min={TODAY.toISOString().slice(0, 10)} onChange={(e) => setDraft({ ...draft, when: e.target.value })} />}
        </div>
      </Dialog>
    </Page>
  );
}

/* ================= Media library ================= */
const OWN_USE: Record<string, string> = {
  chefFoldingPatties: "Retreats, food", healerRootCalabash: "Shop header, Home", gardenTourWide: "Home opening photo, Retreats", gardenTourAlt: "Wholesale",
  coconutMilkWoodfire: "Sea moss pages", skilletWoodfire: "Story", handsChoppingChives: "Wholesale, bulk", symposiumTentStage: "Webinars", logoCream: "Header, staff area", logoGreen: "Invoices, emails",
};
export function Media() {
  const { s, set } = useAdmin();
  const [src, setSrc] = useQ("source", "all");
  const [missing, setMissing] = useState(false);
  const [dims, setDims] = useState<Record<string, string>>({});
  const items = [
    ...Object.entries(media).map(([k, url]) => ({ url, source: "Our photos", used: OWN_USE[k] ?? "Not used yet", name: k })),
    ...[...new Set(Object.entries(liveAssets).filter(([, u]) => u.startsWith("http")).map(([, u]) => u))].map((url) => ({ url, source: "Current site", used: Object.entries(liveAssets).filter(([, u]) => u === url).map(([k]) => k).join(", "), name: url.split("/").pop() ?? url })),
    ...s.products.filter((p) => p.images[0]).map((p) => ({ url: p.images[0], source: "Product images", used: `Product: ${p.name}`, name: p.product.slug })),
  ];
  const alt = (u: string) => s.alts[u] ?? (s.products.find((p) => p.images[0] === u)?.alt ?? "");
  const rows = items.filter((i) => (src === "all" || i.source === src) && (!missing || !alt(i.url)));
  return (
    <Page title="Media library" sub={`${plural(items.length, "image")} from every part of the site in one place, with size, where each is used, and alt text.`}>
      <div className="flex flex-wrap items-end gap-3">
        <Tabs label="Image source" value={src} onChange={setSrc} items={["all", "Our photos", "Current site", "Product images"].map((x) => ({ id: x, label: x === "all" ? "All" : x, count: x === "all" ? items.length : items.filter((i) => i.source === x).length }))} />
        <Toggle label="Only missing alt text" checked={missing} onChange={setMissing} />
      </div>
      {rows.length === 0 && <Empty>Every image here has alt text.</Empty>}
      <ul className="m-0 grid list-none grid-cols-1 gap-3 p-0 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4">
        {rows.map((i) => (
          <li key={i.url + i.source} className="flex min-w-0 flex-col gap-2 rounded-2xl border border-line bg-moss p-2.5">
            <img src={i.url} alt={alt(i.url)} loading="lazy" decoding="async" onLoad={(e) => { const t = e.currentTarget; setDims((d) => ({ ...d, [i.url]: `${t.naturalWidth} × ${t.naturalHeight}` })); }}
              className={`aspect-[4/3] w-full rounded-xl object-cover ${i.url.endsWith(".svg") ? "bg-night object-contain p-6" : "bg-[#e9e1d6]"}`} />
            <p className="m-0 truncate text-[13.5px]" title={i.name}>{i.name}</p>
            <p className="m-0 text-[12.5px] text-ash">{i.source} · {dims[i.url] ?? "size loading"}</p>
            <p className="m-0 text-[12.5px] text-stone">Used on: {i.used}</p>
            <AltField key={i.url} value={alt(i.url)} onSave={(v) => set("alts", (a) => ({ ...a, [i.url]: v }), `Updated alt text for ${i.name}`)} />
          </li>
        ))}
      </ul>
    </Page>
  );
}
function AltField({ value, onSave }: { value: string; onSave: (v: string) => void }) {
  const [v, setV] = useState(value);
  return (
    <div className="flex items-end gap-2">
      <Input label="Alt text" className="flex-1" value={v} onChange={(e) => setV(e.target.value)} placeholder="Describe the image" />
      <Button sm disabled={v === value} onClick={() => onSave(v)}>Save</Button>
    </div>
  );
}

/* ================= Reviews ================= */
export function Reviews() {
  const { s, set } = useAdmin();
  const [tab, setTab] = useQ("status", "pending");
  const [q, setQ] = useState("");
  const [act, setAct] = useState<{ r: AdminReview; to: "approved" | "rejected" } | null>(null);
  const rows = s.reviews.filter((r) => (tab === "all" || r.status === tab) && (!q || `${r.title ?? ""} ${r.content ?? ""} ${r.author ?? ""} ${productById(r.productId)?.name ?? ""}`.toLowerCase().includes(q.toLowerCase())));
  const pname = (id: string) => productById(id)?.name ?? "Unknown product";
  const perProduct = Object.entries(s.reviews.filter((r) => r.status === "approved").reduce<Record<string, number>>((m, r) => { m[r.productId] = (m[r.productId] ?? 0) + 1; return m; }, {})).sort((a, b) => b[1] - a[1]);
  const live = (reviewsSnap as { product_id: string }[]).length;
  return (
    <Page title="Reviews" sub="Nothing appears in the shop until it is approved here. Flagged reviews need a closer look.">
      <Tabs label="Review status" value={tab} onChange={setTab} items={["pending", "approved", "rejected", "all"].map((x) => ({ id: x, label: x[0].toUpperCase() + x.slice(1), count: x === "all" ? s.reviews.length : s.reviews.filter((r) => r.status === x).length }))} />
      <Filter value={q} onChange={setQ} placeholder="Product, author or words" />
      <TableWrap caption="Reviews" empty={rows.length === 0 && <Empty>No reviews in this view.</Empty>}>
        <thead><tr><Th>Product</Th><Th>Rating</Th><Th>Review</Th><Th>Author</Th><Th>Date</Th><Th>Flags</Th><Th>Status</Th><Th><span className="sr-only">Actions</span></Th></tr></thead>
        <tbody>{rows.slice(0, 60).map((r) => (
          <tr key={r.id} className="hover:bg-hover">
            <Td className="min-w-[150px]">{pname(r.productId)}</Td>
            <Td><span className="inline-flex" aria-label={`${r.rating} out of 5`}>{[1, 2, 3, 4, 5].map((i) => <IStar key={i} filled={i <= r.rating} size={13} />)}</span></Td>
            <Td className="min-w-[260px] text-[13.5px]"><span className="block text-cream">{r.title}</span><span className="block text-ash">{(r.content ?? "").slice(0, 160)}{(r.content ?? "").length > 160 ? "…" : ""}</span></Td>
            <Td className="whitespace-nowrap text-ash">{r.author ?? "Anonymous"}</Td>
            <Td className="whitespace-nowrap text-ash">{fmtDate(r.at)}</Td>
            <Td>{r.flag ? <Status tone="bad">{r.flag}</Status> : <span className="text-stone">—</span>}</Td>
            <Td><Status>{r.status[0].toUpperCase() + r.status.slice(1)}</Status></Td>
            <Td className="whitespace-nowrap">
              {r.status !== "approved" && <Button sm onClick={() => setAct({ r, to: "approved" })}>Approve</Button>}{" "}
              {r.status !== "rejected" && <Button sm v="danger" onClick={() => setAct({ r, to: "rejected" })}>Reject</Button>}
            </Td>
          </tr>
        ))}</tbody>
      </TableWrap>
      {rows.length > 60 && <p className="m-0 text-[13px] text-ash">Showing the first 60 of {rows.length}. Use the filter to narrow down.</p>}
      <Card title="Published reviews per product">
        <p className="m-0 mb-3 text-[14px] text-body">The shop reads this same approved list, so the counts below are exactly what customers see. Approved now: {s.reviews.filter((r) => r.status === "approved").length}; on the live storefront snapshot: {live}{s.reviews.filter((r) => r.status === "approved").length === live ? " (they match)" : " (the difference is your moderation in this preview)"}.</p>
        <TableWrap caption="Approved reviews per product">
          <thead><tr><Th>Product</Th><Th right>Shown in shop</Th></tr></thead>
          <tbody>{perProduct.slice(0, 12).map(([id, n]) => <tr key={id}><Td>{pname(id)}</Td><Td right>{n}</Td></tr>)}</tbody>
        </TableWrap>
      </Card>
      <Confirm open={!!act} danger={act?.to === "rejected"} onClose={() => setAct(null)} title={act?.to === "approved" ? "Approve this review?" : "Reject this review?"} confirmLabel={act?.to === "approved" ? "Approve and publish" : "Reject review"}
        onConfirm={() => set("reviews", (xs) => xs.map((x) => (x.id === act!.r.id ? { ...x, status: act!.to } : x)), `${act!.to === "approved" ? "Approved" : "Rejected"} review “${act!.r.title ?? "untitled"}” on ${pname(act!.r.productId)}`)}>
        <p className="m-0">“{act?.r.title ?? "Untitled"}” by {act?.r.author ?? "Anonymous"} on <strong className="text-cream">{act && pname(act.r.productId)}</strong>.</p>
        {act?.r.flag === "Health claim" && act.to === "approved" && <Note tone="warn">This review makes a health claim. Only approve after editing the claim out with the customer's agreement.</Note>}
        <p className="m-0">{act?.to === "approved" ? "It will show in the shop straight away." : "It will not be shown. It is kept in the Rejected tab, not deleted."}</p>
      </Confirm>
    </Page>
  );
}

/* ================= Shipping and settings ================= */
export function Settings() {
  const { s, set } = useAdmin();
  const [d, setD] = useState<TSettings>(s.settings);
  const dirty = JSON.stringify(d) !== JSON.stringify(s.settings);
  const F = <K extends keyof TSettings>(k: K, v: TSettings[K]) => setD({ ...d, [k]: v });
  return (
    <Page title="Shipping and settings" sub="One page, one save button."
      actions={<><Button disabled={!dirty} onClick={() => setD(s.settings)}>Discard changes</Button><Button v="primary" disabled={!dirty} onClick={() => set("settings", () => d, "Updated shipping and settings")}>{dirty ? "Save all changes" : "All saved"}</Button></>}>
      <Card title="Contact details">
        <div className="grid gap-4 md:grid-cols-2">
          <Input label="Shared team inbox" type="email" value={d.inbox} onChange={(e) => F("inbox", e.target.value)} hint="Shown on the site and used as the reply-to address. Use a shared inbox, not a personal one." />
          <Input label="Phone" value={d.phone} onChange={(e) => F("phone", e.target.value)} />
          <Input label="WhatsApp number" value={d.whatsapp} onChange={(e) => F("whatsapp", e.target.value)} />
          <Input label="WhatsApp answered by" value={d.whatsappName} onChange={(e) => F("whatsappName", e.target.value)} />
        </div>
      </Card>
      <Card title="Delivery options at checkout">
        <div className="grid gap-4 md:grid-cols-3">
          <Input label="Pickup in Saint Lucia" value="Free" readOnly hint={d.pickupNote} />
          <Input label="Local delivery, EC$" type="number" step="0.01" value={d.localXcd} onChange={(e) => F("localXcd", Number(e.target.value))} hint={`About US$${(d.localXcd / 2.7).toFixed(2)}`} />
          <Input label="International, US$ flat" type="number" step="0.01" value={d.intlUsd} onChange={(e) => F("intlUsd", Number(e.target.value))} />
        </div>
        <p className="m-0 mt-3 text-[13px] text-stone">These are what checkout charges today. The zone and region tables below are kept for when rate-by-zone is switched on.</p>
      </Card>
      <Card title="Local delivery zones (Saint Lucia)" pad={false}>
        <TableWrap caption="Delivery zones">
          <thead><tr><Th>Zone</Th><Th>Areas</Th><Th right>Fee EC$</Th><Th>Delivery time</Th><Th>Active</Th></tr></thead>
          <tbody>{d.zones.map((z, i) => (
            <tr key={z.id}>
              <Td>{z.name}</Td><Td className="min-w-[220px] text-[13px] text-ash">{z.areas.join(", ")}</Td>
              <Td right><Input label={`Fee for ${z.name}`} hideLabel type="number" step="0.01" className="ml-auto w-[110px]" value={z.fee_xcd} onChange={(e) => F("zones", d.zones.map((x, k) => (k === i ? { ...x, fee_xcd: Number(e.target.value) } : x)))} /></Td>
              <Td className="whitespace-nowrap text-ash">{z.delivery_time}</Td>
              <Td><Toggle label={<span className="sr-only">{z.name} active</span>} checked={z.is_active} onChange={(v) => F("zones", d.zones.map((x, k) => (k === i ? { ...x, is_active: v } : x)))} /></Td>
            </tr>
          ))}</tbody>
        </TableWrap>
      </Card>
      <Card title="International rates by region" pad={false}>
        <TableWrap caption="International shipping rates">
          <thead><tr><Th>Region</Th><Th right>Base US$</Th><Th right>Per item US$</Th><Th>Estimated time</Th><Th>Active</Th></tr></thead>
          <tbody>{d.rates.map((r, i) => (
            <tr key={r.id}>
              <Td className="min-w-[140px]">{r.region}<span className="block text-[12px] text-stone">{r.countries.join(", ")}</span></Td>
              <Td right><Input label={`Base rate for ${r.region}`} hideLabel type="number" step="0.01" className="ml-auto w-[100px]" value={r.base_rate_usd} onChange={(e) => F("rates", d.rates.map((x, k) => (k === i ? { ...x, base_rate_usd: Number(e.target.value) } : x)))} /></Td>
              <Td right><Input label={`Per item rate for ${r.region}`} hideLabel type="number" step="0.01" className="ml-auto w-[100px]" value={r.per_item_rate_usd} onChange={(e) => F("rates", d.rates.map((x, k) => (k === i ? { ...x, per_item_rate_usd: Number(e.target.value) } : x)))} /></Td>
              <Td className="whitespace-nowrap text-ash">{r.estimated_days}</Td>
              <Td><Toggle label={<span className="sr-only">{r.region} active</span>} checked={r.is_active} onChange={(v) => F("rates", d.rates.map((x, k) => (k === i ? { ...x, is_active: v } : x)))} /></Td>
            </tr>
          ))}</tbody>
        </TableWrap>
      </Card>
      <p className="m-0 text-[13px] text-stone">Store currency rate: US$1 = EC$2.70. <Link to="/admin/activity" className="link-u">See who changed settings</Link>.</p>
    </Page>
  );
}
