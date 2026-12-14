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

Checkout sends the finished order to Chana as a pre-filled WhatsApp message; payment is arranged with her directly. No card payments are taken on the site.
