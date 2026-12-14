import React, { useState } from "react";
import { SITE, whatsappLink } from "../data/site";
import { buildInquiry, makeReference } from "../lib/order";
import { addOrder } from "../lib/orders";
import Field from "./Field";

// fields: [{ name, label, type?, required?, hint?, wide?, rows?, min?, inputMode? }]
function InquiryForm({ idPrefix, heading, fields, submitLabel }) {
  const [values, setValues] = useState({});
  const [sentUrl, setSentUrl] = useState(null);

  const onSubmit = (e) => {
    e.preventDefault();
    const url = whatsappLink(buildInquiry(heading, fields.map((f) => [f.label, values[f.name]])));
    // Requests land in Chana's order book as "to bill" until she quotes them.
    addOrder({
      reference: makeReference(),
      kind: "request",
      createdAt: new Date().toISOString(),
      customer: { name: (values.name || "").trim(), phone: (values.phone || "").trim(), email: "" },
      lines: [],
      details: [["Request", heading], ...fields.map((f) => [f.label.replace(/\?$/, ""), (values[f.name] || "").trim()]).filter(([, v]) => v)],
      deliveryLabel: "To be arranged",
      address: "",
      neededBy: "",
      giftMessage: "",
      notes: "",
      total: null,
      totalFinal: false,
      payment: { status: "to-bill", method: "Quote to send" },
      status: "new",
    });
    window.open(url, "_blank", "noopener");
    setSentUrl(url);
  };

  return (
    <form className="panel inquiry" onSubmit={onSubmit}>
      <div className="inquiry-grid">
        {fields.map((f) => {
          const id = `${idPrefix}-${f.name}`;
          const props = {
            id,
            name: f.name,
            required: f.required,
            value: values[f.name] || "",
            onChange: (e) => setValues((v) => ({ ...v, [f.name]: e.target.value })),
          };
          return (
            <div key={f.name} className={f.wide ? "wide" : undefined}>
              <Field id={id} label={f.label} optional={!f.required} hint={f.hint}>
                {f.type === "textarea" ? (
                  <textarea {...props} rows={f.rows || 3} maxLength={400} />
                ) : (
                  <input {...props} type={f.type || "text"} min={f.min} inputMode={f.inputMode} autoComplete={f.autoComplete} maxLength={f.type ? undefined : 120} />
                )}
              </Field>
            </div>
          );
        })}
      </div>
      <button type="submit" className="btn btn-primary btn-block">
        {submitLabel}
      </button>
      {sentUrl ? (
        <p className="fine" role="status">
          Your request opened in WhatsApp. Press send there and Chana will reply.{" "}
          <a href={sentUrl} target="_blank" rel="noopener noreferrer">
            Open WhatsApp again
          </a>{" "}
          or call <a href={SITE.phoneHref}>{SITE.phoneDisplay}</a>.
        </p>
      ) : (
        <p className="fine">This opens WhatsApp with your request filled in. Press send there and Chana will reply.</p>
      )}
    </form>
  );
}

export default InquiryForm;
