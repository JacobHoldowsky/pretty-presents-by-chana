import React, { useState } from "react";
import { Link } from "react-router-dom";
import { CATEGORIES, CUSTOM_GALLERY, productImage } from "../data/products";
import { SITE } from "../data/site";
import Lightbox from "../components/Lightbox";
import useTitle from "../lib/useTitle";
import { CutByo, CutQuotes, DuoTop } from "../designs/RoundFive";
import "../designs/designs.css";
import { ArrowIcon, InstagramIcon } from "../components/Icons";

const CATEGORY_IMAGE = {
  "Shabbos & Judaica": "shabbos-set",
  "Self-care": "pamper-up",
  "Celebrate & thank": "happy-birthday",
  "Home & hosting": "home-and-kitchen",
};

// Answers come from the terms printed on Chana's catalog cards and how this site's checkout works.
const FAQ = [
  {
    q: "How do I place an order?",
    a: "Add gifts to your bag and check out. Your finished order opens in WhatsApp as a message to Chana. Once you send it, she confirms the order and arranges payment with you.",
  },
  {
    q: "Where can I pick up?",
    a: "A pick up option is available in Bayswater. Chana confirms the time with you.",
  },
  {
    q: "Do you deliver?",
    a: "Yes. There is a $10 delivery fee anywhere in the Five Towns or Far Rockaway.",
  },
  {
    q: "Do you ship?",
    a: "We ship nationwide. Shipping rates apply, and Chana confirms the rate before you pay.",
  },
  {
    q: "Is gift wrapping included?",
    a: "All gift packages include cellophane wrapping.",
  },
  {
    q: "Can I customize a gift?",
    a: "Yes. Build your own gift box and include photos or custom messages of your choice.",
  },
];

function Home() {
  const [photo, setPhoto] = useState(null);
  useTitle("");

  return (
    <div className="d-ribbon r4-cutout r5 r5-light r5-duo home-duo">
      <DuoTop />

      <section className="section wrap">
        <header className="section-head">
          <div>
            <p className="eyebrow">Shop by occasion</p>
            <h2>Find the right gift</h2>
          </div>
        </header>
        <div className="tiles">
          {CATEGORIES.map((c) => (
            <Link key={c} className="tile" to={`/catalog?category=${encodeURIComponent(c)}`}>
              <img src={productImage(CATEGORY_IMAGE[c])} alt="" width="900" height="900" loading="lazy" />
              <span>
                {c} <ArrowIcon />
              </span>
            </Link>
          ))}
        </div>
      </section>


      <CutByo />

      <section className="section">
        <header className="section-head wrap">
          <div>
            <p className="eyebrow">Made to order</p>
            <h2>Recent custom packages</h2>
          </div>
        </header>
        <div className="rail" role="group" aria-label="Photos of custom gift packages">
          {CUSTOM_GALLERY.map((src, i) => (
            <button key={src} type="button" onClick={() => setPhoto(i)} aria-label={`Enlarge custom gift package ${i + 1}`}>
              <img src={src} alt="" width="1100" height="1400" loading="lazy" />
            </button>
          ))}
        </div>
        {photo !== null && <Lightbox images={CUSTOM_GALLERY} index={photo} onChange={setPhoto} onClose={() => setPhoto(null)} />}
      </section>

      <CutQuotes />

      <section className="section wrap faq-wrap">
        <header className="section-head">
          <div>
            <p className="eyebrow">Good to know</p>
            <h2>Ordering and delivery</h2>
          </div>
        </header>
        <div className="faq">
          {FAQ.map((f) => (
            <details key={f.q}>
              <summary>{f.q}</summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="insta">
        <div className="wrap insta-inner">
          <div>
            <p className="eyebrow">Instagram</p>
            <h2>See the newest gifts first</h2>
          </div>
          <a className="btn btn-primary" href={SITE.instagramUrl} target="_blank" rel="noopener noreferrer">
            <InstagramIcon /> {SITE.instagramHandle}
          </a>
        </div>
      </section>
    </div>
  );
}

export default Home;
