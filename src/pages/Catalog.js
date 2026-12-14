import React, { useState } from "react";
import { Link } from "react-router-dom";
import { BUILD_YOUR_OWN, CATEGORIES, PRODUCTS, productImage } from "../data/products";
import ProductCard from "../components/ProductCard";

function Catalog() {
  const [category, setCategory] = useState("All");
  const shown = category === "All" ? PRODUCTS : PRODUCTS.filter((p) => p.category === category);

  return (
    <div className="wrap page">
      <header className="page-head">
        <p className="eyebrow">Shop</p>
        <h1>Gift packages</h1>
        <p className="lede">
          All gift packages include cellophane wrapping. Pick up in Bayswater,
          have it delivered locally, or ship it nationwide.
        </p>
      </header>

      <div className="chips" role="group" aria-label="Filter by category">
        {["All", ...CATEGORIES].map((c) => (
          <button key={c} type="button" className="chip" aria-pressed={category === c} onClick={() => setCategory(c)}>
            {c}
          </button>
        ))}
      </div>

      <div className="grid">
        {shown.map((p) => (
          <ProductCard key={p.slug} product={p} />
        ))}
        <article className="card card-byo">
          <Link to={`/gift/${BUILD_YOUR_OWN.slug}`} className="card-media" tabIndex={-1} aria-hidden="true">
            <img src={productImage(BUILD_YOUR_OWN.slug)} alt="" width="900" height="900" loading="lazy" />
          </Link>
          <div className="card-body">
            <p className="eyebrow">Custom</p>
            <h3>
              <Link to={`/gift/${BUILD_YOUR_OWN.slug}`}>{BUILD_YOUR_OWN.name}</Link>
            </h3>
            <p className="card-blurb">{BUILD_YOUR_OWN.blurb}</p>
            <div className="card-foot">
              <span className="price">Priced to order</span>
              <Link className="btn btn-quiet" to={`/gift/${BUILD_YOUR_OWN.slug}`}>
                Start a gift
              </Link>
            </div>
          </div>
        </article>
      </div>
    </div>
  );
}

export default Catalog;
