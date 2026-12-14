import React, { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { useCart } from "../lib/CartContext";
import { BagIcon, CloseIcon, MenuIcon } from "./Icons";

const LINKS = [
  { to: "/catalog", label: "Shop" },
  { to: "/gift/build-your-own", label: "Build your own" },
  { to: "/corporate", label: "Corporate" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
];

function Header() {
  const { count, openDrawer } = useCart();
  const [menuOpen, setMenuOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => setMenuOpen(false), [pathname]);

  return (
    <header className="site-header">
      <p className="announce">
        Pick up in Bayswater <span aria-hidden="true">·</span> $10 delivery in
        the Five Towns &amp; Far Rockaway <span aria-hidden="true">·</span> We
        ship nationwide
      </p>
      <div className="header-bar wrap">
        <button
          type="button"
          className="icon-btn menu-toggle"
          aria-expanded={menuOpen}
          aria-controls="site-nav"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          onClick={() => setMenuOpen((v) => !v)}
        >
          {menuOpen ? <CloseIcon /> : <MenuIcon />}
        </button>
        <Link to="/" className="brand" aria-label="Pretty Presents by Chana, home">
          <img src="/img/wordmark-white.png" alt="" width="687" height="268" />
        </Link>
        <nav id="site-nav" className={menuOpen ? "site-nav open" : "site-nav"} aria-label="Main">
          {LINKS.map((l) => (
            <NavLink key={l.to} to={l.to}>
              {l.label}
            </NavLink>
          ))}
        </nav>
        <button type="button" className="bag-btn" onClick={openDrawer} aria-label={`Open bag, ${count} ${count === 1 ? "item" : "items"}`}>
          <BagIcon />
          <span className="bag-label">Bag</span>
          <span className="bag-count">{count}</span>
        </button>
      </div>
    </header>
  );
}

export default Header;
