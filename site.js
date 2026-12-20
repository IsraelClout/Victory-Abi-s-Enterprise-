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

const orderDialog = document.querySelector('#order-dialog');
const photos = [
  ['assets/tea-pouch.jpeg','Tea pouch and ingredients'],
  ['assets/hero.jpg','Spoonful of tea over a glass'],
  ['assets/tea-blend.jpeg','Dried blend and tea bags'],
  ['assets/tea-cup.jpeg','Tea steeping in a cup'],
  ['assets/tea-dark.jpeg','Brewed tea in a glass'],
  ['assets/tea-pack.jpeg','Tea pouch and serving']
];
let photoIndex = 0;
const carousel = orderDialog.querySelector('.carousel');
const thumbs = orderDialog.querySelector('.thumbs');
photos.forEach(([src, caption], i) => {
  const button = document.createElement('button');
  button.type = 'button';
  button.setAttribute('aria-label', 'Show ' + caption);
  const img = document.createElement('img');
  img.src = src; img.alt = '';
  button.append(img);
  button.addEventListener('click', () => showPhoto(i));
  thumbs.append(button);
});
function showPhoto(i) {
  photoIndex = (i + photos.length) % photos.length;
  const img = orderDialog.querySelector('#carousel-image');
  img.src = photos[photoIndex][0]; img.alt = photos[photoIndex][1];
  orderDialog.querySelector('.carousel-count').textContent = (photoIndex + 1) + ' / ' + photos.length;
  [...thumbs.children].forEach((button, j) => button.setAttribute('aria-pressed', String(j === photoIndex)));
}
orderDialog.querySelector('.carousel-prev').addEventListener('click', () => showPhoto(photoIndex - 1));
orderDialog.querySelector('.carousel-next').addEventListener('click', () => showPhoto(photoIndex + 1));
carousel.addEventListener('keydown', event => {
  if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
    event.preventDefault();
    showPhoto(photoIndex + (event.key === 'ArrowRight' ? 1 : -1));
  }
});
let touchStart = null;
carousel.addEventListener('touchstart', event => { touchStart = event.changedTouches[0].screenX; }, {passive:true});
carousel.addEventListener('touchend', event => {
  if (touchStart === null) return;
  const delta = event.changedTouches[0].screenX - touchStart;
  if (Math.abs(delta) > 40) showPhoto(photoIndex + (delta < 0 ? 1 : -1));
  touchStart = null;
}, {passive:true});
document.querySelectorAll('.order-open').forEach(button => button.addEventListener('click', () => {
  showPhoto(0);
  orderDialog.showModal();
}));
orderDialog.querySelector('.order-close').addEventListener('click', () => orderDialog.close());
orderDialog.addEventListener('click', event => { if (event.target === orderDialog) orderDialog.close(); });
document.querySelector('#order-form').addEventListener('submit', event => {
  event.preventDefault();
  const data = new FormData(event.currentTarget);
  const message = [
    "Hello Victory Abi's Enterprise, I would like to order Ginseng Five Treasures Tea.",
    'Quantity: ' + data.get('quantity'),
    'Name: ' + data.get('name'),
    'Phone: ' + data.get('phone'),
    'Delivery location: ' + data.get('location'),
    'Message: ' + (data.get('message') || '-'),
    'Please confirm the price and delivery details.'
  ].join('\n');
  window.open('https://wa.me/233546506050?text=' + encodeURIComponent(message), '_blank', 'noopener,noreferrer');
});
showPhoto(0);
