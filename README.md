<p align="center">
  <a href="https://vietblock.io.vn/pages/?lang=vi"><img src="src/assets/vietblock.svg" width="72" height="72" alt="VietBlock"></a>
</p>

<h1 align="center">VietBlock</h1>

<p align="center">
  <strong>Chọn trang mẫu, ghép giao diện và tải mã React.</strong><br>
  154 trang mẫu · 483 block · 1.449 bản phối
</p>

<p align="center">
  <a href="https://vietblock.io.vn/pages/?lang=vi"><img src="docs/assets/open-website-vi.svg" width="164" height="40" alt="Mở trang mẫu"></a>
</p>

<p align="center">
  <a href="https://vietblock.io.vn/?lang=vi">Block UI</a> ·
  <a href="https://vietblock.io.vn/pages/signal/?lang=vi&amp;edit=1">Ghép block</a> ·
  <a href="#cài-một-block">Cài một block</a> ·
  <a href="docs/ai.md">MCP</a> ·
  <a href="docs/README.en.md">English</a>
</p>

[![Trang Trôi với bể sứa phát sáng và các mảnh bìa, suất tham quan, vé thủy cung và bộ chỉnh ánh sáng](docs/assets/screenshots/page-pieces.jpg)](https://vietblock.io.vn/pages/lab-sua-bien/?lang=vi)

**[Thử trang Trôi](https://vietblock.io.vn/pages/lab-sua-bien/?lang=vi)** — Kéo thanh **Phát quang** để thay đổi ánh sáng trong bể sứa. Chọn mảnh **Vé thủy cung** bên phải để thử riêng quầy vé, xem mã nguồn, sao chép prompt hoặc tải ZIP.

## Chọn một trang để bắt đầu

[![Thư viện trang mẫu với các thiết kế về thủy cung, đĩa nhạc, sinh học, điện ảnh, kiến trúc và quang học](docs/assets/screenshots/page-library.jpg)](https://vietblock.io.vn/pages/?lang=vi)

- [Nếp](https://vietblock.io.vn/pages/nep/?lang=vi) — Chọn cỡ áo, đặt hàng rồi theo dõi đơn.
- [Signal Field](https://vietblock.io.vn/pages/signal/?lang=vi) — Lưu lịch diễn và thử tạo nhịp cho một đêm nhạc.
- [Rạp Đèn](https://vietblock.io.vn/pages/rap/?lang=vi) — Chọn phim, suất chiếu và ghế ngồi.
- [Dấu Lạc](https://vietblock.io.vn/pages/lac/?lang=vi) — Xem chim Lạc bay quanh mặt trống Đông Sơn.

Các trang dùng dữ liệu mẫu. Khi triển khai thật, bạn cần kết nối hệ thống riêng để xác thực, lưu đơn và xử lý thanh toán.

## Ghép trang theo ý bạn

[![Bàn ghép Signal Field với mục lục bên trái, lịch diễn, máy tạo nhịp và ô thêm block bên phải](docs/assets/screenshots/page-builder.jpg)](https://vietblock.io.vn/pages/signal/?lang=vi&edit=1)

1. [Mở bàn ghép Signal Field](https://vietblock.io.vn/pages/signal/?lang=vi&edit=1) rồi chọn **Sửa chữ**. Bấm vào tiêu đề và gõ tên sự kiện của bạn. Nhấn `Enter` để lưu, `Esc` để hủy, rồi chọn **Xong**.
2. Chọn **Thêm block**, tìm “câu hỏi thường gặp” rồi đặt vào ô trống. Kéo phần đánh số để đổi vị trí. Một hàng có hai ô.
3. Bấm **Xem thử** để dùng trang vừa ghép, sau đó chọn **Xuất**.

**Gửi trang cho người khác** bằng file HTML mở trực tiếp hoặc ZIP mã nguồn React và TypeScript. Đường dẫn lưu bố cục. Chữ bạn sửa được lưu trong trình duyệt trên máy này, nên hãy gửi file nếu muốn người nhận thấy cả nội dung mới.

**Dùng với AI** bằng cách chọn **Xuất → Gói cho AI**. ZIP gồm mã React, ảnh toàn trang `reference.png`, bố cục `layout.json` và hướng dẫn `prompt.txt`. Bạn cũng có thể tải riêng PNG, JPG, JSON hoặc TXT.

## Cài một block

[![Kho Block UI ở chế độ tối với thanh điều hướng, tiêu đề và thẻ kính mờ](docs/assets/screenshots/ui-blocks.jpg)](https://vietblock.io.vn/?lang=vi)

Trong [Block UI](https://vietblock.io.vn/?lang=vi), tìm bằng tiếng Việt hoặc tiếng Anh. Chọn **Tải mẫu ZIP** để lấy đúng bản phối đang xem, hoặc **Cài vào dự án** để chép mã và CSS mặc định vào dự án React hiện có.

Ví dụ, chạy lệnh sau tại thư mục gốc của dự án với Node.js 22.12 trở lên để thêm [máy ảnh phim 3D](https://vietblock.io.vn/?lang=vi&demo=aperture-camera).

```bash
npx --yes --package https://vietblock.io.vn/downloads/vietblock-0.3.0-pilot.tgz vietblock add aperture-camera
```

Import component và `styles.css` từ `src/vietblock/aperture-camera/` hoặc `vietblock/aperture-camera/` nếu dự án không có `src/`. Thêm `--with-fonts` vào lệnh và import `fonts.css` sau `styles.css` nếu muốn dùng font đi kèm. Chạy lại lệnh sẽ giữ các tệp bạn đã sửa.

[Tra mã nguồn từng block](docs/blocks.md) · [Dùng với Codex, Claude Code và Antigravity](docs/ai.md) · [Thử luồng mua hàng Tiệm Mộc](https://vietblock.io.vn/demo/commerce/)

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

<details>
<summary>Xem hiệu ứng chim Lạc và hạt sáng trên mặt trống Đông Sơn</summary>

<a href="https://vietblock.io.vn/?lang=vi&amp;demo=dong-son-orbit">
  <picture>
    <source media="(prefers-reduced-motion: reduce)" srcset="docs/assets/screenshots/dong-son-2d.jpg">
    <img src="docs/assets/screenshots/dong-son-orbit-vi.webp" alt="Chim Lạc bay quanh tâm trống khi các hạt sáng tụ thành nét khắc">
  </picture>
</a>

[Trống đồng 2D](https://vietblock.io.vn/?lang=vi&demo=dong-son-orbit) · [Trống đồng 3D](https://vietblock.io.vn/?lang=vi&demo=dong-son-drum) · [Tham khảo trống Ngọc Lũ](https://baotanglichsuquocgia.vn/vi/Articles/1001/73637/bao-vat-quoc-gia-trong-ngoc-lu.html)

</details>

## Chạy VietBlock trên máy

```bash
git clone https://github.com/minh-kendo25/VietBlock.git
cd VietBlock
npm ci
npm run dev
```

Mở [Trang mẫu](http://127.0.0.1:5186/pages/?lang=vi) hoặc [Block UI](http://127.0.0.1:5186/?lang=vi). Mã của trình ghép trang nằm trong [src/pages](src/pages/), các component nằm trong [src/blocks](src/blocks/).

```bash
npm run build
npm run typecheck
npm test
```

VietBlock do [Pham Hoang Bao Minh](https://github.com/minh-kendo25) phát triển tại [The Ocean Dev](https://theoceandev.com/). Mã nguồn dùng [giấy phép MIT](LICENSE). Các bộ font đi kèm có [giấy phép riêng](src/assets/).
