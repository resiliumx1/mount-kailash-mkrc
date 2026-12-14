import { useMemo, type CSSProperties } from "react";
import { useInView } from "@/lib/hooks";

/**
 * Pressed-specimen line drawings, generated from a few parameters so every plant
 * in the herbarium is drawn in the same hand. Each path has pathLength=1 so the
 * CSS in index.css can draw it in when it scrolls into view.
 */
export type Kind = "sprig" | "fern" | "vervain" | "root" | "cassia" | "leaf" | "seed";

type P = { d: string; w?: number; fill?: boolean };
const r = (n: number) => Math.round(n * 10) / 10;

function rand(seed: number) {
  let s = seed % 2147483647; if (s <= 0) s += 2147483646;
  return () => ((s = (s * 16807) % 2147483647) - 1) / 2147483646;
}

/** An elliptic leaf with midrib and a few veins. */
function leaf(x: number, y: number, ang: number, len: number, wid: number, veins = 3): P[] {
  const c = Math.cos(ang), s = Math.sin(ang);
  const tx = x + c * len, ty = y + s * len;
  const nx = -s, ny = c;
  const a1x = x + c * len * 0.3 + nx * wid, a1y = y + s * len * 0.3 + ny * wid;
  const a2x = x + c * len * 0.8 + nx * wid * 0.7, a2y = y + s * len * 0.8 + ny * wid * 0.7;
  const b1x = x + c * len * 0.8 - nx * wid * 0.7, b1y = y + s * len * 0.8 - ny * wid * 0.7;
  const b2x = x + c * len * 0.3 - nx * wid, b2y = y + s * len * 0.3 - ny * wid;
  const out: P[] = [
    { d: `M${r(x)} ${r(y)} C${r(a1x)} ${r(a1y)} ${r(a2x)} ${r(a2y)} ${r(tx)} ${r(ty)} C${r(b1x)} ${r(b1y)} ${r(b2x)} ${r(b2y)} ${r(x)} ${r(y)}`, w: 1.3 },
    { d: `M${r(x)} ${r(y)} Q${r(x + c * len * 0.5 + nx * wid * 0.08)} ${r(y + s * len * 0.5 + ny * wid * 0.08)} ${r(tx - c * len * 0.06)} ${r(ty - s * len * 0.06)}`, w: 0.8 },
  ];
  for (let i = 1; i <= veins; i++) {
    const t = i / (veins + 1);
    const mx = x + c * len * t, my = y + s * len * t;
    for (const side of [1, -1]) {
      const ex = mx + c * len * 0.16 + nx * wid * 0.62 * side, ey = my + s * len * 0.16 + ny * wid * 0.62 * side;
      out.push({ d: `M${r(mx)} ${r(my)} L${r(ex)} ${r(ey)}`, w: 0.6 });
    }
  }
  return out;
}

function sprig(seed: number): P[] {
  const R = rand(seed); const out: P[] = [];
  // stem: gentle S curve from bottom to top
  const pts: [number, number][] = [];
  for (let i = 0; i <= 20; i++) { const t = i / 20; pts.push([200 + Math.sin(t * 3.1 + seed) * 22 * t, 560 - t * 500]); }
  out.push({ d: "M" + pts.map(([x, y]) => `${r(x)} ${r(y)}`).join(" L"), w: 1.6 });
  for (let i = 3; i < 20; i += 2) {
    const [x, y] = pts[i]; const side = i % 4 === 1 ? 1 : -1; const t = i / 20;
    const len = 150 * (1 - t * 0.55) * (0.85 + R() * 0.3);
    const ang = -Math.PI / 2 + side * (0.95 - t * 0.35);
    out.push(...leaf(x, y, ang, len, len * 0.22, 4));
  }
  out.push(...leaf(pts[20][0], pts[20][1], -Math.PI / 2 - 0.1, 56, 12, 2));
  return out;
}

function fern(seed: number): P[] {
  const R = rand(seed); const out: P[] = [];
  const pts: [number, number][] = [];
  for (let i = 0; i <= 30; i++) { const t = i / 30; pts.push([170 + t * t * 70, 580 - t * 530]); }
  out.push({ d: "M" + pts.map(([x, y]) => `${r(x)} ${r(y)}`).join(" L"), w: 1.5 });
  for (let i = 4; i < 30; i++) {
    const [x, y] = pts[i]; const t = i / 30; const len = 130 * Math.sin(Math.PI * (0.15 + t * 0.85)) * (0.9 + R() * 0.15) + 8;
    for (const side of [1, -1]) {
      const ang = -Math.PI / 2 + side * 1.25 - t * 0.2;
      const tx = x + Math.cos(ang) * len, ty = y + Math.sin(ang) * len;
      out.push({ d: `M${r(x)} ${r(y)} Q${r(x + Math.cos(ang) * len * 0.5)} ${r(y + Math.sin(ang) * len * 0.5 - 8)} ${r(tx)} ${r(ty)}`, w: 0.8 });
      // pinnules
      for (let k = 1; k < 5 && len > 30; k++) {
        const kx = x + Math.cos(ang) * len * k / 5, ky = y + Math.sin(ang) * len * k / 5 - 4;
        out.push({ d: `M${r(kx)} ${r(ky)} l${r(Math.cos(ang - 0.9 * side) * 9)} ${r(Math.sin(ang - 0.9 * side) * 9)}`, w: 0.6 });
      }
    }
  }
  return out;
}

function vervain(seed: number): P[] {
  const R = rand(seed); const out: P[] = [];
  out.push({ d: "M200 580 C196 470 206 330 200 60", w: 1.6 });
  out.push({ d: "M201 330 C230 260 250 200 262 120", w: 1.2 });
  out.push({ d: "M200 400 C170 330 150 260 140 170", w: 1.2 });
  for (const [x, y, a, l] of [[200, 520, -2.4, 120], [200, 500, -0.7, 120], [200, 450, -2.6, 100], [200, 440, -0.5, 100]] as const) out.push(...leaf(x, y, a, l, 22, 4));
  // flower spikes: small rings stepping up
  const spike = (x0: number, y0: number, x1: number, y1: number, n: number) => {
    for (let i = 0; i < n; i++) {
      const t = i / n; const x = x0 + (x1 - x0) * t + (i % 2 ? 6 : -6), y = y0 + (y1 - y0) * t;
      const rr = 5 - t * 2.5 + R();
      out.push({ d: `M${r(x + rr)} ${r(y)} A${r(rr)} ${r(rr)} 0 1 0 ${r(x - rr)} ${r(y)} A${r(rr)} ${r(rr)} 0 1 0 ${r(x + rr)} ${r(y)}`, w: 0.8 });
    }
  };
  spike(200, 260, 200, 60, 14); spike(250, 190, 262, 120, 7); spike(146, 230, 140, 170, 6);
  return out;
}

function root(seed: number): P[] {
  const R = rand(seed); const out: P[] = [];
  out.push({ d: "M200 60 C204 120 196 180 200 250", w: 1.6 });
  for (const [a, l] of [[-2.2, 110], [-1.0, 110], [-2.6, 80], [-0.5, 85]] as const) out.push(...leaf(200, 120 + R() * 40, a, l, 20, 3));
  // root crown
  out.push({ d: "M184 250 C190 244 210 244 216 250", w: 1.2 });
  const branch = (x: number, y: number, ang: number, len: number, depth: number) => {
    if (depth === 0 || len < 14) return;
    const x2 = x + Math.cos(ang) * len, y2 = y + Math.sin(ang) * len;
    const cx = x + Math.cos(ang + 0.3) * len * 0.5, cy = y + Math.sin(ang + 0.3) * len * 0.5;
    out.push({ d: `M${r(x)} ${r(y)} Q${r(cx)} ${r(cy)} ${r(x2)} ${r(y2)}`, w: 0.5 + depth * 0.3 });
    branch(x2, y2, ang - 0.35 - R() * 0.3, len * 0.72, depth - 1);
    branch(x2, y2, ang + 0.35 + R() * 0.3, len * 0.66, depth - 1);
  };
  branch(200, 250, Math.PI / 2, 90, 5);
  branch(196, 256, Math.PI / 2 + 0.6, 60, 4);
  branch(204, 256, Math.PI / 2 - 0.6, 60, 4);
  return out;
}

function cassia(seed: number): P[] {
  const out: P[] = []; const R = rand(seed);
  out.push({ d: "M210 590 C200 470 214 330 204 130", w: 1.6 });
  // candle spike
  for (let i = 0; i < 9; i++) {
    const y = 130 - i * 11, w = 10 - i * 0.7;
    out.push({ d: `M${r(204 - w)} ${r(y)} Q204 ${r(y - 14)} ${r(204 + w)} ${r(y)} Q204 ${r(y + 4)} ${r(204 - w)} ${r(y)}`, w: 0.8 });
  }
  // pinnate leaves with oval leaflets
  for (const [y, side] of [[470, 1], [400, -1], [330, 1], [260, -1]] as const) {
    const x0 = 206, len = 150 + R() * 20, ang = -Math.PI / 2 + side * 1.0;
    const tx = x0 + Math.cos(ang) * len, ty = y + Math.sin(ang) * len;
    out.push({ d: `M${x0} ${y} L${r(tx)} ${r(ty)}`, w: 0.9 });
    for (let k = 1; k <= 6; k++) {
      const px = x0 + Math.cos(ang) * len * k / 6.4, py = y + Math.sin(ang) * len * k / 6.4;
      for (const s of [1, -1]) out.push(...leaf(px, py, ang + s * 1.2, 24, 9, 0).slice(0, 1));
    }
  }
  return out;
}

function single(seed: number): P[] { void seed; return [...leaf(80, 330, -Math.PI / 2 + 0.25, 300, 80, 7), { d: "M80 330 L72 380", w: 1.4 }]; }
function seed_(seed: number): P[] {
  void seed; const out: P[] = [];
  out.push({ d: "M200 120 C120 120 90 220 110 300 C130 380 190 420 200 420 C210 420 270 380 290 300 C310 220 280 120 200 120 Z", w: 1.4 });
  out.push({ d: "M200 120 C190 200 190 340 200 420", w: 0.8 });
  for (let i = 0; i < 6; i++) out.push({ d: `M${150 + (i % 3) * 30} ${200 + Math.floor(i / 3) * 90} q8 -14 16 0 q-8 14 -16 0`, w: 0.8 });
  out.push({ d: "M200 120 C204 90 214 70 230 60", w: 1.2 });
  return out;
}

const GEN: Record<Kind, (s: number) => P[]> = { sprig, fern, vervain, root, cassia, leaf: single, seed: seed_ };

export function Botanical({
  kind = "sprig", seed = 7, className = "", style, stroke = "currentColor", label, duration = 3.4, delay = 0.1, sway = false,
}: {
  kind?: Kind; seed?: number; className?: string; style?: CSSProperties; stroke?: string; label?: string;
  duration?: number; delay?: number; sway?: boolean;
}) {
  const paths = useMemo(() => GEN[kind](seed), [kind, seed]);
  const [ref, inView] = useInView<SVGSVGElement>({ margin: "0px 0px -5% 0px" });
  const vb = kind === "leaf" ? "0 0 300 420" : "0 0 400 600";
  return (
    <svg
      ref={ref}
      viewBox={vb}
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      className={`drawable ${inView ? "is-in" : ""} ${sway ? "sway-slow" : ""} ${className}`}
      style={{ ...style, ["--dur" as string]: `${duration}s` }}
      fill="none"
      stroke={stroke}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {paths.map((p, i) => (
        <path key={i} d={p.d} pathLength={1} strokeWidth={p.w ?? 1} vectorEffect="non-scaling-stroke"
          style={{ ["--delay" as string]: `${delay + Math.min(i * 0.025, 1.6)}s` }} />
      ))}
    </svg>
  );
}

/** The ridge line from the mockup: a drawn stroke, a late fill, a sulfur summit mark. */
export function Ridge({ className = "", fill = "#1F3A2B", summit = true }: { className?: string; fill?: string; summit?: boolean }) {
  const [ref, inView] = useInView<SVGSVGElement>();
  const d = "M0 120 L140 96 L230 104 L330 70 L420 86 L520 40 L600 62 L690 18 L770 54 L860 44 L960 80 L1060 58 L1160 92 L1270 76 L1400 110";
  return (
    <svg ref={ref} role="img" aria-label="Ridge line of the mountain" viewBox="0 0 1400 140" preserveAspectRatio="none"
      className={`drawable block w-full ${inView ? "is-in" : ""} ${className}`} style={{ ["--dur" as string]: "4s", ["--delay" as string]: ".3s" }}>
      <path className={`nodraw ${inView ? "fill-late" : "opacity-0"}`} d={d + " L1400 140 L0 140 Z"} fill={fill} />
      <path d={d} pathLength={1} fill="none" stroke={fill} strokeWidth={2.5} vectorEffect="non-scaling-stroke" />
      {summit && <path className={`nodraw ${inView ? "stamp-now" : "opacity-0"}`} style={{ ["--r" as string]: "0deg", ["--delay" as string]: "1.4s", transformOrigin: "700px 10px" }} d="M690 18 L700 4 L710 18" fill="none" stroke="#E3D34A" strokeWidth={3} />}
    </svg>
  );
}
