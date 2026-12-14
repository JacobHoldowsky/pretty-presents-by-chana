import { alertText, paymentRequestLink, sampleOrders, summarize } from "./orders";

test("summary separates paid from still to bill", () => {
  const s = summarize(sampleOrders());
  expect(s.paidTotal).toBe(114 + 108);
  expect(s.toBillTotal).toBe(124);
  expect(s.toBillCount).toBe(2);
  expect(s.toQuote).toBe(1);
  expect(s.newCount).toBe(2);
});

test("payment request goes to the customer's number with the amount", () => {
  const order = sampleOrders()[2];
  const url = paymentRequestLink(order, 124);
  expect(url.startsWith("https://wa.me/17185550119?text=")).toBe(true);
  expect(decodeURIComponent(url)).toContain("comes to $124");
  expect(paymentRequestLink({ ...order, customer: { name: "A", phone: "" } }, 10)).toBeNull();
});

test("alert says whether the order is paid", () => {
  const [paid, , unpaid] = sampleOrders();
  expect(alertText(paid)).toContain("Paid: Card (demo)");
  expect(alertText(unpaid)).toContain("Still to bill");
});
