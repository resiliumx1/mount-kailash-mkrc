import { tasks as modelTasks, type Task } from "@shared/admin/model";
import { customerById, planBalance, TODAY, type Order } from "@shared/admin/sample";
import type { AdminState } from "./store";

export const isPaid = (o: Order) => o.payment === "paid" || o.payment === "partially_refunded";
export const net = (o: Order) => o.totalUsd - o.refundedUsd;

/** Same tasks as the shared model, recounted from the live preview state so actions move the numbers. */
export function liveTasks(s: AdminState): Task[] {
  const real = s.orders.filter((o) => !o.isTest);
  const count: Record<string, number> = {
    pack: real.filter((o) => o.payment === "paid" && o.fulfilment === "unfulfilled").length,
    alerts: s.alerts.filter((a) => a.status !== "resolved").length,
    pickup: real.filter((o) => o.fulfilment === "ready_for_pickup").length,
    overdue: s.plans.filter((p) => !p.isTest && p.status === "overdue").length,
    leads: s.leads.filter((l) => !l.owner).length,
    stock: s.inventory.filter((r) => r.kind === "Physical" && (!r.tracked || r.stLucia <= r.lowAt)).length,
    reviews: s.reviews.filter((r) => r.status === "pending").length,
    followups: s.bookings.filter((b) => b.followUpDue).length,
    deposits: s.bookings.filter((b) => b.kind === "Retreat" && b.status === "pending_payment").length,
    applications: s.students.filter((x) => x.status === "applied").length,
    carts: s.carts.filter((c) => c.status === "open" && customerById(c.customerId).consent.email).length,
  };
  const order: Record<Task["urgency"], number> = { now: 0, today: 1, "this week": 2 };
  // model.tasks drops zero counts; re-add the full list from its definitions.
  const defs = modelTasks.length ? modelTasks : [];
  return defs.map((t) => ({ ...t, count: count[t.id] ?? t.count })).filter((t) => t.count > 0).sort((a, b) => order[a.urgency] - order[b.urgency]);
}

export function navBadges(s: AdminState): Record<string, number> {
  const real = s.orders.filter((o) => !o.isTest);
  return {
    "/admin/orders": real.filter((o) => o.payment === "paid" && o.fulfilment === "unfulfilled").length,
    "/admin/payment-alerts": s.alerts.filter((a) => a.status !== "resolved").length,
    "/admin/payment-plans": s.plans.filter((p) => !p.isTest && p.status === "overdue").length,
    "/admin/reviews": s.reviews.filter((r) => r.status === "pending").length,
    "/admin/wholesale": s.leads.filter((l) => !l.owner).length,
    "/admin/consultations": s.bookings.filter((b) => b.followUpDue).length,
  };
}

export function customerRec(s: AdminState, id: string) {
  const c = customerById(id);
  const orders = s.orders.filter((o) => o.customerId === id);
  const plans = s.plans.filter((p) => p.customerId === id);
  const bookings = s.bookings.filter((b) => b.customerId === id);
  const carts = s.carts.filter((x) => x.customerId === id);
  const school = s.students.filter((x) => x.customerId === id);
  const spentUsd = orders.filter((o) => !o.isTest && isPaid(o)).reduce((t, o) => t + net(o), 0);
  const balanceUsd = plans.filter((p) => p.status !== "cancelled" && !p.isTest).reduce((t, p) => t + planBalance(p), 0);
  const last = orders.map((o) => o.createdAt).sort().pop() ?? null;
  return { customer: c, orders, plans, bookings, carts, school, spentUsd, balanceUsd, lastOrder: last };
}

export const daysUntil = (iso: string) => Math.round((new Date(iso.length === 10 ? iso + "T12:00:00Z" : iso).getTime() - TODAY.getTime()) / 86400000);
export { TODAY };
