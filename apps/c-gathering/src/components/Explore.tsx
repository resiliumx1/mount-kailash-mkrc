import { Link } from "react-router-dom";
import { I, cx } from "./ui";

export function ExploreAlso({ items, tone = "dark" }: { items: { to: string; t: string; b: string }[]; tone?: "dark" | "light" }) {
  return (
    <nav aria-label="Explore also" className={cx(tone === "light" ? "on-cream bg-cream text-green" : "")}>
      <div className="wrap py-16">
        <span className={cx("eyebrow", tone === "light" && "!text-green-leaf")}>Explore also</span>
        <ul className="m-0 mt-6 grid list-none gap-0 p-0 md:grid-cols-3">
          {items.map((it) => (
            <li key={it.to} className={cx("border-t", tone === "light" ? "border-green/20" : "border-cream/20")}>
              <Link to={it.to} className="group flex h-full flex-col gap-2 py-6 md:pr-8">
                <span className="flex items-center justify-between font-serif text-[30px] leading-tight group-hover:italic">{it.t}<span className="transition-transform group-hover:translate-x-1">{I.arrow({ size: 20 })}</span></span>
                <span className={cx("text-[16px] leading-relaxed", tone === "light" ? "text-ink-soft" : "text-mist")}>{it.b}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
