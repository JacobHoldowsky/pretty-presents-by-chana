import { SITE } from "../data/site";
import { money } from "./order";

// Demo order book. Orders are kept in this browser only; the live version would
// keep them on a server so Chana sees every customer's order behind her own login.
const KEY = "ppc-orders-v1";

export const STATUSES = [
  { id: "new", label: "New" },
  { id: "in-progress", label: "In progress" },
  { id: "delivered", label: "Delivered" },
];

const daysAgo = (n, hour = 11) => {
  const d = new Date();
  d.setDate(d.getDate() - n);
  d.setHours(hour, 20, 0, 0);
  return d.toISOString();
};

export function sampleOrders() {
  return [
    {
      reference: "PP-SAMPLE-1",
      sample: true,
      kind: "order",
      createdAt: daysAgo(0, 9),
      customer: { name: "Rivka Stein", phone: "516-555-0142", email: "" },
      lines: [{ name: "Shabbos Set", qty: 2, lineTotal: 104, options: [] }],
      deliveryLabel: "Local delivery",
      address: "12 Sample Lane, Cedarhurst, NY 11516",
      neededBy: "",
      giftMessage: "Mazel tov on the new home!",
      notes: "",
      total: 114,
      totalFinal: true,
      payment: { status: "paid", method: "Card (demo)", paidAt: daysAgo(0, 9) },
      status: "new",
    },
    {
      reference: "PP-SAMPLE-2",
      sample: true,
      kind: "request",
      createdAt: daysAgo(1, 15),
      customer: { name: "Five Towns Dental", phone: "516-555-0177", email: "" },
      lines: [],
      details: [
        ["Request", "Corporate gifting"],
        ["Number of gifts", "25"],
        ["Budget per gift", "$50"],
        ["Occasion", "Staff appreciation"],
      ],
      deliveryLabel: "To be arranged",
      address: "",
      neededBy: "",
      giftMessage: "",
      notes: "",
      total: null,
      totalFinal: false,
      payment: { status: "to-bill", method: "Quote to send" },
      status: "new",
    },
    {
      reference: "PP-SAMPLE-3",
      sample: true,
      kind: "order",
      createdAt: daysAgo(2, 13),
      customer: { name: "Dovid Katz", phone: "718-555-0119", email: "" },
      lines: [
        { name: "Host Package", qty: 1, lineTotal: 68, options: [{ label: "Monogram letter", value: "K" }] },
        { name: "Serenity", qty: 1, lineTotal: 56, options: [] },
      ],
      deliveryLabel: "Pick up in Bayswater",
      address: "",
      neededBy: "",
      giftMessage: "",
      notes: "Picking up Thursday evening.",
      total: 124,
      totalFinal: true,
      payment: { status: "to-bill", method: "Arranged with Chana" },
      status: "in-progress",
    },
    {
      reference: "PP-SAMPLE-4",
      sample: true,
      kind: "order",
      createdAt: daysAgo(6, 10),
      customer: { name: "Leah Gold", phone: "347-555-0188", email: "" },
      lines: [{ name: "Thank My Teacher", qty: 3, lineTotal: 108, options: [{ label: "Wine", value: "Bartenura" }] }],
      deliveryLabel: "Pick up in Bayswater",
      address: "",
      neededBy: "",
      giftMessage: "Thank you for a wonderful year.",
      notes: "",
      total: 108,
      totalFinal: true,
      payment: { status: "paid", method: "Card (demo)", paidAt: daysAgo(6, 10) },
      status: "delivered",
    },
  ];
}

function read() {
  try {
    const v = JSON.parse(window.localStorage.getItem(KEY));
    return Array.isArray(v) ? v : null;
  } catch {
    return null;
  }
}

function write(list) {
  try {
    window.localStorage.setItem(KEY, JSON.stringify(list));
  } catch {
    /* storage full or blocked: the dashboard just won't remember */
  }
  return list;
}

export const getOrders = () => read() || write(sampleOrders());
export const addOrder = (order) => write([order, ...getOrders()]);
export const resetOrders = () => write(sampleOrders());
export const updateOrder = (reference, patch) =>
  write(getOrders().map((o) => (o.reference === reference ? { ...o, ...patch } : o)));

export function summarize(orders) {
  const toBill = orders.filter((o) => o.payment.status === "to-bill");
  const paid = orders.filter((o) => o.payment.status === "paid");
  const sum = (list) => list.reduce((n, o) => n + (o.total || 0), 0);
  return {
    newCount: orders.filter((o) => o.status === "new").length,
    inProgress: orders.filter((o) => o.status === "in-progress").length,
    toBillCount: toBill.length,
    toBillTotal: sum(toBill),
    toQuote: toBill.filter((o) => o.total === null).length,
    paidCount: paid.length,
    paidTotal: sum(paid),
  };
}

// The alert Chana gets for a new order. In the demo it is only shown, never sent.
export function alertText(o) {
  const out = [`New ${o.kind === "request" ? "request" : "order"} ${o.reference}`, `${o.customer.name || "A customer"}${o.customer.phone ? `, ${o.customer.phone}` : ""}`, ""];
  o.lines.forEach((l) => out.push(`${l.qty} x ${l.name} (${money(l.lineTotal)})`));
  (o.details || []).forEach(([label, value]) => out.push(`${label}: ${value}`));
  out.push("", `Delivery: ${o.deliveryLabel}`);
  if (o.total !== null) out.push(`Total: ${money(o.total)}${o.totalFinal ? "" : " before shipping"}`);
  out.push(o.payment.status === "paid" ? `Paid: ${o.payment.method}` : "Still to bill");
  return out.join("\n");
}

// A WhatsApp message from Chana to the customer asking for payment.
export function paymentRequestLink(o, amount) {
  let digits = String(o.customer.phone || "").replace(/\D/g, "");
  if (digits.length === 10) digits = `1${digits}`;
  if (digits.length < 11) return null;
  const first = (o.customer.name || "").trim().split(" ")[0];
  const text = `Hi${first ? ` ${first}` : ""}, this is Chana from ${SITE.name}. Your order ${o.reference} comes to ${money(amount)}. Reply here and I'll arrange payment with you. Thank you!`;
  return `https://wa.me/${digits}?text=${encodeURIComponent(text)}`;
}
