# Victory Abi’s Enterprise — Application architecture

| Field | Value |
| --- | --- |
| Project | Victory Abi’s Enterprise website |
| Owner | Victory Abi’s Enterprise |
| Version | 1.1 |
| Date | 20 December 2026 |
| Status | Current implementation |

## Purpose and scope

Help customers discover tea, clothing and footwear and enquire about retail or wholesale orders in Accra. The homepage presents two visual collections, herbal tea and clothing, with footwear included in the clothing catalogue. The site presents product photos, tea information and contact options. The seller confirms prices, availability and delivery directly. Online payment and inventory tracking are outside the current scope.

## System overview

```text
Visitor's browser
  ├─ Static HTML, CSS, JavaScript and product images on Vercel
  ├─ Catalogue filters, product dialog and quantity selection
  └─ WhatsApp link → visitor sends enquiry to the business
```

| Component | Responsibility |
| --- | --- |
| `index.html` | Page content, catalogue cards, tea information and order form |
| `styles.css` | Responsive layout, typography and dialog presentation |
| `site.js` | Catalogue data, filters, quantity pricing and WhatsApp enquiry composition |
| `assets/` | Product photos, brand icon and social preview |
| GitHub | Source history and connection to Vercel |
| Vercel | Serves the static website |

## Technology choices

Plain HTML, CSS and JavaScript keep the catalogue straightforward to maintain. WhatsApp handles the final conversation. The current site requires no application server or database.

## Data model

| Data | Location | Notes |
| --- | --- | --- |
| Product names, descriptions, photos and prices | `site.js`, `index.html`, `assets/` | Retail and wholesale totals are keyed by quantity. Missing prices display on request. |
| Business contact | HTML and JavaScript | Public business phone and location |
| Quantity, order type, name, phone, delivery location and message | Browser form | Included in the WhatsApp enquiry when the visitor sends it |

The site does not store submissions in a database. Message handling after sending depends on the business and WhatsApp.

## Key flows

### Browse products

1. View the tea information and product photos.
2. Open the clothing and footwear catalogue and filter by category.
3. Select a product to view its details and available photos.

### Enquire about an order

1. Select retail or wholesale and a quantity.
2. View the configured total for that quantity, or the price-on-request message.
3. Enter contact and delivery details and open WhatsApp.
4. Send the enquiry and confirm the order with the seller.

## Interfaces

Telephone and WhatsApp click-to-chat links provide contact and ordering. No custom API endpoint is used.

## Hosting and deployment

- [GitHub repository](https://github.com/IsraelClout/Victory-Abi-s-Enterprise-)
- [Production site](https://victory-abis-enterprise.vercel.app/)
- Vercel deploys changes pushed to `main`.
- Open `index.html` locally or serve the folder with an HTTP server for development.

## Quality and costs

The site adapts to mobile and desktop. Product photos should be kept appropriately sized. Check the catalogue filters, product dialog and enquiry flow after changes. Hosting and messaging costs depend on service plans. Traffic targets and budget have not been specified.

## Decisions and open questions

| Decision or question | Reason or next action |
| --- | --- |
| Static website | Simple hosting and maintenance for the current catalogue |
| WhatsApp enquiries | Seller confirms price and delivery directly |
| Quantity pricing | Add confirmed retail and wholesale totals when supplied |
| Sizes and colours | Confirm available variants with the seller |
| Future inventory and payments | Discuss requirements before adding automated ordering |
| Traffic and budget | Establish targets as the catalogue grows |
