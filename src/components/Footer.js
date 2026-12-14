import React from "react";
import { Link } from "react-router-dom";
import { SITE, whatsappLink } from "../data/site";
import { InstagramIcon, PhoneIcon, WhatsAppIcon } from "./Icons";

function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap footer-grid">
        <div>
          <img className="footer-mark" src="/img/wordmark-white.png" alt="Pretty Presents by Chana" width="687" height="268" />
          <p className="footer-tag">Send something meaningful to the people you love.</p>
        </div>
        <nav aria-label="Footer">
          <h2>Shop</h2>
          <Link to="/catalog">All gifts</Link>
          <Link to="/gift/build-your-own">Build your own</Link>
          <Link to="/corporate">Corporate gifting</Link>
          <Link to="/about">About</Link>
          <Link to="/contact">Contact</Link>
        </nav>
        <div>
          <h2>Get in touch</h2>
          <a href={whatsappLink()} target="_blank" rel="noopener noreferrer">
            <WhatsAppIcon /> WhatsApp
          </a>
          <a href={SITE.phoneHref}>
            <PhoneIcon /> {SITE.phoneDisplay}
          </a>
          <a href={SITE.instagramUrl} target="_blank" rel="noopener noreferrer">
            <InstagramIcon /> {SITE.instagramHandle}
          </a>
        </div>
        <div>
          <h2>Delivery</h2>
          <p>Pick up in Bayswater</p>
          <p>$10 delivery in the Five Towns &amp; Far Rockaway</p>
          <p>Nationwide shipping, rates apply</p>
        </div>
      </div>
      <div className="wrap footer-base">
        <p>&copy; {new Date().getFullYear()} Pretty Presents by Chana. All rights reserved.</p>
        <p>
          Website built and maintained by{" "}
          <a href="https://www.linkedin.com/in/jacob-holdowsky-2b0baa103" target="_blank" rel="noopener noreferrer">
            UXilityPRO
          </a>
          .
        </p>
      </div>
    </footer>
  );
}

export default Footer;
