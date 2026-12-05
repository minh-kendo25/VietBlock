<p align="center">
  <img src="docs/assets/vietblock-ribbon.png" width="960" alt="Dải lụa 3D tím, hồng và xanh từ gallery VietBlock">
</p>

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

<p align="center"><strong>48 block</strong> · <strong>96 mẫu phối sẵn</strong> · React &amp; TypeScript · MIT</p>

---

## Từ gallery vào dự án React với AI

[![Bản đồ hạ tầng 3D đổi bản phối, sao chép prompt và chạy trong một dự án React riêng](docs/assets/network-atlas-ai-demo.gif)](docs/assets/network-atlas-ai-demo.gif)

1. Mở **Bản đồ hạ tầng** và thử xoay sa bàn. Chọn **Glass** và màu **Lam**.
2. Mở **Dùng với AI**, bấm **Sao chép prompt** và dán vào Codex, Claude Code hoặc Antigravity trong dự án React đích.
3. Agent tra đúng bản phối qua VietBlock MCP hoặc dùng mã nguồn trong repo. Hình động minh họa luồng lấy bản phối qua MCP, rồi cài và chạy mẫu trong một dự án React riêng.

[Thiết lập VietBlock MCP](docs/ai.md) · [Mã nguồn Bản đồ hạ tầng](src/blocks/network-atlas.tsx)

## Giao diện và demo

Bấm vào ảnh để xem rõ hơn. Các mẫu tương tác dùng dữ liệu minh họa và chạy ngay trong trình duyệt.

### Trang chủ · Giao diện sáng

[![Trang chủ VietBlock ở chế độ sáng với dải lụa 3D màu tím](docs/assets/screenshots/homepage.jpg)](docs/assets/screenshots/homepage.jpg)

Đổi giữa dải lụa, quỹ đạo và tinh thể 3D.

### Bộ sưu tập · Giao diện tối

[![Gallery tối với thanh lọc bên trái và lưới 48 mẫu React](docs/assets/screenshots/gallery-dark.jpg)](docs/assets/screenshots/gallery-dark.jpg)

Tìm mẫu bằng tiếng Việt hoặc tiếng Anh, lọc theo danh mục, phong cách và màu.

### Quản lý đơn hàng · Tối giản

[![Bảng đơn hàng với ô tìm kiếm, bộ lọc trạng thái và phân trang](docs/assets/screenshots/orders.jpg)](docs/assets/screenshots/orders.jpg)

Tìm theo mã đơn hoặc tên khách, lọc trạng thái và chuyển trang. [Mã nguồn](src/blocks/orders-table.tsx)

### Tổng quan số liệu · Midnight

[![Dashboard Midnight với ba chỉ số, bộ chọn thời gian và biểu đồ cột](docs/assets/screenshots/analytics.jpg)](docs/assets/screenshots/analytics.jpg)

Đổi khoảng thời gian để cập nhật chỉ số và biểu đồ. [Mã nguồn](src/blocks/analytics-overview.tsx)

## Chạy thử

Mở [gallery trực tuyến](https://vietblock.vercel.app/?lang=vi) hoặc chạy trên máy với **Node.js 22.12+**:

```bash
git clone https://github.com/minh-kendo25/VietBlock.git
cd VietBlock
npm ci
npm run dev
```

Mở [127.0.0.1:5186](http://127.0.0.1:5186). Chọn một mẫu để thử tương tác và đổi phong cách, rồi nhấn **Lấy code** hoặc **Tải mẫu ZIP**. Gallery có giao diện sáng/tối, VI/EN và tìm kiếm bằng cả hai tiếng.

## Bộ sưu tập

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
<summary>Xem cả 48 block</summary>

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
