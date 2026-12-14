import React from "react";
import useTitle from "../lib/useTitle";
import { SITE, whatsappLink } from "../data/site";
import { InstagramIcon, PhoneIcon, WhatsAppIcon } from "../components/Icons";

function Contact() {
  useTitle("Contact");
  return (
    <div className="wrap page">
      <header className="page-head">
        <p className="eyebrow">Contact</p>
        <h1>Let’s connect</h1>
        <p className="lede">
          Questions, corporate orders or a custom gift in mind? We look forward
          to hearing from you.
        </p>
      </header>
      <div className="contact-grid">
        <a className="contact-card" href={whatsappLink()} target="_blank" rel="noopener noreferrer">
          <WhatsAppIcon />
          <h2>WhatsApp</h2>
          <p>{SITE.phoneDisplay}</p>
          <span className="link-arrow">Message Chana</span>
        </a>
        <a className="contact-card" href={SITE.phoneHref}>
          <PhoneIcon />
          <h2>Phone</h2>
          <p>{SITE.phoneDisplay}</p>
          <span className="link-arrow">Call now</span>
        </a>
        <a className="contact-card" href={SITE.instagramUrl} target="_blank" rel="noopener noreferrer">
          <InstagramIcon />
          <h2>Instagram</h2>
          <p>{SITE.instagramHandle}</p>
          <span className="link-arrow">See the latest gifts</span>
        </a>
      </div>
    </div>
  );
}

export default Contact;
