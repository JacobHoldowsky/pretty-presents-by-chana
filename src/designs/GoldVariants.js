import React from "react";
import { Link } from "react-router-dom";
import { productImage } from "../data/products";
import { money } from "../lib/order";
import useTitle from "../lib/useTitle";
import {
  AddButton,
  CollectionHead,
  HeroCopy,
  pick,
  RibbonByo,
  RibbonCard,
  RibbonFooter,
  RibbonHeader,
  RibbonQuotes,
  RibbonTerms,
} from "./Ribbon";

const Plate = ({ slug, className = "" }) => (
  <span className={`rb-plate ${className}`}>
    <img src={productImage(slug)} alt="" />
  </span>
);

export function PlateCard({ product: p, index }) {
  return (
    <article className="rg-card">
      {index !== undefined && <span className="rg-index">{String(index + 1).padStart(2, "0")}</span>}
      <Link to={`/gift/${p.slug}`} className="rg-card-plate" tabIndex={-1} aria-hidden="true">
        <Plate slug={p.slug} />
        <b className="rg-price">{money(p.price)}</b>
      </Link>
      <h3>
        <Link to={`/gift/${p.slug}`}>{p.name}</Link>
      </h3>
      <p>{p.contents.join(" · ")}</p>
      <AddButton product={p} />
    </article>
  );
}

const SIX = ["shabbos-set", "serenity", "host-package", "pamper-up", "thank-my-teacher", "youre-the-bomb"];

// 3A Sealed: the whole hero is tied with a gold ribbon and sealed with her round logo.
export function GoldSealed() {
  useTitle("Design 3A: Sealed");
  return (
    <div className="d-ribbon rv-gold rg-sealed">
      <RibbonHeader home="/designs/gold-sealed" />
      <section className="rg-sealed-hero">
        <i className="rg-rib rg-rib-v" aria-hidden="true" />
        <i className="rg-rib rg-rib-h" aria-hidden="true" />
        <div className="rg-seal" aria-hidden="true">
          <i className="rb-bow" />
          <img src="/logo512.png" alt="" />
        </div>
        <div className="rb-wrap rg-sealed-grid">
          <HeroCopy />
        </div>
        <div className="rb-wrap rg-sealed-plates" aria-hidden="true">
          <Plate slug="shabbos-set" />
          <Plate slug="pamper-up" />
          <Plate slug="host-package" />
        </div>
      </section>
      <RibbonTerms />
      <section className="rb-wrap rb-section">
        <CollectionHead />
        <div className="rb-cards">
          {pick(SIX).map((p) => (
            <RibbonCard key={p.slug} product={p} />
          ))}
        </div>
      </section>
      <RibbonByo />
      <RibbonQuotes />
      <RibbonFooter light />
    </div>
  );
}

// 3B Orbit: gifts circle a centerpiece on gold rings, with her name turning around it.
export function GoldOrbit() {
  useTitle("Design 3B: Orbit");
  return (
    <div className="d-ribbon rv-gold rg-orbit">
      <RibbonHeader home="/designs/gold-orbit" />
      <section className="rg-orbit-hero">
        <div className="rb-wrap rg-orbit-grid">
          <HeroCopy />
          <div className="rg-system" aria-hidden="true">
            <i className="rg-ring rg-ring-1" />
            <i className="rg-ring rg-ring-2" />
            <svg className="rg-ringtext" viewBox="0 0 300 300">
              <defs>
                <path id="rg-circle" d="M150,150 m-132,0 a132,132 0 1,1 264,0 a132,132 0 1,1 -264,0" />
              </defs>
              <text>
                <textPath href="#rg-circle" textLength="820">
                  PRETTY PRESENTS BY CHANA ✦ SEND SOMETHING MEANINGFUL ✦
                </textPath>
              </text>
            </svg>
            <Plate slug="shabbos-set" className="rg-sun" />
            <Plate slug="pamper-up" className="rg-moon rg-m1" />
            <Plate slug="host-package" className="rg-moon rg-m2" />
            <Plate slug="thank-my-teacher" className="rg-moon rg-m3" />
            <Plate slug="home-and-kitchen" className="rg-moon rg-m4" />
          </div>
        </div>
      </section>
      <RibbonTerms />
      <section className="rb-wrap rb-section">
        <CollectionHead />
        <div className="rg-cards rg-cards-round">
          {pick(SIX).map((p) => (
            <PlateCard key={p.slug} product={p} />
          ))}
        </div>
      </section>
      <RibbonByo />
      <RibbonQuotes />
      <RibbonFooter light />
    </div>
  );
}

// 3C Gala: her wordmark as a giant gold backdrop, with a moving gold ribbon of text.
export function GoldGala() {
  useTitle("Design 3C: Gala");
  const words = ["Corporate", "Special occasions", "Just because", "Custom made", "Wrapped to give", "We ship nationwide"];
  return (
    <div className="d-ribbon rv-gold rg-gala">
      <RibbonHeader home="/designs/gold-gala" />
      <section className="rg-gala-hero">
        <i className="rg-watermark" aria-hidden="true" />
        <div className="rb-wrap rg-gala-copy">
          <HeroCopy />
        </div>
        <div className="rg-gala-plates" aria-hidden="true">
          <Plate slug="serenity" />
          <Plate slug="shabbos-set" />
          <Plate slug="pamper-up" />
          <Plate slug="host-package" />
        </div>
        <div className="rg-tape" aria-hidden="true">
          <p>
            {[...words, ...words, ...words, ...words].map((w, i) => (
              <span key={i}>{w}</span>
            ))}
          </p>
        </div>
      </section>
      <RibbonTerms />
      <section className="rb-wrap rb-section">
        <CollectionHead />
        <div className="rg-cards rg-cards-framed">
          {pick(["shabbos-set-2", "serenity", "host-package", "youre-the-bomb"]).map((p, i) => (
            <PlateCard key={p.slug} product={p} index={i} />
          ))}
        </div>
      </section>
      <RibbonByo />
      <RibbonQuotes />
      <RibbonFooter light />
    </div>
  );
}
