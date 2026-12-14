import React, { useEffect, useRef } from "react";
import { CloseIcon } from "./Icons";

function Lightbox({ images, index, onChange, onClose }) {
  const closeRef = useRef(null);
  const total = images.length;

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") onChange((index + 1) % total);
      if (e.key === "ArrowLeft") onChange((index - 1 + total) % total);
    };
    document.addEventListener("keydown", onKey);
    document.body.classList.add("no-scroll");
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.classList.remove("no-scroll");
    };
  }, [index, total, onChange, onClose]);

  useEffect(() => {
    closeRef.current && closeRef.current.focus();
  }, []);

  return (
    <div className="lightbox" role="dialog" aria-modal="true" aria-label="Custom gift package photos" onClick={onClose}>
      <button ref={closeRef} type="button" className="icon-btn lb-close" onClick={onClose} aria-label="Close photo">
        <CloseIcon />
      </button>
      <button type="button" className="lb-nav lb-prev" aria-label="Previous photo" onClick={(e) => { e.stopPropagation(); onChange((index - 1 + total) % total); }}>
        ‹
      </button>
      <img src={images[index]} alt={`Custom gift package ${index + 1} of ${total}`} onClick={(e) => e.stopPropagation()} />
      <button type="button" className="lb-nav lb-next" aria-label="Next photo" onClick={(e) => { e.stopPropagation(); onChange((index + 1) % total); }}>
        ›
      </button>
      <p className="lb-count num">
        {index + 1} / {total}
      </p>
    </div>
  );
}

export default Lightbox;
