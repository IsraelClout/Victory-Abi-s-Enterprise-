# Victory Abi's Enterprise

A responsive static catalogue for Ginseng Five Treasures Tea, clothing and footwear. The homepage presents tea and clothing as two collections.

## Run locally

Open `index.html` in a browser or serve this folder with a local HTTP server.

## Orders

Visitors can browse products, choose retail or wholesale, select a quantity and prepare a WhatsApp enquiry to the business. They send the message in WhatsApp. Prices and availability are confirmed with the seller.

## Update products and prices

Product names, descriptions, photos and price maps are in the `catalogue` object in `site.js`. Add confirmed numeric totals in Ghana cedis to `retailPrices` or `wholesalePrices`, using the quantity as the key. An absent quantity displays “Price on request.” Update catalogue cards in `index.html` when adding products and place photos in `assets/`.

## Architecture

See [Application architecture](docs/architecture.md) for components, data flows and deployment decisions.

## Hosting

Vercel serves the static site from the GitHub `main` branch. No build step is required.

Business contact 0546506050  
Location Nanakrom Last Stop, Accra
