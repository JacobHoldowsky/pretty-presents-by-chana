import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { DELIVERY_METHODS, whatsappLink } from "../data/site";
import { productImage } from "../data/products";
import { useCart } from "../lib/CartContext";
import Field from "../components/Field";
import useTitle from "../lib/useTitle";
import { buildOrderMessage, EMPTY_FORM, makeReference, money, totals } from "../lib/order";
import { addOrder } from "../lib/orders";

const FORM_KEY = "ppc-checkout-v1";
export const LAST_ORDER_KEY = "ppc-last-order-v1";

function loadForm() {
  try {
    return { ...EMPTY_FORM, ...JSON.parse(window.sessionStorage.getItem(FORM_KEY)) };
  } catch {
    return EMPTY_FORM;
  }
}

function today() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

function Checkout() {
  const { lines, clear } = useCart();
  const navigate = useNavigate();
  const [form, setForm] = useState(loadForm);
  const [pay, setPay] = useState("card");
  useTitle("Checkout");

  const update = (patch) =>
    setForm((prev) => {
      const next = { ...prev, ...patch };
      try {
        window.sessionStorage.setItem(FORM_KEY, JSON.stringify(next));
      } catch {
        /* ignore */
      }
      return next;
    });
  const bind = (name) => ({
    id: `co-${name}`,
    name,
    value: form[name],
    onChange: (e) => update({ [name]: e.target.value }),
  });

  if (lines.length === 0) {
    return (
      <div className="wrap page narrow center">
        <h1>Your bag is empty</h1>
        <p className="lede">Add a gift package and come back to check out.</p>
        <Link className="btn btn-primary" to="/catalog">
          Shop gifts
        </Link>
      </div>
    );
  }

  const t = totals(lines, form.delivery);
  // A card can only be charged once the total is final; shipping is quoted by Chana first.
  const byCard = pay === "card" && t.feeKnown;

  const onSubmit = (e) => {
    e.preventDefault();
    const reference = makeReference();
    const message = buildOrderMessage({ reference, lines, form });
    const url = whatsappLink(message);
    const now = new Date().toISOString();
    addOrder({
      reference,
      kind: "order",
      createdAt: now,
      customer: { name: form.name.trim(), phone: form.phone.trim(), email: form.email.trim() },
      lines: lines.map((l) => ({ name: l.product.name, qty: l.qty, lineTotal: l.lineTotal, options: l.optionList })),
      deliveryLabel: t.method.label,
      address: t.method.needsAddress
        ? [form.recipient.trim(), form.address1.trim(), form.address2.trim(), `${form.city.trim()}, ${form.state.trim()} ${form.zip.trim()}`].filter(Boolean).join(", ")
        : "",
      neededBy: form.neededBy,
      giftMessage: form.giftMessage.trim(),
      notes: form.notes.trim(),
      total: t.total,
      totalFinal: t.feeKnown,
      payment: byCard ? { status: "paid", method: "Card (demo)", paidAt: now } : { status: "to-bill", method: "Arranged with Chana" },
      status: "new",
    });
    try {
      window.sessionStorage.setItem(
        LAST_ORDER_KEY,
        JSON.stringify({
          reference,
          paid: byCard,
          message,
          url,
          name: form.name.trim(),
          methodLabel: t.method.label,
          feeKnown: t.feeKnown,
          total: t.total,
          lines: lines.map((l) => ({ name: l.product.name, qty: l.qty, lineTotal: l.lineTotal })),
        })
      );
      window.sessionStorage.removeItem(FORM_KEY);
    } catch {
      /* ignore */
    }
    if (!byCard) window.open(url, "_blank", "noopener");
    clear();
    navigate("/order-sent");
  };

  return (
    <div className="wrap page">
      <header className="page-head">
        <p className="eyebrow">Checkout</p>
        <h1>Complete your order</h1>
      </header>

      <form className="checkout" onSubmit={onSubmit}>
        <div className="checkout-main">
          <section className="panel">
            <h2><span className="step">1</span> Your details</h2>
            <div className="fields two">
              <Field id="co-name" label="Full name">
                <input {...bind("name")} type="text" autoComplete="name" required />
              </Field>
              <Field id="co-phone" label="Phone">
                <input {...bind("phone")} type="tel" autoComplete="tel" required />
              </Field>
            </div>
            <Field id="co-email" label="Email" optional>
              <input {...bind("email")} type="email" autoComplete="email" />
            </Field>
          </section>

          <section className="panel">
            <h2><span className="step">2</span> Delivery</h2>
            <div className="methods" role="radiogroup" aria-label="Delivery method">
              {DELIVERY_METHODS.map((m) => (
                <label key={m.id} className="method">
                  <input
                    type="radio"
                    id={`co-delivery-${m.id}`}
                    name="delivery"
                    value={m.id}
                    checked={form.delivery === m.id}
                    onChange={() => update({ delivery: m.id })}
                  />
                  <span className="method-text">
                    <strong>{m.label}</strong>
                    <span>{m.detail}</span>
                  </span>
                  <span className="method-fee num">
                    {m.fee === null ? "Quoted" : m.fee === 0 ? "Free" : money(m.fee)}
                  </span>
                </label>
              ))}
            </div>

            {t.method.needsAddress && (
              <div className="address">
                <Field id="co-recipient" label="Recipient name" optional hint="Leave blank if it’s going to you.">
                  <input {...bind("recipient")} type="text" />
                </Field>
                <Field id="co-address1" label="Street address">
                  <input {...bind("address1")} type="text" autoComplete="address-line1" required />
                </Field>
                <Field id="co-address2" label="Apartment, suite, etc." optional>
                  <input {...bind("address2")} type="text" autoComplete="address-line2" />
                </Field>
                <div className="fields three">
                  <Field id="co-city" label="City">
                    <input {...bind("city")} type="text" autoComplete="address-level2" required />
                  </Field>
                  <Field id="co-state" label="State">
                    <input {...bind("state")} type="text" autoComplete="address-level1" maxLength={2} required />
                  </Field>
                  <Field id="co-zip" label="ZIP code">
                    <input {...bind("zip")} type="text" inputMode="numeric" autoComplete="postal-code" pattern="[0-9]{5}(-[0-9]{4})?" title="5-digit ZIP code" required />
                  </Field>
                </div>
              </div>
            )}

            <Field id="co-neededBy" label="Needed by" optional>
              <input {...bind("neededBy")} type="date" min={today()} className="date" />
            </Field>
          </section>

          <section className="panel">
            <h2><span className="step">3</span> Gift message</h2>
            <Field id="co-giftMessage" label="Message for the card" optional>
              <textarea {...bind("giftMessage")} rows={3} maxLength={300} />
            </Field>
            <Field id="co-notes" label="Notes for Chana" optional hint="Colors, substitutions, timing or anything else she should know.">
              <textarea {...bind("notes")} rows={2} maxLength={300} />
            </Field>
          </section>

          <section className="panel">
            <h2><span className="step">4</span> Payment</h2>
            <div className="methods" role="radiogroup" aria-label="Payment method">
              <label className="method">
                <input type="radio" name="pay" value="card" checked={byCard} disabled={!t.feeKnown} onChange={() => setPay("card")} />
                <span className="method-text">
                  <strong>Pay by card</strong>
                  <span>{t.feeKnown ? "Pay now and your order is confirmed." : "Available once Chana confirms the shipping rate."}</span>
                </span>
                <span className="demo-tag">Demo</span>
              </label>
              <label className="method">
                <input type="radio" name="pay" value="whatsapp" checked={!byCard} onChange={() => setPay("whatsapp")} />
                <span className="method-text">
                  <strong>Arrange payment with Chana</strong>
                  <span>Send your order on WhatsApp and she’ll confirm and bill you.</span>
                </span>
              </label>
            </div>
            {byCard && (
              <div className="demo-card">
                <p className="demo-note">
                  <strong>Demo mode. No card is charged.</strong> This shows how card payment will work. The test card below is filled in for you.
                </p>
                <div className="fields three">
                  <Field id="co-card" label="Card number">
                    <input id="co-card" type="text" value="4242 4242 4242 4242" readOnly />
                  </Field>
                  <Field id="co-exp" label="Expires">
                    <input id="co-exp" type="text" value="12 / 34" readOnly />
                  </Field>
                  <Field id="co-cvc" label="CVC">
                    <input id="co-cvc" type="text" value="123" readOnly />
                  </Field>
                </div>
              </div>
            )}
          </section>
        </div>

        <aside className="summary" aria-label="Order summary">
          <h2>Order summary</h2>
          <ul className="summary-lines">
            {lines.map((l) => (
              <li key={l.key}>
                <img src={productImage(l.product.slug)} alt="" width="56" height="56" />
                <div>
                  <p>
                    {l.product.name} <span className="muted">× {l.qty}</span>
                  </p>
                  {l.optionList.map((o) => (
                    <p key={o.label} className="line-opt">
                      {o.label}: {o.value}
                    </p>
                  ))}
                </div>
                <span className="num">{money(l.lineTotal)}</span>
              </li>
            ))}
          </ul>
          <div className="sum-row">
            <span>Subtotal</span>
            <span className="num">{money(t.subtotal)}</span>
          </div>
          <div className="sum-row">
            <span>{t.method.label}</span>
            <span className="num">{!t.feeKnown ? "Quoted by Chana" : t.fee === 0 ? "Free" : money(t.fee)}</span>
          </div>
          <div className="sum-row total">
            <span>{t.feeKnown ? "Total" : "Total before shipping"}</span>
            <span className="num">{money(t.total)}</span>
          </div>
          <button type="submit" className="btn btn-primary btn-block">
            {byCard ? `Pay ${money(t.total)} (demo)` : "Send order on WhatsApp"}
          </button>
          <p className="fine">
            {byCard
              ? "Demo mode: nothing is charged. Chana is alerted and confirms your order."
              : "This opens WhatsApp with your order filled in. Press send there to place it. Chana confirms your order and arranges payment with you."}
          </p>
        </aside>
      </form>
    </div>
  );
}

export default Checkout;
