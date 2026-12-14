import React from "react";

const base = {
  width: 20,
  height: 20,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.5,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
  focusable: false,
};

export const BagIcon = () => (
  <svg {...base}>
    <path d="M5 8h14l-1 12H6L5 8z" />
    <path d="M9 8V6a3 3 0 0 1 6 0v2" />
  </svg>
);
export const CloseIcon = () => (
  <svg {...base}>
    <path d="M6 6l12 12M18 6L6 18" />
  </svg>
);
export const MenuIcon = () => (
  <svg {...base}>
    <path d="M4 8h16M4 16h16" />
  </svg>
);
export const ArrowIcon = () => (
  <svg {...base} width={16} height={16}>
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);
export const PhoneIcon = () => (
  <svg {...base}>
    <path d="M6 3h3l2 5-2.5 1.5a11 11 0 0 0 6 6L16 13l5 2v3a3 3 0 0 1-3 3A15 15 0 0 1 3 6a3 3 0 0 1 3-3z" />
  </svg>
);
export const InstagramIcon = () => (
  <svg {...base}>
    <rect x="3.5" y="3.5" width="17" height="17" rx="4.5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17" cy="7" r="0.6" fill="currentColor" />
  </svg>
);
export const WhatsAppIcon = () => (
  <svg {...base}>
    <path d="M3.5 20.5l1.3-4.6A8.5 8.5 0 1 1 8.2 19.3l-4.7 1.2z" />
    <path d="M9 8.5c0 3.5 3 6.500 6.5 6.500l1-1.600-2-1-1 .8a4 4 0 0 1-2.200-2.200l.8-1-1-2L9 8.500z" />
  </svg>
);
