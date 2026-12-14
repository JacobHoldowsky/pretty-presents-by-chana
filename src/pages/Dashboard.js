import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { money } from "../lib/order";
import { alertText, getOrders, paymentRequestLink, resetOrders, STATUSES, summarize, updateOrder } from "../lib/orders";
import useTitle from "../lib/useTitle";

const FILTERS = [
  { id: "all", label: "All", test: () => true },
  { id: "new", label: "New", test: (o) => o.status === "new" },
  { id: "in-progress", label: "In progress", test: (o) => o.status === "in-progress" },
  { id: "delivered", label: "Delivered", test: (o) => o.status === "delivered" },
  { id: "to-bill", label: "To bill", test: (o) => o.payment.status === "to-bill" },
  { id: "paid", label: "Paid", test: (o) => o.payment.status === "paid" },
];

const when = (iso) => new Date(iso).toLocaleDateString(undefined, { month: "short", day: "numeric" });
const statusLabel = (id) => (STATUSES.find((s) => s.id === id) || STATUSES[0]).label;
const itemsLine = (o) => (o.lines.length ? o.lines.map((l) => `${l.qty} × ${l.name}`).join(", ") : (o.details || [])[0]?.[1] || "Request");

const PayBadge = ({ order }) =>
  order.payment.status === "paid" ? <span className="badge badge-paid">Paid</span> : <span className="badge badge-bill">{order.total === null ? "To quote" : "To bill"}</span>;

function Detail({ order, onChange }) {
  const [amount, setAmount] = useState(order.total === null ? "" : String(order.total));
  useEffect(() => setAmount(order.total === null ? "" : String(order.total)), [order.reference, order.total]);
  const value = Number(amount);
  const valid = amount !== "" && Number.isFinite(value) && value > 0;
  const requestUrl = valid ? paymentRequestLink(order, value) : null;
  const saveAmount = () => valid && onChange({ total: value, totalFinal: true });

  return (
    <section className="panel dash-detail" aria-label={`Order ${order.reference}`}>
      <header className="dash-detail-head">
        <div>
          <p className="eyebrow">
            {order.kind === "request" ? "Request" : "Order"} {order.reference}
            {order.sample ? " · sample" : ""}
          </p>
          <h2>{order.customer.name || "Customer"}</h2>
        </div>
        <PayBadge order={order} />
      </header>

      <p className="dash-contact">
        {order.customer.phone ? <a href={`tel:${order.customer.phone.replace(/[^\d+]/g, "")}`}>{order.customer.phone}</a> : <span className="muted">No phone on the request. It arrives with their WhatsApp message.</span>}
        {order.customer.email ? <a href={`mailto:${order.customer.email}`}>{order.customer.email}</a> : null}
        <span className="muted">Placed {when(order.createdAt)}</span>
      </p>

      {order.lines.length > 0 && (
        <ul className="receipt-lines">
          {order.lines.map((l, i) => (
            <li key={i} className="sum-row">
              <span>
                {l.name} <span className="muted">× {l.qty}</span>
                {l.options.map((o) => (
                  <span key={o.label} className="line-opt">
                    {" "}
                    · {o.label}: {o.value}
                  </span>
                ))}
              </span>
              <span className="num">{money(l.lineTotal)}</span>
            </li>
          ))}
        </ul>
      )}
      <dl className="dash-facts">
        {(order.details || []).map(([label, v]) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>{v}</dd>
          </div>
        ))}
        <div>
          <dt>Delivery</dt>
          <dd>
            {order.deliveryLabel}
            {order.address ? `: ${order.address}` : ""}
          </dd>
        </div>
        {order.neededBy ? (
          <div>
            <dt>Needed by</dt>
            <dd>{order.neededBy}</dd>
          </div>
        ) : null}
        {order.giftMessage ? (
          <div>
            <dt>Gift message</dt>
            <dd>{order.giftMessage}</dd>
          </div>
        ) : null}
        {order.notes ? (
          <div>
            <dt>Notes</dt>
            <dd>{order.notes}</dd>
          </div>
        ) : null}
      </dl>

      <h3 className="mini-head">Order status</h3>
      <div className="seg" role="radiogroup" aria-label="Order status">
        {STATUSES.map((s) => (
          <label key={s.id}>
            <input type="radio" name={`status-${order.reference}`} checked={order.status === s.id} onChange={() => onChange({ status: s.id })} />
            <span>{s.label}</span>
          </label>
        ))}
      </div>

      <h3 className="mini-head">Payment</h3>
      {order.payment.status === "paid" ? (
        <div className="dash-pay">
          <p>
            <strong className="num">{money(order.total || 0)}</strong> paid {order.payment.paidAt ? `on ${when(order.payment.paidAt)}` : ""} · {order.payment.method}
          </p>
          <button type="button" className="text-btn" onClick={() => onChange({ payment: { status: "to-bill", method: "Arranged with Chana" } })}>
            Mark as not paid
          </button>
        </div>
      ) : (
        <div className="dash-pay">
          <div className="field dash-amount">
            <label htmlFor="dash-amount">Amount to bill</label>
            <input id="dash-amount" type="number" min="1" step="0.01" inputMode="decimal" value={amount} onChange={(e) => setAmount(e.target.value)} onBlur={saveAmount} placeholder="0" />
          </div>
          <div className="btn-row">
            {requestUrl ? (
              <a className="btn btn-ghost" href={requestUrl} target="_blank" rel="noopener noreferrer" onClick={saveAmount}>
                Send payment request
              </a>
            ) : (
              <button type="button" className="btn btn-ghost" disabled>
                Send payment request
              </button>
            )}
            <button
              type="button"
              className="btn btn-primary"
              disabled={!valid}
              onClick={() => onChange({ total: value, totalFinal: true, payment: { status: "paid", method: "Marked paid by Chana", paidAt: new Date().toISOString() } })}
            >
              Mark as paid
            </button>
          </div>
          <p className="fine">
            {!valid ? "Enter the amount first." : requestUrl ? "The request opens WhatsApp with a message to the customer, ready for you to send." : "Add the customer’s phone number to send a request."}
          </p>
        </div>
      )}

      <details className="dash-alert">
        <summary>The alert you got for this order</summary>
        <pre>{alertText(order)}</pre>
        <p className="fine">In this demo the alert is only shown here. Nothing is sent.</p>
      </details>
    </section>
  );
}

function Dashboard() {
  const [orders, setOrders] = useState(getOrders);
  const [filter, setFilter] = useState("all");
  const [open, setOpen] = useState(() => (getOrders()[0] || {}).reference);
  useTitle("Orders");

  // Chana's order book is private: keep it out of search results.
  useEffect(() => {
    const meta = document.createElement("meta");
    meta.name = "robots";
    meta.content = "noindex, nofollow";
    document.head.appendChild(meta);
    return () => meta.remove();
  }, []);

  const s = summarize(orders);
  const shown = orders.filter(FILTERS.find((f) => f.id === filter).test);
  const current = orders.find((o) => o.reference === open);
  const change = (patch) => setOrders(updateOrder(open, patch));

  return (
    <div className="dash">
      <header className="dash-top">
        <div className="wrap dash-bar">
          <img src="/img/wordmark-white.png" alt="Pretty Presents by Chana" width="687" height="268" />
          <strong>Orders</strong>
          <Link to="/">View shop</Link>
        </div>
      </header>
      <div className="wrap page">
        <p className="demo-note">
          <strong>Demo dashboard.</strong> Orders are kept in this browser only, and the ones marked “sample” are examples. Place an order in the shop and it appears here. The live version sits behind Chana’s own login and collects every customer’s order.
        </p>

        <ul className="dash-tiles">
          <li>
            <b className="num">{s.newCount}</b>
            <span>New {s.newCount === 1 ? "order" : "orders"}</span>
          </li>
          <li>
            <b className="num">{s.inProgress}</b>
            <span>In progress</span>
          </li>
          <li className="tile-bill">
            <b className="num">{money(s.toBillTotal)}</b>
            <span>
              Still to bill · {s.toBillCount} {s.toBillCount === 1 ? "order" : "orders"}
              {s.toQuote ? `, ${s.toQuote} to quote` : ""}
            </span>
          </li>
          <li className="tile-paid">
            <b className="num">{money(s.paidTotal)}</b>
            <span>
              Paid · {s.paidCount} {s.paidCount === 1 ? "order" : "orders"}
            </span>
          </li>
        </ul>

        <div className="chips" role="group" aria-label="Filter orders">
          {FILTERS.map((f) => (
            <button key={f.id} type="button" className="chip" aria-pressed={filter === f.id} onClick={() => setFilter(f.id)}>
              {f.label}
            </button>
          ))}
        </div>

        <div className="dash-grid">
          <ul className="dash-list">
            {shown.length === 0 && <li className="muted dash-empty">No orders here yet.</li>}
            {shown.map((o) => (
              <li key={o.reference}>
                <button type="button" className="dash-row" aria-pressed={o.reference === open} onClick={() => setOpen(o.reference)}>
                  <span className="dash-row-main">
                    <strong>{o.customer.name || "Customer"}</strong>
                    <span className="muted">{itemsLine(o)}</span>
                  </span>
                  <span className="dash-row-side">
                    <span className="num">{o.total === null ? "—" : money(o.total)}</span>
                    <span className="muted">{when(o.createdAt)}</span>
                  </span>
                  <span className="dash-row-tags">
                    <span className={`badge badge-${o.status}`}>{statusLabel(o.status)}</span>
                    <PayBadge order={o} />
                  </span>
                </button>
              </li>
            ))}
          </ul>
          {current ? <Detail order={current} onChange={change} /> : <p className="muted">Choose an order to see it.</p>}
        </div>

        <button type="button" className="text-btn" onClick={() => { setOrders(resetOrders()); setOpen("PP-SAMPLE-1"); }}>
          Reset demo orders
        </button>
      </div>
    </div>
  );
}

export default Dashboard;
