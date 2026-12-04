# Viet UI Blocks · Orders demo

Bảng quản lý đơn hàng tiếng Việt có demo tương tác. Chạy bằng HTML, CSS và JavaScript thuần; không cần cài dependency.

```bash
npm run dev
```

Mở http://localhost:5186. Kiểm tra xử lý dữ liệu bằng `npm test`.

## Tính năng

- 32 đơn mẫu; tìm kiếm tên không dấu, mã đơn và số điện thoại.
- Lọc trạng thái, thanh toán, kênh bán và khoảng ngày; sắp xếp và phân trang.
- Xem chi tiết, đổi trạng thái, chọn nhiều đơn chờ xác nhận để chuyển sang xử lý.
- Tạo đơn mẫu và xuất CSV theo bộ lọc hiện tại.
- Giao diện sáng/tối, responsive, điều khiển tab trạng thái bằng bàn phím.
- Dữ liệu lưu trong localStorage; có nút đặt lại demo.

## Cấu trúc và tích hợp

- `dist/index.html`: giao diện và dialog.
- `dist/styles.css`: thiết kế, giao diện tối và responsive.
- `dist/domain.mjs`: dữ liệu mẫu, tìm kiếm, lọc, tính tiền và CSV.
- `dist/app.mjs`: sự kiện giao diện và lưu dữ liệu cục bộ.

Đây là bản FE dùng dữ liệu giả lập. Thanh toán và giao vận chưa kết nối dịch vụ thật. Khi đưa vào sản phẩm, thay kho dữ liệu cục bộ bằng API và để backend xác thực quyền, kiểm tra dữ liệu, tính giá chính thức và xác minh thanh toán. Các số điện thoại và địa chỉ trong bộ mẫu chỉ phục vụ minh họa, không dùng để liên hệ.

Lưu ý: module JavaScript cần chạy qua HTTP server, không mở `index.html` trực tiếp bằng file://. Có thể deploy thư mục `dist` lên static hosting. Google Fonts cung cấp font Be Vietnam Pro; khi không tải được font, giao diện dùng font hệ thống.
