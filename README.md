<p align="center">
  <a href="https://vietblock.io.vn/studio/?lang=vi"><img src="src/assets/vietblock.svg" width="64" height="64" alt="VietBlock"></a>
</p>

<h1 align="center">VietBlock</h1>

<p align="center">
  <strong>Chọn mẫu web mà bạn thích, hoặc ghép từng phần theo ý bạn rồi tải về dưới dạng HTML hoặc React.</strong>
</p>

<p align="center">
  <a href="https://vietblock.io.vn/studio/?lang=vi">Mở VietBlock Studio</a> ·
  <a href="https://vietblock.io.vn/pages/signal/?lang=vi&amp;edit=1">Thử ghép trang</a> ·
  <a href="docs/blocks.md">Mã nguồn các block</a> ·
  <a href="docs/ai.md">MCP</a> ·
  <a href="docs/README.en.md">English</a>
</p>

## VietBlock Studio

**130 mẫu web · 26 chủ đề · 48 khối tương tác · 5 ngôn ngữ**

[Dùng Studio ngay](https://vietblock.io.vn/studio/?lang=vi) · [Hướng dẫn và mã nguồn](studio/) · [Kho trang mẫu phiên bản trước](https://vietblock.io.vn/pages/?lang=vi)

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

## Thư viện VietBlock Classic

<p>
  154 trang mẫu · 483 block · 1.449 bản phối
</p>

| Muốn thử | Mở trên VietBlock |
| --- | --- |
| Xem một trang tương tác | [Chọn phim và ghế trong Rạp Đèn](https://vietblock.io.vn/pages/rap/?lang=vi) |
| Tự ghép trang sự kiện | [Mở Signal Field](https://vietblock.io.vn/pages/signal/?lang=vi&edit=1), chọn **Sửa chữ** rồi **Thêm block** để chèn mục hỏi đáp. |
| Lấy một thành phần React | [Tìm trong kho Block UI](https://vietblock.io.vn/?lang=vi) hoặc [xem mã nguồn từng block](docs/blocks.md). |

Chọn **Xem thử** rồi **Xuất** để tải HTML hoặc ZIP React + TypeScript. Liên kết chia sẻ lưu bố cục. Chữ đã sửa chỉ lưu trong trình duyệt nên hãy gửi tệp xuất để người nhận thấy cả nội dung của bạn.

**Xuất → Gói cho AI** đóng gói mã React cùng ảnh toàn trang `reference.png`, bố cục `layout.json` và hướng dẫn `prompt.txt` để bạn dùng với trợ lý lập trình.

Các trang dùng dữ liệu mẫu. Khi triển khai, hãy kết nối hệ thống riêng để xác thực, lưu đơn và xử lý thanh toán.

## Cài một block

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

## Chạy VietBlock trên máy

Dùng Node.js 22.12 trở lên. Các lệnh dưới đây chạy cả Studio và thư viện Classic.

```bash
git clone https://github.com/minh-kendo25/VietBlock.git
cd VietBlock
npm ci
npm run dev
```

Mở [Studio](http://127.0.0.1:5186/studio/?lang=vi), [Trang mẫu](http://127.0.0.1:5186/pages/?lang=vi) hoặc [Block UI](http://127.0.0.1:5186/?lang=vi). Mã của trình ghép trang nằm trong [src/pages](src/pages/), các component nằm trong [src/blocks](src/blocks/).

Sau lần build đầu tiên, chạy `npm run studio:offline` để tạo `dist/downloads/VietBlock Studio.html`. Tệp này mở trực tiếp trong Chrome hoặc Edge.

```bash
npm run build
npm run typecheck
npm test
```

VietBlock do [Pham Hoang Bao Minh](https://github.com/minh-kendo25) phát triển tại [The Ocean Dev](https://theoceandev.com/). Mã nguồn dùng [giấy phép MIT](LICENSE). Các bộ font đi kèm có [giấy phép riêng](src/assets/).
