import React from "react";
import { Link } from "react-router-dom";
import "@fontsource-variable/montserrat";
import { PRODUCTS, productImage } from "../data/products";
import { useCart } from "../lib/CartContext";
import { money } from "../lib/order";
import useTitle from "../lib/useTitle";
import { BagButton, ContactLinks, Credit, DesignNav, TESTIMONIALS } from "./shared";

const PICKS = ["shabbos-set", "serenity", "host-package", "pamper-up", "thank-my-teacher", "youre-the-bomb"];

// Direction 2: built from Chana's printed catalog cards. Brand teal bands with the
// stitched edge and bow, Montserrat capitals, products on round "sticker" plates.
function Ribbon() {
  useTitle("Design 2: Ribbon");
  const { add } = useCart();
  const picks = PICKS.map((s) => PRODUCTS.find((p) => p.slug === s));

  return (
    <div className="d-ribbon">
      <header className="rb-top">
        <div className="rb-wrap rb-bar">
          <Link to="/designs/ribbon" aria-label="Pretty Presents by Chana, home">
            <img src="/img/wordmark-white.png" alt="" width="687" height="268" />
          </Link>
          <DesignNav className="rb-nav" />
          <BagButton className="rb-bag" />
        </div>
      </header>

      <section className="rb-hero rb-band">
        <div className="rb-wrap rb-hero-grid">
          <div className="rb-hero-copy">
            <h1>
              <strong>Send something meaningful</strong> to the people you love
            </h1>
            <p className="rb-tags">
              <span>Corporate</span>
              <span>Special occasions</span>
              <span>Just because</span>
            </p>
            <div className="rb-actions">
              <Link className="rb-btn rb-btn-white" to="/catalog">
                Shop gift packages
              </Link>
              <Link className="rb-btn rb-btn-line" to="/gift/build-your-own">
                Build your own
              </Link>
            </div>
          </div>
          <div className="rb-plates" aria-hidden="true">
            <span className="rb-plate rb-plate-lg">
              <img src={productImage("shabbos-set")} alt="" />
            </span>
            <span className="rb-plate rb-plate-sm">
              <img src={productImage("pamper-up")} alt="" />
            </span>
            <span className="rb-plate rb-plate-xs">
              <img src={productImage("thank-my-teacher")} alt="" />
            </span>
          </div>
        </div>
        <i className="rb-bow" aria-hidden="true" />
      </section>

      <section className="rb-terms" aria-label="Ordering and delivery">
        <ul className="rb-wrap">
          <li>
            <b>Wrapped</b>All gift packages include cellophane wrapping
          </li>
          <li>
            <b>Free</b>Pick up option available in Bayswater
          </li>
          <li>
            <b>$10</b>Delivery anywhere in the Five Towns or Far Rockaway
          </li>
          <li>
            <b>USA</b>We ship nationwide. Rates apply
          </li>
        </ul>
      </section>

      <section className="rb-wrap rb-section">
        <header className="rb-head">
          <h2>
            <strong>The collection</strong> Gift packages ready to send
          </h2>
          <Link className="rb-link" to="/catalog">
            See all {PRODUCTS.length}
          </Link>
        </header>
        <div className="rb-cards">
          {picks.map((p) => (
            <article key={p.slug} className="rb-card">
              <header className="rb-band rb-card-band">
                <h3>{p.name}</h3>
                <i className="rb-bow" aria-hidden="true" />
              </header>
              <div className="rb-card-body">
                <div>
                  <p className="rb-price">{money(p.price)}</p>
                  <ul>
                    {p.contents.map((c) => (
                      <li key={c}>{c}</li>
                    ))}
                  </ul>
                </div>
                <Link to={`/gift/${p.slug}`} tabIndex={-1} aria-hidden="true">
                  <img src={productImage(p.slug)} alt="" loading="lazy" />
                </Link>
              </div>
              <footer>
                <Link className="rb-link" to={`/gift/${p.slug}`}>
                  Details
                </Link>
                {(p.options || []).some((o) => o.required) ? (
                  <Link className="rb-btn rb-btn-teal" to={`/gift/${p.slug}`}>
                    Choose options
                  </Link>
                ) : (
                  <button type="button" className="rb-btn rb-btn-teal" onClick={() => add(p.slug)}>
                    Add to bag
                  </button>
                )}
              </footer>
            </article>
          ))}
        </div>
      </section>

      <section className="rb-byo">
        <div className="rb-wrap rb-byo-grid">
          <div className="rb-byo-photos" aria-hidden="true">
            <img src="/img/custom-11.webp" alt="" loading="lazy" />
            <img src="/img/custom-15.webp" alt="" loading="lazy" />
            <img src="/img/custom-4.webp" alt="" loading="lazy" />
          </div>
          <div>
            <h2>
              <strong>Build your own</strong> Create a custom gift box
            </h2>
            <p>Include photos or custom messages of your choice. Tell Chana who it’s for and she’ll put it together.</p>
            <div className="rb-actions">
              <Link className="rb-btn rb-btn-teal" to="/gift/build-your-own">
                Start a custom gift
              </Link>
              <Link className="rb-btn rb-btn-outline" to="/corporate">
                Corporate gifting
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="rb-quotes rb-band">
        <div className="rb-wrap">
          <h2>
            <strong>Kind words</strong> from customers
          </h2>
          <div className="rb-quote-grid">
            {TESTIMONIALS.map((t) => (
              <figure key={t.author}>
                <blockquote>{t.text}</blockquote>
                <figcaption>{t.author}</figcaption>
              </figure>
            ))}
          </div>
        </div>
        <i className="rb-bow" aria-hidden="true" />
      </section>

      <footer className="rb-foot">
        <div className="rb-wrap rb-foot-grid">
          <img src="/img/wordmark-ink.png" alt="Pretty Presents by Chana" width="687" height="268" />
          <div className="rb-contact">
            <ContactLinks />
          </div>
        </div>
        <div className="rb-wrap rb-credit">
          <Credit />
        </div>
      </footer>
    </div>
  );
}

export default Ribbon;
