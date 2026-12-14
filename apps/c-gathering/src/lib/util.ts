import { useEffect } from "react";

export const SCHOOL_ENROL = "https://herbalphysicianschoolmountkailash.netlify.app/mount-kailash-enrollment";
export const SCHOOL_SITE = "https://herbalphysicianschoolmountkailash.netlify.app";

export function useTitle(title: string) {
  useEffect(() => {
    document.title = title;
  }, [title]);
}

const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const MON = MONTHS.map((m) => m.slice(0, 3));
const DAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

/** Parse YYYY-MM-DD as a local calendar date (no timezone drift). */
export function d(iso: string) {
  const [y, m, dd] = iso.slice(0, 10).split("-").map(Number);
  return new Date(y, m - 1, dd);
}
export const iso = (x: Date) => `${x.getFullYear()}-${String(x.getMonth() + 1).padStart(2, "0")}-${String(x.getDate()).padStart(2, "0")}`;
export const fmtDay = (x: Date) => `${x.getDate()} ${MONTHS[x.getMonth()]}`;
export const fmtDayShort = (x: Date) => `${x.getDate()} ${MON[x.getMonth()]}`;
export const fmtFull = (x: Date) => `${DAYS[x.getDay()]} ${x.getDate()} ${MONTHS[x.getMonth()]} ${x.getFullYear()}`;
export const monthName = (i: number) => MONTHS[i];
export const monShort = (i: number) => MON[i];
export const dayName = (i: number) => DAYS[i];
export function fmtRange(a: string, b: string) {
  const x = d(a), y = d(b);
  if (x.getMonth() === y.getMonth()) return `${x.getDate()}–${y.getDate()} ${MONTHS[x.getMonth()]} ${y.getFullYear()}`;
  return `${fmtDayShort(x)} – ${fmtDayShort(y)} ${y.getFullYear()}`;
}
export const nightsBetween = (a: string, b: string) => Math.round((d(b).getTime() - d(a).getTime()) / 86400000);

export const usd = (n: number) =>
  `US$${n.toLocaleString("en-US", { minimumFractionDigits: n % 1 ? 2 : 0, maximumFractionDigits: 2 })}`;

/** Strip HTML and stray whitespace from DB descriptions. */
export function clean(s: string | null | undefined) {
  return (s ?? "").replace(/<[^>]+>/g, " ").replace(/\r/g, "").replace(/[ \t]+/g, " ").trim();
}
export function paras(s: string | null | undefined) {
  return clean(s).split(/\n+/).map((p) => p.trim()).filter(Boolean);
}
export const emailOk = (s: string) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(s.trim());

/** Upcoming consultation openings: Tue + Thu, 14:00–17:00 St Lucia time, 45 min + 15 min buffer, 24h notice, 60 days ahead. */
export function consultDays(from = new Date(), ahead = 60) {
  const out: Date[] = [];
  const start = new Date(from.getFullYear(), from.getMonth(), from.getDate() + 1);
  for (let i = 0; i < ahead; i++) {
    const x = new Date(start.getFullYear(), start.getMonth(), start.getDate() + i);
    if (x.getDay() === 2 || x.getDay() === 4) out.push(x);
  }
  return out;
}
export const CONSULT_TIMES = ["2:00 pm", "3:00 pm", "4:00 pm"];

export const fmtLong = (s: string | null | undefined) => {
  if (!s) return "";
  const x = d(s.slice(0, 10));
  return `${x.getDate()} ${MONTHS[x.getMonth()]} ${x.getFullYear()}`;
};

export const luhn = (n: string) => {
  const s = n.replace(/\D/g, "");
  if (s.length < 13) return false;
  let sum = 0;
  for (let i = 0; i < s.length; i++) { let x = +s[s.length - 1 - i]; if (i % 2) { x *= 2; if (x > 9) x -= 9; } sum += x; }
  return sum % 10 === 0;
};
