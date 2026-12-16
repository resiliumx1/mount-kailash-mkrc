/**
 * Preview-only switcher: one click between the public site, a signed-in sample customer
 * and the staff admin. No login is needed for either. Remove before launch.
 * Inline styles so it looks the same in every direction and needs no Tailwind config.
 */
import { useState } from "react";
import { Link, useLocation } from "react-router-dom";

const items = [
  { key: "site", label: "Website", to: "/", match: (p: string) => !p.startsWith("/admin") && !p.startsWith("/account") },
  { key: "account", label: "Customer view", to: "/account?view=sample", match: (p: string) => p.startsWith("/account") },
  { key: "admin", label: "Staff admin", to: "/admin", match: (p: string) => p.startsWith("/admin") },
];

export default function PreviewSwitcher() {
  const { pathname } = useLocation();
  const [open, setOpen] = useState(true);
  if (/\/(invoice|packing-slip)$/.test(pathname)) return null;
  const wrap: React.CSSProperties = {
    position: "fixed", left: "50%", transform: "translateX(-50%)", bottom: 12, zIndex: 9999, display: "flex", alignItems: "center", gap: 4,
    padding: 4, borderRadius: 999, background: "rgba(17,24,20,.94)", color: "#F4EFEA",
    boxShadow: "0 6px 24px rgba(0,0,0,.25)", font: "500 13px/1 system-ui, -apple-system, Segoe UI, sans-serif",
    maxWidth: "calc(100vw - 24px)", overflowX: "auto",
  };
  const pill = (active: boolean): React.CSSProperties => ({
    display: "inline-flex", alignItems: "center", minHeight: 36, padding: "0 12px", borderRadius: 999, whiteSpace: "nowrap",
    textDecoration: "none", color: active ? "#193325" : "#F4EFEA", background: active ? "#F4EFEA" : "transparent",
  });
  if (!open)
    return (
      <nav aria-label="Preview views" className="mk-preview-switcher" style={wrap}>
        <button type="button" onClick={() => setOpen(true)} style={{ ...pill(false), border: 0, cursor: "pointer" }} aria-expanded={false}>Preview views</button>
      </nav>
    );
  return (
    <nav aria-label="Preview views" className="mk-preview-switcher" style={wrap}>
      <span style={{ padding: "0 8px 0 10px", opacity: 0.75, whiteSpace: "nowrap" }}>Preview</span>
      {items.map((i) => {
        const active = i.match(pathname);
        return <Link key={i.key} to={i.to} aria-current={active ? "page" : undefined} style={pill(active)}>{i.label}</Link>;
      })}
      <button type="button" onClick={() => setOpen(false)} aria-label="Hide preview views" aria-expanded={true}
        style={{ ...pill(false), border: 0, cursor: "pointer", padding: "0 10px" }}>×</button>
    </nav>
  );
}
