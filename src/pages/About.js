import React from "react";
import { Link } from "react-router-dom";
import useTitle from "../lib/useTitle";

function About() {
  useTitle("About");
  return (
    <div className="wrap page about">
      <div className="about-copy">
        <p className="eyebrow">About</p>
        <h1>Welcome to Pretty Presents by Chana</h1>
        <p className="lede">
          We specialize in creating beautifully wrapped gifts for all
          occasions. Whether it’s birthdays, weddings, or holidays, we have the
          perfect present for you.
        </p>
        <p>
          We ensure that each gift is meticulously crafted to delight both the
          giver and the recipient. Browse our collection and make every moment
          special with Pretty Presents by Chana.
        </p>
        <dl className="facts">
          <div>
            <dt>Wrapping</dt>
            <dd>All gift packages include cellophane wrapping.</dd>
          </div>
          <div>
            <dt>Pickup</dt>
            <dd>Pick up option available in Bayswater.</dd>
          </div>
          <div>
            <dt>Local delivery</dt>
            <dd>$10 delivery fee anywhere in the Five Towns or Far Rockaway.</dd>
          </div>
          <div>
            <dt>Shipping</dt>
            <dd>We ship nationwide. Rates apply.</dd>
          </div>
        </dl>
        <div className="btn-row">
          <Link className="btn btn-primary" to="/catalog">
            Shop gifts
          </Link>
          <Link className="btn btn-ghost" to="/contact">
            Contact Chana
          </Link>
        </div>
      </div>
      <div className="about-art" aria-hidden="true">
        <img src="/img/custom-6.webp" alt="" width="1100" height="1400" />
        <img src="/img/custom-13.webp" alt="" width="1100" height="1400" />
      </div>
    </div>
  );
}

export default About;
