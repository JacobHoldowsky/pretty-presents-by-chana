import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import "@fontsource-variable/bodoni-moda/wght-italic.css";
import { productImage } from "../data/products";
import { money } from "../lib/order";
import useTitle from "../lib/useTitle";
import { AddButton, ByoCopy, CollectionHead, pick, RibbonByo, RibbonFooter, RibbonHeader, RibbonQuotes, RibbonTerms } from "./Ribbon";
import { PlateCard } from "./GoldVariants";
import { TESTIMONIALS } from "./shared";

const reducedMotion = () => typeof window !== "undefined" && window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export const Tags = () => (
  <p className="rb-tags">
    <span>Corporate</span>
    <span>Special occasions</span>
    <span>Just because</span>
  </p>
);

export const Actions = () => (
  <div className="rb-actions">
    <Link className="rb-btn rb-btn-white" to="/catalog">
      Shop gift packages
    </Link>
    <Link className="rb-btn rb-btn-line" to="/gift/build-your-own">
      Build your own
    </Link>
  </div>
);

/* ───── 4A Dial: the orbit becomes a wheel you can turn to pick a gift ───── */

const DIAL = ["shabbos-set", "serenity", "host-package", "pamper-up", "thank-my-teacher", "youre-the-bomb", "home-and-kitchen", "shabbos-set-2"];

export function DialStage({ full }) {
  const gifts = pick(DIAL);
  const n = gifts.length;
  const step = 360 / n;
  const [turn, setTurn] = useState(0);
  const [auto, setAuto] = useState(() => !reducedMotion());
  const [hold, setHold] = useState(false);
  const active = ((turn % n) + n) % n;
  const gift = gifts[active];

  useEffect(() => {
    if (!auto || hold) return undefined;
    const t = setInterval(() => setTurn((v) => v + 1), 4200);
    return () => clearInterval(t);
  }, [auto, hold]);

  const go = (delta) => {
    setAuto(false);
    setTurn((v) => v + delta);
  };
  // Turn the short way round to the gift that was picked.
  const goTo = (i) => {
    let d = i - active;
    if (d > n / 2) d -= n;
    if (d < -n / 2) d += n;
    go(d);
  };

  return (
        <div
          className={`r4-stage${full ? " r4-stage-full" : ""}`}
          onMouseEnter={() => setHold(true)}
          onMouseLeave={() => setHold(false)}
          onFocus={() => setHold(true)}
          onBlur={() => setHold(false)}
        >
          <div className="r4-wheel" style={{ "--rot": `${-turn * step}deg` }}>
            <i className="r4-rim" aria-hidden="true" />
            <i className="r4-rim r4-rim-in" aria-hidden="true" />
            {gifts.map((g, i) => (
              <button
                key={g.slug}
                type="button"
                className={`r4-seat${i === active ? " is-on" : ""}`}
                style={{ "--a": `${i * step}deg` }}
                onClick={() => goTo(i)}
                aria-label={`Show ${g.name}`}
                aria-pressed={i === active}
              >
                <span className="rb-plate">
                  <img src={productImage(g.slug)} alt="" />
                </span>
              </button>
            ))}
          </div>
          <i className="r4-hub rb-bow" aria-hidden="true" />
          <div className="r4-pick" aria-live={auto ? "off" : "polite"}>
            <p className="r4-count">
              {String(active + 1).padStart(2, "0")} <i>/</i> {String(n).padStart(2, "0")}
            </p>
            <h2 key={gift.slug}>
              <Link to={`/gift/${gift.slug}`}>{gift.name}</Link>
            </h2>
            <p className="r4-pick-price">{money(gift.price)}</p>
            <p className="r4-pick-list">{gift.contents.join(" · ")}</p>
            <div className="r4-pick-actions">
              <button type="button" className="r4-arrow" onClick={() => go(-1)} aria-label="Previous gift">
                ←
              </button>
              <AddButton product={gift} />
              <button type="button" className="r4-arrow" onClick={() => go(1)} aria-label="Next gift">
                →
              </button>
            </div>
          </div>
        </div>
  );
}

export function Dial() {
  useTitle("Design 4A: Dial");
  return (
    <div className="d-ribbon rv-gold r4-dial">
      <RibbonHeader home="/designs/r4-dial" />
      <section className="r4-dial-hero">
        <div className="rb-wrap r4-dial-copy">
          <h1>
            <strong>Send something meaningful</strong> to the people you love
          </h1>
          <Tags />
        </div>
        <DialStage />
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

/* ───── 4B Cutout: bright, with her gifts cut into the headline itself ───── */

export const Cut = ({ src, shape }) => (
  <span className={`r4-cut r4-cut-${shape}`} aria-hidden="true">
    <img src={src} alt="" />
  </span>
);

const SHAPES = ["arch", "bowl", "pill", "leaf", "bowl", "arch", "leaf", "pill"];

export function ShapeCard({ product: p, shape, tone }) {
  return (
    <article className={`r4-shape-card r4-tone-${tone}`}>
      <Link to={`/gift/${p.slug}`} className={`r4-frame r4-frame-${shape}`} tabIndex={-1} aria-hidden="true">
        <img src={productImage(p.slug)} alt="" loading="lazy" />
      </Link>
      <div className="r4-shape-meta">
        <h3>
          <Link to={`/gift/${p.slug}`}>{p.name}</Link>
        </h3>
        <b>{money(p.price)}</b>
      </div>
      <p>{p.blurb}</p>
      <AddButton product={p} />
    </article>
  );
}

export function Cutout() {
  useTitle("Design 4B: Cutout");
  const words = ["Corporate", "Special occasions", "Just because", "Custom made", "Wrapped to give", "We ship nationwide"];
  return (
    <div className="d-ribbon r4-cutout">
      <RibbonHeader home="/designs/r4-cutout" light />
      <section className="r4-cut-hero">
        <div className="rb-wrap">
          <h1>
            <strong>
              Send <Cut src="/img/custom-4.webp" shape="pill" /> something meaningful
            </strong>{" "}
            <Cut src={productImage("shabbos-set")} shape="circle" /> to the people <Cut src="/img/custom-6.webp" shape="arch" /> you love
          </h1>
          <Tags />
          <Actions />
        </div>
        <div className="r4-sticker" aria-hidden="true">
          <svg viewBox="0 0 200 200">
            <defs>
              <path id="r4-sticker-path" d="M100,100 m-76,0 a76,76 0 1,1 152,0 a76,76 0 1,1 -152,0" />
            </defs>
            <text>
              <textPath href="#r4-sticker-path" textLength="470">
                PRETTY PRESENTS BY CHANA ✦ WRAPPED TO GIVE ✦
              </textPath>
            </text>
          </svg>
          <i className="rb-bow" />
        </div>
      </section>
      <div className="r4-cut-tape" aria-hidden="true">
        <p>
          {[...words, ...words, ...words, ...words].map((w, i) => (
            <span key={i}>{w}</span>
          ))}
        </p>
      </div>
      <section className="rb-wrap rb-section">
        <CollectionHead />
        <div className="r4-shape-grid">
          {pick(DIAL).map((p, i) => (
            <ShapeCard key={p.slug} product={p} shape={SHAPES[i]} tone={i % 3} />
          ))}
        </div>
      </section>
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
      <RibbonFooter />
    </div>
  );
}

/* ───── 4C Trail: one gold ribbon unrolls down the page from gift to gift ───── */

const TRAIL = ["shabbos-set", "serenity", "host-package", "pamper-up", "thank-my-teacher", "youre-the-bomb"];

// Paths are drawn in a 100-wide box, 100 tall per gift, and stretched to fit.
function trailPaths(n) {
  let wide = "M50,0 C50,26 25,18 25,50";
  for (let i = 1; i < n; i++) {
    const x = i % 2 ? 75 : 25;
    const px = i % 2 ? 25 : 75;
    wide += ` C${px},${i * 100} ${x},${i * 100} ${x},${i * 100 + 50}`;
  }
  const last = (n - 1) % 2 ? 75 : 25;
  wide += ` C${last},${n * 100 - 18} 50,${n * 100 - 30} 50,${n * 100}`;
  let narrow = "M50,0 C50,24 18,14 18,50";
  for (let i = 1; i < n; i++) narrow += ` C6,${i * 100 - 16} 30,${i * 100 + 16} 18,${i * 100 + 50}`;
  narrow += ` C18,${n * 100 - 20} 50,${n * 100 - 30} 50,${n * 100}`;
  return { wide, narrow };
}

export function TrailRoad({ start }) {
  const gifts = pick(TRAIL);
  const n = gifts.length;
  const ref = useRef(null);
  const [progress, setProgress] = useState(() => (reducedMotion() ? 1 : 0));
  const { wide, narrow } = trailPaths(n);

  useEffect(() => {
    if (reducedMotion()) return undefined;
    let frame = 0;
    const measure = () => {
      frame = 0;
      const el = ref.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, (window.innerHeight * 0.72 - r.top) / r.height));
      // The ribbon only ever unrolls; scrolling back up leaves it drawn.
      setProgress((v) => Math.max(v, p));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(measure);
    };
    measure();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  const ribbon = (cls) => (
    <svg className={cls} viewBox={`0 0 100 ${n * 100}`} preserveAspectRatio="none" aria-hidden="true">
      <path className="r4-path-wide" d={wide} />
      <path className="r4-path-narrow" d={narrow} />
    </svg>
  );

  return (
      <section className="r4-trail-road" ref={ref} style={{ "--p": progress }} aria-label="The collection">
        {start}
        {ribbon("r4-ribbon r4-ribbon-ghost")}
        <div className="r4-ribbon-clip" aria-hidden="true">
          {ribbon("r4-ribbon")}
        </div>
        <ol className="rb-wrap">
          {gifts.map((p, i) => (
            <li key={p.slug} className={progress >= (i + 0.35) / n ? "is-on" : ""}>
              <Link to={`/gift/${p.slug}`} className="r4-stop-plate" tabIndex={-1} aria-hidden="true">
                <span className="rb-plate">
                  <img src={productImage(p.slug)} alt="" loading="lazy" />
                </span>
              </Link>
              <div className="r4-stop-copy">
                <span className="r4-stop-no">No. {String(i + 1).padStart(2, "0")}</span>
                <h2>
                  <Link to={`/gift/${p.slug}`}>{p.name}</Link>
                </h2>
                <p className="r4-stop-price">{money(p.price)}</p>
                <p className="r4-stop-list">{p.contents.join(" · ")}</p>
                <AddButton product={p} />
              </div>
            </li>
          ))}
        </ol>
        <div className="r4-trail-end">
          <i className="rb-bow" aria-hidden="true" />
          <Link className="rb-btn rb-btn-white" to="/catalog">
            See the whole collection
          </Link>
        </div>
      </section>
  );
}

export function Trail() {
  useTitle("Design 4C: Trail");
  return (
    <div className="d-ribbon rv-gold r4-trail">
      <RibbonHeader home="/designs/r4-trail" />
      <section className="r4-trail-hero">
        <div className="rb-wrap">
          <h1>
            Send something <em>meaningful</em>
            <span>to the people you love</span>
          </h1>
          <Tags />
          <Actions />
          <img className="r4-trail-seal" src="/logo512.png" alt="" width="512" height="512" />
        </div>
      </section>
      <TrailRoad />
      <RibbonTerms />
      <RibbonByo />
      <section className="r4-trail-quotes">
        <div className="rb-wrap">
          {TESTIMONIALS.map((t) => (
            <figure key={t.author}>
              <blockquote>{t.text}</blockquote>
              <figcaption>{t.author}</figcaption>
            </figure>
          ))}
        </div>
      </section>
      <RibbonFooter light />
    </div>
  );
}
