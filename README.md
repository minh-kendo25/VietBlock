<p align="center">
  <a href="https://vietblock.io.vn/?lang=vi"><img src="src/assets/vietblock.svg" width="64" height="64" alt="VietBlock"></a>
</p>

<h1 align="center">VietBlock</h1>

<p align="center">
  <strong>Chọn mẫu web mà bạn thích, hoặc ghép từng phần theo ý bạn rồi tải về dưới dạng HTML hoặc React.</strong>
</p>

<p align="center">
  <a href="https://vietblock.io.vn/?lang=vi">Mở VietBlock Studio</a> ·
  <a href="https://vietblock.io.vn/?lang=vi&amp;tool=new">Thử ghép trang</a> ·
  <a href="docs/blocks.md">Mã nguồn các block</a> ·
  <a href="docs/ai.md">MCP</a> ·
  <a href="docs/README.en.md">English</a>
</p>

## VietBlock Studio

**130 mẫu web · 26 chủ đề · 48 khối tương tác · 5 ngôn ngữ**

[Dùng Studio ngay](https://vietblock.io.vn/?lang=vi) · [Hướng dẫn và mã nguồn](studio/)

![Kho mẫu VietBlock Studio với bộ lọc chủ đề và các bản xem trước Trạm Xanh, Sóng 68 và Miền](docs/assets/screenshots/studio-gallery-vi.jpg)

Mỗi chủ đề có **5 thiết kế**. Chọn cả trang hoặc lấy riêng phần bạn thích. Đổi ngôn ngữ để xem nội dung mẫu bằng tiếng Việt, Anh, Nhật, Hàn hoặc Trung giản thể. Nội dung bạn tự viết được giữ nguyên.

### Ghép nhanh từ ba phần

Chọn một trong **10 bản phối** rồi thử thay từng phần. Chẳng hạn, kéo thanh giờ ở **SOL / 17** để xem ánh sáng đổi theo thời gian. Khóa **Body** rồi bấm **Trộn khối** để thử đầu trang và chân trang khác mà vẫn giữ cảnh vừa chọn.

![Ghép nhanh với phòng ánh sáng SOL / 17, thanh chỉnh giờ, bảng màu và khóa từng phần](docs/assets/screenshots/studio-compose-vi.jpg)

Bạn có thể kết hợp **12 mẫu đầu trang, 24 phần nội dung và 12 mẫu chân trang**. Thử ba bố cục và sáu bảng màu trước khi mở trong Studio.

### Từ bản phối đến website

![Trình chỉnh sửa Trạm Xanh với bản đồ quan trắc, thư viện vật liệu và công cụ xem trên nhiều thiết bị](docs/assets/screenshots/studio-editor-vi.jpg)

- **Chỉnh từng lớp.** Thay ảnh, sửa chữ, đổi nền trang và sắp xếp lại các lớp. Nhấn `Ctrl + K` để tìm nhanh công cụ.
- **Kiểm tra chuyển động.** Chọn trong 27 hiệu ứng hoặc giữ lớp ở trạng thái tĩnh. Xem thử trên máy tính, máy tính bảng và điện thoại.
- **Giữ bản gốc.** Nhấn `Ctrl + S` để lưu dự án `.vietblock`, rồi xuất website HTML độc lập hoặc mã React + TypeScript.

## Thành phần React

Studio dùng vật liệu từ 483 block. Bạn có thể [xem mã nguồn từng block](docs/blocks.md) hoặc cài trực tiếp vào dự án React. Ví dụ với camera phim 3D, chạy lệnh sau từ thư mục dự án bằng Node.js 22.12 trở lên.

```bash
npx --yes --package https://vietblock.io.vn/downloads/vietblock-0.3.0-pilot.tgz vietblock add aperture-camera
```

Import component và `styles.css` từ `src/vietblock/aperture-camera/` hoặc `vietblock/aperture-camera/` nếu dự án không có `src/`. Thêm `--with-fonts` vào lệnh và import `fonts.css` sau `styles.css` nếu muốn dùng font đi kèm. Chạy lại lệnh sẽ giữ các tệp bạn đã sửa.

[Tra mã nguồn từng block](docs/blocks.md) · [Dùng với Codex, Claude Code và Antigravity](docs/ai.md)

<details>
<summary>Cài cả thư viện cho React 18 trở lên</summary>

```bash
npm install https://vietblock.io.vn/downloads/viet-ui-blocks-0.4.0.tgz
```

```tsx
import { OrdersTable, ThemeFrame } from "viet-ui-blocks";
import "viet-ui-blocks/styles.css";

export default function App() {
  return (
    <ThemeFrame theme="midnight" color="violet">
      <OrdersTable />
    </ThemeFrame>
  );
}
```

[Quản lý đơn hàng](src/blocks/orders-table.tsx) nhận dữ liệu qua `orders` và thông báo thay đổi trạng thái qua `onStatusChange`. Dùng `motion={false}` trên `ThemeFrame` để tắt chuyển động.

</details>

## Chạy VietBlock trên máy

Dùng Node.js 22.12 trở lên. Các lệnh dưới đây chạy Studio ngay tại trang chủ.

```bash
git clone https://github.com/minh-kendo25/VietBlock.git
cd VietBlock
npm ci
npm run dev
```

Mở [VietBlock Studio](http://127.0.0.1:5186/?lang=vi) hoặc [tạo trang trắng](http://127.0.0.1:5186/?lang=vi&tool=new).

Sau lần build đầu tiên, chạy `npm run studio:offline` để tạo `dist/downloads/VietBlock Studio.html`. Tệp này mở trực tiếp trong Chrome hoặc Edge.

```bash
npm run build
npm run typecheck
npm test
```

VietBlock do [Pham Hoang Bao Minh](https://github.com/minh-kendo25) phát triển tại [The Ocean Dev](https://theoceandev.com/). Mã nguồn dùng [giấy phép MIT](LICENSE). Các bộ font đi kèm có [giấy phép riêng](src/assets/).
