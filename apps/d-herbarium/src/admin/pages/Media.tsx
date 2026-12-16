import { useMemo, useState } from "react";
import { media, liveAssets } from "@shared/lib/site";
import { products } from "@shared/admin/sample";
import { useAdmin } from "../store";
import { Btn, Dialog, FilterInput, Input, PageHead, Select, Toolbar, useDialog, useParam } from "../ui";

type Asset = { src: string; source: "Our photographs" | "Live site" | "Product"; used: string[] };
const words = (k: string) => k.replace(/([A-Z])/g, " $1").toLowerCase();

function buildAssets(): Asset[] {
  const map = new Map<string, Asset>();
  const add = (src: string, source: Asset["source"], use: string) => {
    if (!src || /\.svg$/.test(src)) return;
    const a = map.get(src) ?? { src, source, used: [] };
    a.used.push(use); map.set(src, a);
  };
  Object.entries(media).forEach(([k, v]) => add(v, "Our photographs", `Site image: ${words(k)}`));
  Object.entries(liveAssets).forEach(([k, v]) => add(v, v.startsWith("http") ? "Live site" : "Our photographs", `Page slot: ${words(k)}`));
  products.forEach((p) => { if (p.image_url) add(p.image_url, "Product", `Product: ${p.name}`); });
  return Array.from(map.values());
}

export default function Media() {
  const { s, setAlt, done } = useAdmin();
  const assets = useMemo(buildAssets, []);
  const [src, setSrc] = useParam("source", "any");
  const [q, setQ] = useState("");
  const [dims, setDims] = useState<Record<string, string>>({});
  const open = useDialog<Asset>();
  const rows = assets.filter((a) => (src === "any" || a.source === src) && (!q || `${a.used.join(" ")} ${a.src}`.toLowerCase().includes(q.toLowerCase())));
  const altOf = (a: Asset) => s.altText[a.src] ?? "";
  return (
    <>
      <PageHead code="No. 17" group="Website" title="Media library" intro={`All ${assets.length} images in one place: our own photographs, the real photos kept from the live site, and product images. Each shows its size, where it is used and its alt text.`}
        actions={<Btn kind="primary" onClick={() => done("Uploaded image to media library", "Upload ready", "Preview only: nothing is stored.")}>Upload image</Btn>} />
      <Toolbar>
        <FilterInput value={q} onChange={setQ} placeholder="Where used or file name" />
        <Select label="Source" value={src} onChange={(e) => setSrc(e.target.value)} options={[["any", "All sources"], "Our photographs", "Live site", "Product"]} className="w-[200px]" />
        <p className="pb-2 font-mono text-[12px] text-ink-soft">{rows.length} images · {rows.filter((a) => !altOf(a)).length} without alt text</p>
      </Toolbar>
      <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 2xl:grid-cols-6">
        {rows.map((a) => (
          <li key={a.src} className="flex flex-col overflow-hidden rounded-tag border border-ink/20 bg-card">
            <button type="button" onClick={() => open.open(a)} className="block aspect-[4/3] w-full overflow-hidden bg-paper" aria-label={`Details for ${a.used[0]}`}>
              <img src={a.src} alt={altOf(a)} loading="lazy" decoding="async" className="h-full w-full object-cover"
                onLoad={(e) => { const i = e.currentTarget; setDims((d) => ({ ...d, [a.src]: `${i.naturalWidth} × ${i.naturalHeight}` })); }}
                onError={() => setDims((d) => ({ ...d, [a.src]: "not loaded in preview" }))} />
            </button>
            <div className="flex flex-1 flex-col gap-0.5 p-2.5">
              <p className="truncate text-[13px] font-medium" title={a.used.join("; ")}>{a.used[0]}</p>
              <p className="font-mono text-[11px] text-ink-mute">{a.source} · {dims[a.src] ?? "…"}</p>
              <p className="font-mono text-[11px] text-ink-mute">Used in {a.used.length} place{a.used.length > 1 ? "s" : ""}</p>
              <p className={`mt-auto pt-1 text-[12px] ${altOf(a) ? "text-ink-soft" : "text-seal"}`}>{altOf(a) ? `Alt: ${altOf(a)}` : "No alt text"}</p>
            </div>
          </li>
        ))}
      </ul>
      {open.value && <AssetDialog a={open.value} dims={dims[open.value.src]} alt={altOf(open.value)} onClose={open.close} onSave={(alt) => { setAlt(open.value!.src, alt); done("Saved alt text in media library (website)"); }} />}
    </>
  );
}

function AssetDialog({ a, dims, alt: init, onClose, onSave }: { a: Asset; dims?: string; alt: string; onClose: () => void; onSave: (alt: string) => void }) {
  const [alt, setAlt] = useState(init);
  return (
    <Dialog wide title="Image details" onClose={onClose} footer={<><Btn onClick={onClose}>Close</Btn><Btn kind="primary" onClick={() => { onSave(alt); onClose(); }}>Save alt text</Btn></>}>
      <div className="grid gap-4 sm:grid-cols-[220px_1fr]">
        <img src={a.src} alt={alt} className="w-full rounded-tag border border-ink/20 bg-paper object-cover" />
        <div className="flex min-w-0 flex-col gap-3">
          <p className="break-all font-mono text-[11.5px] text-ink-soft">{a.src}</p>
          <p className="text-[14px]">{a.source} · {dims ?? "size unknown"}</p>
          <div><p className="font-mono text-[11.5px] uppercase tracking-[.07em] text-ink-soft">Where it is used</p><ul className="mt-1 list-disc pl-5 text-[14px]">{a.used.map((u) => <li key={u}>{u}</li>)}</ul></div>
          <Input label="Alt text" value={alt} onChange={(e) => setAlt(e.target.value)} hint="Describe what the photo shows, in a short sentence." />
        </div>
      </div>
    </Dialog>
  );
}
