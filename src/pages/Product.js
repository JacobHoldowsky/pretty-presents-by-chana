import React, { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { BUILD_YOUR_OWN, findProduct, PRODUCTS, productImage } from "../data/products";
import { useCart } from "../lib/CartContext";
import { money } from "../lib/order";
import ProductCard from "../components/ProductCard";
import Qty from "../components/Qty";
import NotFound from "./NotFound";
import InquiryForm from "../components/InquiryForm";
import useTitle from "../lib/useTitle";

const TERMS = [
  "Cellophane wrapping included",
  "Pick up in Bayswater",
  "$10 delivery anywhere in the Five Towns or Far Rockaway",
  "Nationwide shipping, rates apply",
];

function Crumbs({ name }) {
  return (
    <nav className="crumbs" aria-label="Breadcrumb">
      <Link to="/catalog">Shop</Link>
      <span aria-hidden="true">/</span>
      <span aria-current="page">{name}</span>
    </nav>
  );
}

const BYO_FIELDS = [
  { name: "name", label: "Your name", required: true, autoComplete: "name" },
  { name: "recipient", label: "Who is it for?", required: true, hint: "For example: my sister, a teacher, a new mom." },
  { name: "occasion", label: "Occasion" },
  { name: "budget", label: "Budget" },
  { name: "date", label: "Needed by", type: "date", min: new Date().toISOString().slice(0, 10) },
  { name: "ideas", label: "What should go in it?", type: "textarea", wide: true, hint: "Favorite colors, items to include, photos or a message you want added." },
];

function BuildYourOwn() {
  useTitle("Build your own gift");
  return (
    <div className="wrap page">
      <Crumbs name={BUILD_YOUR_OWN.name} />
      <div className="pdp">
        <div className="pdp-media">
          <img src={productImage(BUILD_YOUR_OWN.slug)} alt="A custom gift with a mug, tea, lotion and a silver frame" width="900" height="900" />
        </div>
        <div className="pdp-info">
          <p className="eyebrow">Custom</p>
          <h1>{BUILD_YOUR_OWN.name}</h1>
          <p className="pdp-price">Priced to order</p>
          <p className="lede">{BUILD_YOUR_OWN.blurb}</p>
          <ol className="steps">
            <li>
              <strong>Message Chana</strong>
              Say who the gift is for, the occasion and what you’d like to spend.
            </li>
            <li>
              <strong>Choose what goes in</strong>
              Send any photos or the message you want included.
            </li>
            <li>
              <strong>Confirm and receive</strong>
              Chana confirms the price, then it’s ready for pickup, delivery or shipping.
            </li>
          </ol>
          <h2 className="mini-head">Tell Chana about the gift</h2>
          <InquiryForm idPrefix="byo" heading="Custom gift request" fields={BYO_FIELDS} submitLabel="Send request on WhatsApp" />
          <ul className="terms">
            {TERMS.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

function Product() {
  const { slug } = useParams();
  const product = findProduct(slug);
  const { add } = useCart();
  const [qty, setQty] = useState(1);
  const [options, setOptions] = useState({});
  useTitle(slug === BUILD_YOUR_OWN.slug ? "Build your own gift" : product ? product.name : "Page not found");

  if (slug === BUILD_YOUR_OWN.slug) return <BuildYourOwn />;
  if (!product) return <NotFound />;

  const setOption = (id, value) => setOptions((prev) => ({ ...prev, [id]: value }));
  const related = PRODUCTS.filter((p) => p.slug !== product.slug)
    .sort((a, b) => (b.category === product.category) - (a.category === product.category))
    .slice(0, 4);

  const onSubmit = (e) => {
    e.preventDefault();
    const clean = {};
    (product.options || []).forEach((o) => {
      const v = (options[o.id] || "").trim();
      if (v) clean[o.id] = v;
    });
    add(product.slug, clean, qty);
  };

  return (
    <div className="wrap page" key={product.slug}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Product",
            name: product.name,
            description: `${product.blurb} Includes: ${product.contents.join(", ")}.`,
            image: productImage(product.slug),
            brand: { "@type": "Brand", name: "Pretty Presents by Chana" },
            offers: { "@type": "Offer", price: product.price, priceCurrency: "USD" },
          }),
        }}
      />
      <Crumbs name={product.name} />
      <div className="pdp">
        <div className="pdp-media">
          <img src={productImage(product.slug)} alt={`${product.name} gift package`} width="900" height="900" />
        </div>
        <form className="pdp-info" onSubmit={onSubmit}>
          <p className="eyebrow">{product.category}</p>
          <h1>{product.name}</h1>
          <p className="pdp-price num">{money(product.price)}</p>
          <p className="lede">{product.blurb}</p>

          <h2 className="mini-head">What’s inside</h2>
          <ul className="contents">
            {product.contents.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>
          {product.containsWine && <p className="fine">Contains wine.</p>}

          {(product.options || []).map((o) =>
            o.type === "choice" ? (
              <fieldset key={o.id} className="opt">
                <legend>{o.label}</legend>
                <div className="seg">
                  {o.choices.map((c, i) => (
                    <label key={c}>
                      <input
                        type="radio"
                        id={`opt-${o.id}-${i}`}
                        name={o.id}
                        value={c}
                        required={o.required}
                        checked={options[o.id] === c}
                        onChange={() => setOption(o.id, c)}
                      />
                      <span>{c}</span>
                    </label>
                  ))}
                </div>
              </fieldset>
            ) : (
              <div key={o.id} className="field opt">
                <label htmlFor={`opt-${o.id}`}>{o.label}</label>
                <input
                  id={`opt-${o.id}`}
                  type="text"
                  maxLength={o.maxLength}
                  required={o.required}
                  value={options[o.id] || ""}
                  onChange={(e) => setOption(o.id, e.target.value)}
                  className={o.maxLength <= 3 ? "short" : undefined}
                />
                {o.hint && <p className="fine">{o.hint}</p>}
              </div>
            )
          )}

          <div className="buy-row">
            <Qty value={qty} onChange={(q) => setQty(Math.max(1, Math.min(99, q)))} label="Quantity" />
            <button type="submit" className="btn btn-primary">
              Add to bag · {money(product.price * qty)}
            </button>
          </div>

          <ul className="terms">
            {TERMS.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        </form>
      </div>

      <section className="section">
        <header className="section-head">
          <h2>More gift packages</h2>
        </header>
        <div className="grid">
          {related.map((p) => (
            <ProductCard key={p.slug} product={p} />
          ))}
        </div>
      </section>
    </div>
  );
}

export default Product;
