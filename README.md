<h1 align="center">VietBlock</h1>

<p align="center">
  <strong>Thư viện giao diện React cho sản phẩm Việt.</strong><br>
  Xem mẫu chạy thật, phối lại theo gu của bạn rồi lấy code về dùng.
</p>

<p align="center">
  <a href="https://vietblock.vercel.app/?lang=vi"><img src="docs/assets/open-website-vi.svg" width="142" height="34" alt="Mở website VietBlock"></a>
</p>

<p align="center">
  <a href="#giao-diện-và-demo">Ảnh giao diện</a>
  &nbsp;·&nbsp;
  <a href="#chạy-thử">Chạy trên máy</a>
  &nbsp;·&nbsp;
  <a href="#bộ-sưu-tập">Bộ sưu tập</a>
  &nbsp;·&nbsp;
  <a href="docs/ai.md">Dùng với AI</a>
  &nbsp;·&nbsp;
  <a href="docs/README.en.md">English</a>
</p>

<p align="center"><strong>53 block</strong> · <strong>106 mẫu phối sẵn</strong> · React &amp; TypeScript · MIT</p>

---

## Giao diện và demo

Bấm vào ảnh để mở bản tương tác trên VietBlock.

### Trang chủ

[![Trang chủ VietBlock với dải lụa tím và nút mở bộ sưu tập](docs/assets/screenshots/homepage.jpg)](https://vietblock.vercel.app/?lang=vi)

### Bộ sưu tập · Giao diện tối

[![Thẻ mẫu VietBlock và bộ lọc của bộ sưu tập ở giao diện tối](docs/assets/screenshots/gallery-dark.jpg)](https://vietblock.vercel.app/?lang=vi#blocks)

Tìm bằng tiếng Việt hoặc tiếng Anh, rồi lọc theo danh mục, phong cách và màu.

### Trống đồng nét viền · 2D

[![Đường bay chim Lạc, với tiêu đề bên trái và nửa mặt trống nét vàng trên nền xanh ở bên phải](docs/assets/screenshots/dong-son-2d.jpg)](https://vietblock.vercel.app/?lang=vi&demo=dong-son-orbit)

Hạt sáng tản ra rồi tụ lại theo nét khắc, trong khi chim Lạc bay quanh tâm trống.

### Trống đồng Đông Sơn · 3D

[![Âm vang Đông Sơn, với chữ bên trái và nửa mặt trống đồng chạm nổi bên phải](docs/assets/screenshots/dong-son-3d.jpg)](https://vietblock.vercel.app/?lang=vi&demo=dong-son-drum)

Mặt trống hướng chính diện. Chọn **Mặt trời**, **Chim Lạc** hoặc **Vành khắc** để làm nổi từng họa tiết.

## Chạy thử

Mở [gallery trực tuyến](https://vietblock.vercel.app/?lang=vi) hoặc chạy trên máy với **Node.js 22.12+**:

```bash
git clone https://github.com/minh-kendo25/VietBlock.git
cd VietBlock
npm ci
npm run dev
```

Mở [127.0.0.1:5186](http://127.0.0.1:5186). Chọn một mẫu để thử tương tác và đổi phong cách, rồi nhấn **Lấy code** hoặc **Tải mẫu ZIP**. Gallery có giao diện sáng/tối, VI/EN và tìm kiếm bằng cả hai tiếng.

### Cài riêng 20 mẫu bằng một lệnh

Demo Tiệm Mộc có [trang quản lý đơn hàng](https://vietblock.vercel.app/demo/orders-install/) và [luồng mua hàng](https://vietblock.vercel.app/demo/commerce/) đi từ giỏ hàng qua form đặt hàng đến theo dõi giao hàng. Cả hai dùng dữ liệu minh họa.

Chọn **Cài vào dự án** trên thẻ để sao chép lệnh. Ví dụ dưới đây cài riêng bảng giá. Chạy lệnh từ thư mục dự án React với Node.js 22.12 trở lên.

```bash
npx --yes --package https://vietblock.vercel.app/downloads/vietblock-0.2.0-pilot.tgz vietblock add pricing-table
```

- **Bán hàng và dịch vụ** gồm `orders-table`, `cart-drawer`, `checkout-form`, `order-tracker`, `invoice-card`, `product-card`, `product-grid`, `booking-form`, `pricing-table`.
- **Tài khoản và dashboard** gồm `login-form`, `signup-form`, `profile-card`, `analytics-overview`, `kanban-board`, `activity-feed`.
- **Landing và marketing** gồm `feature-grid`, `faq-accordion`, `contact-form`, `newsletter-form`, `team-grid`.

Import component và `styles.css` từ `src/vietblock/<tên-mẫu>` hoặc `vietblock/<tên-mẫu>` nếu dự án không có `src`. Mặc định mẫu dùng font của ứng dụng. Thêm `--with-fonts` và import `fonts.css` sau `styles.css` để dùng font Việt đi kèm. Lệnh cài lại giữ các tệp bạn đã chỉnh.

## Bộ sưu tập

- **Mẫu mới** — [Máy ảnh phim 3D](https://vietblock.vercel.app/?lang=vi&demo=aperture-camera), [Sân khấu chữ động](https://vietblock.vercel.app/?lang=vi&demo=type-stage) và [Portfolio Bento](https://vietblock.vercel.app/?lang=vi&demo=bento-portfolio).

- **Giáng sinh** — [Cây thông Noel](https://vietblock.vercel.app/?lang=vi&demo=christmas-tree) với dây đèn đổi màu và [Người tuyết và đèn lồng](https://vietblock.vercel.app/?lang=vi&demo=snowman-lantern) với tuyết rơi.

- **Bản sắc Việt** — [Trống đồng 3D](https://vietblock.vercel.app/?demo=dong-son-drum), [Trống đồng 2D tụ hạt](https://vietblock.vercel.app/?demo=dong-son-orbit), [Xưởng tre](https://vietblock.vercel.app/?demo=bamboo-atelier) và [Sông nước miền Tây](https://vietblock.vercel.app/?demo=river-postcard). Đồ họa trống lấy cảm hứng từ [trống Ngọc Lũ](https://baotanglichsuquocgia.vn/vi/Articles/1001/73637/bao-vat-quoc-gia-trong-ngoc-lu.html).

- **EDM** — [Áp phích rave](src/blocks/rave-poster.tsx), [máy tạo nhịp](src/blocks/step-sequencer.tsx), [lịch diễn lễ hội](src/blocks/festival-timetable.tsx) và [bàn điều khiển laser](src/blocks/laser-console.tsx).
- **Công nghệ** — [Bàn đo tín hiệu](src/blocks/telemetry-console.tsx), [xưởng API](src/blocks/api-workbench.tsx), [bảng lệnh](src/blocks/command-workspace.tsx) và [bản đồ hạ tầng](src/blocks/network-atlas.tsx).
- **Học thuật** — [Trình đọc nghiên cứu](src/blocks/research-reader.tsx), [lộ trình học tập](src/blocks/learning-roadmap.tsx), [đài quan sát khí hậu](src/blocks/climate-observatory.tsx) và [sổ tay thực địa](src/blocks/field-guide.tsx).

| Bạn đang làm | Mẫu để bắt đầu |
| --- | --- |
| **Bán hàng** | [Bảng đơn hàng](src/blocks/orders-table.tsx), [form đặt hàng](src/blocks/checkout-form.tsx), [theo dõi giao hàng](src/blocks/order-tracker.tsx), [giỏ hàng](src/blocks/cart-drawer.tsx) |
| **Landing page** | [Hero chia đôi](src/blocks/hero-split.tsx), [lưới tính năng](src/blocks/feature-grid.tsx), [bảng giá](src/blocks/pricing-table.tsx), [FAQ](src/blocks/faq-accordion.tsx) |
| **Dashboard** | [Tổng quan số liệu](src/blocks/analytics-overview.tsx), [Kanban](src/blocks/kanban-board.tsx), [dòng hoạt động](src/blocks/activity-feed.tsx) |
| **Tài khoản và cộng đồng** | [Đăng nhập](src/blocks/login-form.tsx), [đăng ký](src/blocks/signup-form.tsx), [hồ sơ](src/blocks/profile-card.tsx), [đội ngũ](src/blocks/team-grid.tsx) |
| **Thử nghiệm** | [Mèo phán](src/blocks/meme-caption.tsx), [phòng isometric](src/blocks/isometric-desk.tsx), [đài đĩa than](src/blocks/vinyl-deck.tsx), [vé hologram](src/blocks/prism-pass.tsx), [bưu thiếp địa hình](src/blocks/terrain-postcards.tsx), [xưởng vật liệu](src/blocks/material-lab.tsx) |
| **Nền toàn màn hình** | [Bản đồ sao](src/blocks/star-atlas.tsx), [dòng chảy thiên hà](src/blocks/galactic-current.tsx) |

<details>
<summary>Xem cả 53 block</summary>

| Block | Component | Tương tác |
| --- | --- | --- |
| Máy ảnh phim 3D | `ApertureCamera` | Xoay máy · Đổi kim loại · Chỉnh tiêu cự |
| Sân khấu chữ động | `TypeStage` | Nhập chữ · Ba bố cục · Giãn chữ |
| Portfolio Bento | `BentoPortfolio` | Chọn dự án · Đổi hình minh họa |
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
| Cây thông Noel | `ChristmasTree` | Dây đèn đổi màu · Tuyết rơi |
| Người tuyết và đèn lồng | `SnowmanLantern` | Đèn lồng tương tác · Tuyết rơi |
| Trống đồng Đông Sơn 3D | `DongSonDrum` | Đồng chạm nổi · Toàn màn hình |
| Trống đồng nét viền | `DongSonOrbit` | 2D · Hạt sáng tản và tụ · Toàn màn hình |
| Xưởng tre | `BambooAtelier` | Đổi chất liệu · Nan đan |
| Sông nước miền Tây | `RiverPostcard` | Cảnh sông 3D · Chợ nổi |
| Bộ sưu tập sản phẩm | `ProductGrid` | Lọc danh mục · Chọn sản phẩm |
| Giỏ hàng gọn | `CartDrawer` | Số lượng · Tạm tính · Checkout |
| Thẻ sự kiện | `EventCard` | Poster · Thông tin · Đăng ký |
| Mèo phán | `MemeCaption` | Mèo 3D · Sửa lời thoại |
| Phòng isometric | `IsometricDesk` | Không gian 3D · Đổi ánh sáng |
| Đài đĩa than | `VinylDeck` | Đĩa xoay · Chọn bản thu |
| Vé hologram | `PrismPass` | Phản quang · Lật vé 3D |
| Bưu thiếp địa hình | `TerrainPostcards` | Giấy cắt lớp · Đổi điểm đến |
| Xưởng vật liệu | `MaterialLab` | Bong bóng tự biến hình · Kéo thả |
| Bản đồ sao | `StarAtlas` | Nền toàn màn hình · Chòm sao |
| Dòng chảy thiên hà | `GalacticCurrent` | Nền toàn màn hình · Hạt né con trỏ |
| Áp phích rave | `RavePoster` | Áp phích tương tác · Nghệ sĩ |
| Máy tạo nhịp | `StepSequencer` | Trống điện tử · Lưới nhịp |
| Lịch diễn lễ hội | `FestivalTimetable` | Lịch diễn · Sân khấu |
| Bàn điều khiển laser | `LaserConsole` | Sân khấu 3D · Ánh sáng |
| Bàn đo tín hiệu | `TelemetryConsole` | Chỉ số · Lọc theo thời gian |
| Xưởng API | `ApiWorkbench` | Tài liệu · Phản hồi mẫu |
| Bảng lệnh | `CommandWorkspace` | Tìm lệnh · Điều hướng bàn phím |
| Bản đồ hạ tầng | `NetworkAtlas` | Tô-pô · Chi tiết nút |
| Trình đọc nghiên cứu | `ResearchReader` | Tóm tắt · Trích dẫn |
| Lộ trình học tập | `LearningRoadmap` | Tiến độ · Chọn học phần |
| Đài quan sát khí hậu | `ClimateObservatory` | Biểu đồ · Đổi chỉ số |
| Sổ tay thực địa | `FieldGuide` | Tìm kiếm · Phiếu mẫu |

</details>

## Dùng trong dự án React

**Lấy một mẫu:** Chọn phong cách và màu trong gallery, tải ZIP, giải nén rồi chạy `npm install` và `npm run dev`. File `App.tsx` trong ZIP dùng đúng cấu hình đã chọn.

**Dùng cả thư viện:** Tải tệp `viet-ui-blocks-0.4.0.tgz` từ gallery, đặt vào thư mục dự án React 18+ rồi cài:

```bash
npm install ./viet-ui-blocks-0.4.0.tgz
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

- **Tùy chỉnh.** `ThemeFrame` có 6 phong cách, 8 bảng màu và tùy chọn `motion={false}`. Font tiếng Việt được nhúng trong CSS, và animation tôn trọng cài đặt giảm chuyển động.
- **Nối dữ liệu.** Truyền dữ liệu và callback qua props. Ví dụ, `OrdersTable` nhận `orders` và `onStatusChange`. Ứng dụng của bạn kết nối API và xử lý xác thực, thanh toán, lưu dữ liệu.

## Dùng với AI

Mở một mẫu trong gallery, chọn **Dùng với AI** rồi sao chép prompt vào Codex, Claude Code hoặc Antigravity. Agent có thể tra đúng mẫu và bản phối qua VietBlock MCP hoặc dùng mã nguồn trong repo. [Thiết lập VietBlock MCP](docs/ai.md)

<details>
<summary>Xem ví dụ đưa Bản đồ hạ tầng vào dự án React</summary>

![Thử bản phối Glass màu Lam, sao chép prompt và chạy Bản đồ hạ tầng trong một dự án React riêng](docs/assets/network-atlas-ai-demo.gif)

[Mở demo Bản đồ hạ tầng](https://vietblock.vercel.app/?lang=vi&demo=network-atlas) · [Xem mã nguồn](src/blocks/network-atlas.tsx)

</details>

## Phát triển

- [`src/blocks/`](src/blocks/) — Component và kiểu props.
- [`src/catalog.tsx`](src/catalog.tsx) — Gallery, xem thử và tải mã nguồn.
- [`tests/`](tests/) — Kiểm tra logic, bản phối và các ZIP chạy độc lập.

```bash
npm run build
npm run typecheck
npm test
```

Mã nguồn theo [MIT](LICENSE). Font nhúng theo [SIL Open Font License](src/assets/fonts/).
