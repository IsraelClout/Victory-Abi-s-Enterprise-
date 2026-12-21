const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('nav');
toggle.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  toggle.setAttribute('aria-expanded', String(open));
});
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open');
  toggle.setAttribute('aria-expanded', 'false');
}));
const viewer = document.querySelector('#lightbox');
document.querySelectorAll('.image-open').forEach(button => button.addEventListener('click', () => {
  const img = viewer.querySelector('img');
  img.src = button.dataset.image;
  img.alt = button.dataset.caption;
  viewer.querySelector('p').textContent = button.dataset.caption;
  viewer.showModal();
}));
viewer.querySelector('.close').addEventListener('click', () => viewer.close());
viewer.addEventListener('click', event => { if (event.target === viewer) viewer.close(); });


// Add confirmed total prices by quantity in Ghana cedis when supplied by the seller.
const catalogue = {
  "tea": {
    "name": "Ginseng Five Treasures Tea",
    "category": "Herbal tea",
    "description": "A botanical and fruit blend presented in tea bags. Check the packaging for the full ingredients.",
    "photos": [
      "assets/tea-pouch.jpeg",
      "assets/hero.jpg",
      "assets/tea-blend.jpeg",
      "assets/tea-cup.jpeg",
      "assets/tea-dark.jpeg",
      "assets/tea-pack.jpeg"
    ],
    "retailPrices": {},
    "wholesalePrices": {}
  },
  "polo": {
    "name": "Mint Green Polo Shirt",
    "category": "Clothing",
    "description": "A short-sleeved collared polo in mint green.",
    "photos": [
      "assets/polo.jpeg"
    ],
    "retailPrices": {},
    "wholesalePrices": {}
  },
  "red-dress": {
    "name": "Red Ruffle Dress",
    "category": "Clothing",
    "description": "A red dress with ruffled sleeves and a gathered waist.",
    "photos": [
      "assets/red-dress.jpeg"
    ],
    "retailPrices": {},
    "wholesalePrices": {}
  },
  "navy-dress": {
    "name": "Navy Belted Dress",
    "category": "Clothing",
    "description": "A navy button-front dress styled with a contrasting belt.",
    "photos": [
      "assets/navy-dress.jpeg"
    ],
    "retailPrices": {},
    "wholesalePrices": {}
  },
  "printed-shirts": {
    "name": "Assorted Printed Shirts",
    "category": "Clothing",
    "description": "A selection of colourful printed shirts. Ask about available designs and sizes.",
    "photos": [
      "assets/printed-shirts.jpeg"
    ],
    "retailPrices": {},
    "wholesalePrices": {}
  },
  "colour-slides": {
    "name": "Colourful Flat Slides",
    "category": "Footwear",
    "description": "Flat slides shown in assorted colours. Ask about available sizes and colours.",
    "photos": [
      "assets/colour-slides.jpeg"
    ],
    "retailPrices": {},
    "wholesalePrices": {}
  },
  "bow-slides": {
    "name": "White Bow Slides",
    "category": "Footwear",
    "description": "White flat slides with a decorative bow.",
    "photos": [
      "assets/bow-slides.jpeg"
    ],
    "retailPrices": {},
    "wholesalePrices": {}
  }
};

const orderDialog = document.querySelector('#order-dialog');
const form = document.querySelector('#order-form');
const carousel = orderDialog.querySelector('.carousel');
const thumbs = orderDialog.querySelector('.thumbs');
const quantity = form.elements.quantity;
const orderType = form.elements.orderType;
const priceOptions = document.querySelector('#price-options');
let productKey = 'tea';
let photoIndex = 0;
let touchStart = null;
const quickQuantities = [1, 2, 3, 5, 10];
function priceFor(q) {
  const prices = orderType.value === 'Wholesale' ? catalogue[productKey].wholesalePrices : catalogue[productKey].retailPrices;
  return Number.isFinite(prices[q]) ? 'GH₵ ' + prices[q].toFixed(2) : 'Price on request';
}
function renderPrices() {
  priceOptions.replaceChildren();
  quickQuantities.forEach(q => {
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = q + (q === 1 ? ' item' : ' items') + ' · ' + priceFor(q);
    button.setAttribute('aria-pressed', String(Number(quantity.value) === q));
    button.addEventListener('click', () => { quantity.value = q; renderPrices(); });
    priceOptions.append(button);
  });
  const q = Number(quantity.value);
  document.querySelector('#price-summary').textContent = q >= 1 && q <= 999
    ? 'Total for ' + q + (q === 1 ? ' item' : ' items') + ' · ' + priceFor(q)
    : 'Enter a quantity from 1 to 999.';
}
function showPhoto(i) {
  const photos = catalogue[productKey].photos;
  photoIndex = (i + photos.length) % photos.length;
  const img = orderDialog.querySelector('#carousel-image');
  img.src = photos[photoIndex];
  img.alt = catalogue[productKey].name + ' photo ' + (photoIndex + 1);
  orderDialog.querySelector('.carousel-count').textContent = (photoIndex + 1) + ' / ' + photos.length;
  [...thumbs.children].forEach((button, j) => button.setAttribute('aria-pressed', String(j === photoIndex)));
}
function openProduct(key) {
  productKey = catalogue[key] ? key : 'tea';
  const product = catalogue[productKey];
  document.querySelector('#order-title').textContent = product.name;
  document.querySelector('#product-description').textContent = product.description;
  document.querySelector('#order-price').textContent = 'Price on request';
  form.reset();
  thumbs.replaceChildren();
  product.photos.forEach((src, i) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.setAttribute('aria-label', 'Show photo ' + (i + 1));
    const img = document.createElement('img');
    img.src = src; img.alt = '';
    button.append(img);
    button.addEventListener('click', () => showPhoto(i));
    thumbs.append(button);
  });
  const multiple = product.photos.length > 1;
  orderDialog.querySelectorAll('.carousel-prev, .carousel-next, .thumbs').forEach(el => { el.hidden = !multiple; });
  showPhoto(0);
  renderPrices();
  orderDialog.showModal();
}
document.querySelectorAll('.order-open').forEach(button => button.addEventListener('click', () => openProduct(button.dataset.product || 'tea')));
orderDialog.querySelector('.carousel-prev').addEventListener('click', () => showPhoto(photoIndex - 1));
orderDialog.querySelector('.carousel-next').addEventListener('click', () => showPhoto(photoIndex + 1));
carousel.addEventListener('keydown', event => {
  if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
    event.preventDefault();
    showPhoto(photoIndex + (event.key === 'ArrowRight' ? 1 : -1));
  }
});
carousel.addEventListener('touchstart', event => { touchStart = event.changedTouches[0].screenX; }, {passive:true});
carousel.addEventListener('touchend', event => {
  if (touchStart === null) return;
  const delta = event.changedTouches[0].screenX - touchStart;
  if (Math.abs(delta) > 40) showPhoto(photoIndex + (delta < 0 ? 1 : -1));
  touchStart = null;
}, {passive:true});
orderDialog.querySelector('.order-close').addEventListener('click', () => orderDialog.close());
orderDialog.addEventListener('click', event => { if (event.target === orderDialog) orderDialog.close(); });
quantity.addEventListener('input', renderPrices);
orderType.addEventListener('change', renderPrices);
form.addEventListener('submit', event => {
  event.preventDefault();
  const data = new FormData(form);
  const message = [
    "Hello Victory Abi's Enterprise, I would like to enquire about an order.",
    'Product: ' + catalogue[productKey].name,
    'Order type: ' + data.get('orderType'),
    'Quantity: ' + data.get('quantity'),
    'Total: ' + priceFor(Number(data.get('quantity'))),
    'Name: ' + data.get('name'),
    'Phone: ' + data.get('phone'),
    'Delivery location: ' + data.get('location'),
    'Size, colour or message: ' + (data.get('message') || '-'),
    'Please confirm availability, price and delivery.'
  ].join('\n');
  window.open('https://wa.me/233546506050?text=' + encodeURIComponent(message), '_blank', 'noopener,noreferrer');
});
document.querySelectorAll('[data-filter]').forEach(button => button.addEventListener('click', () => {
  const filter = button.dataset.filter;
  document.querySelectorAll('[data-filter]').forEach(b => b.setAttribute('aria-pressed', String(b === button)));
  document.querySelectorAll('.catalogue-card').forEach(card => { card.hidden = filter !== 'all' && card.dataset.category !== filter; });
}));
