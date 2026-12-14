import React from "react";

function Field({ id, label, optional, hint, children }) {
  return (
    <div className="field">
      <label htmlFor={id}>
        {label} {optional && <span className="optional">optional</span>}
      </label>
      {children}
      {hint && <p className="fine">{hint}</p>}
    </div>
  );
}

export default Field;
