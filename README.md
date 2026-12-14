# Pretty Presents by Chana

Storefront for Pretty Presents by Chana: catalog, bag and checkout. Built with Create React App.

- `npm start` runs the site locally at http://localhost:3000
- `npm test` runs the order and pricing tests
- `npm run build` creates the production build in `build/`

## Where things live

- `src/data/products.js`: gift names, prices, contents and options
- `src/data/site.js`: phone, WhatsApp, Instagram and delivery fees
- `src/lib/order.js`: totals and the order message sent to WhatsApp
- `public/img/`: product and gallery photos

Custom gift and corporate requests (`src/components/InquiryForm.js`) also go to WhatsApp.

Checkout offers two ways to pay: a card step that is **demo only** (nothing is charged; the test card is pre-filled) or sending the order to Chana as a pre-filled WhatsApp message. Every order and request is also saved to a demo order book.

- `/dashboard`: Chana's order dashboard (status, paid vs to bill, payment requests). Demo: orders are stored in the browser (`src/lib/orders.js`), with sample orders to start.
- `scripts/seo.mjs` runs after each build and writes a real HTML page per route (title, description, social tags, structured data), plus `sitemap.xml`. The site address used there comes from `SITE.url` in `src/data/site.js`.

Before launch: replace the demo card step with a real payment provider, move orders to a server behind a login, and remove the `/designs` review pages.
