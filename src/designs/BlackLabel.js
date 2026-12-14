import React from "react";
import { Link } from "react-router-dom";
import "@fontsource-variable/bodoni-moda";
import "@fontsource-variable/bodoni-moda/wght-italic.css";
import { PRODUCTS, productImage } from "../data/products";
import { money } from "../lib/order";
import useTitle from "../lib/useTitle";
import { ArrowIcon } from "../components/Icons";
import { BagButton, ContactLinks, Credit, DesignNav, TESTIMONIALS } from "./shared";

const PICKS = ["shabbos-set-2", "serenity", "host-package", "youre-the-bomb", "home-and-kitchen"];

// Direction 3: built from Chana's round black logo. Black and white with one teal
// ribbon, a high-contrast serif, and the collection as a numbered editorial list.
function BlackLabel() {
  useTitle("Design 3: Black Label");
  const picks = PICKS.map((s) => PRODUCTS.find((p) => p.slug === s));

  return (
    <div className="d-black">
      <header className="bl-wrap bl-bar">
        <DesignNav className="bl-nav" />
        <Link to="/designs/black-label" className="bl-mark" aria-label="Pretty Presents by Chana, home">
          <img src="/img/wordmark-white.png" alt="" width="687" height="268" />
        </Link>
        <BagButton className="bl-bag" />
      </header>

      <section className="bl-wrap bl-hero">
        <div className="bl-hero-copy">
          <p className="bl-kicker">Corporate · Special occasions · Just because</p>
          <h1>
            Send something meaningful <em>to the people you love.</em>
          </h1>
          <p className="bl-lede">Custom made gift packages by Chana. Wrapped, finished and ready to give.</p>
          <div className="bl-actions">
            <Link className="bl-btn bl-btn-solid" to="/catalog">
              Shop the collection
            </Link>
            <Link className="bl-btn" to="/gift/build-your-own">
              Build your own
            </Link>
          </div>
        </div>
        <div className="bl-hero-art" aria-hidden="true">
          <div className="bl-gift">
            <img src="/img/custom-6.webp" alt="" />
            <i className="bl-ribbon-v" />
            <i className="bl-ribbon-h" />
            <i className="bl-knot" />
          </div>
          <img className="bl-seal" src="/logo512.png" alt="" />
        </div>
      </section>

      <div className="bl-marquee" aria-hidden="true">
        <p>
          Cellophane wrapping included <i /> Pick up in Bayswater <i /> $10 delivery in the Five Towns &amp; Far Rockaway <i /> We ship nationwide <i />
        </p>
      </div>

      <section className="bl-wrap bl-section">
        <header className="bl-head">
          <h2>
            The <em>collection</em>
          </h2>
          <Link className="bl-link" to="/catalog">
            All {PRODUCTS.length} gift packages <ArrowIcon />
          </Link>
        </header>
        <ol className="bl-list">
          {picks.map((p, i) => (
            <li key={p.slug}>
              <Link to={`/gift/${p.slug}`}>
                <span className="bl-no">{String(i + 1).padStart(2, "0")}</span>
                <span className="bl-thumb">
                  <img src={productImage(p.slug)} alt="" loading="lazy" />
                </span>
                <span className="bl-name">
                  <b>{p.name}</b>
                  <small>{p.contents.join(" · ")}</small>
                </span>
                <span className="bl-price">{money(p.price)}</span>
                <ArrowIcon />
              </Link>
            </li>
          ))}
        </ol>
      </section>

      <section className="bl-wrap bl-section bl-custom">
        <div className="bl-custom-photos" aria-hidden="true">
          <img src="/img/custom-2.webp" alt="" loading="lazy" />
          <img src="/img/custom-13.webp" alt="" loading="lazy" />
          <img src="/img/custom-15.webp" alt="" loading="lazy" />
        </div>
        <div className="bl-custom-copy">
          <p className="bl-kicker">Build your own</p>
          <h2>
            One gift, made for <em>one person.</em>
          </h2>
          <p className="bl-lede">Create a custom gift box and include photos or custom messages of your choice.</p>
          <div className="bl-actions">
            <Link className="bl-btn bl-btn-solid" to="/gift/build-your-own">
              Start a custom gift
            </Link>
            <Link className="bl-btn" to="/corporate">
              Corporate gifting
            </Link>
          </div>
        </div>
      </section>

      <section className="bl-wrap bl-section bl-quotes">
        {TESTIMONIALS.map((t) => (
          <figure key={t.author}>
            <blockquote>{t.text}</blockquote>
            <figcaption>{t.author}</figcaption>
          </figure>
        ))}
      </section>

      <footer className="bl-foot">
        <div className="bl-wrap bl-foot-grid">
          <img src="/logo512.png" alt="Pretty Presents by Chana" width="512" height="512" />
          <p className="bl-foot-line">
            Send something <em>meaningful.</em>
          </p>
          <div className="bl-contact">
            <ContactLinks />
          </div>
        </div>
        <div className="bl-wrap bl-credit">
          <Credit />
        </div>
      </footer>
    </div>
  );
}

export default BlackLabel;
