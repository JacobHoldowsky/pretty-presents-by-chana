import React from "react";
import { productImage } from "../data/products";
import useTitle from "../lib/useTitle";
import { ByoCopy, CollectionHead, RibbonByo, RibbonFooter, RibbonHeader, RibbonTerms } from "./Ribbon";
import { Actions, Cut, DialStage, Tags, TrailRoad } from "./RoundFour";
import { TESTIMONIALS } from "./shared";

// Round five blends the pieces that landed: Orbit's rings and gold, the dial you can
// turn, Cutout's shapes and solid shadows, and Trail's ribbon. No black.

const Headline = () => (
  <h1 className="r5-h1">
    <strong>
      Send <Cut src="/img/custom-4.webp" shape="pill" /> something meaningful
    </strong>{" "}
    <Cut src={productImage("shabbos-set")} shape="circle" /> to the people <Cut src="/img/custom-6.webp" shape="arch" /> you love
  </h1>
);

const Sticker = () => (
  <div className="r4-sticker r5-start" aria-hidden="true">
    <svg viewBox="0 0 200 200">
      <defs>
        <path id="r5-sticker-path" d="M100,100 m-76,0 a76,76 0 1,1 152,0 a76,76 0 1,1 -152,0" />
      </defs>
      <text>
        <textPath href="#r5-sticker-path" textLength="470">
          PRETTY PRESENTS BY CHANA ✦ WRAPPED TO GIVE ✦
        </textPath>
      </text>
    </svg>
    <i className="rb-bow" />
  </div>
);

const Tape = () => {
  const words = ["Corporate", "Special occasions", "Just because", "Custom made", "Wrapped to give", "We ship nationwide"];
  return (
    <div className="r4-cut-tape" aria-hidden="true">
      <p>
        {[...words, ...words, ...words, ...words].map((w, i) => (
          <span key={i}>{w}</span>
        ))}
      </p>
    </div>
  );
};

const Collection = () => (
  <>
    <div className="rb-wrap r5-head">
      <CollectionHead />
    </div>
    <TrailRoad start={<Sticker />} />
  </>
);

export const CutByo = () => (
  <section className="r4-cut-byo">
    <div className="rb-wrap rb-byo-grid">
      <div className="r4-cut-byo-art" aria-hidden="true">
        <span className="r4-frame r4-frame-arch">
          <img src="/img/custom-11.webp" alt="" loading="lazy" />
        </span>
        <span className="r4-frame r4-frame-circle">
          <img src="/img/custom-15.webp" alt="" loading="lazy" />
        </span>
        <span className="r4-frame r4-frame-pill">
          <img src="/img/custom-7.webp" alt="" loading="lazy" />
        </span>
      </div>
      <ByoCopy />
    </div>
  </section>
);

export const CutQuotes = () => (
  <section className="r4-cut-quotes">
    <div className="rb-wrap">
      <h2>
        <strong>Kind words</strong> from customers
      </h2>
      <div className="r4-cut-quote-grid">
        {TESTIMONIALS.map((t) => (
          <figure key={t.author}>
            <blockquote>{t.text}</blockquote>
            <figcaption>{t.author}</figcaption>
          </figure>
        ))}
      </div>
    </div>
  </section>
);

const Copy = () => (
  <div className="r5-copy">
    <Headline />
    <Tags />
    <Actions />
  </div>
);

// 5A Daylight: Cutout's bright page, with the dial as its hero and a teal ribbon through the gifts.
export function BlendDay() {
  useTitle("Design 5A: Daylight");
  return (
    <div className="d-ribbon r4-cutout r5 r5-light r5-day">
      <RibbonHeader home="/designs/r5-day" light />
      <section className="r5-hero r5-hero-center">
        <div className="rb-wrap">
          <Copy />
        </div>
        <DialStage />
      </section>
      <Tape />
      <Collection />
      <RibbonTerms />
      <CutByo />
      <CutQuotes />
      <RibbonFooter />
    </div>
  );
}

// 5B Midnight: Orbit's deep teal and gold, with the orbit itself now the gift picker.
export function BlendNight() {
  useTitle("Design 5B: Midnight");
  return (
    <div className="d-ribbon rv-gold r5 r5-night">
      <RibbonHeader home="/designs/r5-night" />
      <section className="r5-hero r5-hero-split">
        <div className="rb-wrap r5-split">
          <Copy />
          <DialStage full />
        </div>
      </section>
      <RibbonTerms />
      <Collection />
      <RibbonByo />
      <CutQuotes />
      <RibbonFooter light />
    </div>
  );
}

// The top of the Duo homepage: orbit hero, tape, the ribbon of gifts and the delivery terms.
export const DuoTop = () => (
  <>
    <section className="r5-hero r5-hero-split">
      <div className="rb-wrap r5-split r5-split-flip">
        <Copy />
        <DialStage full />
      </div>
    </section>
    <Tape />
    <Collection />
    <RibbonTerms />
  </>
);

// 5C Duo: a teal-and-gold orbit hero on top of a bright page, joined by a gold ribbon.
export function BlendDuo() {
  useTitle("Design 5C: Duo");
  return (
    <div className="d-ribbon r4-cutout r5 r5-light r5-duo">
      <RibbonHeader home="/designs/r5-duo" />
      <DuoTop />
      <CutByo />
      <CutQuotes />
      <RibbonFooter />
    </div>
  );
}
