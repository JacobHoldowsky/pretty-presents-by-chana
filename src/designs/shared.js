import React from "react";
import { Link, NavLink } from "react-router-dom";
import { SITE, whatsappLink } from "../data/site";
import { useCart } from "../lib/CartContext";
import { BagIcon, InstagramIcon, PhoneIcon, WhatsAppIcon } from "../components/Icons";

export const DESIGNS = [
  { id: "atelier", name: "Atelier", note: "Light, airy gallery" },
  { id: "ribbon", name: "Ribbon", note: "Her teal catalog cards, turned up" },
  { id: "black-label", name: "Black Label", note: "Her black logo, evening luxury" },
];

// Round two: variations on Ribbon, the chosen direction.
export const RIBBON_VARIANTS = [
  { id: "ribbon", name: "2A Classic" },
  { id: "ribbon-gift-box", name: "2B Gift Box" },
  { id: "ribbon-gold", name: "2C Gold" },
  { id: "ribbon-photo", name: "2D Photo" },
  { id: "gold-sealed", name: "Round 3" },
];

// Carried over from the previous site.
export const TESTIMONIALS = [
  {
    text: "I used Chana's gift company for my corporate Purim gifts! They were delivered super promptly and all of my gifts were loved and appreciated! Everyone said how unique it was and that the presentation was gorgeous! I'll definitely order again.",
    author: "Pamela F.",
  },
  {
    text: "What I love about Pretty Presents is their creativity and that I’m able to customize my gift packages. It’s easy to place an order and they ship by the next day!",
    author: "Dina H.",
  },
];

export const NAV = [
  { to: "/catalog", label: "Shop" },
  { to: "/gift/build-your-own", label: "Build your own" },
  { to: "/corporate", label: "Corporate" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
];

// Round three: bolder takes on 2C Gold Ribbon.
export const GOLD_VARIANTS = [
  { id: "ribbon-gold", name: "2C Gold" },
  { id: "gold-sealed", name: "3A Sealed" },
  { id: "gold-orbit", name: "3B Orbit" },
  { id: "gold-gala", name: "3C Gala" },
  { id: "r4-dial", name: "Round 4" },
];

// Round four: new concepts in the spirit of 3B Orbit.
export const ROUND_FOUR = [
  { id: "gold-orbit", name: "3B Orbit" },
  { id: "r4-dial", name: "4A Dial" },
  { id: "r4-cutout", name: "4B Cutout" },
  { id: "r4-trail", name: "4C Trail" },
  { id: "r5-day", name: "Round 5" },
];

// Round five: blends of Orbit, Dial, Cutout and Trail.
export const ROUND_FIVE = [
  { id: "gold-orbit", name: "3B Orbit" },
  { id: "r5-day", name: "5A Daylight" },
  { id: "r5-night", name: "5B Midnight" },
  { id: "r5-duo", name: "5C Duo" },
];

export function DesignNav({ className }) {
  return (
    <nav className={className} aria-label="Main">
      {NAV.map((l) => (
        <NavLink key={l.to} to={l.to}>
          {l.label}
        </NavLink>
      ))}
    </nav>
  );
}

export function BagButton({ className }) {
  const { count, openDrawer } = useCart();
  return (
    <button type="button" className={className} onClick={openDrawer} aria-label={`Open bag, ${count} ${count === 1 ? "item" : "items"}`}>
      <BagIcon /> <span>Bag</span> <b>{count}</b>
    </button>
  );
}

export function ContactLinks() {
  return (
    <>
      <a href={whatsappLink()} target="_blank" rel="noopener noreferrer">
        <WhatsAppIcon /> WhatsApp
      </a>
      <a href={SITE.phoneHref}>
        <PhoneIcon /> {SITE.phoneDisplay}
      </a>
      <a href={SITE.instagramUrl} target="_blank" rel="noopener noreferrer">
        <InstagramIcon /> {SITE.instagramHandle}
      </a>
    </>
  );
}

export function Credit() {
  return (
    <>
      <p>&copy; {new Date().getFullYear()} Pretty Presents by Chana. All rights reserved.</p>
      <p>
        Website built and maintained by{" "}
        <a href="https://www.linkedin.com/in/jacob-holdowsky-2b0baa103" target="_blank" rel="noopener noreferrer">
          UXilityPRO
        </a>
        .
      </p>
    </>
  );
}

// Review-only bar for comparing directions. Remove with the /designs routes before launch.
export function DesignSwitcher({ current }) {
  const isFive = current.startsWith("r5-");
  const isFour = current.startsWith("r4-");
  const isGold = current.startsWith("gold-");
  const isRibbon = !isGold && current.startsWith("ribbon");
  return (
    <div className="design-switcher" role="navigation" aria-label="Design directions">
      <span>Design</span>
      {(isFive ? ROUND_FIVE : isFour ? ROUND_FOUR : isGold ? GOLD_VARIANTS : isRibbon ? RIBBON_VARIANTS : DESIGNS.map((d, i) => ({ id: d.id, name: `${i + 1}. ${d.name}` }))).map((d) => (
        <Link key={d.id} to={`/designs/${d.id}`} aria-current={d.id === current ? "page" : undefined}>
          {d.name}
        </Link>
      ))}
      {isFive ? <Link to="/designs/r4-dial">Round 4</Link> : isFour ? <Link to="/designs/gold-sealed">Round 3</Link> : isGold ? <Link to="/designs/ribbon">Round 2</Link> : isRibbon ? <Link to="/designs/atelier">Round 1</Link> : null}
    </div>
  );
}
