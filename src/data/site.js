// Contact details carried over unchanged from the previous site.
export const SITE = {
  name: "Pretty Presents by Chana",
  url: "https://prettypresentsbychana.com",
  phoneDisplay: "845-269-8649",
  phoneHref: "tel:+18452698649",
  whatsappNumber: "18452698649",
  instagramHandle: "@prettypresentsbychana",
  instagramUrl: "https://www.instagram.com/prettypresentsbychana",
};

export function whatsappLink(text) {
  const base = `https://wa.me/${SITE.whatsappNumber}`;
  return text ? `${base}?text=${encodeURIComponent(text)}` : base;
}

// Delivery terms as printed on Chana's catalog cards.
export const DELIVERY_METHODS = [
  {
    id: "pickup",
    label: "Pick up in Bayswater",
    detail: "Chana confirms the pickup time with you.",
    fee: 0,
    needsAddress: false,
  },
  {
    id: "local",
    label: "Local delivery",
    detail: "Anywhere in the Five Towns or Far Rockaway.",
    fee: 10,
    needsAddress: true,
  },
  {
    id: "ship",
    label: "Nationwide shipping",
    detail: "Chana confirms the shipping rate before you pay.",
    fee: null, // quoted per order
    needsAddress: true,
  },
];
