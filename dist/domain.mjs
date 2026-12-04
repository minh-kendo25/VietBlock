export const STATUS = {
  new: { label: 'Chờ xác nhận', className: 'new' },
  processing: { label: 'Đang xử lý', className: 'processing' },
  shipping: { label: 'Đang giao', className: 'shipping' },
  delivered: { label: 'Hoàn thành', className: 'delivered' },
  cancelled: { label: 'Đã hủy', className: 'cancelled' },
};
export const PRODUCTS = [
  { name: 'Áo thun Essential', price: 249000, emoji: '👕', variant: 'Trắng · Size M' },
  { name: 'Túi tote Mộc', price: 189000, emoji: '👜', variant: 'Canvas tự nhiên' },
  { name: 'Bình giữ nhiệt Daily', price: 329000, emoji: '🥤', variant: 'Xanh rêu · 500 ml' },
  { name: 'Sổ tay Everyday', price: 129000, emoji: '📒', variant: 'Bìa kraft · A5' },
  { name: 'Áo sơ mi Linen', price: 459000, emoji: '👔', variant: 'Be · Size L' },
  { name: 'Nón Everyday', price: 199000, emoji: '🧢', variant: 'Đen · Freesize' },
];
export const money = value => new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND', maximumFractionDigits: 0 }).format(value);
export const fold = value => String(value).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd');
export const total = order => order.items.reduce((sum, item) => sum + item.price * item.quantity, 0) + order.shipping;
export function seedOrders(referenceTime = Date.now()) {
  const customers = ['Nguyễn Minh Anh', 'Trần Hoàng Nam', 'Lê Thảo Nguyên', 'Phạm Gia Huy', 'Võ Ngọc Linh', 'Đặng Tuấn Kiệt', 'Bùi Phương Thảo', 'Đỗ Khánh Vy', 'Ngô Đức Anh', 'Dương Bảo Ngọc', 'Hoàng Hải Yến', 'Mai Quang Huy', 'Vũ Thanh Hà', 'Lý Minh Khang', 'Phan Ngọc Ánh', 'Đinh Quốc Bảo'];
  const cities = ['TP. Hồ Chí Minh', 'Hà Nội', 'Đà Nẵng', 'Cần Thơ', 'Huế', 'Hải Phòng'];
  const statuses = ['new', 'shipping', 'delivered', 'processing', 'delivered', 'new', 'shipping', 'cancelled'];
  return Array.from({ length: 32 }, (_, i) => {
    const product = PRODUCTS[i % PRODUCTS.length];
    const status = statuses[i % statuses.length];
    return {
      id: `MC${10248 - i}`, customer: customers[i % customers.length], phone: `0900 ${String(100 + i).padStart(3, '0')} ${String(200 + i).padStart(3, '0')}`,
      address: `Địa chỉ mẫu ${i + 1}, đường Mộc, ${cities[i % cities.length]}`,
      date: new Date(new Date(referenceTime).getTime() - i * 87 * 60000).toISOString(),
      status, payment: ['delivered', 'processing'].includes(status) || (status === 'shipping' && i % 2 === 0) ? 'paid' : 'unpaid',
      channel: ['Website', 'Tại cửa hàng', 'Website', 'Facebook'][i % 4],
      shipping: i % 4 === 1 ? 0 : 30000,
      items: [{ ...product, quantity: 1 + (i % 3) }, ...(i % 5 === 0 ? [{ ...PRODUCTS[(i + 1) % PRODUCTS.length], quantity: 1 }] : [])],
      note: i % 3 === 0 ? 'Gọi trước khi giao. Đây là ghi chú và thông tin khách hàng mô phỏng.' : 'Đơn hàng mẫu dùng để trải nghiệm giao diện.',
    };
  });
}
export function filterOrders(orders, filters) {
  const query = fold(filters.query || '').trim();
  const digits = query.replace(/[\s().-]/g, '');
  return orders.filter(order => {
    const day = new Intl.DateTimeFormat('sv-SE', { timeZone: 'Asia/Bangkok', year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date(order.date));
    return (!query || fold(`${order.id} ${order.customer} ${order.phone}`).includes(query) || (digits.length >= 3 && order.phone.replace(/[\s().-]/g, '').includes(digits)))
      && (!filters.status || filters.status === 'all' || order.status === filters.status)
      && (!filters.payment || filters.payment === 'all' || order.payment === filters.payment)
      && (!filters.channel || filters.channel === 'all' || order.channel === filters.channel)
      && (!filters.from || day >= filters.from)
      && (!filters.to || day <= filters.to);
  }).sort((a, b) => {
    if (filters.sort === 'highest') return total(b) - total(a);
    if (filters.sort === 'lowest') return total(a) - total(b);
    return filters.sort === 'oldest' ? new Date(a.date) - new Date(b.date) : new Date(b.date) - new Date(a.date);
  });
}
export function csvText(orders) {
  const escape = value => '"' + String(value).replace(/^[=+@-]/, "'$&").replaceAll('"', '""') + '"';
  const rows = [['Mã đơn', 'Khách hàng', 'Số điện thoại', 'Thời gian', 'Trạng thái', 'Tổng tiền VND', 'Thanh toán', 'Kênh bán'], ...orders.map(o => [o.id, o.customer, o.phone, o.date, STATUS[o.status].label, total(o), o.payment === 'paid' ? 'Đã thanh toán' : 'Chưa thanh toán', o.channel])];
  return '\uFEFF' + rows.map(row => row.map(escape).join(',')).join('\r\n');
}
