# Viet UI Blocks

**Giao diện React cho sản phẩm Việt. Xem thử, lấy code, tùy chỉnh thành sản phẩm của bạn.**

Thư viện gồm 6 block độc lập, viết bằng React + TypeScript và CSS có sẵn. Mỗi block có mã nguồn, kiểu props, callback tích hợp và project ví dụ riêng. Website là nơi duyệt thư viện; bạn không cần mang cả website vào dự án.

| Block               | Component      | Tương tác                                                                |
| ------------------- | -------------- | ------------------------------------------------------------------------ |
| Quản lý đơn hàng    | `OrdersTable`  | Tìm kiếm không dấu, lọc, sắp xếp, phân trang, chi tiết, đổi trạng thái   |
| Thông tin đặt hàng  | `CheckoutForm` | Form nhận hàng, giỏ hàng, phương thức thanh toán, callback gửi thông tin |
| Hành trình đơn hàng | `OrderTracker` | Các bước xử lý đơn, trạng thái giao/hủy                                  |
| Phiếu đơn hàng      | `InvoiceCard`  | Chi tiết sản phẩm, phí giao hàng, giảm giá, sao chép mã phiếu            |
| Đặt lịch dịch vụ    | `BookingForm`  | Chọn dịch vụ, ngày/giờ, gửi yêu cầu qua callback                         |
| Bảng giá            | `PricingTable` | Chuyển giá tháng/năm, chọn gói qua callback                              |

## Lấy về dùng

### Cài gói thư viện đã tải

Tải `viet-ui-blocks-0.2.0.tgz` từ website, đặt trong thư mục dự án React rồi chạy:

```bash
npm install ./viet-ui-blocks-0.2.0.tgz
```

```tsx
import { OrdersTable } from "viet-ui-blocks";
import "viet-ui-blocks/styles.css";

export default function App() {
  return <OrdersTable />;
}
```

Gói này chưa phát hành trên npm registry. Dùng đường dẫn đến tệp `.tgz`; không chạy `npm install viet-ui-blocks` từ registry. Cần React 18 trở lên. Không bắt buộc Tailwind, shadcn hoặc thư viện UI khác.

### Tải riêng một block

Chọn block trên website và nhấn **Tải block .zip**. Giải nén rồi:

```bash
npm install
npm run dev
```

Mở địa chỉ được in trong terminal, mặc định http://127.0.0.1:5187. Project ví dụ dùng Node.js 22.12+.

### Copy code vào dự án hiện có

Copy file component `.tsx`, `shared.tsx` và `styles.css` từ ZIP vào cùng thư mục. Import component và CSS như ví dụ `App.tsx` trong gói. CSS được giới hạn ở các lớp `vb-*`; không ghi đè style toàn cục của ứng dụng.

## Nối dữ liệu và backend

```tsx
import { useState } from "react";
import { OrdersTable, type Order, type OrderStatus } from "viet-ui-blocks";
import "viet-ui-blocks/styles.css";

export function MyOrders({ initialOrders }: { initialOrders: Order[] }) {
  const [orders, setOrders] = useState(initialOrders);
  function updateOrder(id: string, status: OrderStatus) {
    // Gọi API của bạn và cập nhật state sau khi server xác nhận.
    // Ví dụ dưới đây chỉ cập nhật state giao diện.
    setOrders((current) =>
      current.map((order) => (order.id === id ? { ...order, status } : order)),
    );
  }
  return <OrdersTable orders={orders} onStatusChange={updateOrder} />;
}
```

`CheckoutForm` và `BookingForm` nhận `onSubmit`, có thể trả Promise để xử lý trạng thái đang gửi/lỗi. `PricingTable` nhận `onSelect`. Interface đầy đủ nằm cạnh từng component và được cung cấp trong gói `.d.ts`.

Đây là thư viện FE. Dữ liệu, giá và trạng thái mẫu không chứng minh giao dịch hoặc lịch hẹn thật. Backend của ứng dụng cần kiểm tra quyền, dữ liệu, tồn kho, giá chính thức, thanh toán và khung giờ. `InvoiceCard` chỉ là phiếu đơn mẫu, không phải hóa đơn điện tử.

## Phát triển thư viện

```bash
npm ci
npm run build
npm test
npm run dev
```

Catalogue: http://127.0.0.1:5186. Dashboard thử nghiệm ban đầu được giữ tại `/demo/orders/`.

Build tạo bundle website, bundle thư viện, TypeScript declarations, 6 project ZIP độc lập, gói npm `.tgz`, mã nguồn để xem/copy và ZIP toàn bộ dự án. ZIP mã nguồn không chứa Git history, thông tin hosting hoặc dependency đã cài.

## Cấu trúc

```text
src/blocks/       Component React độc lập và kiểu props
src/styles.css   CSS dùng cùng component
src/catalog.tsx  Website xem thử và lấy code
scripts/         Build thư viện và tạo gói tải xuống
tests/           Kiểm tra logic và khả năng dùng độc lập
legacy/orders/   Dashboard demo đầu tiên
dist/            Website sau build
lib/             Thư viện và type declarations sau build
```

## License

MIT © 2026 minh-kendo25. Xem [LICENSE](LICENSE).
