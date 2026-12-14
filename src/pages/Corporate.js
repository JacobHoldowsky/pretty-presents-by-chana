import React from "react";
import InquiryForm from "../components/InquiryForm";
import useTitle from "../lib/useTitle";

const FIELDS = [
  { name: "name", label: "Your name", required: true, autoComplete: "name" },
  { name: "company", label: "Company", autoComplete: "organization" },
  { name: "quantity", label: "Number of gifts", required: true, inputMode: "numeric" },
  { name: "budget", label: "Budget per gift" },
  { name: "date", label: "Needed by", type: "date" },
  { name: "occasion", label: "Occasion" },
  { name: "notes", label: "Anything else", type: "textarea", wide: true, hint: "Branding, cards, delivery addresses or gifts you already have in mind." },
];

function Corporate() {
  useTitle("Corporate gifting");
  const today = new Date().toISOString().slice(0, 10);
  const fields = FIELDS.map((f) => (f.type === "date" ? { ...f, min: today } : f));

  return (
    <div className="wrap page split">
      <div className="split-copy">
        <p className="eyebrow">Corporate gifting</p>
        <h1>Gifts for clients, staff and the people behind your business</h1>
        <p className="lede">
          Holiday gifts, thank-yous and special occasions, made in the quantity
          you need. Choose from the collection or have a package designed for
          your team.
        </p>
        <figure className="quote">
          <blockquote>
            I used Chana's gift company for my corporate Purim gifts! They were
            delivered super promptly and all of my gifts were loved and
            appreciated! Everyone said how unique it was and that the
            presentation was gorgeous!
          </blockquote>
          <figcaption>Pamela F.</figcaption>
        </figure>
        <div className="split-art" aria-hidden="true">
          <img src="/img/custom-13.webp" alt="" width="1100" height="1400" loading="lazy" />
          <img src="/img/custom-4.webp" alt="" width="1100" height="1400" loading="lazy" />
        </div>
      </div>
      <div>
        <h2 className="form-title">Request a quote</h2>
        <InquiryForm idPrefix="corp" heading="Corporate gift request" fields={fields} submitLabel="Send request on WhatsApp" />
      </div>
    </div>
  );
}

export default Corporate;
