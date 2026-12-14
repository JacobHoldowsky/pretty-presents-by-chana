import React from "react";
import { Link } from "react-router-dom";
import { productImage } from "../data/products";
import { useCart } from "../lib/CartContext";
import { money } from "../lib/order";

function ProductCard({ product }) {
  const { add } = useCart();
  const needsChoice = (product.options || []).some((o) => o.required);

  return (
    <article className="card">
      <Link to={`/gift/${product.slug}`} className="card-media" tabIndex={-1} aria-hidden="true">
        <img src={productImage(product.slug)} alt={`${product.name} gift package`} width="900" height="900" loading="lazy" />
      </Link>
      <div className="card-body">
        <p className="eyebrow">{product.category}</p>
        <h3>
          <Link to={`/gift/${product.slug}`}>{product.name}</Link>
        </h3>
        <p className="card-blurb">{product.blurb}</p>
        <div className="card-foot">
          <span className="price num">{money(product.price)}</span>
          {needsChoice ? (
            <Link className="btn btn-quiet" to={`/gift/${product.slug}`}>
              Choose options
            </Link>
          ) : (
            <button type="button" className="btn btn-quiet" onClick={() => add(product.slug)}>
              Add to bag
            </button>
          )}
        </div>
      </div>
    </article>
  );
}

export default ProductCard;
