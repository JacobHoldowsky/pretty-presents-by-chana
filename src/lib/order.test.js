import {
  buildOrderMessage,
  EMPTY_FORM,
  lineKey,
  makeReference,
  resolveLines,
  totals,
} from "./order";

const items = [
  { key: "a", slug: "serenity", qty: 2, options: {} },
  { key: "b", slug: "home-and-kitchen", qty: 1, options: { servers: "Gold" } },
  { key: "c", slug: "discontinued", qty: 1, options: {} },
];

test("resolves cart lines and drops unknown products", () => {
  const lines = resolveLines(items);
  expect(lines).toHaveLength(2);
  expect(lines[0].lineTotal).toBe(112);
  expect(lines[1].optionList).toEqual([{ label: "Salad servers", value: "Gold" }]);
});

test("totals by delivery method", () => {
  const lines = resolveLines(items);
  expect(totals(lines, "pickup")).toMatchObject({ subtotal: 184, total: 184, itemCount: 3 });
  expect(totals(lines, "local")).toMatchObject({ fee: 10, total: 194 });
  expect(totals(lines, "ship")).toMatchObject({ feeKnown: false, total: 184 });
});

test("line keys separate different options", () => {
  expect(lineKey("x", { a: "1" })).not.toBe(lineKey("x", { a: "2" }));
  expect(lineKey("x", { a: "" })).toBe(lineKey("x"));
});

test("reference format", () => {
  expect(makeReference(new Date(2026, 11, 14), () => 0.5)).toBe("PP-1214-5500");
});

test("order message for local delivery", () => {
  const msg = buildOrderMessage({
    reference: "PP-1214-5500",
    lines: resolveLines(items),
    form: {
      ...EMPTY_FORM,
      name: "Dina H.",
      phone: "555-0100",
      delivery: "local",
      recipient: "Mrs. Levy",
      address1: "12 Main St",
      city: "Cedarhurst",
      zip: "11516",
      giftMessage: "Mazel tov!",
    },
  });
  expect(msg).toContain("2 x Serenity ($112)");
  expect(msg).toContain("   Salad servers: Gold");
  expect(msg).toContain("Local delivery: $10");
  expect(msg).toContain("Total: $194");
  expect(msg).toContain("Deliver to: Mrs. Levy\n12 Main St\nCedarhurst, NY 11516");
  expect(msg).toContain("Gift message: Mazel tov!");
});

test("shipping orders never state a final total", () => {
  const msg = buildOrderMessage({
    reference: "r",
    lines: resolveLines(items),
    form: { ...EMPTY_FORM, name: "A", phone: "1", delivery: "ship", address1: "x", city: "y", zip: "z" },
  });
  expect(msg).toContain("Nationwide shipping: rate to be confirmed");
  expect(msg).toContain("Total before shipping: $184");
  expect(msg).not.toMatch(/^Total: /m);
});

test("inquiry message skips empty answers", () => {
  const { buildInquiry } = require("./order");
  expect(buildInquiry("Custom gift request", [["Name", " Dina "], ["Budget", ""], ["Occasion", "Birthday"]])).toBe(
    "Custom gift request\n\nName: Dina\nOccasion: Birthday"
  );
});
