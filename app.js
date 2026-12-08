const products = [
  { id: 1, name: 'HP EliteBook 840 G8', sku: 'TC-LAP-840', condition: 'Refurbished', category: 'Laptops', purchase: 72000, selling: 94000, quantity: 3 },
  { id: 2, name: 'Samsung Galaxy A55', sku: 'TC-PHN-A55', condition: 'New', category: 'Phones', purchase: 39000, selling: 48000, quantity: 18 },
  { id: 3, name: 'Logitech MX Master 3S', sku: 'TC-ACC-MX3', condition: 'New', category: 'Accessories', purchase: 8500, selling: 12500, quantity: 4 },
  { id: 4, name: 'Dell UltraSharp U2723QE', sku: 'TC-MON-U2723', condition: 'New', category: 'Monitors', purchase: 62000, selling: 78000, quantity: 6 },
  { id: 5, name: 'Lenovo ThinkPad T14', sku: 'TC-LAP-T14', condition: 'Refurbished', category: 'Laptops', purchase: 58000, selling: 76000, quantity: 2 },
];

const orders = [
  { id: '#TC-1048', customer: 'Grace Achieng', initials: 'GA', products: 'HP EliteBook 840', total: 'KSh 94,000', payment: 'M-PESA', status: 'Processing' },
  { id: '#TC-1047', customer: 'Kevin Omondi', initials: 'KO', products: 'Samsung Galaxy A55', total: 'KSh 48,000', payment: 'M-PESA', status: 'Delivered' },
  { id: '#TC-1046', customer: 'Mary Njeri', initials: 'MN', products: 'MX Master 3S × 2', total: 'KSh 25,000', payment: 'COD', status: 'Ready' },
  { id: '#TC-1045', customer: 'Brian Otieno', initials: 'BO', products: 'Dell UltraSharp U2723QE', total: 'KSh 78,000', payment: 'M-PESA', status: 'Pending' },
];

const suppliers = [
  { name: 'Nairobi Tech Distributors', contact: 'Peter Mwangi', phone: '0712 554 090', orders: 18, spent: 'KSh 1.82M' },
  { name: 'East Africa Refurbished Co.', contact: 'Sarah Kilonzo', phone: '0721 382 115', orders: 12, spent: 'KSh 968K' },
  { name: 'Mombasa Digital Supply', contact: 'Ali Hassan', phone: '0733 209 441', orders: 9, spent: 'KSh 624K' },
];

const money = value => `KSh ${Number(value).toLocaleString('en-KE')}`;

function renderLowStock() {
  document.querySelector('#lowStockList').innerHTML = products.filter(p => p.quantity <= 6).slice(0, 4).map(p => `
    <div class="stock-row">
      <div class="product-thumb ${p.category.toLowerCase()}">▣</div>
      <div class="stock-name"><strong>${p.name}</strong><small>${p.sku} · ${p.condition}</small></div>
      <div class="stock-count ${p.quantity <= 3 ? 'critical' : ''}"><strong>${p.quantity}</strong><small>left</small></div>
    </div>`).join('');
}

function renderOrders() {
  document.querySelector('#recentOrders').innerHTML = orders.map(o => `
    <tr><td><strong>${o.id}</strong></td><td><div class="customer"><span>${o.initials}</span><strong>${o.customer}</strong></div></td><td>${o.products}</td><td><strong>${o.total}</strong></td><td><span class="payment ${o.payment === 'COD' ? 'cod' : ''}">${o.payment}</span></td><td><span class="status ${o.status.toLowerCase()} ${o.status === 'Processing' ? 'processing' : ''}">${o.status}</span></td></tr>`).join('');
}

renderLowStock();
renderOrders();

const modal = document.querySelector('#productModal');
const overlay = document.querySelector('#overlay');

function openModal(product) {
  document.querySelector('#modalTitle').textContent = product ? 'Edit product' : 'Add product';
  document.querySelector('#modalKicker').textContent = product ? 'INVENTORY / EDIT' : 'INVENTORY / NEW';
  document.querySelector('#productId').value = product?.id || '';
  document.querySelector('#productName').value = product?.name || '';
  document.querySelector('#productSku').value = product?.sku || '';
  document.querySelector('#productCondition').value = product?.condition || 'New';
  document.querySelector('#purchasePrice').value = product?.purchase || '';
  document.querySelector('#sellingPrice').value = product?.selling || '';
  document.querySelector('#productQuantity').value = product?.quantity || '';
  document.querySelector('#productCategory').value = product?.category || 'Laptops';
  updateProfit();
  modal.classList.add('open'); overlay.classList.add('open');
}

function closeModal() { modal.classList.remove('open'); overlay.classList.remove('open'); }
function updateProfit() {
  const profit = (Number(document.querySelector('#sellingPrice').value) || 0) - (Number(document.querySelector('#purchasePrice').value) || 0);
  document.querySelector('#profitPreview').textContent = money(profit);
}

document.querySelector('#addProductButton').addEventListener('click', () => openModal());
document.querySelector('#closeModal').addEventListener('click', closeModal);
document.querySelector('#cancelModal').addEventListener('click', closeModal);
overlay.addEventListener('click', closeModal);
['purchasePrice', 'sellingPrice'].forEach(id => document.querySelector(`#${id}`).addEventListener('input', updateProfit));

document.querySelector('#productForm').addEventListener('submit', event => {
  event.preventDefault();
  const id = document.querySelector('#productId').value;
  const data = {
    id: id ? Number(id) : Date.now(),
    name: document.querySelector('#productName').value,
    sku: document.querySelector('#productSku').value,
    condition: document.querySelector('#productCondition').value,
    purchase: Number(document.querySelector('#purchasePrice').value),
    selling: Number(document.querySelector('#sellingPrice').value),
    quantity: Number(document.querySelector('#productQuantity').value),
    category: document.querySelector('#productCategory').value,
  };
  if (id) Object.assign(products.find(p => p.id === Number(id)), data); else products.unshift(data);
  document.querySelector('#totalProductsValue').textContent = products.length;
  document.querySelector('#productCount').textContent = products.length;
  renderLowStock(); closeModal();
  showToast(id ? 'Product updated successfully' : 'Product added successfully');
});

function showToast(message) {
  let toast = document.querySelector('.toast');
  if (!toast) { toast = document.createElement('div'); toast.className = 'toast'; document.body.appendChild(toast); }
  toast.textContent = message; toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 2600);
}

function switchView(view) {
  document.querySelectorAll('.nav-item').forEach(item => item.classList.toggle('active', item.dataset.view === view));
  if (view === 'overview') { document.querySelector('#globalSearch').value = ''; location.reload(); return; }
  const content = document.querySelector('#content');
  const headings = { products: ['Product catalogue', 'Products'], orders: ['Order fulfilment', 'Orders'], payments: ['Payment verification', 'Payments'], suppliers: ['Purchase partners', 'Suppliers'], reports: ['Sales and inventory', 'Reports'] };
  const [eyebrow, title] = headings[view];
  if (view === 'products') content.innerHTML = productsView();
  if (view === 'orders') content.innerHTML = ordersView();
  if (view === 'payments') content.innerHTML = paymentsView();
  if (view === 'suppliers') content.innerHTML = suppliersView();
  if (view === 'reports') content.innerHTML = reportsView();
  content.dataset.title = title;
  bindDynamicEvents();
  showToast(`${title} view opened`);
}

function pageHead(title, kicker) { return `<div class="page-heading"><div><p class="eyebrow">${kicker}</p><h1>${title}</h1></div><div class="heading-actions"><button class="button secondary">⇩ Export</button><button class="button primary" id="addProductButton">＋ Add product</button></div></div>`; }

function productsView() {
  return pageHead('Products', 'CATALOGUE') + `<article class="panel"><div class="panel-head"><div><p>Inventory</p><h2>All products</h2></div><div class="segmented"><button class="active">All</button><button>New</button><button>Refurbished</button></div></div><div class="table-wrap"><table><thead><tr><th>Product</th><th>Condition</th><th>Purchase</th><th>Selling</th><th>Profit</th><th>Stock</th><th></th></tr></thead><tbody>${products.map(p => `<tr><td><div class="customer"><span class="product-avatar">▣</span><div><strong>${p.name}</strong><small>${p.sku}</small></div></div></td><td><span class="condition ${p.condition.toLowerCase()}">${p.condition}</span></td><td>${money(p.purchase)}</td><td><strong>${money(p.selling)}</strong></td><td class="profit">${money(p.selling-p.purchase)}</td><td><strong>${p.quantity}</strong></td><td><button class="dots edit-product" data-id="${p.id}">•••</button></td></tr>`).join('')}</tbody></table></div></article>`;
}
function ordersView() {
  return pageHead('Orders', 'FULFILMENT') + `<div class="stats-grid three"><article class="stat-card"><div class="stat-label"><span>Pending</span></div><strong>24</strong></article><article class="stat-card"><div class="stat-label"><span>Ready for collection</span></div><strong>8</strong></article><article class="stat-card"><div class="stat-label"><span>Out for delivery</span></div><strong>11</strong></article></div><article class="panel"><div class="table-wrap"><table><thead><tr><th>Order</th><th>Customer</th><th>Fulfilment</th><th>Total</th><th>Payment</th><th>Status</th></tr></thead><tbody>${orders.map(o => `<tr><td><strong>${o.id}</strong></td><td><strong>${o.customer}</strong></td><td>${o.status === 'Ready' ? 'Store collection · Kisumu' : 'Delivery · Kisumu'}</td><td><strong>${o.total}</strong></td><td><span class="payment ${o.payment === 'COD' ? 'cod' : ''}">${o.payment}</span></td><td><select class="status-select"><option ${o.status==='Processing'?'selected':''}>Processing</option><option ${o.status==='Ready'?'selected':''}>Ready</option><option ${o.status==='Delivered'?'selected':''}>Delivered</option><option ${o.status==='Pending'?'selected':''}>Pending</option></select></td></tr>`).join('')}</tbody></table></div></article>`;
}
function paymentsView() {
  return pageHead('Payments', 'VERIFICATION') + `<div class="stats-grid three"><article class="stat-card"><div class="stat-label"><span>M-PESA received</span></div><strong>KSh 328,500</strong></article><article class="stat-card"><div class="stat-label"><span>Awaiting verification</span></div><strong>5</strong></article><article class="stat-card"><div class="stat-label"><span>Cash on delivery</span></div><strong>KSh 157,740</strong></article></div><article class="panel"><div class="table-wrap"><table><thead><tr><th>Reference</th><th>Order</th><th>Method</th><th>Amount</th><th>Status</th><th></th></tr></thead><tbody><tr><td><strong>QH83T2K9LM</strong></td><td>#TC-1048</td><td><span class="payment">M-PESA</span></td><td><strong>KSh 94,000</strong></td><td><span class="status delivered">Verified</span></td><td><button class="text-button">View</button></td></tr><tr><td><strong>COD-1046</strong></td><td>#TC-1046</td><td><span class="payment cod">COD</span></td><td><strong>KSh 25,000</strong></td><td><span class="status processing">Unverified</span></td><td><button class="button small verify-button">Verify</button></td></tr></tbody></table></div></article>`;
}
function suppliersView() { return pageHead('Suppliers', 'PURCHASES') + `<article class="panel"><div class="panel-head"><div><p>Supplier network</p><h2>Active suppliers</h2></div><button class="button primary small">＋ Add supplier</button></div><div class="table-wrap"><table><thead><tr><th>Supplier</th><th>Contact</th><th>Phone</th><th>Orders</th><th>Total purchases</th><th></th></tr></thead><tbody>${suppliers.map(s => `<tr><td><strong>${s.name}</strong></td><td>${s.contact}</td><td>${s.phone}</td><td>${s.orders}</td><td><strong>${s.spent}</strong></td><td><button class="dots">•••</button></td></tr>`).join('')}</tbody></table></div></article>`; }
function reportsView() { return pageHead('Reports', 'ANALYTICS') + `<div class="stats-grid three"><article class="stat-card"><div class="stat-label"><span>Sales this month</span></div><strong>KSh 486,240</strong></article><article class="stat-card"><div class="stat-label"><span>Inventory value</span></div><strong>KSh 2.84M</strong></article><article class="stat-card"><div class="stat-label"><span>Units sold</span></div><strong>284</strong></article></div><article class="panel"><div class="panel-head"><div><p>Report centre</p><h2>Available reports</h2></div></div><div class="report-list"><button><span class="report-icon">▦</span><div><strong>Inventory valuation</strong><small>Stock quantities and purchase value</small></div><b>Generate →</b></button><button><span class="report-icon">⌁</span><div><strong>Sales summary</strong><small>Revenue, profit and payment methods</small></div><b>Generate →</b></button><button><span class="report-icon">◇</span><div><strong>Purchase history</strong><small>Supplier purchases and supplier spend</small></div><b>Generate →</b></button></div></article>`; }

function bindDynamicEvents() {
  document.querySelectorAll('.nav-item[data-view]').forEach(item => item.onclick = () => switchView(item.dataset.view));
  document.querySelectorAll('.text-button[data-view]').forEach(item => item.onclick = () => switchView(item.dataset.view));
  const addButton = document.querySelector('#addProductButton');
  if (addButton) addButton.onclick = () => openModal();
  document.querySelectorAll('.edit-product').forEach(button => button.onclick = () => openModal(products.find(p => p.id === Number(button.dataset.id))));
  document.querySelectorAll('.verify-button').forEach(button => button.onclick = () => { button.closest('tr').querySelector('.status').textContent = 'Verified'; button.closest('tr').querySelector('.status').className = 'status delivered'; button.remove(); showToast('Payment verified'); });
}

bindDynamicEvents();
document.querySelectorAll('.nav-item[data-view]').forEach(item => item.onclick = () => switchView(item.dataset.view));
document.querySelectorAll('.text-button[data-view]').forEach(item => item.onclick = () => switchView(item.dataset.view));
document.querySelector('#menuButton').onclick = () => { document.querySelector('#sidebar').classList.toggle('open'); document.querySelector('#overlay').classList.toggle('open'); };
document.querySelector('#exportButton').onclick = () => showToast('Report export prepared');
document.querySelector('#globalSearch').addEventListener('keydown', event => { if (event.key === 'Enter' && event.target.value.trim()) showToast(`Searching for “${event.target.value.trim()}”`); });
