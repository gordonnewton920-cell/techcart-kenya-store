const products = [
  { id: 1, name: 'HP EliteBook 840 G8', category: 'Laptops', condition: 'Refurbished', price: 94000, oldPrice: 108000, stock: 3, image: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=700&q=85' },
  { id: 2, name: 'Samsung Galaxy A55', category: 'Phones', condition: 'New', price: 48000, stock: 18, image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=700&q=85' },
  { id: 3, name: 'Logitech MX Master 3S', category: 'Accessories', condition: 'New', price: 12500, stock: 4, image: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?auto=format&fit=crop&w=700&q=85' },
  { id: 4, name: 'Dell UltraSharp U2723QE', category: 'Monitors', condition: 'New', price: 78000, stock: 6, image: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&w=700&q=85' },
  { id: 5, name: 'Lenovo ThinkPad T14', category: 'Laptops', condition: 'Refurbished', price: 76000, oldPrice: 89000, stock: 2, image: 'https://images.unsplash.com/photo-1541807084-5c52b6b3adef?auto=format&fit=crop&w=700&q=85' },
  { id: 6, name: 'Apple iPhone 13 128GB', category: 'Phones', condition: 'Refurbished', price: 64000, stock: 7, image: 'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?auto=format&fit=crop&w=700&q=85' },
  { id: 7, name: 'Sony WH-1000XM4', category: 'Accessories', condition: 'New', price: 38500, stock: 9, image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=700&q=85' },
  { id: 8, name: 'LG UltraWide 29-inch', category: 'Monitors', condition: 'New', price: 42000, stock: 5, image: 'https://images.unsplash.com/photo-1593640408182-31c70c8268f5?auto=format&fit=crop&w=700&q=85' }
];

const cart = [];
const money = value => `KSh ${Number(value).toLocaleString('en-KE')}`;

function renderProducts(filter = 'All', search = '') {
  const query = search.trim().toLowerCase();
  const visible = products.filter(p => {
    const matchesFilter = filter === 'All' || p.condition === filter || p.category === filter;
    const matchesSearch = !query || `${p.name} ${p.category} ${p.condition}`.toLowerCase().includes(query);
    return matchesFilter && matchesSearch;
  });
  document.querySelector('#productGrid').innerHTML = visible.map(p => `
    <article class="product-card">
      <div class="product-image"><img src="${p.image}" alt="${p.name}" loading="lazy"><span class="condition ${p.condition.toLowerCase()}">${p.condition}</span><button class="quick-add" data-id="${p.id}" aria-label="Add ${p.name} to cart">＋</button></div>
      <div class="product-info"><div class="product-meta"><span>${p.category}</span><span>${p.stock} in stock</span></div><h3>${p.name}</h3><div class="product-bottom"><strong>${money(p.price)}</strong><span class="stock">${p.stock <= 3 ? 'Low stock' : 'Ready to ship'}</span></div></div>
    </article>`).join('') || '<p>No products match your search.</p>';
  document.querySelectorAll('.quick-add').forEach(button => button.onclick = () => addToCart(Number(button.dataset.id)));
}

function addToCart(id) {
  const product = products.find(p => p.id === id);
  const existing = cart.find(item => item.id === id);
  if (existing) existing.quantity += 1;
  else cart.push({ ...product, quantity: 1 });
  renderCart();
  document.querySelector('#toast').textContent = `${product.name} added to bag`;
  document.querySelector('#toast').classList.add('show');
  setTimeout(() => document.querySelector('#toast').classList.remove('show'), 2200);
}

function cartTotal() { return cart.reduce((sum, item) => sum + item.price * item.quantity, 0); }

function renderCart() {
  document.querySelector('#cartCount').textContent = cart.reduce((sum, item) => sum + item.quantity, 0);
  document.querySelector('#cartTotal').textContent = money(cartTotal());
  document.querySelector('#checkoutTotal').textContent = money(cartTotal());
  document.querySelector('#cartItems').innerHTML = cart.length ? cart.map(item => `
    <div class="cart-item"><img src="${item.image}" alt="${item.name}"><div><strong>${item.name}</strong><small>${item.condition}</small></div><div class="quantity"><button data-action="minus" data-id="${item.id}" aria-label="Decrease quantity">−</button><span>${item.quantity}</span><button data-action="plus" data-id="${item.id}" aria-label="Increase quantity">＋</button></div></div>`).join('') : '<div class="empty-cart"><span>◇</span><strong>Your bag is empty</strong></div>';
  document.querySelectorAll('.quantity button').forEach(button => button.onclick = () => {
    const item = cart.find(product => product.id === Number(button.dataset.id));
    if (button.dataset.action === 'plus') item.quantity += 1;
    if (button.dataset.action === 'minus') item.quantity -= 1;
    if (item.quantity <= 0) cart.splice(cart.indexOf(item), 1);
    renderCart();
  });
}

renderProducts(); renderCart();

const cartDrawer = document.querySelector('#cartDrawer');
const drawerOverlay = document.querySelector('#drawerOverlay');
const checkoutModal = document.querySelector('#checkoutModal');
const modalOverlay = document.querySelector('#modalOverlay');

function openCart() { cartDrawer.classList.add('open'); drawerOverlay.classList.add('open'); }
function closeCart() { cartDrawer.classList.remove('open'); drawerOverlay.classList.remove('open'); }
function openCheckout() { if (!cart.length) { openCart(); return; } closeCart(); checkoutModal.classList.add('open'); modalOverlay.classList.add('open'); }
function closeCheckout() { checkoutModal.classList.remove('open'); modalOverlay.classList.remove('open'); }

document.querySelector('#cartButton').onclick = openCart;
document.querySelector('#closeCart').onclick = closeCart;
drawerOverlay.onclick = closeCart;
document.querySelector('#checkoutButton').onclick = openCheckout;
document.querySelector('#closeCheckout').onclick = closeCheckout;
modalOverlay.onclick = closeCheckout;

document.querySelector('#searchToggle').onclick = () => document.querySelector('#searchBar').classList.add('open');
document.querySelector('#closeSearch').onclick = () => { document.querySelector('#searchBar').classList.remove('open'); document.querySelector('#searchInput').value = ''; renderProducts(); };
document.querySelector('#searchInput').oninput = event => renderProducts('All', event.target.value);

document.querySelectorAll('.filters button').forEach(button => button.onclick = () => {
  document.querySelectorAll('.filters button').forEach(item => item.classList.remove('active'));
  button.classList.add('active');
  renderProducts(button.dataset.filter, document.querySelector('#searchInput').value);
});

document.querySelectorAll('.category-card').forEach(button => button.onclick = () => {
  document.querySelector('#products').scrollIntoView({ behavior: 'smooth' });
  document.querySelectorAll('.filters button').forEach(item => item.classList.remove('active'));
  renderProducts(button.dataset.filter);
});

document.querySelector('#checkoutForm').onsubmit = event => {
  event.preventEventDefault?.();
  event.preventDefault();
  const form = new FormData(event.target);
  const orderNumber = `TC-${Math.floor(1000 + Math.random() * 9000)}`;
  closeCheckout(); cart.length = 0; renderCart();
  document.querySelector('#toast').textContent = `Order ${orderNumber} placed for ${form.get('name')}`;
  document.querySelector('#toast').classList.add('show');
  setTimeout(() => document.querySelector('#toast').classList.remove('show'), 3200);
  event.target.reset();
};

document.querySelector('#accountButton').onclick = () => { document.querySelector('#toast').textContent = 'Customer account sign-in coming soon'; document.querySelector('#toast').classList.add('show'); setTimeout(() => document.querySelector('#toast').classList.remove('show'), 2400); };
