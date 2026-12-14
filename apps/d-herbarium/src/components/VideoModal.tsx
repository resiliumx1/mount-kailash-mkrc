import { useEffect } from "react";
import { Icon } from "./ui";

export function embedUrl(url: string) {
  const s = url.match(/streamable\.com\/(?:e\/)?([a-z0-9]+)/i);
  if (s) return `https://streamable.com/e/${s[1]}?autoplay=1`;
  const y = url.match(/(?:youtu\.be\/|v=|embed\/)([\w-]{11})/) ?? (/^[\w-]{11}$/.test(url) ? [url, url] : null);
  if (y) return `https://www.youtube-nocookie.com/embed/${y[1]}?autoplay=1&rel=0`;
  return null;
}

export function VideoModal({ url, title, onClose }: { url: string; title: string; onClose: () => void }) {
  useEffect(() => {
    const k = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", k); document.body.style.overflow = "hidden";
    return () => { window.removeEventListener("keydown", k); document.body.style.overflow = ""; };
  }, [onClose]);
  const src = embedUrl(url);
  return (
    <div className="fixed inset-0 z-[95] grid place-items-center bg-ink/85 p-4" onClick={onClose}>
      <div role="dialog" aria-modal="true" aria-label={title} className="flip w-full max-w-[1000px]" onClick={(e) => e.stopPropagation()}>
        <div className="mb-3 flex items-center justify-between gap-4 text-paper">
          <p className="font-display text-[22px] leading-tight">{title}</p>
          <button type="button" onClick={onClose} autoFocus className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-paper/10 hover:bg-paper/20" aria-label="Close video"><Icon.close className="h-5 w-5" /></button>
        </div>
        <div className="aspect-video w-full bg-black">
          {src ? <iframe src={src} title={title} className="h-full w-full" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowFullScreen /> :
            <a href={url} target="_blank" rel="noreferrer" className="grid h-full place-items-center text-paper underline">Open the video</a>}
        </div>
      </div>
    </div>
  );
}
