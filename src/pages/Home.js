import React, { useState } from "react";
import { Link } from "react-router-dom";
import { CATEGORIES, CUSTOM_GALLERY, PRODUCTS, productImage } from "../data/products";
import { SITE } from "../data/site";
import Lightbox from "../components/Lightbox";
import useTitle from "../lib/useTitle";
import ProductCard from "../components/ProductCard";
import { ArrowIcon, InstagramIcon } from "../components/Icons";

// Carried over from the previous site.
const TESTIMONIALS = [
  {
    text: "I used Chana's gift company for my corporate Purim gifts! They were delivered super promptly and all of my gifts were loved and appreciated! Everyone said how unique it was and that the presentation was gorgeous! I'll definitely order again.",
    author: "Pamela F.",
  },
  {
    text: "What I love about Pretty Presents is their creativity and that I’m able to customize my gift packages. It’s easy to place an order and they ship by the next day!",
    author: "Dina H.",
  },
];

const PROMISES = [
  { title: "Wrapped and ready", text: "Every gift package includes cellophane wrapping." },
  { title: "Pick up in Bayswater", text: "Collect your order locally at no charge." },
  { title: "$10 local delivery", text: "Anywhere in the Five Towns or Far Rockaway." },
  { title: "Nationwide shipping", text: "We ship across the country. Rates apply." },
];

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
  const featured = PRODUCTS.filter((p) => p.featured);
  const [photo, setPhoto] = useState(null);
  useTitle("");

  return (
    <>
      <section className="hero">
        <div className="wrap hero-grid">
          <div className="hero-copy">
            <p className="eyebrow">Corporate · Special occasions · Just because</p>
            <h1>
              Send something meaningful <span>to the people you love</span>
            </h1>
            <p className="lede">
              Custom made gift packages, hand-arranged by Chana and wrapped to
              give. Order a signature set or have one built around the person
              you’re thinking of.
            </p>
            <div className="btn-row">
              <Link className="btn btn-primary" to="/catalog">
                Shop the collection
              </Link>
              <Link className="btn btn-ghost" to="/gift/build-your-own">
                Build your own
              </Link>
            </div>
          </div>
          <div className="hero-art" aria-hidden="true">
            <img className="hero-a" src="/img/custom-11.webp" alt="" width="1100" height="1400" />
            <img className="hero-b" src="/img/custom-4.webp" alt="" width="1100" height="1400" />
          </div>
        </div>
      </section>

      <section className="promises" aria-label="Ordering and delivery">
        <ul className="wrap promise-grid">
          {PROMISES.map((p) => (
            <li key={p.title}>
              <h2>{p.title}</h2>
              <p>{p.text}</p>
            </li>
          ))}
        </ul>
      </section>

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

      <section className="section wrap">
        <header className="section-head">
          <div>
            <p className="eyebrow">The collection</p>
            <h2>Signature gift packages</h2>
          </div>
          <Link className="link-arrow" to="/catalog">
            View all {PRODUCTS.length} gifts <ArrowIcon />
          </Link>
        </header>
        <div className="grid">
          {featured.map((p) => (
            <ProductCard key={p.slug} product={p} />
          ))}
        </div>
      </section>

      <section className="byo">
        <div className="wrap byo-grid">
          <div className="byo-art" aria-hidden="true">
            <img src="/img/custom-2.webp" alt="" width="1100" height="1400" loading="lazy" />
            <img src="/img/custom-15.webp" alt="" width="1100" height="1400" loading="lazy" />
          </div>
          <div className="byo-copy">
            <p className="eyebrow">Build your own</p>
            <h2>A gift made around one person</h2>
            <p>
              Create a custom gift box and include photos or custom messages of
              your choice. Tell Chana who it’s for and what you’d like to spend,
              and she’ll put it together.
            </p>
            <div className="btn-row">
              <Link className="btn btn-light" to="/gift/build-your-own">
                Start a custom gift
              </Link>
              <Link className="btn btn-ghost-light" to="/corporate">
                Corporate gifting
              </Link>
            </div>
          </div>
        </div>
      </section>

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

      <section className="section wrap">
        <header className="section-head">
          <div>
            <p className="eyebrow">Kind words</p>
            <h2>What customers say</h2>
          </div>
        </header>
        <div className="quotes">
          {TESTIMONIALS.map((t) => (
            <figure key={t.author} className="quote">
              <blockquote>{t.text}</blockquote>
              <figcaption>{t.author}</figcaption>
            </figure>
          ))}
        </div>
      </section>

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
    </>
  );
}

export default Home;
