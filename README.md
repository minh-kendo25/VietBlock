# Viet UI Blocks

**Giao diện React cho sản phẩm Việt. Xem thử, lấy code, tùy chỉnh thành sản phẩm của bạn.**

Thư viện gồm 24 block độc lập, viết bằng React + TypeScript và CSS có sẵn. Mỗi block có mã nguồn, kiểu props, callback tích hợp và project ví dụ riêng. Website là nơi duyệt thư viện; bạn không cần mang cả website vào dự án.

| Block | Component | Tương tác |
| --- | --- | --- |
| Quản lý đơn hàng | `OrdersTable` | Tìm kiếm · Lọc · Phân trang |
| Thông tin đặt hàng | `CheckoutForm` | Form · Giỏ hàng · Callback |
| Hành trình đơn hàng | `OrderTracker` | Timeline · Trạng thái |
| Phiếu đơn hàng | `InvoiceCard` | Chi tiết tiền · Sao chép |
| Đặt lịch dịch vụ | `BookingForm` | Ngày hẹn · Khung giờ |
| Bảng giá sản phẩm | `PricingTable` | Tháng / Năm · Chọn gói |
| Hero chia đôi | `HeroSplit` | Chữ lớn · Đồ họa · CTA |
| Hero trung tâm | `HeroCentered` | Tiêu đề · App preview · CTA |
| Lưới tính năng | `FeatureGrid` | Bento · Icon · Nội dung |
| Trích dẫn & câu chuyện | `Testimonials` | Quote · Chuyển trích dẫn |
| Câu hỏi thường gặp | `FaqAccordion` | Accordion · Nội dung mở rộng |
| Đăng ký bản tin | `NewsletterForm` | Email · Callback · Trạng thái gửi |
| Liên hệ sáng tạo | `ContactForm` | Form · Bố cục chia đôi |
| Đăng nhập | `LoginForm` | Email · Hiện mật khẩu |
| Tạo tài khoản | `SignupForm` | Hồ sơ · Email · Mật khẩu |
| Thẻ hồ sơ cá nhân | `ProfileCard` | Ảnh bìa CSS · Theo dõi |
| Đội ngũ sáng tạo | `TeamGrid` | Nhân vật · Vai trò · Chọn hồ sơ |
| Tổng quan số liệu | `AnalyticsOverview` | Chỉ số · Biểu đồ · Khoảng thời gian |
| Bảng công việc Kanban | `KanbanBoard` | Ba cột · Di chuyển trạng thái |
| Dòng hoạt động | `ActivityFeed` | Timeline · Đánh dấu đã đọc |
| Thẻ sản phẩm nổi bật | `ProductCard` | Minh họa CSS · Màu sắc · Giỏ hàng |
| Bộ sưu tập sản phẩm | `ProductGrid` | Lọc danh mục · Chọn sản phẩm |
| Giỏ hàng gọn | `CartDrawer` | Số lượng · Tạm tính · Checkout |
| Thẻ sự kiện | `EventCard` | Poster · Thông tin · Đăng ký |

## Gallery nhiều phong cách

24 loại component, 48 mẫu phối sẵn, 6 phong cách (clean, midnight, brutal, glass, editorial, soft) và 8 bảng màu. Gallery có lọc thể loại, phong cách, màu, tìm kiếm không dấu và lưu mẫu yêu thích trên trình duyệt. Thay đổi phong cách và màu trong cửa sổ mẫu rồi tải ZIP: App.tsx sẽ khớp chính xác lựa chọn hiện tại.

Các nhóm gồm Landing, Dashboard, Bán hàng, Tài khoản, Cộng đồng, Marketing, Biểu mẫu, Dịch vụ, SaaS và Sự kiện. Số preset được tính riêng với số loại component.

```tsx
import { ThemeFrame, HeroSplit } from "viet-ui-blocks";
import "viet-ui-blocks/styles.css";

<ThemeFrame theme="brutal" color="amber">
  <HeroSplit />
</ThemeFrame>;
```

## Typography và motion

Font Vietblocks Sans được nhúng trong CSS ở các độ đậm 400–800, font Vietblocks Serif dùng cho Editorial. Hai font được tạo từ Be Vietnam Pro và Noto Serif theo SIL Open Font License; giấy phép gốc đi kèm gói tải. Font đã được kiểm tra glyph tiếng Việt NFC/NFD. Không cần kết nối Google Fonts và không cần dựa vào font có sẵn trên máy.

ThemeFrame nhận `motion={false}` để tắt animation. Các mẫu và đồ họa Canvas tôn trọng `prefers-reduced-motion`. Vòng lặp Canvas tạm dừng khi ngoài màn hình hoặc tab bị ẩn. `MotionScene` được export riêng cho đồ họa hạt ba chiều với ba chế độ: constellation, wave và orbit.

Các mẫu hero, sản phẩm, hồ sơ, sự kiện, tính năng, biểu đồ và bảng giá có motion. Component mang hiệu ứng theo khi tải ZIP; không cần cài thư viện animation. Giảm chuyển động không ảnh hưởng thao tác form hoặc trạng thái dữ liệu.

## Lấy về dùng

### Cài gói thư viện đã tải

Tải `viet-ui-blocks-0.4.0.tgz` từ website, đặt trong thư mục dự án React rồi chạy:

```bash
npm install ./viet-ui-blocks-0.4.0.tgz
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

Copy file component `.tsx`, `shared.tsx`, `theme-frame.tsx`, `motion-scene.tsx` và `styles.css` từ ZIP vào cùng thư mục. Import component và CSS như ví dụ `App.tsx` trong gói. CSS được giới hạn ở các lớp `vb-*`; không ghi đè style toàn cục của ứng dụng.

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

Build tạo bundle website, bundle thư viện, TypeScript declarations, 24 project ZIP độc lập, gói npm `.tgz`, mã nguồn để xem/copy và ZIP toàn bộ dự án. ZIP mã nguồn không chứa Git history, thông tin hosting hoặc dependency đã cài.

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

MIT © 2026 minh-kendo25 cho code. Các font nhúng theo SIL OFL — xem `src/assets/fonts` và các notice trong gói. Xem [LICENSE](LICENSE).
