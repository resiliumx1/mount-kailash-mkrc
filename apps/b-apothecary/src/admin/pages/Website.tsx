import { useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { productById, type AdminReview } from "@shared/admin/sample";
import { liveAssets, media } from "@shared/lib/site";
import { useAdmin, patch, type ContentItem, type Settings, type TestimonialX, type Zone, type Rate } from "../store";
import { Btn, Chip, Confirm, Dialog, EmptyRow, Field, FilterBox, PageHeader, Panel, Select, Tabs, TableWrap, Timeline, Toggle, Toolbar, cx, fmtDate, inputCls, td, th, usd } from "../ui";
import { Icon } from "../../components/Icon";

const pub = (path: string) => `${import.meta.env.BASE_URL}${import.meta.env.VITE_HASH_ROUTER ? "#" : ""}${path.replace(/^\//, import.meta.env.VITE_HASH_ROUTER ? "/" : "")}`;
const STATUS: Record<ContentItem["status"], string> = { draft: "Draft", scheduled: "Scheduled", published: "Published" };

/* ---------- content ---------- */
type CTab = "pages" | "testimonials" | "home";
export function ContentPage() {
  const { data, act } = useAdmin();
  const [tab, setTab] = useState<CTab>("pages");
  const [hist, setHist] = useState<ContentItem | null>(null);
  const [sched, setSched] = useState<ContentItem | null>(null);
  const [when, setWhen] = useState("2027-01-10");
  const [kind, setKind] = useState("any");
  const setStatus = (c: ContentItem, status: ContentItem["status"], scheduledFor: string | null = null) =>
    act("pages", patch<ContentItem>(c.id, (x) => ({ status, scheduledFor, updatedAt: new Date().toISOString(), versions: [{ at: new Date().toISOString(), by: "You (preview)", note: status === "scheduled" ? `Scheduled for ${fmtDate(scheduledFor)}` : STATUS[status] }, ...x.versions] })), { log: `${STATUS[status]}: ${c.title}${scheduledFor ? ` (${fmtDate(scheduledFor)})` : ""}`, area: "Website" });
  const rows = data.pages.filter((p) => kind === "any" || p.kind === kind || p.status === kind);
  const moveSection = (i: number, d: -1 | 1) => act("homeSections", (xs) => { const n = xs.slice(); const [x] = n.splice(i, 1); n.splice(i + d, 0, x); return n; }, { log: "Reordered homepage sections", area: "Website" });
  return (
    <>
      <PageHeader title="Pages and content" desc="Drafts, scheduled and published pages and articles, with their version history. Testimonials need permission on file before they show." />
      <Tabs label="Content sections" value={tab} onChange={setTab} tabs={[{ key: "pages", label: "Pages and articles", count: data.pages.length }, { key: "testimonials", label: "Testimonials", count: data.testimonials.length }, { key: "home", label: "Homepage sections", count: data.homeSections.length }]} />
      {tab === "pages" && (
        <>
          <Toolbar><Select label="Show" value={kind} onChange={setKind} options={[["any", "Everything"], ["Page", "Pages"], ["Article", "Articles"], ["draft", "Drafts"], ["scheduled", "Scheduled"], ["published", "Published"]]} /></Toolbar>
          <TableWrap label="Pages and articles" minWidth={900}>
            <thead><tr>{["Title", "Type", "Status", "Last change", "Versions"].map((h) => <th key={h} scope="col" className={th}>{h}</th>)}<th scope="col" className={th}><span className="sr-only">Actions</span></th></tr></thead>
            <tbody>
              {rows.map((c) => (
                <tr key={c.id}>
                  <td className={td}><span className="font-medium">{c.title}</span><span className="block font-mono text-[12px] text-muted">{c.path}</span></td>
                  <td className={td}>{c.kind}</td>
                  <td className={td}><Chip tone={c.status === "published" ? "good" : c.status === "scheduled" ? "info" : "warn"}>{STATUS[c.status]}{c.scheduledFor ? ` · ${fmtDate(c.scheduledFor, { day: "numeric", month: "short" })}` : ""}</Chip></td>
                  <td className={cx(td, "whitespace-nowrap")}>{fmtDate(c.updatedAt)}<span className="block text-[12px] text-muted">{c.versions[0]?.by}</span></td>
                  <td className={td}><Btn small kind="quiet" onClick={() => setHist(c)}>{c.versions.length} version{c.versions.length > 1 ? "s" : ""}</Btn></td>
                  <td className={cx(td, "whitespace-nowrap")}>
                    <a href={pub(c.path)} target="_blank" rel="noreferrer" className="mr-2 inline-flex min-h-[34px] items-center gap-1 text-[14px] text-leaf underline underline-offset-2">Preview<Icon name="external" size={14} /><span className="sr-only"> {c.title}</span></a>
                    {c.status !== "published" && <Btn small kind="primary" onClick={() => setStatus(c, "published")}>Publish</Btn>}{" "}
                    {c.status === "draft" && <Btn small onClick={() => setSched(c)}>Schedule</Btn>}
                    {c.status !== "draft" && <Btn small onClick={() => setStatus(c, "draft")}>{c.status === "published" ? "Unpublish" : "Back to draft"}</Btn>}
                  </td>
                </tr>
              ))}
            </tbody>
          </TableWrap>
        </>
      )}
      {tab === "testimonials" && (
        <TableWrap label="Testimonials" minWidth={860}>
          <thead><tr>{["Person", "Quote", "Permission on file", "Shown on site"].map((h) => <th key={h} scope="col" className={th}>{h}</th>)}</tr></thead>
          <tbody>
            {data.testimonials.map((t) => (
              <tr key={t.id}>
                <td className={td}><span className="font-medium">{t.author_name}</span><span className="block text-[12px] text-muted">{t.author_title ?? t.audience ?? ""}</span></td>
                <td className={cx(td, "max-w-[420px]")}><span className="line-clamp-2">“{t.quote}”</span></td>
                <td className={td}><label className="flex min-h-[36px] items-center gap-2"><input type="checkbox" className="h-4 w-4 accent-[#3D715D]" checked={t.permission} onChange={(e) => act("testimonials", patch<TestimonialX>(t.id, { permission: e.target.checked, visible: e.target.checked ? t.visible : false }), { log: `${e.target.checked ? "Recorded" : "Removed"} permission for ${t.author_name}'s testimonial`, area: "Website" })} />Permission on file</label></td>
                <td className={td}>{t.permission ? <Toggle checked={t.visible} onChange={(v) => act("testimonials", patch<TestimonialX>(t.id, { visible: v }), { log: `${v ? "Showed" : "Hid"} ${t.author_name}'s testimonial`, area: "Website" })} label={t.visible ? "Shown" : "Hidden"} /> : <Chip tone="warn">Hidden until permission</Chip>}</td>
              </tr>
            ))}
          </tbody>
        </TableWrap>
      )}
      {tab === "home" && (
        <Panel title="Homepage sections, top to bottom" pad={false} id="home">
          <ol className="m-0 list-none p-0">
            {data.homeSections.map((s, i) => (
              <li key={s.id} className="flex flex-wrap items-center gap-3 border-b border-line px-4 py-3 last:border-0 sm:px-5">
                <span className="w-6 text-[14px] text-muted">{i + 1}</span>
                <span className={cx("flex-1 text-[15px]", !s.visible && "text-muted line-through")}>{s.name}</span>
                <Btn small kind="quiet" disabled={i === 0} onClick={() => moveSection(i, -1)} aria-label={`Move ${s.name} up`}>↑</Btn>
                <Btn small kind="quiet" disabled={i === data.homeSections.length - 1} onClick={() => moveSection(i, 1)} aria-label={`Move ${s.name} down`}>↓</Btn>
                <Toggle checked={s.visible} onChange={(v) => act("homeSections", (xs) => xs.map((x) => (x.id === s.id ? { ...x, visible: v } : x)), { log: `${v ? "Showed" : "Hid"} homepage section ${s.name}`, area: "Website" })} label={s.visible ? "Shown" : "Hidden"} />
              </li>
            ))}
          </ol>
        </Panel>
      )}
      <Dialog open={!!hist} onClose={() => setHist(null)} title={`Version history: ${hist?.title}`}>
        {hist && <Timeline items={hist.versions.map((v) => ({ at: v.at, text: v.note, by: v.by }))} />}
      </Dialog>
      <Dialog open={!!sched} onClose={() => setSched(null)} title={`Schedule ${sched?.title}`} footer={<><Btn onClick={() => setSched(null)}>Cancel</Btn><Btn kind="primary" disabled={!when} onClick={() => { if (sched) setStatus(sched, "scheduled", when); setSched(null); }}>Schedule</Btn></>}>
        <Field label="Publish on" hint="Goes live at 8am St Lucia time">{(id) => <input id={id} type="date" className={inputCls} value={when} onChange={(e) => setWhen(e.target.value)} data-autofocus />}</Field>
      </Dialog>
    </>
  );
}

/* ---------- media ---------- */
type Img = { src: string; name: string; source: "Our photos" | "Live site" | "Product"; used: string };
export function MediaPage() {
  const { data, act } = useAdmin();
  const [src, setSrc] = useState("any");
  const [q, setQ] = useState("");
  const [dims, setDims] = useState<Record<string, string>>({});
  const [alts, setAlts] = useState<Record<string, string>>({});
  const imgs = useMemo<Img[]>(() => {
    const out: Img[] = [];
    const usedBy = (s: string) => Object.entries(liveAssets).filter(([, v]) => v === s).map(([k]) => k.replace(/([A-Z])/g, " $1").toLowerCase());
    for (const [k, v] of Object.entries(media)) if (typeof v === "string" && v) out.push({ src: v, name: k.replace(/([A-Z])/g, " $1").toLowerCase(), source: "Our photos", used: usedBy(v).slice(0, 3).join(", ") || "Not placed on a page yet" });
    for (const [k, v] of Object.entries(liveAssets)) if (v && v.startsWith("http") && !out.some((x) => x.src === v)) out.push({ src: v, name: k.replace(/([A-Z])/g, " $1").toLowerCase(), source: "Live site", used: usedBy(v).join(", ") });
    for (const r of data.inventory) if (r.product.image_url && !out.some((x) => x.src === r.product.image_url)) out.push({ src: r.product.image_url, name: r.name, source: "Product", used: `Product: ${r.name}` });
    return out;
  }, [data.inventory]);
  const rows = imgs.filter((i) => (src === "any" || i.source === src) && (!q.trim() || (i.name + i.used).toLowerCase().includes(q.trim().toLowerCase())));
  return (
    <>
      <PageHeader title="Media library" desc={`${imgs.length} images in one place: our own photographs, the real photographs kept from the live site, and product images.`} actions={<Btn kind="primary" onClick={() => act("homeSections", (x) => x, { toast: "Upload opens here in the live admin", detail: "Preview: nothing uploaded." })}>Upload</Btn>} />
      <Toolbar>
        <FilterBox label="Filter images" value={q} onChange={setQ} placeholder="Name or where it is used" />
        <Select label="Source" value={src} onChange={setSrc} options={[["any", "All sources"], "Our photos", "Live site", "Product"]} />
      </Toolbar>
      <ul className="m-0 grid list-none grid-cols-2 gap-3 p-0 sm:gap-4 lg:grid-cols-3 xl:grid-cols-4">
        {rows.map((i) => (
          <li key={i.src} className="overflow-hidden rounded-2xl border border-line bg-white">
            <div className="flex aspect-[4/3] items-center justify-center bg-[#f7f3ee]">
              <img src={i.src} alt={alts[i.src] ?? ""} loading="lazy" className="h-full w-full object-cover" onLoad={(e) => { const t = e.currentTarget; setDims((d) => ({ ...d, [i.src]: `${t.naturalWidth} × ${t.naturalHeight}` })); }} onError={() => setDims((d) => ({ ...d, [i.src]: "Could not load" }))} />
            </div>
            <div className="p-3">
              <p className="m-0 truncate text-[15px] font-medium first-letter:uppercase">{i.name}</p>
              <p className="m-0 text-[12px] text-muted">{i.source} · {dims[i.src] ?? "Measuring…"}</p>
              <p className="m-0 mt-1 text-[13px] text-moss"><span className="text-muted">Used on: </span>{i.used}</p>
              <Field label="Alt text" className="mt-2">{(id) => <input id={id} className={cx(inputCls, "min-h-[36px] text-[14px]", !(alts[i.src] ?? "") && "border-[#efdcae]")} value={alts[i.src] ?? ""} placeholder="Describe the photo" onChange={(e) => setAlts({ ...alts, [i.src]: e.target.value })} onBlur={() => alts[i.src] && act("homeSections", (x) => x, { log: `Updated alt text for ${i.name}`, area: "Website" })} />}</Field>
            </div>
          </li>
        ))}
        {!rows.length && <li className="col-span-full rounded-2xl border border-line bg-white px-5 py-10 text-center text-muted">No images match. Clear the filter to see all {imgs.length}.</li>}
      </ul>
    </>
  );
}

/* ---------- reviews ---------- */
type RStatus = "pending" | "approved" | "rejected" | "all";
export function ReviewsPage() {
  const { data, act } = useAdmin();
  const [sp, setSp] = useSearchParams();
  const status = (["pending", "approved", "rejected", "all"].includes(sp.get("status") ?? "") ? sp.get("status") : "pending") as RStatus;
  const [prod, setProd] = useState("any");
  const [confirm, setConfirm] = useState<{ r: AdminReview; to: "approved" | "rejected" } | null>(null);
  const pname = (id: string) => productById(id)?.name ?? "Unknown product";
  const rows = data.reviews.filter((r) => (status === "all" || r.status === status) && (prod === "any" || r.productId === prod));
  const perProduct = useMemo(() => {
    const m = new Map<string, number>();
    for (const r of data.reviews) if (r.status === "approved") m.set(r.productId, (m.get(r.productId) ?? 0) + 1);
    return [...m.entries()].map(([id, n]) => ({ id, n, name: pname(id) })).sort((a, b) => b.n - a.n);
  }, [data.reviews]); // eslint-disable-line react-hooks/exhaustive-deps
  const prods = [...new Set(data.reviews.map((r) => r.productId))].map((id) => [id, pname(id)] as [string, string]).sort((a, b) => a[1].localeCompare(b[1]));
  return (
    <>
      <PageHeader title="Reviews" desc="Moderation queue. Spam and health claims are flagged; nothing is published or removed without a confirmation." />
      <Tabs label="Review status" value={status} onChange={(k) => setSp({ status: k })} tabs={(["pending", "approved", "rejected", "all"] as RStatus[]).map((k) => ({ key: k, label: k[0].toUpperCase() + k.slice(1), count: k === "all" ? data.reviews.length : data.reviews.filter((r) => r.status === k).length }))} />
      <Toolbar><Select label="Product" value={prod} onChange={setProd} options={[["any", "All products"], ...prods]} /></Toolbar>
      <div className="grid gap-5 xl:grid-cols-[minmax(0,1fr)_320px]">
        <ul className="m-0 flex list-none flex-col gap-3 p-0">
          {rows.map((r) => (
            <li key={r.id} className={cx("rounded-2xl border bg-white p-4", r.flag ? "border-[#efdcae]" : "border-line")}>
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div>
                  <p className="m-0 text-[15px] font-medium">{r.title ?? "No title"}</p>
                  <p className="m-0 text-[13px] text-muted"><span aria-label={`${r.rating} out of 5 stars`} className="text-[#A87A0C]">{"★".repeat(r.rating)}<span className="text-[#d6cfc4]">{"★".repeat(5 - r.rating)}</span></span> · {r.author ?? "Anonymous"} · {fmtDate(r.at)} · {pname(r.productId)}</p>
                </div>
                <span className="flex flex-wrap gap-1">{r.flag && <Chip tone="warn">{r.flag}</Chip>}<Chip>{r.status[0].toUpperCase() + r.status.slice(1)}</Chip></span>
              </div>
              {r.content && <p className="mb-0 mt-2 text-[15px] text-moss">{r.content}</p>}
              <div className="mt-3 flex flex-wrap gap-2">
                {r.status !== "approved" && <Btn small kind="primary" onClick={() => setConfirm({ r, to: "approved" })}>Approve</Btn>}
                {r.status !== "rejected" && <Btn small onClick={() => setConfirm({ r, to: "rejected" })}>Reject</Btn>}
              </div>
            </li>
          ))}
          {!rows.length && <li className="rounded-2xl border border-line bg-white p-8 text-center text-muted">No {status === "all" ? "" : status} reviews.</li>}
        </ul>
        <Panel title="Published per product" id="perprod">
          <p className="mt-0 text-[13px] text-muted">The shop shows exactly these approved reviews, so each product page shows the same count.</p>
          <ul className="m-0 list-none p-0">{perProduct.map((p) => <li key={p.id} className="flex justify-between gap-2 border-b border-line py-2 text-[14px] last:border-0"><span className="min-w-0 truncate">{p.name}</span><span className="shrink-0">{p.n} shown</span></li>)}</ul>
        </Panel>
      </div>
      <Confirm open={!!confirm} onClose={() => setConfirm(null)} danger={confirm?.to === "rejected"} title={confirm ? `${confirm.to === "approved" ? "Approve" : "Reject"} review by ${confirm.r.author ?? "Anonymous"}?` : ""}
        confirmLabel={confirm?.to === "approved" ? "Approve and publish" : "Reject review"}
        onConfirm={() => confirm && act("reviews", patch<AdminReview>(confirm.r.id, { status: confirm.to }), { log: `${confirm.to === "approved" ? "Approved" : "Rejected"} review “${confirm.r.title ?? ""}” on ${pname(confirm.r.productId)}`, area: "Website" })}>
        {confirm && <p className="m-0">“{confirm.r.title}” on <strong className="font-medium">{pname(confirm.r.productId)}</strong> will be {confirm.to === "approved" ? "shown in the shop" : "kept out of the shop"}.{confirm.r.flag === "Health claim" && confirm.to === "approved" ? " It makes a health claim: edit it with the customer's consent before publishing." : ""}</p>}
      </Confirm>
    </>
  );
}

/* ---------- settings ---------- */
export function SettingsPage() {
  const { data, act } = useAdmin();
  const [s, setS] = useState<Settings>(data.settings);
  const [zones, setZones] = useState<Zone[]>(data.zones);
  const [rates, setRates] = useState<Rate[]>(data.rates);
  const dirty = JSON.stringify([s, zones, rates]) !== JSON.stringify([data.settings, data.zones, data.rates]);
  const save = () => { act("settings", () => s, { toast: false }); act("zones", () => zones, { toast: false }); act("rates", () => rates, { log: "Updated shipping and contact settings", area: "Website" }); };
  const set = (p: Partial<Settings>) => setS({ ...s, ...p });
  return (
    <>
      <PageHeader title="Shipping and settings" desc="One page, one Save button." actions={<Btn kind="primary" disabled={!dirty} onClick={save}>{dirty ? "Save all changes" : "All saved"}</Btn>} />
      <div className="grid gap-5 xl:grid-cols-2">
        <Panel title="Contact details" id="contact">
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Customer service inbox" hint="A shared team inbox, so messages are not tied to one person" className="sm:col-span-2">{(id) => <input id={id} type="email" className={inputCls} value={s.inbox} onChange={(e) => set({ inbox: e.target.value })} />}</Field>
            <Field label="US phone">{(id) => <input id={id} className={inputCls} value={s.phoneUs} onChange={(e) => set({ phoneUs: e.target.value })} />}</Field>
            <Field label="Saint Lucia phone">{(id) => <input id={id} className={inputCls} value={s.phoneLc} onChange={(e) => set({ phoneLc: e.target.value })} />}</Field>
            <Field label="WhatsApp number">{(id) => <input id={id} className={inputCls} value={s.whatsapp} onChange={(e) => set({ whatsapp: e.target.value })} />}</Field>
            <Field label="Address">{(id) => <input id={id} className={inputCls} value={s.address} onChange={(e) => set({ address: e.target.value })} />}</Field>
            <Field label="Announcement bar (optional)" className="sm:col-span-2" hint="Shown at the top of every page while filled in">{(id) => <input id={id} className={inputCls} value={s.announcement} onChange={(e) => set({ announcement: e.target.value })} />}</Field>
            {s.announcement && <p className="m-0 rounded-lg bg-deep px-3 py-2 text-center text-[14px] text-white sm:col-span-2" aria-label="Announcement preview">{s.announcement}</p>}
          </div>
        </Panel>
        <Panel title="Shipping options at checkout" id="ship">
          <ul className="m-0 flex list-none flex-col gap-3 p-0">
            <li className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-line p-3"><span><span className="block font-medium">Pickup in Saint Lucia</span><span className="text-[14px] text-muted">Marc, Castries</span></span><Toggle checked={s.pickupFree} onChange={(v) => set({ pickupFree: v })} label={s.pickupFree ? "Free" : "Off"} /></li>
            <li className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-line p-3"><span><span className="block font-medium">Local delivery</span><span className="text-[14px] text-muted">Flat fee, or by zone below</span></span>
              <Field label="Fee in EC$" className="w-[150px]" hint={usd(s.localFeeXcd / 2.7)}>{(id) => <input id={id} type="number" step={0.01} min={0} className={inputCls} value={s.localFeeXcd} onChange={(e) => set({ localFeeXcd: Number(e.target.value) })} />}</Field></li>
            <li className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-line p-3"><span><span className="block font-medium">International</span><span className="text-[14px] text-muted">Flat fee, or by region below</span></span>
              <Field label="Fee in US$" className="w-[150px]" hint={`EC$${(s.intlFeeUsd * 2.7).toFixed(2)}`}>{(id) => <input id={id} type="number" step={0.01} min={0} className={inputCls} value={s.intlFeeUsd} onChange={(e) => set({ intlFeeUsd: Number(e.target.value) })} />}</Field></li>
          </ul>
        </Panel>
      </div>
      <h2 className="mb-3 mt-8 text-[18px] font-medium">Local delivery zones, Saint Lucia</h2>
      <TableWrap label="Delivery zones" minWidth={820}>
        <thead><tr>{["Zone", "Areas", "Fee EC$", "Fee US$", "Delivery time", "Active"].map((h) => <th key={h} scope="col" className={th}>{h}</th>)}</tr></thead>
        <tbody>{zones.map((z) => (
          <tr key={z.id}>
            <td className={cx(td, "font-medium")}>{z.name}</td>
            <td className={cx(td, "max-w-[280px] text-[13px]")}>{z.areas.join(", ")}</td>
            <td className={td}><input aria-label={`Fee in EC$ for ${z.name}`} type="number" step={0.01} min={0} className={cx(inputCls, "w-[110px] py-1")} value={z.fee_xcd} onChange={(e) => setZones(zones.map((x) => (x.id === z.id ? { ...x, fee_xcd: Number(e.target.value), fee_usd: Math.round((Number(e.target.value) / 2.7) * 100) / 100 } : x)))} /></td>
            <td className={td}>{usd(z.fee_usd)}</td>
            <td className={td}>{z.delivery_time}</td>
            <td className={td}><Toggle checked={z.is_active} onChange={(v) => setZones(zones.map((x) => (x.id === z.id ? { ...x, is_active: v } : x)))} label={z.is_active ? "On" : "Off"} /></td>
          </tr>
        ))}</tbody>
      </TableWrap>
      <h2 className="mb-3 mt-8 text-[18px] font-medium">International rates</h2>
      <TableWrap label="International rates" minWidth={820}>
        <thead><tr>{["Region", "Countries", "Base US$", "Per item US$", "Estimated time", "Active"].map((h) => <th key={h} scope="col" className={th}>{h}</th>)}</tr></thead>
        <tbody>{rates.map((r) => (
          <tr key={r.id}>
            <td className={cx(td, "font-medium")}>{r.region}</td>
            <td className={cx(td, "text-[13px]")}>{r.countries.join(", ")}</td>
            <td className={td}><input aria-label={`Base rate for ${r.region}`} type="number" step={0.01} min={0} className={cx(inputCls, "w-[110px] py-1")} value={r.base_rate_usd} onChange={(e) => setRates(rates.map((x) => (x.id === r.id ? { ...x, base_rate_usd: Number(e.target.value) } : x)))} /></td>
            <td className={td}>{usd(r.per_item_rate_usd)}</td>
            <td className={td}>{r.estimated_days}</td>
            <td className={td}><Toggle checked={r.is_active} onChange={(v) => setRates(rates.map((x) => (x.id === r.id ? { ...x, is_active: v } : x)))} label={r.is_active ? "On" : "Off"} /></td>
          </tr>
        ))}{!rates.length && <EmptyRow cols={6}>No rates.</EmptyRow>}</tbody>
      </TableWrap>
      {dirty && (
        <div className="sticky bottom-[68px] z-30 mt-5 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-deep bg-white px-4 py-3 shadow-lg">
          <p className="m-0 text-[15px]">Unsaved changes on this page.</p>
          <div className="flex gap-2"><Btn onClick={() => { setS(data.settings); setZones(data.zones); setRates(data.rates); }}>Discard</Btn><Btn kind="primary" onClick={save}>Save all changes</Btn></div>
        </div>
      )}
      <p className="mt-6 text-[13px] text-muted"><Link to="/admin/activity" className="text-leaf underline">Activity log</Link> records who changed these settings.</p>
    </>
  );
}
