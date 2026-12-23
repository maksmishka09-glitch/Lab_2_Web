// ЛР №2. Туров Максим Викторович, ИВТ-4.
const products = {"iphone": {"name": "Apple iPhone 15 Pro Max", "price": 109990, "image": "iphone.webp"}, "samsung": {"name": "Samsung Galaxy S24 Ultra", "price": 99990, "image": "samsung.webp"}, "pixel": {"name": "Google Pixel 8 Pro", "price": 69990, "image": "pixel.webp"}, "airpods": {"name": "Apple AirPods Pro 2", "price": 19990, "image": "airpods.webp"}, "magsafe": {"name": "Зарядка MagSafe", "price": 3990, "image": "magsafe.webp"}, "cable": {"name": "Кабель USB-C", "price": 990, "image": "cable.webp"}};
const $ = selector => document.querySelector(selector);
const $$ = selector => Array.from(document.querySelectorAll(selector));
const money = value => new Intl.NumberFormat('ru-RU').format(value) + ' ₽';
function read(key, fallback) {
  try { return JSON.parse(localStorage.getItem(key)) ?? fallback; }
  catch { return fallback; }
}
function save(key, value) { try { localStorage.setItem(key, JSON.stringify(value)); } catch {} }
let cart = read('mobiline-cart', {});
if (!cart || typeof cart !== 'object' || Array.isArray(cart)) cart = {};
for (const id of Object.keys(cart)) {
  if (!Object.hasOwn(products, id) || !Number.isInteger(cart[id]) || cart[id] < 1 || cart[id] > 99) delete cart[id];
}
let toastTimer;
function notify(message) {
  $('.toast').textContent = message;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { $('.toast').textContent = ''; }, 2800);
}
function refreshCart() {
  save('mobiline-cart', cart);
  $$('.cart-count').forEach(el => el.textContent = Object.values(cart).reduce((a,b) => a+b,0));
  const list = $('#cart-items');
  if (!list) return;
  list.replaceChildren();
  let total = 0;
  for (const [id, count] of Object.entries(cart)) {
    const p = products[id];
    total += p.price * count;
    const item = document.createElement('article');
    item.className = 'cart-item';
    item.innerHTML = `<img src="assets/images/${p.image}" alt="${p.name}" width="70" height="80"><div><h3><a href="${id}.html">${p.name}</a></h3><p>${money(p.price * count)}</p></div><div class="quantity"><button class="icon-button" type="button" data-change="-1" data-id="${id}" aria-label="Уменьшить количество">−</button><span>${count}</span><button class="icon-button" type="button" data-change="1" data-id="${id}" aria-label="Увеличить количество">+</button><button class="remove" type="button" data-remove="${id}">Удалить</button></div>`;
    list.append(item);
  }
  $('#total').textContent = money(total);
  $('#empty-cart').hidden = total > 0;
  $('#checkout-button').disabled = total === 0;
}
document.addEventListener('click', e => {
  const add = e.target.closest('.add');
  const change = e.target.closest('[data-change]');
  const remove = e.target.closest('[data-remove]');
  if (add && Object.hasOwn(products,add.dataset.id)) {
    const id = add.dataset.id;
    cart[id] = Math.min(99,(cart[id] || 0) + 1);
    refreshCart(); notify('Товар в корзине');
  }
  if (change && cart[change.dataset.id]) {
    const id = change.dataset.id;
    cart[id] = Math.min(99,cart[id] + Number(change.dataset.change));
    if (cart[id] <= 0) delete cart[id];
    refreshCart();
  }
  if (remove) { delete cart[remove.dataset.remove]; refreshCart(); }
});
refreshCart();
const menu = $('.menu-toggle'), nav = $('#nav');
function closeMenu() { nav.classList.remove('open'); menu.setAttribute('aria-expanded','false'); menu.setAttribute('aria-label','Открыть меню'); }
menu.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menu.setAttribute('aria-expanded',String(open));
  menu.setAttribute('aria-label',open ? 'Закрыть меню' : 'Открыть меню');
});
nav.addEventListener('click', e => { if (e.target.closest('a')) closeMenu(); });
document.addEventListener('keydown', e => { if(e.key === 'Escape') closeMenu(); });
const theme = $('.theme-toggle');
function setTheme(dark) {
  document.body.classList.toggle('dark',dark);
  theme.setAttribute('aria-pressed',String(dark));
  theme.firstElementChild.textContent = dark ? '☾' : '☀';
}
setTheme(read('mobiline-dark',false) === true);
theme.addEventListener('click', () => {
  const dark = !document.body.classList.contains('dark');
  setTheme(dark); save('mobiline-dark',dark);
});
const topButton = $('.to-top');
window.addEventListener('scroll', () => {topButton.hidden = window.scrollY < 400;},{passive:true});
topButton.addEventListener('click',() => window.scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'}));
const catalog = $('#catalog-products');
if (catalog) {
  const cards = $$('#catalog-products .product-card');
  function filter() {
    const query = $('#search').value.trim().toLowerCase();
    const category = $('#category').value;
    const sorted = [...cards];
    if ($('#sort').value !== 'default') sorted.sort((a,b) => ($('#sort').value === 'asc' ? 1 : -1) * (Number(a.dataset.price)-Number(b.dataset.price)));
    let count = 0;
    sorted.forEach(card => {
      card.hidden = !(card.dataset.name.includes(query) && (!category || card.dataset.category === category));
      if (!card.hidden) count++;
      catalog.append(card);
    });
    $('#results').textContent = count ? 'Найдено: '+count : 'Товары не найдены';
  }
  $('#search').addEventListener('input',filter);
  $('#category').addEventListener('change',filter);
  $('#sort').addEventListener('change',filter);
}
$$('.demo-form').forEach(form => form.addEventListener('submit', e => {
  e.preventDefault();
  if (!form.checkValidity()) { form.reportValidity(); return; }
  if (form.id === 'checkout') {
    if (!Object.keys(cart).length) return;
    cart = {}; refreshCart();
  }
  form.reset();
  form.querySelector('.form-status').textContent = form.dataset.message;
}));
const dialog = $('#lightbox');
if (dialog) {
  const gallery = $$('.gallery-item'); let current = 0;
  function show(index) {
    current = (index + gallery.length) % gallery.length;
    const data = gallery[current].dataset;
    $('#lightbox-image').src = data.img;
    $('#lightbox-image').alt = data.caption;
    $('#lightbox-caption').textContent = data.caption;
  }
  gallery.forEach((button,index) => button.addEventListener('click', () => { show(index); dialog.showModal(); }));
  $('.close-lightbox').addEventListener('click', () => dialog.close());
  $('.previous').addEventListener('click', () => show(current-1));
  $('.next').addEventListener('click', () => show(current+1));
  dialog.addEventListener('keydown', e => { if (e.key === 'ArrowLeft') show(current-1); if (e.key === 'ArrowRight') show(current+1); });
  dialog.addEventListener('click', e => { if(e.target === dialog) dialog.close(); });
}
