import React, { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import useTitle from "../lib/useTitle";
import { BUILD_YOUR_OWN, CATEGORIES, PRODUCTS, productImage } from "../data/products";
import ProductCard from "../components/ProductCard";

function Catalog() {
  const [params, setParams] = useSearchParams();
  const [sort, setSort] = useState("featured");
  const requested = params.get("category");
  const category = CATEGORIES.includes(requested) ? requested : "All";
  const setCategory = (c) => setParams(c === "All" ? {} : { category: c }, { replace: true });
  useTitle(category === "All" ? "Shop gift packages" : category);

  const filtered = category === "All" ? PRODUCTS : PRODUCTS.filter((p) => p.category === category);
  const shown =
    sort === "featured"
      ? filtered
      : [...filtered].sort((a, b) => (sort === "low" ? a.price - b.price : b.price - a.price));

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

      <div className="toolbar">
        <div className="chips" role="group" aria-label="Filter by category">
          {["All", ...CATEGORIES].map((c) => (
            <button key={c} type="button" className="chip" aria-pressed={category === c} onClick={() => setCategory(c)}>
              {c}
            </button>
          ))}
        </div>
        <div className="sort">
          <span className="fine" aria-live="polite">
            {shown.length} {shown.length === 1 ? "gift" : "gifts"}
          </span>
          <label htmlFor="catalog-sort" className="sr-only">
            Sort gifts
          </label>
          <select id="catalog-sort" value={sort} onChange={(e) => setSort(e.target.value)}>
            <option value="featured">Featured</option>
            <option value="low">Price: low to high</option>
            <option value="high">Price: high to low</option>
          </select>
        </div>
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
