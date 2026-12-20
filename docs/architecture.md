# Victory Abi’s Enterprise — Application architecture

| Field | Value |
| --- | --- |
| Project | Victory Abi’s Enterprise website |
| Owner | Victory Abi’s Enterprise |
| Version | 1.0 |
| Date | 20 December 2026 |
| Status | Current implementation |

## Purpose and scope

Help prospective customers in Accra discover Ginseng Five Treasures Tea, view its packaging and preparation photos, and contact the business to enquire about an order.

The site provides product information, contact details and a WhatsApp enquiry form. Prices, stock, delivery arrangements and payment are confirmed directly with the seller. The site does not currently provide an online payment or inventory system.

## System overview

```text
Visitor's browser
  ├─ Static HTML, CSS, JavaScript and product images on Vercel
  ├─ Product gallery and order enquiry dialog
  └─ WhatsApp link → visitor sends enquiry to the business
```

| Component | Responsibility |
| --- | --- |
| `index.html` | Page content, product information, contact details, order form and sharing metadata |
| `styles.css` | Responsive layout, typography, colours and dialog presentation |
| `site.js` | Navigation, gallery, dialog and WhatsApp enquiry composition |
| `assets/` | Product photos, brand icon and social preview image |
| GitHub | Source history and connection to Vercel |
| Vercel | Serves the deployed static website |

## Technology choices

The site uses plain HTML, CSS and JavaScript. This keeps hosting and maintenance straightforward for a single-product catalogue. WhatsApp handles the final customer conversation. There is no application server, database or build step required by the current site.

## Data model

| Data | Where it lives | Notes |
| --- | --- | --- |
| Product name, description and photos | Repository files | Updated when the business supplies changes |
| Business phone and location | HTML and JavaScript | Public contact information |
| Quantity, name, phone, delivery location and message | Browser form | Included in the WhatsApp message when the visitor chooses to send it |

The site does not store enquiry submissions in a database. Handling and retention of messages after sending depend on the business and WhatsApp.

## Key flows

### Browse the product

1. The visitor opens the home page and views the featured tea.
2. They open the product dialog or browse the photo gallery.
3. They use the arrows, thumbnails or touch gestures to view product photos.

### Enquire about an order

1. The visitor opens the product dialog and enters quantity, name, phone and delivery location, with an optional message.
2. The browser validates required fields and prepares a WhatsApp message.
3. The visitor sends the message in WhatsApp to the business.
4. The seller confirms price, availability and delivery directly with the visitor.

### Contact the business

1. The visitor selects the call or WhatsApp link.
2. Their device opens the relevant calling or messaging service.

## Interfaces

The site uses standard telephone links and WhatsApp click-to-chat links. The order enquiry is encoded into the WhatsApp message. There is no custom API endpoint.

## Hosting and deployment

- Source repository — [Victory-Abi-s-Enterprise-](https://github.com/IsraelClout/Victory-Abi-s-Enterprise-)
- Production site — [victory-abis-enterprise.vercel.app](https://victory-abis-enterprise.vercel.app/)
- Vercel is connected to the repository's `main` branch. Changes pushed to that branch trigger deployment.
- Preview changes locally by opening `index.html` or serving the repository with a local HTTP server.

## Quality and operating costs

The page adapts to mobile and desktop layouts. Product images are local assets, and gallery controls support keyboard and touch interaction. Keep images appropriately sized and check page loading and the enquiry flow after major changes.

Hosting and messaging costs depend on the business's chosen services and plans. A monthly budget and expected traffic have not been specified.

## Decisions and open questions

| Decision or question | Reason or next action |
| --- | --- |
| Static website | Keeps the current catalogue simple to maintain and deploy |
| WhatsApp enquiries | Lets the seller confirm price and delivery directly |
| Price on request | A selling price has not been supplied |
| Future catalogue size | Confirm whether additional products or inventory tracking will be needed |
| Delivery and payment | Confirm the business's process before adding automated ordering |
| Traffic and budget | Establish targets if the site grows |
