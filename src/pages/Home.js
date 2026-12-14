import React from "react";
import { Link } from "react-router-dom";
import { CUSTOM_GALLERY, PRODUCTS } from "../data/products";
import { whatsappLink } from "../data/site";
import ProductCard from "../components/ProductCard";
import { ArrowIcon } from "../components/Icons";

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

function Home() {
  const featured = PRODUCTS.filter((p) => p.featured);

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
              <a
                className="btn btn-light"
                href={whatsappLink("Hi Chana! I'd like to build a custom gift box.")}
                target="_blank"
                rel="noopener noreferrer"
              >
                Start on WhatsApp
              </a>
              <Link className="btn btn-ghost-light" to="/gift/build-your-own">
                How it works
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
        <div className="rail" tabIndex={0} role="group" aria-label="Photos of custom gift packages">
          {CUSTOM_GALLERY.map((src, i) => (
            <img key={src} src={src} alt={`Custom gift package ${i + 1}`} width="1100" height="1400" loading="lazy" />
          ))}
        </div>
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
    </>
  );
}

export default Home;
