# VietBlock Studio

Dựng website trong trình duyệt từ một trang trắng, một mẫu có sẵn hoặc ba khối bạn tự phối. Bạn có thể đổi chữ, màu, ảnh, thứ tự lớp và chuyển động, sau đó tải dự án để sửa tiếp hoặc xuất website.

**[Mở VietBlock Studio](https://vietblock.io.vn/?lang=vi)** · [Xem hướng dẫn từng mẫu](./HUONG-DAN-MAU.md) · [Giấy phép và nguồn tài nguyên](./LICENSES.txt)

Mở Studio trên web hoặc tạo tệp **VietBlock Studio.html** theo hướng dẫn bên dưới. Bản HTML tự chứa chạy ngoại tuyến trong Chrome hoặc Edge.

![Ghép nhanh với bản đồ ánh sáng SOL / 17, bảng màu và khóa từng vùng](../docs/assets/screenshots/studio-compose-vi.jpg)

## Thử ngay trong hai phút

1. Từ kho mẫu, chọn **Trang trắng** rồi vào **Vật liệu → Ghép nhanh**. Trong Studio cũng có thể nhấn **Ctrl + K** và gõ `ghep nhanh`.
2. Chọn bản phối **NOIR**. Bấm vào ghế trong rạp để xem giá thay đổi. Đổi **Tên hiển thị** thành tên rạp của bạn.
3. Bấm ổ khóa cạnh **Body** rồi chọn **Trộn khối**. Studio giữ sơ đồ ghế và thử Header, Footer khác. Chọn một trong ba bố cục và sáu bảng màu. Việc đổi bản phối trong **Phối sẵn** sẽ nạp cả ba khối của bản đó.
4. Dùng ba biểu tượng dưới bản xem để kiểm tra bố cục máy tính, máy tính bảng và điện thoại. Trên màn hình nhỏ, nút bốn góc giúp phóng to vùng xem.
5. Chọn **Mở trong Studio**. Nếu trang đang sửa đã có nội dung, chọn **Thêm trang và mở** để giữ trang cũ. Mỗi khối, tiêu đề, nút và hình nền đều là một lớp có thể sửa.
6. Chọn **Xem thử**, kiểm tra liên kết rồi nhấn **Ctrl + S** trong trình sửa để tải bản dự án `.vietblock`. Chọn **Xuất → Website HTML** để lấy bản chạy độc lập.

**Xem thử** mở trang đang sửa. Website nhiều trang khi xuất sẽ mở ở trang chủ bạn đã chọn trong **Trang trong website**. Nhớ nối liên kết tới trang mới trước khi chia sẻ.

## Có gì trong thư viện?

| Bộ sưu tập | Nội dung |
| --- | --- |
| Website | 130 mẫu thuộc 26 chủ đề, mỗi chủ đề 5 mẫu. Tìm không dấu, lọc theo phong cách hoặc đánh dấu trang yêu thích. |
| Vật liệu | 2.813 biến thể trích từ 483 block gốc, gồm chữ, biểu tượng, màu nền, nút và điều khiển. |
| Khối tương tác | 48 khối độc lập gồm 12 Header, 24 Body và 12 Footer. |
| Ghép nhanh | 10 bản phối sẵn. Có thể thay từng vùng, khóa lựa chọn khi trộn và tùy chỉnh bố cục. |
| Hiệu ứng | 27 hiệu ứng thuộc ba nhóm Vào cảnh, Lặp, Tương tác và một chế độ Tĩnh. |
| Ngôn ngữ | Tiếng Việt, English, 日本語, 한국어, 简体中文. Đổi ngôn ngữ để xem nội dung mẫu được dịch. Chữ tự nhập giữ nguyên. |

Trong **Vật liệu**, mở rộng **Khối tương tác** để chạy thử ngay trong thư viện. Chọn dấu sao để ghim, dấu cộng để chèn. Trong **Từ mẫu**, lấy riêng một phần của website. Dùng **Dùng mẫu** trong kho nếu bạn cần cả trang.

### 18 khối mới

| Vùng | Có thể thử |
| --- | --- |
| Header | Đổi điểm đến trên bảng chuyến bay, theo dõi tiến độ đọc, chuyển mục trên đảo điều hướng và đánh dấu thông báo đã đọc. |
| Body · hình ảnh | Kéo giờ trên Phòng ánh sáng, vẽ liên tục trên lưới 8 × 8, thử màu tai nghe hoặc kéo trực tiếp đường chia giữa bản vẽ và ngôi nhà hoàn thiện. |
| Body · công cụ | Chọn ga trên sơ đồ đường sắt, chọn ghế xem phim, chọn lịch hẹn tuần, xem từng nến thị trường, lật thẻ học hoặc ước tính phí vận chuyển. |
| Footer | Mở thư nháp, tải danh thiếp VCF, dập số phiên bản hoặc đổi dạng sóng chữ ký. |

Các khối này dùng CSS, SVG và JavaScript cục bộ. Trong thư viện mở rộng, Studio chỉ khởi tạo tương tác khi một khối ở gần vùng nhìn thấy. Dự án không dùng 18 khối mới sẽ bỏ qua phần mã và kiểu dáng dành riêng cho chúng khi xuất HTML hoặc React.

### Gợi ý để khám phá

- **Trạm Xanh** cho phép chọn trạm trên bản đồ và xoay cảnh tại trạm. Nhấn Esc để quay lại bản đồ.
- **Lỗ Kim** có thanh điều khiển khẩu độ. Đổi sang tiếng Nhật và tìm `ピンホール` để xem cả nhãn lẫn kết quả trong mẫu.
- **Miền** có album xếp nếp. Chọn lớp ảnh và dùng **Chỉnh 5 ảnh** để thay nội dung.
- [Xem các cách tùy chỉnh khác](./HUONG-DAN-MAU.md), gồm thay nền, ghép phần từ nhiều website, lưu nhóm và điều chỉnh bố cục.

## Sửa trang

![Trang SOL / 17 trong Studio với danh sách lớp bên trái](./work23.jpg)

**Nền và lớp** — Đổi **Nền trang** ở góc dưới trái để tô cả ba vùng. Để chỉ tô vùng chứa ảnh, chọn **Body → Nền Body**. Mục nền trong bảng thuộc tính chỉ tác động lên lớp đang chọn.

**Thứ tự hiển thị** — Mở **Lớp** và kéo một dòng lên trước hoặc xuống sau trong cùng vùng. Dòng đầu nằm trên cùng. Dùng biểu tượng mắt để ẩn hoặc hiện, bút chì để đặt tên và ổ khóa để tránh kéo nhầm. Ẩn lớp giữ vị trí và dữ liệu trong dự án, kể cả dữ liệu có thể được đóng gói khi xuất. Hãy xóa hẳn thông tin riêng tư trước khi chia sẻ.

**Bố cục** — Studio có ba khổ thiết kế 1200, 768 và 390 px. Trong **Lớp → Bố cục thích ứng**, chọn chế độ tự sắp xếp, một cột hoặc tự do. Chọn nhiều lớp trong một vùng để căn, chia đều hay lưu nhóm. Dùng **Kiểm tra bố cục** trước khi xuất.

**Chuyển động** — Chọn lớp rồi bấm một hiệu ứng, hoặc kéo thẻ hiệu ứng lên lớp. Chọn nhiều lớp để đổi tốc độ và tạo độ trễ nối tiếp. Dùng **Xem thử** để kiểm tra hiệu ứng khi cuộn và khi bấm. Một số chuyển động cuộn cần trình duyệt hỗ trợ CSS View Timeline. Chế độ giảm chuyển động của hệ điều hành sẽ hạn chế hoạt ảnh.

| Phím trong Studio | Tác dụng |
| --- | --- |
| Ctrl + K | Tìm lệnh, lớp, khối hoặc hiệu ứng |
| Shift + bấm | Chọn nhiều lớp |
| Alt + ↑ / ↓ | Đưa lớp lên trước hoặc ra sau trong cùng vùng |
| ↑ ↓ ← → | Dịch 1 px, giữ Shift để dịch 10 px |
| Alt khi kéo | Tạm bỏ hút vào đường căn |
| Ctrl + C / V / D | Sao chép, dán, nhân đôi lớp |
| Ctrl + Alt + C / V | Sao chép và dán kiểu cùng chuyển động |
| Ctrl + G | Gom hoặc tách nhóm |
| Ctrl + Z / Y | Hoàn tác hoặc làm lại |
| Ctrl + S | Tải dự án về máy |

## Lưu, xuất và bàn giao

- **Bản nháp** tự lưu trong trình duyệt. Trong **Dự án**, lưu các phiên bản để quay lại một mốc trước đó. Trình duyệt có thể mất quyền truy cập bản lưu nếu bạn đổi hồ sơ, chuyển đường dẫn HTML hoặc xóa dữ liệu. Giữ một bản `.vietblock` trước khi chuyển máy.
- **Website HTML** chứa trang và giấy phép. Giải nén rồi mở `index.html`. Thử lại trên điện thoại trước khi đăng.
- **React + TypeScript** chứa `Site.tsx`, `project.json`, mã dựng giao diện, CSS và dự án Vite. Các phần dùng chung bộ dựng DOM để giữ hành vi giống bản xem thử. Xem README trong gói xuất để chạy và tách từng phần.
- **Prompt và bộ tài liệu AI** mô tả lớp, vùng hoặc trang từ dữ liệu bạn đã ghép. Studio tạo nội dung trên máy. Bạn quyết định có gửi tài liệu sang công cụ AI nào hay không.
- **Dữ liệu mẫu** như vé, lịch hẹn, giá và đơn hàng dùng để thử giao diện. Muốn nhận đơn, giữ chỗ, đăng nhập hay thanh toán thật, bạn cần kết nối dịch vụ riêng. Thay email, địa chỉ, giá và liên kết minh họa trước khi dùng. Nút soạn thư cần ứng dụng email trên thiết bị.

## Chạy nhẹ và làm việc với mã nguồn

Giữ chế độ **Nhẹ** và tạm dừng hoạt ảnh khi chỉnh nhiều lớp. Studio nhận JPG, PNG, WebP và GLB 2.0 tự chứa, không nén Draco. Giới hạn mỗi tệp tải lên là 8 MB, tối đa 3 mô hình 3D mỗi trang. Dùng ảnh đúng kích thước hiển thị. Cảnh 3D cần WebGL 2, khả năng thay thế bằng ảnh tĩnh hoặc Canvas tùy mẫu.

Từ thư mục gốc của repo, dùng Node.js 22.12 trở lên.

```sh
npm ci
npm run dev
```

Mở [Studio trên máy](http://127.0.0.1:5186/). Sau lần build đầu, có thể dùng `npm run studio:build` để dựng riêng trang chủ `dist/index.html` và tài nguyên trong `dist/studio/` hoặc `npm run studio:offline` để tạo `dist/downloads/VietBlock Studio.html`. Cả hai dùng chung mã và bản quyền tài nguyên. Bản web chỉ tải ảnh bìa theo ngôn ngữ đang dùng. Bản offline có sẵn toàn bộ ảnh và mô hình.

Để chạy kiểm thử trình duyệt, máy cần Chrome và gói Playwright. Chạy lần lượt từ thư mục gốc.

```sh
npm install --no-save --package-lock=false playwright
npm run studio:offline
node studio/qa23.cjs "dist/downloads/VietBlock Studio.html"
node studio/hero24.cjs "dist/downloads/VietBlock Studio.html"
node studio/test-web.cjs
```

- `catalog23.js` chứa dữ liệu khối. `units23.js`, `events23.js` và `units23.css` dựng phần nhìn và tương tác dùng chung. `compose23.js` và `layers23.js` chỉ phục vụ trình sửa.
- Khi thêm khối, cập nhật nhãn trong `words22.txt`, kiểm tra bảng mã ngôn ngữ và thử cả bản xuất. `qa23.cjs` có kiểm tra số lượng để phát hiện mất mẫu, cần cập nhật khi chủ động thay đổi danh mục.

## Ghi công

Giữ thông tin tác giả và giấy phép đi cùng tài nguyên được phân phối lại. Mô hình **Materials Variants Shoe** của Shopify dùng giấy phép **CC BY 4.0**. Xem [LICENSES.txt](./LICENSES.txt) để biết nguồn ảnh, phông Be Vietnam Pro và Noto Serif, các thư viện và thông tin tài nguyên minh họa.
