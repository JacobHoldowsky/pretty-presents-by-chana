import React, { useEffect, useRef } from "react";
import { Link, useLocation } from "react-router-dom";
import { useCart } from "../lib/CartContext";
import { productImage } from "../data/products";
import { money } from "../lib/order";
import { CloseIcon } from "./Icons";
import Qty from "./Qty";

function CartDrawer() {
  const { lines, subtotal, drawerOpen, closeDrawer, setQty, remove } = useCart();
  const { pathname } = useLocation();
  const closeRef = useRef(null);

  useEffect(() => {
    closeDrawer();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname]);

  useEffect(() => {
    if (!drawerOpen) return undefined;
    const onKey = (e) => e.key === "Escape" && closeDrawer();
    document.addEventListener("keydown", onKey);
    document.body.classList.add("no-scroll");
    closeRef.current && closeRef.current.focus();
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.classList.remove("no-scroll");
    };
  }, [drawerOpen, closeDrawer]);

  if (!drawerOpen) return null;

  return (
    <div className="drawer-layer">
      <div className="drawer-scrim" onClick={closeDrawer} />
      <aside className="drawer" role="dialog" aria-modal="true" aria-label="Your bag">
        <header className="drawer-head">
          <h2>Your bag</h2>
          <button ref={closeRef} type="button" className="icon-btn" onClick={closeDrawer} aria-label="Close bag">
            <CloseIcon />
          </button>
        </header>

        {lines.length === 0 ? (
          <div className="drawer-empty">
            <p>Your bag is empty.</p>
            <Link className="btn btn-primary" to="/catalog" onClick={closeDrawer}>
              Shop gifts
            </Link>
          </div>
        ) : (
          <>
            <ul className="drawer-lines">
              {lines.map((l) => (
                <li key={l.key} className="line">
                  <img src={productImage(l.product.slug)} alt="" width="88" height="88" />
                  <div className="line-body">
                    <div className="line-top">
                      <Link to={`/gift/${l.product.slug}`}>{l.product.name}</Link>
                      <span className="num">{money(l.lineTotal)}</span>
                    </div>
                    {l.optionList.map((o) => (
                      <p key={o.label} className="line-opt">
                        {o.label}: {o.value}
                      </p>
                    ))}
                    <div className="line-actions">
                      <Qty value={l.qty} onChange={(q) => setQty(l.key, q)} label={`Quantity of ${l.product.name}`} />
                      <button type="button" className="text-btn" onClick={() => remove(l.key)}>
                        Remove
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
            <footer className="drawer-foot">
              <div className="sum-row">
                <span>Subtotal</span>
                <span className="num">{money(subtotal)}</span>
              </div>
              <p className="fine">Cellophane wrapping included. Delivery is chosen at checkout.</p>
              <Link className="btn btn-primary btn-block" to="/checkout">
                Checkout
              </Link>
            </footer>
          </>
        )}
      </aside>
    </div>
  );
}

export default CartDrawer;
