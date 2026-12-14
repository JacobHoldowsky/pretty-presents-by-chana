import React from "react";
import { Link } from "react-router-dom";
import { CUSTOM_GALLERY, productImage } from "../data/products";
import { money } from "../lib/order";
import useTitle from "../lib/useTitle";
import {
  AddButton,
  ByoCopy,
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

// 2B Gift Box: the page is white and the hero is one wrapped present, lid, ribbon and bow.
export function RibbonGiftBox() {
  useTitle("Design 2B: Gift Box");
  return (
    <div className="d-ribbon rv-box">
      <RibbonHeader home="/designs/ribbon-gift-box" light />
      <section className="rb-wrap rv-box-stage">
        <div className="rv-lid rb-band">
          <i className="rb-bow" aria-hidden="true" />
        </div>
        <div className="rv-box-body">
          <i className="rv-strap" aria-hidden="true" />
          <div className="rv-box-grid">
            <HeroCopy />
            <div className="rv-box-art" aria-hidden="true">
              <span className="rb-plate">
                <img src={productImage("pamper-up")} alt="" />
              </span>
            </div>
          </div>
        </div>
      </section>
      <RibbonTerms />
      <section className="rb-wrap rb-section">
        <CollectionHead />
        <div className="rb-cards">
          {pick(["shabbos-set", "serenity", "host-package", "youre-the-bomb"]).map((p) => (
            <RibbonCard key={p.slug} product={p} />
          ))}
        </div>
      </section>
      <RibbonByo />
      <RibbonQuotes />
      <RibbonFooter />
    </div>
  );
}

// 2C Gold Ribbon: deep teal throughout with gold stitching, centered and formal.
export function RibbonGold() {
  useTitle("Design 2C: Gold Ribbon");
  return (
    <div className="d-ribbon rv-gold">
      <RibbonHeader home="/designs/ribbon-gold" />
      <section className="rv-gold-hero">
        <div className="rb-wrap">
          <i className="rb-bow" aria-hidden="true" />
          <HeroCopy />
        </div>
        <div className="rv-arc" aria-hidden="true">
          {["serenity", "host-package", "shabbos-set", "pamper-up", "home-and-kitchen"].map((s) => (
            <span key={s} className="rb-plate">
              <img src={productImage(s)} alt="" />
            </span>
          ))}
        </div>
      </section>
      <RibbonTerms />
      <section className="rb-wrap rb-section">
        <CollectionHead />
        <div className="rb-cards">
          {pick(["shabbos-set-2", "serenity", "host-package", "pamper-up", "thank-my-teacher", "youre-the-bomb"]).map((p) => (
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

// 2D Ribbon Photo: Chana's own photography leads, split against the teal band.
export function RibbonPhoto() {
  useTitle("Design 2D: Ribbon Photo");
  return (
    <div className="d-ribbon rv-photo">
      <RibbonHeader home="/designs/ribbon-photo" light />
      <section className="rv-split">
        <div className="rv-split-copy rb-band">
          <HeroCopy />
          <i className="rb-bow" aria-hidden="true" />
        </div>
        <div className="rv-split-photo" aria-hidden="true">
          <img src="/img/custom-11.webp" alt="" />
        </div>
        <img className="rv-sticker" src="/logo512.png" alt="" aria-hidden="true" />
      </section>
      <RibbonTerms />
      <section className="rb-section">
        <div className="rb-wrap">
          <CollectionHead />
        </div>
        <div className="rv-rail" role="group" aria-label="Gift packages">
          {pick(["shabbos-set", "serenity", "host-package", "pamper-up", "thank-my-teacher", "youre-the-bomb", "home-and-kitchen"]).map((p) => (
            <article key={p.slug} className="rv-tall">
              <Link to={`/gift/${p.slug}`} tabIndex={-1} aria-hidden="true">
                <img src={productImage(p.slug)} alt="" loading="lazy" />
              </Link>
              <div className="rb-band">
                <h3>
                  <Link to={`/gift/${p.slug}`}>{p.name}</Link>
                </h3>
                <p>{money(p.price)}</p>
                <i className="rb-bow" aria-hidden="true" />
              </div>
              <footer>
                <AddButton product={p} />
              </footer>
            </article>
          ))}
        </div>
      </section>
      <section className="rb-wrap rv-mosaic">
        <img src={CUSTOM_GALLERY[1]} alt="" loading="lazy" />
        <img src={CUSTOM_GALLERY[3]} alt="" loading="lazy" />
        <div className="rv-mosaic-copy">
          <ByoCopy />
        </div>
        <img src={CUSTOM_GALLERY[2]} alt="" loading="lazy" />
        <img src={CUSTOM_GALLERY[5]} alt="" loading="lazy" />
        <img src={CUSTOM_GALLERY[4]} alt="" loading="lazy" />
      </section>
      <RibbonQuotes />
      <RibbonFooter />
    </div>
  );
}
