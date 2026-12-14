// Names, prices and contents are taken from Chana's catalog cards.
export const CATEGORIES = [
  "Shabbos & Judaica",
  "Self-care",
  "Celebrate & thank",
  "Home & hosting",
];

export const PRODUCTS = [
  {
    slug: "serenity",
    name: "Serenity",
    price: 56,
    category: "Self-care",
    blurb: "A calming set for the home, arranged on a wooden board.",
    contents: [
      "Yankee Candle room spray",
      "Peony blossom scented candle",
      "J.R. Watkins hand soap",
      "Hand towel",
      "Wooden board",
    ],
    featured: true,
  },
  {
    slug: "shabbos-set",
    name: "Shabbos Set",
    price: 52,
    category: "Shabbos & Judaica",
    blurb: "Wine and a washing cup, presented on a gold plate.",
    contents: ["Rambam wine", "Netilas yadayim cup", "Gold plate"],
    containsWine: true,
    featured: true,
  },
  {
    slug: "pamper-up",
    name: "Pamper Up",
    price: 52,
    category: "Self-care",
    blurb: "A soft throw and everything for a quiet evening in.",
    contents: [
      "Fleece throw blanket",
      "Scented candle",
      "Hand & body cream",
      "Peony blossom hand soap",
      "White wooden box",
    ],
    featured: true,
  },
  {
    slug: "host-package",
    name: "Host Package",
    price: 68,
    category: "Home & hosting",
    blurb: "Monogrammed finger towels with a lucite washing cup.",
    contents: [
      "Lucite washing cup",
      "2 monogrammed finger towels",
      "Gold platter",
    ],
    options: [
      {
        id: "monogram",
        label: "Monogram letter",
        type: "text",
        maxLength: 3,
        required: true,
        hint: "The initial embroidered on both towels.",
      },
    ],
    featured: true,
  },
  {
    slug: "shabbos-set-2",
    name: "Shabbos Set 2.0",
    price: 86,
    category: "Shabbos & Judaica",
    blurb: "A candle-lighting set for the Shabbos table.",
    contents: [
      "Hadlakas Neiros plaque",
      "Crystal tea light holders",
      "White platter",
    ],
  },
  {
    slug: "youre-the-bomb",
    name: "You’re the Bomb",
    price: 94,
    category: "Self-care",
    blurb: "Six bath bombs and a candle on a wooden board.",
    contents: [
      "Set of 6 bath bombs",
      "Peony blossom scented candle",
      "Wooden board",
    ],
  },
  {
    slug: "home-and-kitchen",
    name: "Home & Kitchen",
    price: 72,
    category: "Home & hosting",
    blurb: "Salad servers and a reed diffuser on a round wooden plate.",
    contents: ["Salad servers", "Reed diffuser", "Round wooden plate"],
    options: [
      {
        id: "servers",
        label: "Salad servers",
        type: "choice",
        choices: ["Gold", "Silver"],
        required: true,
      },
    ],
  },
  {
    slug: "thank-my-teacher",
    name: "Thank My Teacher",
    price: 36,
    category: "Celebrate & thank",
    blurb: "A mug, a bottle of wine and chocolate to say thank you.",
    contents: ["Choice of mug", "Choice of wine", "Geneve chocolate"],
    options: [
      {
        id: "wine",
        label: "Wine",
        type: "choice",
        choices: ["Bartenura", "Rambam"],
        required: true,
      },
      {
        id: "mug",
        label: "Mug preference",
        type: "text",
        maxLength: 80,
        required: false,
        hint: "Optional. Chana will confirm the mug options with you.",
      },
    ],
    containsWine: true,
  },
  {
    slug: "happy-birthday",
    name: "Happy Birthday",
    price: 35,
    category: "Celebrate & thank",
    blurb: "Birthday treats in a white wooden box.",
    contents: [
      "Drizzilicious",
      "Granola minis",
      "Birthday cup",
      "White wooden box",
    ],
  },
  {
    slug: "mayim-achronim",
    name: "Mayim Achronim",
    price: 28,
    category: "Shabbos & Judaica",
    blurb: "An antique-scroll wash cup for the table.",
    contents: ["Godinger antique scroll wash cup"],
  },
];

// Priced per request, so it is ordered through WhatsApp rather than the cart.
export const BUILD_YOUR_OWN = {
  slug: "build-your-own",
  name: "Build Your Own",
  blurb:
    "Create a custom gift box. Include photos or custom messages of your choice.",
};

export const CUSTOM_GALLERY = [11, 2, 4, 15, 13, 6, 3, 7, 9, 14, 12, 8, 1, 10].map(
  (n) => `/img/custom-${n}.webp`
);

export function productImage(slug) {
  return `/img/${slug}.webp`;
}

export function findProduct(slug) {
  return PRODUCTS.find((p) => p.slug === slug);
}
