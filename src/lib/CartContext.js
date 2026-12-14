import React, { createContext, useContext, useEffect, useMemo, useState } from "react";
import { lineKey, resolveLines } from "./order";

const STORAGE_KEY = "ppc-cart-v1";
const CartContext = createContext(null);

function load() {
  try {
    const raw = JSON.parse(window.localStorage.getItem(STORAGE_KEY));
    return Array.isArray(raw) ? raw : [];
  } catch {
    return [];
  }
}

export function CartProvider({ children }) {
  const [items, setItems] = useState(load);
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      /* storage unavailable: the cart still works for this visit */
    }
  }, [items]);

  const value = useMemo(() => {
    const lines = resolveLines(items);
    return {
      lines,
      count: lines.reduce((n, l) => n + l.qty, 0),
      subtotal: lines.reduce((n, l) => n + l.lineTotal, 0),
      drawerOpen,
      openDrawer: () => setDrawerOpen(true),
      closeDrawer: () => setDrawerOpen(false),
      add(slug, options = {}, qty = 1) {
        const key = lineKey(slug, options);
        setItems((prev) =>
          prev.some((i) => i.key === key)
            ? prev.map((i) => (i.key === key ? { ...i, qty: Math.min(99, i.qty + qty) } : i))
            : [...prev, { key, slug, options, qty }]
        );
        setDrawerOpen(true);
      },
      setQty(key, qty) {
        setItems((prev) =>
          qty < 1
            ? prev.filter((i) => i.key !== key)
            : prev.map((i) => (i.key === key ? { ...i, qty: Math.min(99, qty) } : i))
        );
      },
      remove(key) {
        setItems((prev) => prev.filter((i) => i.key !== key));
      },
      clear() {
        setItems([]);
      },
    };
  }, [items, drawerOpen]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  return useContext(CartContext);
}
