import React, { useState } from "react";
import { Link } from "react-router-dom";
import { SITE } from "../data/site";
import { money } from "../lib/order";
import useTitle from "../lib/useTitle";
import { LAST_ORDER_KEY } from "./Checkout";

function loadOrder() {
  try {
    return JSON.parse(window.sessionStorage.getItem(LAST_ORDER_KEY));
  } catch {
    return null;
  }
}

function OrderSent() {
  const [order] = useState(loadOrder);
  const [copied, setCopied] = useState(false);
  useTitle("Order sent");

  if (!order) {
    return (
      <div className="wrap page narrow center">
        <h1>No recent order</h1>
        <p className="lede">Orders you start on this device show up here.</p>
        <Link className="btn btn-primary" to="/catalog">
          Shop gifts
        </Link>
      </div>
    );
  }

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(order.message);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="wrap page narrow">
      <header className="page-head">
        <p className="eyebrow">Order {order.reference}</p>
        <h1>{order.paid ? "Thank you. Your order is in" : "One step left: press send in WhatsApp"}</h1>
        {order.paid ? (
          <p className="lede">
            {order.name ? `Thank you, ${order.name.split(" ")[0]}. ` : ""}
            Your payment went through (demo mode, nothing was charged) and Chana has your order. She’ll be in touch to confirm the details.
          </p>
        ) : (
          <p className="lede">
            {order.name ? `Thank you, ${order.name.split(" ")[0]}. ` : ""}
            Your order opened in WhatsApp as a message to Chana. It’s placed once
            you send it. She’ll reply to confirm
            {order.feeKnown ? "" : " the shipping rate"} and arrange payment.
          </p>
        )}
      </header>

      <div className="btn-row">
        <a className="btn btn-primary" href={order.url} target="_blank" rel="noopener noreferrer">
          {order.paid ? "Message Chana on WhatsApp" : "Open WhatsApp again"}
        </a>
        <button type="button" className="btn btn-ghost" onClick={copy}>
          {copied ? "Copied" : "Copy order text"}
        </button>
      </div>
      <p className="fine">
        No WhatsApp? Copy the order and text it to {SITE.phoneDisplay}, or call{" "}
        <a href={SITE.phoneHref}>{SITE.phoneDisplay}</a>.
      </p>

      <section className="panel receipt">
        <h2>Your order</h2>
        <ul className="receipt-lines">
          {order.lines.map((l) => (
            <li key={l.name} className="sum-row">
              <span>
                {l.name} <span className="muted">× {l.qty}</span>
              </span>
              <span className="num">{money(l.lineTotal)}</span>
            </li>
          ))}
        </ul>
        <div className="sum-row">
          <span>Delivery</span>
          <span>{order.methodLabel}</span>
        </div>
        <div className="sum-row total">
          <span>{order.paid ? "Paid (demo)" : order.feeKnown ? "Total" : "Total before shipping"}</span>
          <span className="num">{money(order.total)}</span>
        </div>
      </section>

      <Link className="link-arrow" to="/catalog">
        Keep shopping
      </Link>
    </div>
  );
}

export default OrderSent;
