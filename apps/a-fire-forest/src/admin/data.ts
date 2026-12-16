/** Small admin-only sample records that shared/admin/sample.ts does not cover. All invented. */
import { TODAY } from "@shared/admin/sample";

const ago = (d: number) => new Date(TODAY.getTime() - d * 86400000).toISOString();
const ahead = (d: number) => new Date(TODAY.getTime() + d * 86400000).toISOString().slice(0, 10);

export type Coupon = {
  id: string; code: string; description: string; type: "percent" | "fixed"; value: number; minOrderUsd: number | null;
  maxUses: number | null; onePerCustomer: boolean; used: number; startsAt: string | null; expiresAt: string | null; active: boolean; scope: string;
};
export const coupons: Coupon[] = [
  { id: "cp1", code: "WELCOME10", description: "First order, newsletter sign-up (sample)", type: "percent", value: 10, minOrderUsd: null, maxUses: null, onePerCustomer: true, used: 38, startsAt: "2026-01-01", expiresAt: null, active: true, scope: "Whole shop" },
  { id: "cp2", code: "RETREAT50", description: "Retreat guests, shop discount (sample)", type: "fixed", value: 5, minOrderUsd: 40, maxUses: 100, onePerCustomer: true, used: 12, startsAt: "2026-03-01", expiresAt: ahead(45), active: true, scope: "Whole shop" },
  { id: "cp3", code: "SEAMOSS15", description: "Sea moss promotion (sample)", type: "percent", value: 15, minOrderUsd: null, maxUses: 200, onePerCustomer: false, used: 200, startsAt: "2026-06-01", expiresAt: "2026-08-31", active: false, scope: "Sea moss category" },
  { id: "cp4", code: "SCHOOL2027", description: "School applicants, books only (sample)", type: "percent", value: 20, minOrderUsd: null, maxUses: 50, onePerCustomer: true, used: 3, startsAt: ahead(-5), expiresAt: ahead(120), active: true, scope: "Books" },
  { id: "cp5", code: "TRADEFAIR", description: "Trade fair visitors (sample)", type: "fixed", value: 10, minOrderUsd: 75, maxUses: 30, onePerCustomer: true, used: 9, startsAt: "2026-10-01", expiresAt: ahead(-10), active: true, scope: "Whole shop" },
];

const page = (id: string, title: string, slug: string, d: number) => ({
  id, title, slug, status: "Published" as const, when: null, updated: ago(d), author: "Website team (sample)",
  versions: [
    { at: ago(d), by: "Sample staff A", note: "Updated text and photos" },
    { at: ago(d + 21), by: "Priest Kailash (sample login)", note: "Reviewed and approved" },
    { at: ago(d + 60), by: "Imported from the current site", note: "First version" },
  ],
});
export const sitePages = [
  page("pg_home", "Home", "/", 2), page("pg_shop", "Shop", "/shop", 6), page("pg_retreats", "Retreats", "/retreats", 9),
  page("pg_school", "Herbal School", "/school", 12), page("pg_consult", "Consultations", "/consultations", 4), page("pg_webinars", "Webinars", "/webinars", 30),
  page("pg_wholesale", "Wholesale", "/wholesale", 15), page("pg_story", "Our story", "/story", 40), page("pg_answer", "The Answer", "/the-answer", 22),
  page("pg_terms", "Terms and conditions", "/terms-and-conditions", 3), page("pg_privacy", "Privacy policy", "/privacy-policy", 3),
];

export const homepageSections = [
  { id: "hero", label: "Opening photo and headline", visible: true },
  { id: "pillars", label: "Four ways in (Shop, Retreats, School, Consultations)", visible: true },
  { id: "featured", label: "Featured remedies", visible: true },
  { id: "story", label: "Priest Kailash story", visible: true },
  { id: "retreat", label: "Next retreat date", visible: true },
  { id: "testimonials", label: "Testimonials (only those with permission on file)", visible: true },
  { id: "webinars", label: "Latest webinars", visible: false },
  { id: "newsletter", label: "Newsletter sign-up", visible: true },
];

export const ROLES = ["Owner", "Sales", "Fulfilment", "Bookings", "Finance", "Consultation editor"] as const;
/** What each role can see: Full = view and change, View = read only, None = hidden. */
export const roleMatrix: { area: string; access: ("Full" | "View" | "None")[] }[] = [
  { area: "Dashboard", access: ["Full", "Full", "Full", "Full", "Full", "None"] },
  { area: "Orders", access: ["Full", "Full", "Full", "View", "View", "None"] },
  { area: "Products and inventory", access: ["Full", "View", "Full", "None", "View", "None"] },
  { area: "Discounts and carts", access: ["Full", "Full", "None", "None", "View", "None"] },
  { area: "Wholesale", access: ["Full", "Full", "None", "None", "View", "None"] },
  { area: "Payment plans, alerts, reports", access: ["Full", "View", "None", "View", "Full", "None"] },
  { area: "Calendar, retreats, school", access: ["Full", "View", "None", "Full", "View", "None"] },
  { area: "Consultations (bookings)", access: ["Full", "None", "None", "Full", "None", "Full"] },
  { area: "Consultation notes", access: ["Full", "None", "None", "None", "None", "Full"] },
  { area: "Customers", access: ["Full", "Full", "View", "View", "View", "None"] },
  { area: "Website and reviews", access: ["Full", "Full", "None", "None", "None", "None"] },
  { area: "Staff, roles, activity log", access: ["Full", "None", "None", "None", "None", "None"] },
];

export const audienceLabel: Record<string, string> = { b2c: "Customer", b2b: "Practitioner or trade", retreat: "Retreat guest" };
export const WEBINAR_CATEGORIES = ["nutrition", "herbal", "women", "men", "detox", "spiritual", "live sessions"];
export const OWNERS = ["Goddess Itopia (sales)", "Sample staff B", "Priest Kailash (sample login)"];
