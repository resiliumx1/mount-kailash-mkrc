import { customerById } from "@shared/admin/sample";
import type { State } from "./store";

/** Live counts for the dashboard tasks and sidebar badges, recomputed from preview state. Test records never count. */
export function liveCounts(s: State) {
  const real = s.orders.filter((o) => !o.isTest);
  return {
    pack: real.filter((o) => o.payment === "paid" && o.fulfilment === "unfulfilled").length,
    pickup: real.filter((o) => o.fulfilment === "ready_for_pickup").length,
    alerts: s.alerts.filter((a) => a.status !== "resolved").length,
    overdue: s.plans.filter((p) => !p.isTest && p.status === "overdue").length,
    leads: s.leads.filter((l) => !l.owner && l.status !== "lost").length,
    stock: s.inventory.filter((r) => r.kind === "Physical" && (!r.tracked || r.stLucia <= r.lowAt)).length,
    reviews: s.reviews.filter((r) => r.status === "pending").length,
    followups: s.bookings.filter((b) => b.followUpDue).length,
    deposits: s.bookings.filter((b) => b.kind === "Retreat" && b.status === "pending_payment").length,
    applications: s.students.filter((x) => x.status === "applied").length,
    carts: s.carts.filter((c) => c.status === "open" && customerById(c.customerId).consent.email).length,
  };
}
export const taskCount: Record<string, keyof ReturnType<typeof liveCounts>> = {
  pack: "pack", alerts: "alerts", pickup: "pickup", overdue: "overdue", leads: "leads", stock: "stock",
  reviews: "reviews", followups: "followups", deposits: "deposits", applications: "applications", carts: "carts",
};
