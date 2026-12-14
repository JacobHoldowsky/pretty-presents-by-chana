import { findProduct } from "../data/products";
import { DELIVERY_METHODS, SITE } from "../data/site";

export const money = (n) =>
  `$${Number.isInteger(n) ? n : n.toFixed(2)}`;

export function lineKey(slug, options = {}) {
  const parts = Object.keys(options)
    .sort()
    .filter((k) => options[k])
    .map((k) => `${k}=${options[k]}`);
  return [slug, ...parts].join("|");
}

// Turns stored cart lines into priced lines, dropping anything no longer sold.
export function resolveLines(items) {
  return items
    .map((item) => {
      const product = findProduct(item.slug);
      if (!product) return null;
      const optionList = (product.options || [])
        .filter((o) => item.options && item.options[o.id])
        .map((o) => ({ label: o.label, value: item.options[o.id] }));
      return {
        key: item.key,
        product,
        qty: item.qty,
        optionList,
        lineTotal: product.price * item.qty,
      };
    })
    .filter(Boolean);
}

export function totals(lines, deliveryId) {
  const method =
    DELIVERY_METHODS.find((m) => m.id === deliveryId) || DELIVERY_METHODS[0];
  const subtotal = lines.reduce((sum, l) => sum + l.lineTotal, 0);
  const feeKnown = method.fee !== null;
  return {
    method,
    subtotal,
    fee: method.fee,
    feeKnown,
    total: subtotal + (feeKnown ? method.fee : 0),
    itemCount: lines.reduce((sum, l) => sum + l.qty, 0),
  };
}

export function makeReference(now = new Date(), rand = Math.random) {
  const mm = String(now.getMonth() + 1).padStart(2, "0");
  const dd = String(now.getDate()).padStart(2, "0");
  const n = String(Math.floor(rand() * 9000) + 1000);
  return `PP-${mm}${dd}-${n}`;
}

// The plain-text order Chana receives on WhatsApp.
export function buildOrderMessage({ reference, lines, form }) {
  const t = totals(lines, form.delivery);
  const out = [`New order for ${SITE.name}`, `Order ${reference}`, ""];

  lines.forEach((l) => {
    out.push(`${l.qty} x ${l.product.name} (${money(l.lineTotal)})`);
    l.optionList.forEach((o) => out.push(`   ${o.label}: ${o.value}`));
  });

  out.push("", `Subtotal: ${money(t.subtotal)}`);
  if (t.feeKnown) {
    out.push(`${t.method.label}: ${t.fee === 0 ? "Free" : money(t.fee)}`);
    out.push(`Total: ${money(t.total)}`);
  } else {
    out.push(`${t.method.label}: rate to be confirmed`);
    out.push(`Total before shipping: ${money(t.total)}`);
  }

  out.push("", `From: ${form.name.trim()}`, `Phone: ${form.phone.trim()}`);
  if (form.email.trim()) out.push(`Email: ${form.email.trim()}`);

  if (t.method.needsAddress) {
    out.push(
      "",
      `Deliver to: ${form.recipient.trim() || form.name.trim()}`,
      form.address1.trim()
    );
    if (form.address2.trim()) out.push(form.address2.trim());
    out.push(`${form.city.trim()}, ${form.state.trim()} ${form.zip.trim()}`);
  }

  if (form.neededBy) out.push("", `Needed by: ${form.neededBy}`);
  if (form.giftMessage.trim())
    out.push("", `Gift message: ${form.giftMessage.trim()}`);
  if (form.notes.trim()) out.push("", `Notes: ${form.notes.trim()}`);

  return out.join("\n");
}

export const EMPTY_FORM = {
  name: "",
  phone: "",
  email: "",
  delivery: "pickup",
  recipient: "",
  address1: "",
  address2: "",
  city: "",
  state: "NY",
  zip: "",
  neededBy: "",
  giftMessage: "",
  notes: "",
};

// A short enquiry (custom gift, corporate order) as a WhatsApp message.
// rows: [label, value] pairs; empty values are left out.
export function buildInquiry(heading, rows) {
  const lines = rows
    .map(([label, value]) => [label, String(value || "").trim()])
    .filter(([, value]) => value)
    .map(([label, value]) => `${label.replace(/\?$/, "")}: ${value}`);
  return [heading, "", ...lines].join("\n");
}
