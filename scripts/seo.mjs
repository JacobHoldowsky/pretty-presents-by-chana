// Runs after `react-scripts build`. Gives every public page its own HTML file with a
// title, description, social tags, structured data and readable content, so search
// engines get real pages rather than an empty app shell. Also writes sitemap.xml.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { BUILD_YOUR_OWN, CATEGORIES, PRODUCTS } from "../src/data/products.js";
import { SITE } from "../src/data/site.js";

const build = join(dirname(fileURLToPath(import.meta.url)), "..", "build");
const template = readFileSync(join(build, "index.html"), "utf8");
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const abs = (path) => `${SITE.url}${path}`;
const AREA = "Bayswater, Far Rockaway and the Five Towns";

const business = {
  "@context": "https://schema.org",
  "@type": "Store",
  "@id": abs("/#business"),
  name: SITE.name,
  url: abs("/"),
  image: abs("/logo512.png"),
  telephone: "+1-845-269-8649",
  description: "Custom made gift packages for Shabbos, teachers, hosts, birthdays and corporate gifting.",
  address: { "@type": "PostalAddress", addressLocality: "Far Rockaway", addressRegion: "NY", addressCountry: "US" },
  areaServed: ["Bayswater", "Far Rockaway", "Five Towns", "Cedarhurst", "Lawrence", "Woodmere", "Hewlett", "Inwood", "United States"],
  priceRange: "$28-$94",
  sameAs: [SITE.instagramUrl],
};

const productLd = (p) => ({
  "@context": "https://schema.org",
  "@type": "Product",
  name: p.name,
  description: `${p.blurb} Includes: ${p.contents.join(", ")}.`,
  image: abs(`/img/${p.slug}.webp`),
  sku: p.slug,
  category: p.category,
  brand: { "@type": "Brand", name: SITE.name },
  offers: { "@type": "Offer", price: p.price, priceCurrency: "USD", availability: "https://schema.org/InStock", url: abs(`/gift/${p.slug}`), seller: { "@id": abs("/#business") } },
});

const giftList = (list) => `<ul>${list.map((p) => `<li><a href="/gift/${p.slug}">${esc(p.name)}</a> $${p.price}. ${esc(p.blurb)}</li>`).join("")}</ul>`;
const nav = `<nav><a href="/catalog">Shop gift packages</a> <a href="/gift/build-your-own">Build your own</a> <a href="/corporate">Corporate gifting</a> <a href="/about">About</a> <a href="/contact">Contact</a></nav>`;
const terms = `<p>All gift packages include cellophane wrapping. Pick up in Bayswater, $10 delivery anywhere in the Five Towns or Far Rockaway, and nationwide shipping (rates apply). Call or WhatsApp ${SITE.phoneDisplay}.</p>`;

const pages = [
  {
    path: "/",
    file: "index.html",
    title: `${SITE.name} | Gift Packages in ${AREA}`,
    description: `Custom made gift packages for Shabbos, hosts, teachers, birthdays and corporate gifting. Pick up in Bayswater, $10 delivery in the Five Towns and Far Rockaway, nationwide shipping.`,
    ld: [business, { "@context": "https://schema.org", "@type": "WebSite", name: SITE.name, url: abs("/") }],
    body: `<h1>Send something meaningful to the people you love</h1><p>Corporate, special occasions, just because. Gift packages made by Chana in Bayswater.</p>${giftList(PRODUCTS)}${terms}`,
  },
  {
    path: "/catalog",
    title: `Gift Packages from $28 | ${SITE.name}`,
    description: `Shop ${PRODUCTS.length} gift packages: ${CATEGORIES.join(", ")}. Wrapped and ready, with pick up in Bayswater, local delivery and nationwide shipping.`,
    ld: [{ "@context": "https://schema.org", "@type": "ItemList", itemListElement: PRODUCTS.map((p, i) => ({ "@type": "ListItem", position: i + 1, name: p.name, url: abs(`/gift/${p.slug}`) })) }],
    body: `<h1>Gift packages</h1>${giftList(PRODUCTS)}${terms}`,
  },
  ...PRODUCTS.map((p) => ({
    path: `/gift/${p.slug}`,
    title: `${p.name} Gift Package, $${p.price} | ${SITE.name}`,
    description: `${p.blurb} Includes ${p.contents.join(", ")}. $${p.price}, wrapped and ready. Pick up in Bayswater, local delivery or nationwide shipping.`,
    image: `/img/${p.slug}.webp`,
    type: "product",
    ld: [productLd(p)],
    body: `<h1>${esc(p.name)}</h1><p>$${p.price}</p><p>${esc(p.blurb)}</p><h2>What’s inside</h2><ul>${p.contents.map((c) => `<li>${esc(c)}</li>`).join("")}</ul>${terms}`,
  })),
  {
    path: `/gift/${BUILD_YOUR_OWN.slug}`,
    title: `Build Your Own Custom Gift Box | ${SITE.name}`,
    description: `Create a custom gift box with Chana. Include photos or custom messages of your choice. Made to order in Bayswater, delivered locally or shipped nationwide.`,
    image: `/img/${BUILD_YOUR_OWN.slug}.webp`,
    ld: [],
    body: `<h1>Build your own gift box</h1><p>${esc(BUILD_YOUR_OWN.blurb)}</p>${terms}`,
  },
  {
    path: "/corporate",
    title: `Corporate Gifting in the Five Towns and Nationwide | ${SITE.name}`,
    description: `Corporate gift packages for clients and staff: holiday gifts, thank-yous and special occasions, made in the quantity you need. Request a quote from Chana.`,
    ld: [],
    body: `<h1>Corporate gifting</h1><p>Gifts for clients, staff and the people behind your business. Holiday gifts, thank-yous and special occasions, made in the quantity you need.</p>${terms}`,
  },
  {
    path: "/about",
    title: `About Chana and Her Gift Packages | ${SITE.name}`,
    description: `${SITE.name} makes custom gift packages in Bayswater for the Five Towns, Far Rockaway and customers nationwide.`,
    ld: [],
    body: `<h1>About ${esc(SITE.name)}</h1><p>Custom made gift packages for corporate, special occasions and just because.</p>${terms}`,
  },
  {
    path: "/contact",
    title: `Contact Chana: WhatsApp, Phone and Instagram | ${SITE.name}`,
    description: `Message Chana on WhatsApp, call ${SITE.phoneDisplay} or follow ${SITE.instagramHandle} on Instagram for custom and corporate gift orders.`,
    ld: [business],
    body: `<h1>Contact</h1><p>WhatsApp or call <a href="${SITE.phoneHref}">${SITE.phoneDisplay}</a>. Instagram <a href="${SITE.instagramUrl}">${SITE.instagramHandle}</a>.</p>`,
  },
];

function render(page) {
  const url = abs(page.path);
  const image = abs(page.image || "/logo512.png");
  const head = [
    `<title>${esc(page.title)}</title>`,
    `<meta name="description" content="${esc(page.description)}"/>`,
    `<link rel="canonical" href="${url}"/>`,
    `<meta property="og:type" content="${page.type || "website"}"/>`,
    `<meta property="og:site_name" content="${esc(SITE.name)}"/>`,
    `<meta property="og:title" content="${esc(page.title)}"/>`,
    `<meta property="og:description" content="${esc(page.description)}"/>`,
    `<meta property="og:url" content="${url}"/>`,
    `<meta property="og:image" content="${image}"/>`,
    `<meta name="twitter:card" content="summary_large_image"/>`,
    ...page.ld.map((d) => `<script type="application/ld+json">${JSON.stringify(d).replace(/</g, "\\u003c")}</script>`),
  ].join("");
  let html = template
    .replace(/<title>[^<]*<\/title>/, "")
    .replace(/<meta name="description"[^>]*>/, "")
    .replace(/<meta property="og:[^>]*>/g, "");
  if (!html.includes("</head>") || !html.includes('<div id="root"></div>')) throw new Error("build/index.html is not in the expected shape");
  // React replaces what is inside #root as soon as it loads.
  return html.replace("</head>", `${head}</head>`).replace('<div id="root"></div>', `<div id="root"><div class="wrap page">${nav}${page.body}</div></div>`);
}

for (const page of pages) {
  const file = join(build, page.file || `${page.path.slice(1)}.html`);
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, render(page));
}

const today = new Date().toISOString().slice(0, 10);
writeFileSync(
  join(build, "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${pages
    .map((p) => `  <url><loc>${abs(p.path === "/" ? "/" : p.path)}</loc><lastmod>${today}</lastmod></url>`)
    .join("\n")}\n</urlset>\n`
);
console.log(`SEO: wrote ${pages.length} pages and sitemap.xml`);
