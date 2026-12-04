import { STATUS, PRODUCTS, money, total, seedOrders, filterOrders, csvText } from './domain.mjs';
const $ = selector => document.querySelector(selector);
const icon = name => `<svg class="icon" aria-hidden="true"><use href="#i-${name}"/></svg>`;
const esc = value => String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char]));
const STORAGE_KEY = 'vietblocks-orders-v1';
let orders = seedOrders();
let storageAvailable = true;
try {
  const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
  if (Array.isArray(saved) && saved.length && saved.length <= 1000 && saved.every(o => typeof o.id === 'string' && typeof o.customer === 'string' && typeof o.phone === 'string' && typeof o.address === 'string' && o.status in STATUS && ['paid', 'unpaid'].includes(o.payment) && !Number.isNaN(new Date(o.date).getTime()) && Number.isFinite(o.shipping) && Array.isArray(o.items) && o.items.length && o.items.every(i => typeof i.name === 'string' && Number.isFinite(i.price) && Number.isInteger(i.quantity) && i.quantity > 0))) orders = saved;
  if (localStorage.getItem('vietblocks-theme') === 'dark') document.body.classList.add('dark');
} catch { storageAvailable = false; }
let filters = { query: '', status: 'all', payment: 'all', channel: 'all', from: '', to: '', sort: 'newest' };
let page = 1;
let size = 8;
let selected = new Set();
let visible = [];
let filtered = [];
let toastTimer;
const avatarColors = [['#edf0e1', '#75824f'], ['#e9eefb', '#6a7aaf'], ['#f8eae7', '#b17c70'], ['#e7f2ef', '#5e9584'], ['#f2eafa', '#997ab0'], ['#f8f0dd', '#a18c53']];
function avatar(name, index = 0) {
  const initials = name.trim().split(/\s+/).slice(-2).map(word => word[0]).join('');
  const [bg, color] = avatarColors[index % avatarColors.length];
  return `<span class="avatar" style="background:${bg};color:${color}" aria-hidden="true">${esc(initials)}</span>`;
}
function dateLabel(date) { return new Intl.DateTimeFormat('vi-VN', { timeZone: 'Asia/Bangkok', day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' }).format(new Date(date)); }
function toast(message) {
  $('#toast').innerHTML = icon('check') + esc(message);
  $('#toast').hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { $('#toast').hidden = true; }, 3800);
}
function save() {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(orders)); storageAvailable = true; }
  catch { storageAvailable = false; }
}
function showDialog(selector) { $(selector).showModal(); }
function resetFilters() {
  filters = { query: '', status: 'all', payment: 'all', channel: 'all', from: '', to: '', sort: 'newest' };
  $('#searchInput').value = ''; $('#paymentFilter').value = 'all'; $('#channelFilter').value = 'all'; $('#dateFrom').value = ''; $('#dateTo').value = ''; $('#sortSelect').value = 'newest';
  selected.clear(); page = 1; render();
}
function renderStats() {
  const counts = key => orders.filter(o => o.status === key).length;
  const value = orders.filter(o => o.status !== 'cancelled').reduce((sum, order) => sum + total(order), 0);
  const cards = [
    { label: 'Tổng đơn hàng', value: orders.length, caption: '<b>Tất cả kênh bán</b> trong bộ dữ liệu', icon: 'bag' },
    { label: 'Chờ xác nhận', value: counts('new'), caption: 'Đơn hàng cần bạn kiểm tra', icon: 'clock' },
    { label: 'Đang giao hàng', value: counts('shipping'), caption: 'Đơn hàng đang trên đường', icon: 'truck' },
    { label: 'Giá trị đơn hàng', value: new Intl.NumberFormat('vi-VN', { maximumFractionDigits: 1 }).format(value / 1000000) + '<small> triệu ₫</small>', caption: 'Không bao gồm các đơn đã hủy', icon: 'wallet', title: money(value) },
  ];
  $('#stats').innerHTML = cards.map(c => `<article class="stat-card"><div class="stat-top"><span class="stat-label">${c.label}</span><span class="stat-icon">${icon(c.icon)}</span></div><div class="stat-value" ${c.title ? `title="${esc(c.title)}"` : ''}>${c.value}</div><div class="stat-caption">${c.caption}</div></article>`).join('');
  $('#totalBadge').textContent = orders.length; $('#navCount').textContent = orders.length;
}
function renderTabs() {
  $('#statusTabs').innerHTML = [['all', 'Tất cả'], ...Object.entries(STATUS).map(([key, value]) => [key, value.label])].map(([key, label]) => `<button class="tab ${filters.status === key ? 'selected' : ''}" role="tab" id="tab-${key}" aria-selected="${filters.status === key}" tabindex="${filters.status === key ? 0 : -1}" data-status="${key}">${label}<span>${key === 'all' ? orders.length : orders.filter(o => o.status === key).length}</span></button>`).join('');
}
function updateSelection() {
  $('#bulkBar').hidden = !selected.size;
  $('#selectionText').textContent = `Đã chọn ${selected.size} đơn hàng`;
  const eligible = orders.filter(o => selected.has(o.id)).some(o => ['new', 'processing'].includes(o.status));
  $('#bulkProcess').disabled = !eligible;
  const checked = visible.filter(o => selected.has(o.id)).length;
  $('#selectAll').checked = checked > 0 && checked === visible.length;
  $('#selectAll').indeterminate = checked > 0 && checked < visible.length;
  $('#selectAll').disabled = visible.length === 0;
  document.querySelectorAll('[data-select]').forEach(input => { input.checked = selected.has(input.dataset.select); input.closest('tr').classList.toggle('is-selected', input.checked); });
}
function render() {
  renderStats(); renderTabs();
  filtered = filterOrders(orders, filters);
  const pageCount = Math.max(1, Math.ceil(filtered.length / size));
  page = Math.max(1, Math.min(page, pageCount));
  visible = filtered.slice((page - 1) * size, page * size);
  $('#orderRows').innerHTML = visible.map((o, index) => `<tr class="${selected.has(o.id) ? 'is-selected' : ''}"><td class="checkbox-cell"><input type="checkbox" data-select="${esc(o.id)}" aria-label="Chọn đơn ${esc(o.id)}"></td><td><button class="order-id" data-detail="${esc(o.id)}">#${esc(o.id)}</button><span class="secondary-text">${dateLabel(o.date)}</span></td><td><div class="customer-cell">${avatar(o.customer, orders.indexOf(o))}<div><strong>${esc(o.customer)}</strong><span class="secondary-text">${esc(o.phone)}</span></div></div></td><td><span class="status status-${o.status}">${STATUS[o.status].label}</span></td><td class="amount-cell"><span class="amount">${money(total(o))}</span><span class="secondary-text">${o.items.reduce((sum, item) => sum + item.quantity, 0)} sản phẩm</span></td><td><span class="payment ${o.payment === 'paid' ? 'paid' : ''}">${icon(o.payment === 'paid' ? 'check' : 'clock')}${o.payment === 'paid' ? 'Đã thanh toán' : 'Chưa thanh toán'}</span></td><td><span class="channel">${esc(o.channel)}</span></td><td><button class="icon-button row-detail" data-detail="${esc(o.id)}" aria-label="Xem chi tiết đơn ${esc(o.id)}" title="Xem chi tiết">${icon('eye')}</button></td></tr>`).join('');
  $('#emptyState').hidden = filtered.length !== 0;
  $('#resultCount').innerHTML = filtered.length ? `Hiển thị <b>${(page - 1) * size + 1}–${Math.min(page * size, filtered.length)}</b> trong <b>${filtered.length}</b> đơn hàng` : 'Không có đơn hàng phù hợp';
  $('#previousPage').disabled = page <= 1; $('#nextPage').disabled = page >= pageCount;
  const pageList = pageCount <= 7 ? Array.from({ length: pageCount }, (_, i) => i + 1) : [...new Set([1, Math.max(2, page - 1), page, Math.min(pageCount - 1, page + 1), pageCount])].sort((a, b) => a - b);
  $('#pageNumbers').innerHTML = pageList.map((number, index) => `${index && number - pageList[index - 1] > 1 ? '<span aria-hidden="true">…</span>' : ''}<button class="page-number ${page === number ? 'active' : ''}" data-page="${number}" aria-label="Trang ${number}" ${page === number ? 'aria-current="page"' : ''}>${number}</button>`).join('');
  const activeFilters = ['payment', 'channel'].filter(key => filters[key] !== 'all').length + Number(!!filters.from) + Number(!!filters.to);
  $('#filterCount').hidden = !activeFilters; $('#filterCount').textContent = activeFilters;
  $('#exportButton').disabled = filtered.length === 0;
  updateSelection();
}
function showDetail(id) {
  const order = orders.find(o => o.id === id);
  if (!order) return;
  $('#detailContent').innerHTML = `<div class="dialog-heading"><div><span class="eyebrow">CHI TIẾT ĐƠN HÀNG</span><h2 id="detailTitle">#${esc(order.id)}</h2></div><button class="icon-button close-dialog" aria-label="Đóng chi tiết">${icon('close')}</button></div><p class="dialog-description">Tạo lúc ${dateLabel(order.date)} · ${esc(order.channel)}</p><section class="detail-section"><h3>Khách hàng</h3><div class="detail-person">${avatar(order.customer, orders.indexOf(order))}<div><strong>${esc(order.customer)}</strong><span class="secondary-text">${esc(order.phone)}</span></div></div><p class="detail-address">${esc(order.address)}</p></section><section class="detail-section"><h3>Thông tin đơn hàng</h3><label class="detail-line">Trạng thái<span class="select-wrap"><select id="detailStatus">${Object.entries(STATUS).map(([key, status]) => `<option value="${key}" ${key === order.status ? 'selected' : ''}>${status.label}</option>`).join('')}</select>${icon('chevron')}</span></label><div class="detail-line"><span>Thanh toán</span><span class="payment ${order.payment === 'paid' ? 'paid' : ''}">${icon(order.payment === 'paid' ? 'check' : 'clock')}${order.payment === 'paid' ? 'Đã thanh toán' : 'Chưa thanh toán'}</span></div><span class="secondary-text">Trạng thái thanh toán là dữ liệu mô phỏng.</span></section><section class="detail-section"><h3>Sản phẩm · ${order.items.reduce((sum, item) => sum + item.quantity, 0)}</h3>${order.items.map(item => `<div class="detail-product"><span class="product-art" aria-hidden="true">${esc(item.emoji || '📦')}</span><div><strong>${esc(item.name)}</strong><span class="secondary-text">${esc(item.variant || '')} · SL ${item.quantity}</span></div><span class="amount">${money(item.price * item.quantity)}</span></div>`).join('')}<div class="detail-line" style="margin-top:25px"><span>Tạm tính</span><span>${money(total(order) - order.shipping)}</span></div><div class="detail-line"><span>Phí vận chuyển</span><span>${order.shipping ? money(order.shipping) : 'Miễn phí'}</span></div><div class="detail-line detail-total"><span>Tổng cộng</span><span>${money(total(order))}</span></div></section><p class="detail-note"><strong>Ghi chú</strong><br>${esc(order.note)}</p><div class="dialog-actions"><button class="button close-dialog">Đóng</button><button class="button primary" id="saveDetail">Lưu thay đổi</button></div>`;
  $('#saveDetail').onclick = () => { order.status = $('#detailStatus').value; save(); render(); $('#detailDialog').close(); toast(storageAvailable ? `Đã cập nhật đơn #${order.id}` : 'Đã cập nhật trong phiên này; trình duyệt không cho phép lưu lâu dài.'); };
  showDialog('#detailDialog');
}
$('#statusTabs').addEventListener('click', event => { const tab = event.target.closest('[data-status]'); if (!tab) return; filters.status = tab.dataset.status; page = 1; selected.clear(); render(); $(`#tab-${filters.status}`).focus(); });
$('#statusTabs').addEventListener('keydown', event => { if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return; event.preventDefault(); const tabs = [...document.querySelectorAll('.tab')]; let index = tabs.findIndex(t => t.dataset.status === filters.status); index = event.key === 'Home' ? 0 : event.key === 'End' ? tabs.length - 1 : (index + (event.key === 'ArrowRight' ? 1 : -1) + tabs.length) % tabs.length; tabs[index].click(); });
$('#searchInput').addEventListener('input', event => { filters.query = event.target.value; page = 1; selected.clear(); render(); });
$('#sortSelect').addEventListener('change', event => { filters.sort = event.target.value; page = 1; render(); });
$('#filterButton').onclick = () => { $('#filterPanel').hidden = !$('#filterPanel').hidden; $('#filterButton').setAttribute('aria-expanded', String(!$('#filterPanel').hidden)); };
for (const [id, key] of [['paymentFilter', 'payment'], ['channelFilter', 'channel'], ['dateFrom', 'from'], ['dateTo', 'to']]) {
  $(`#${id}`).addEventListener('change', event => { filters[key] = event.target.value; if (filters.from && filters.to && filters.from > filters.to) { [filters.from, filters.to] = [filters.to, filters.from]; $('#dateFrom').value = filters.from; $('#dateTo').value = filters.to; toast('Đã sắp xếp lại khoảng ngày từ trước đến sau.'); } page = 1; selected.clear(); render(); });
}
$('#clearFilters').onclick = () => { filters.payment = filters.channel = 'all'; filters.from = filters.to = ''; $('#paymentFilter').value = $('#channelFilter').value = 'all'; $('#dateFrom').value = $('#dateTo').value = ''; page = 1; selected.clear(); render(); };
$('#emptyReset').onclick = resetFilters;
$('#previousPage').onclick = () => { page--; render(); };
$('#nextPage').onclick = () => { page++; render(); };
$('#pageNumbers').addEventListener('click', event => { const button = event.target.closest('[data-page]'); if (button) { page = Number(button.dataset.page); render(); } });
$('#pageSize').onchange = event => { size = Number(event.target.value); page = 1; render(); };
$('#orderRows').addEventListener('click', event => { const button = event.target.closest('[data-detail]'); if (button) showDetail(button.dataset.detail); });
$('#orderRows').addEventListener('change', event => { const input = event.target.closest('[data-select]'); if (input) { input.checked ? selected.add(input.dataset.select) : selected.delete(input.dataset.select); updateSelection(); } });
$('#selectAll').onchange = event => { visible.forEach(order => event.target.checked ? selected.add(order.id) : selected.delete(order.id)); updateSelection(); };
$('#clearSelection').onclick = () => { selected.clear(); updateSelection(); };
$('#bulkProcess').onclick = () => { let changed = 0; orders.forEach(order => { if (selected.has(order.id) && order.status === 'new') { order.status = 'processing'; changed++; } }); selected.clear(); save(); render(); toast(changed ? `Đã chuyển ${changed} đơn sang đang xử lý.` : 'Các đơn đã ở trạng thái đang xử lý.'); };
$('#exportButton').onclick = () => { const blob = new Blob([csvText(filtered)], { type: 'text/csv;charset=utf-8;' }); const url = URL.createObjectURL(blob); const link = document.createElement('a'); link.href = url; link.download = 'moc-studio-don-hang.csv'; link.click(); setTimeout(() => URL.revokeObjectURL(url), 1000); toast(`Đã xuất ${filtered.length} đơn theo bộ lọc hiện tại.`); };
$('#guideButton').onclick = () => showDialog('#guideDialog');
$('#resetButton').onclick = () => showDialog('#resetDialog');
$('#confirmReset').onclick = () => { orders = seedOrders(); save(); resetFilters(); $('#resetDialog').close(); toast('Đã khôi phục bộ dữ liệu mẫu.'); };
$('#bannerClose').onclick = event => event.currentTarget.closest('.demo-banner').hidden = true;
$('#themeButton').onclick = () => { document.body.classList.toggle('dark'); try { localStorage.setItem('vietblocks-theme', document.body.classList.contains('dark') ? 'dark' : 'light'); } catch {} };
document.addEventListener('click', event => { const close = event.target.closest('.close-dialog'); if (close) close.closest('dialog').close(); });
document.querySelectorAll('dialog').forEach(dialog => dialog.addEventListener('click', event => { if (event.target !== dialog) return; const rect = dialog.getBoundingClientRect(); if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) dialog.close(); }));
document.addEventListener('keydown', event => { if (event.key === '/' && !event.ctrlKey && !event.metaKey && !event.altKey && !['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement.tagName) && !document.querySelector('dialog[open]')) { event.preventDefault(); $('#searchInput').focus(); } });
$('#productSelect').innerHTML = PRODUCTS.map((product, index) => `<option value="${index}">${esc(product.name)} · ${money(product.price)}</option>`).join('');
function updateCreateTotal() { const data = new FormData($('#createForm')); $('#createTotal').textContent = money(PRODUCTS[Number(data.get('product'))].price * Math.max(1, Number(data.get('quantity')) || 1)); }
$('#createButton').onclick = () => { $('#createForm').reset(); updateCreateTotal(); showDialog('#createDialog'); };
$('#createForm').addEventListener('input', updateCreateTotal);
$('#createForm').addEventListener('change', updateCreateTotal);
$('#createForm').addEventListener('submit', event => {
  event.preventDefault();
  const data = new FormData(event.currentTarget);
  const customer = String(data.get('customer')).trim(); const address = String(data.get('address')).trim(); const phone = String(data.get('phone')).trim();
  if (!customer || !address || !phone) { toast('Vui lòng điền đầy đủ thông tin khách hàng.'); return; }
  const id = `MC${Math.max(10248, ...orders.map(o => Number(o.id.slice(2)) || 0)) + 1}`;
  orders.unshift({ id, customer, address, phone, date: new Date().toISOString(), status: 'new', payment: data.get('payment'), channel: data.get('channel'), shipping: 0, items: [{ ...PRODUCTS[Number(data.get('product'))], quantity: Number(data.get('quantity')) }], note: 'Đơn mẫu do bạn tạo trên trình duyệt. Chưa gửi tới hệ thống bán hàng.' });
  save(); resetFilters(); $('#createDialog').close(); toast(storageAvailable ? `Đã tạo đơn mẫu #${id}` : 'Đã tạo đơn trong phiên này; trình duyệt không cho phép lưu lâu dài.');
});
render();
if (!storageAvailable) toast('Demo vẫn dùng được; trình duyệt hiện không cho phép lưu dữ liệu lâu dài.');
