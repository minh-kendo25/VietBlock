<p align="center">
  <img src="src/assets/vietblock-icon.png" width="68" height="68" alt="">
</p>

<h1 align="center">VietBlock</h1>

<p align="center">
  <strong>Thư viện giao diện React cho sản phẩm Việt.</strong><br>
  Xem mẫu chạy thật, phối lại theo gu của bạn rồi lấy code về dùng.
</p>

<p align="center">
  <a href="https://vietblock.io.vn/?lang=vi"><img src="docs/assets/open-website-vi.svg" width="142" height="34" alt="Mở website VietBlock"></a>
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

<p align="center"><strong>483 block</strong> · <strong>1449 mẫu phối sẵn</strong> · React &amp; TypeScript · MIT</p>

---

## Trang mẫu

[Chọn một trong 154 trang](https://vietblock.io.vn/pages/) để thử một luồng hoàn chỉnh. Bạn có thể [chọn cỡ áo và đặt đơn tại Nếp](https://vietblock.io.vn/pages/nep/), [lưu lịch diễn ở Signal Field](https://vietblock.io.vn/pages/signal/) hoặc [chọn điểm đến và hẹn tư vấn với Lên Mây](https://vietblock.io.vn/pages/may/).

Chọn một mảnh nổi cạnh trang mẫu để lưu, sao chép prompt hoặc tải mã riêng. Nhấn **Chỉnh sửa trang này** để mở [bàn ghép](https://vietblock.io.vn/pages/signal/?edit=1&lang=vi). Kéo mảnh vào ô trống hoặc chạm lần lượt vào mảnh và ô. Block ngắn chiếm một ô, block dài chiếm cả hàng.

Bật **Sửa chữ** một lần rồi chạm vào tiêu đề, đoạn văn, nhãn menu hay chữ trên nút để gõ trực tiếp. Kiểu chữ của mẫu được giữ nguyên. Nhấn **Enter** để lưu đoạn, **Esc** để hủy hoặc **Tab** để chuyển tiếp. Muốn sửa trang thứ hai của một bộ thẻ, bật **Tương tác**, lật thẻ rồi bật lại **Sửa chữ**. Nhấn **Xong** để về bàn ghép.

Bản nháp chữ lưu trong trình duyệt trên máy này. Để gửi cả nội dung đã sửa cho người khác, hãy xuất HTML hoặc mã React.

Bấm **Xem thử** để dùng trang vừa ghép. Chia sẻ đường dẫn để mở lại bố cục hoặc chọn **Xuất** để tải dự án React, HTML, PNG, JPG, JSON hay prompt TXT. **Gói cho AI** gồm mã React, ảnh tham chiếu, bố cục và prompt. Đơn hàng, lịch hẹn và biểu mẫu chỉ dùng dữ liệu minh họa.

## Giao diện và demo

Bấm vào ảnh để mở bản tương tác trên VietBlock.

### Trang chủ

[![Trang chủ VietBlock với logo chim Lạc mới và dải lụa tím 3D](docs/assets/screenshots/homepage.jpg)](https://vietblock.io.vn/?lang=vi)

### Bộ sưu tập · Giao diện tối

[![Thẻ mẫu VietBlock và bộ lọc của bộ sưu tập ở giao diện tối](docs/assets/screenshots/gallery-dark.jpg)](https://vietblock.io.vn/?lang=vi#blocks)

Tìm bằng tiếng Việt hoặc tiếng Anh, rồi lọc theo danh mục, phong cách và màu.

### Trống đồng nét viền · 2D

<a href="https://vietblock.io.vn/?lang=vi&amp;demo=dong-son-orbit">
  <picture>
    <source media="(prefers-reduced-motion: reduce)" srcset="docs/assets/screenshots/dong-son-2d.jpg">
    <img src="docs/assets/screenshots/dong-son-orbit-vi.webp" alt="Chim Lạc bay quanh mặt trống Đông Sơn trong khi hạt sáng tản ra rồi tụ lại theo nét khắc">
  </picture>
</a>

Hạt sáng tản ra rồi tụ lại theo nét khắc, trong khi chim Lạc bay quanh tâm trống.

### Trống đồng Đông Sơn · 3D

[![Âm vang Đông Sơn, với chữ bên trái và nửa mặt trống đồng chạm nổi bên phải](docs/assets/screenshots/dong-son-3d.jpg)](https://vietblock.io.vn/?lang=vi&demo=dong-son-drum)

Mặt trống hướng chính diện. Chọn **Mặt trời**, **Chim Lạc** hoặc **Vành khắc** để làm nổi từng họa tiết.

## Chạy thử

Mở [gallery trực tuyến](https://vietblock.io.vn/?lang=vi) hoặc chạy trên máy với **Node.js 22.12+**:

```bash
git clone https://github.com/minh-kendo25/VietBlock.git
cd VietBlock
npm ci
npm run dev
```

Mở [127.0.0.1:5186](http://127.0.0.1:5186). Chọn một mẫu để thử tương tác và đổi phong cách, rồi nhấn **Lấy code** hoặc **Tải mẫu ZIP**. Gallery có giao diện sáng/tối, VI/EN và tìm kiếm bằng cả hai tiếng.

### Cài riêng bất kỳ mẫu nào bằng một lệnh

Demo Tiệm Mộc có [trang quản lý đơn hàng](https://vietblock.io.vn/demo/orders-install/) và [luồng mua hàng](https://vietblock.io.vn/demo/commerce/) đi từ giỏ hàng qua form đặt hàng đến theo dõi giao hàng. Cả hai dùng dữ liệu minh họa.

Toàn bộ **483 mẫu** có nút **Cài vào dự án** trên thẻ. Sao chép lệnh của mẫu bạn muốn và chạy từ thư mục dự án React với Node.js 22.12 trở lên. Ví dụ dưới đây cài máy ảnh phim 3D.

```bash
npx --yes --package https://vietblock.io.vn/downloads/vietblock-0.3.0-pilot.tgz vietblock add aperture-camera
```

Import component và `styles.css` từ `src/vietblock/<tên-mẫu>` hoặc `vietblock/<tên-mẫu>` nếu dự án không có `src`. Giữ các file dựng cảnh và ảnh đi kèm trong thư mục đó. Thêm `--with-fonts` và import `fonts.css` sau `styles.css` để dùng font Việt đi kèm. Cài lại giữ các tệp bạn đã chỉnh. Dùng **Tải mẫu ZIP** để lấy đúng bản phối đang xem cùng một dự án ví dụ chạy độc lập.

## Bộ sưu tập

- **Mẫu mới** — [Máy ảnh phim 3D](https://vietblock.io.vn/?lang=vi&demo=aperture-camera), [Sân khấu chữ động](https://vietblock.io.vn/?lang=vi&demo=type-stage) và [Portfolio Bento](https://vietblock.io.vn/?lang=vi&demo=bento-portfolio).

- **Giáng sinh** — [Cây thông Noel](https://vietblock.io.vn/?lang=vi&demo=christmas-tree) với dây đèn đổi màu và [Người tuyết và đèn lồng](https://vietblock.io.vn/?lang=vi&demo=snowman-lantern) với tuyết rơi.

- **Bản sắc Việt** — [Trống đồng 3D](https://vietblock.io.vn/?demo=dong-son-drum), [Trống đồng 2D tụ hạt](https://vietblock.io.vn/?demo=dong-son-orbit), [Xưởng tre](https://vietblock.io.vn/?demo=bamboo-atelier) và [Sông nước miền Tây](https://vietblock.io.vn/?demo=river-postcard). Đồ họa trống lấy cảm hứng từ [trống Ngọc Lũ](https://baotanglichsuquocgia.vn/vi/Articles/1001/73637/bao-vat-quoc-gia-trong-ngoc-lu.html).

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
<summary>Xem cả 483 block</summary>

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
| Mèo phán | `MemeCaption` | Mèo 3D · Sửa lời thoại |
| Phòng isometric | `IsometricDesk` | Không gian 3D · Đổi ánh sáng |
| Đài đĩa than | `VinylDeck` | Đĩa xoay · Chọn bản thu |
| Vé hologram | `PrismPass` | Phản quang · Lật vé 3D |
| Bưu thiếp địa hình | `TerrainPostcards` | Giấy cắt lớp · Đổi điểm đến |
| Xưởng vật liệu | `MaterialLab` | Bong bóng tự biến hình · Kéo thả |
| Bản đồ sao | `StarAtlas` | Nền toàn màn hình · Chòm sao |
| Dòng chảy thiên hà | `GalacticCurrent` | Nền toàn màn hình · Hạt né con trỏ |
| Máy ảnh phim 3D | `ApertureCamera` | 3D · Xoay máy · Chỉnh ống kính |
| Sân khấu chữ động | `TypeStage` | Typography · Nhập chữ · Ba bố cục |
| Portfolio Bento | `BentoPortfolio` | Portfolio · Lưới Bento · Chọn dự án |
| Cây thông Noel | `ChristmasTree` | Dây đèn đổi màu · Tuyết rơi |
| Người tuyết và đèn lồng | `SnowmanLantern` | Đèn lồng tương tác · Tuyết rơi |
| Trống đồng Đông Sơn 3D | `DongSonDrum` | 3D · Đồng chạm nổi · Toàn màn hình |
| Trống đồng nét viền | `DongSonOrbit` | 2D · Hạt sáng · Toàn màn hình |
| Xưởng tre | `BambooAtelier` | 2D · Tre đung đưa · Nan đan |
| Sông nước miền Tây | `RiverPostcard` | 3D · Ghe gỗ · Bờ dừa nước |
| Áp phích rave | `RavePoster` | Áp phích tương tác · Nghệ sĩ |
| Máy tạo nhịp | `StepSequencer` | Trống điện tử · Lưới nhịp |
| Lịch diễn lễ hội | `FestivalTimetable` | Lịch diễn · Sân khấu |
| Bàn điều khiển laser | `LaserConsole` | Sân khấu 3D · Ánh sáng |
| Bàn đo tín hiệu | `TelemetryConsole` | Chỉ số · Lọc theo thời gian |
| Xưởng API | `ApiWorkbench` | Tài liệu · Phản hồi mẫu |
| Bảng lệnh | `CommandWorkspace` | Tìm lệnh · Điều hướng bàn phím |
| Bản đồ hạ tầng | `NetworkAtlas` | Sa bàn 3D · Xoay và chọn nút |
| Trình đọc nghiên cứu | `ResearchReader` | Tóm tắt · Trích dẫn |
| Lộ trình học tập | `LearningRoadmap` | Tiến độ · Chọn học phần |
| Đài quan sát khí hậu | `ClimateObservatory` | Biểu đồ · Nắng, mưa và sương |
| Sổ tay thực địa | `FieldGuide` | Tìm kiếm · Phiếu mẫu |
| Sông hoa đăng | `LanternRiver` | Viết lời ước · Thả đèn |
| Xưởng chồng màu | `PrintLayers` | Chồng mực · Đổi góc |
| Đồ thị thủy triều | `TideChart` | Sóng · Trục giờ |
| Cân pha cà phê | `BrewDial` | Khối lượng · Tỉ lệ |
| Tính nhịp chạy | `RacePace` | Cự ly · Chia chặng |
| Máy tạo sóng | `WaveTuner` | Tần số · Nghe thử |
| Sơ đồ chỗ ngồi | `SeatMap` | Chọn ghế · Tổng tiền |
| Số đeo vận động viên | `RaceBib` | Tên · Số đeo · Lật thẻ |
| Phim đang chiếu | `CinemaBill` | Lật áp phích |
| Rạp và suất chiếu | `CinemaTimes` | Xem sơ đồ rạp, chọn ngày và giờ chiếu |
| Chọn ghế rạp | `CinemaHall` | Chọn nhiều chỗ và tính tiền |
| Bắp và nước | `SnackBox` | Tăng giảm số lượng |
| Lịch liên hoan phim | `FestivalScreening` | Lên lịch cá nhân |
| Vé xem liên hoan | `FestivalPasses` | So giá và chọn gói |
| Giải phim ngắn | `ShortFilmBallot` | Bình chọn thử và xem tỷ lệ |
| Ghi chú đạo diễn | `DirectorNotes` | Chuyển trích đoạn |
| Sơ đồ rạp ngoài trời | `RooftopZones` | Chọn điểm trên sơ đồ |
| Đặt vé nhóm | `RooftopTickets` | Tính chi phí theo số lượng |
| In tên lên vé | `TicketLettering` | Viết và xem trước |
| Túi đồ đi xem phim | `ScreeningKit` | Đánh dấu tiến độ |
| Tiêu điểm hôm nay | `DailyFeature` | Duyệt tiêu điểm |
| Cỡ chữ bài báo | `ReaderFont` | Chỉnh cỡ chữ |
| Danh sách đọc sau | `ReadingShelf` | Lưu trong phiên xem |
| Kho số báo | `PressArchive` | Tìm không dấu |
| Dòng tin trong ngày | `NewsWire` | Mở từng mốc |
| Tin theo địa bàn | `DistrictReport` | Chọn điểm trên sơ đồ |
| Ưu tiên đô thị | `CityPoll` | Bình chọn thử và xem tỷ lệ |
| Chủ đề nhận tin | `NewsAlerts` | Bật tắt từng kênh |
| Bìa chuyên đề | `MagazineCover` | Lật áp phích |
| Trích đoạn ký sự | `IslandStories` | Chuyển trích đoạn |
| Đặt báo theo kỳ | `PrintMembership` | Tính chi phí theo số lượng |
| Thư gửi tòa soạn | `EditorialInbox` | Viết và xem lại bản nháp |
| Dự toán máy chủ | `CloudCost` | Tính chi phí theo số lượng |
| Độ trễ theo vùng | `RegionPing` | Sắp theo giá trị |
| Theo dõi CPU | `CpuScope` | Đổi chuỗi và dò số liệu |
| Kiểm tra trước phát hành | `HostGates` | Đánh dấu tiến độ |
| Nhật ký phiên bản | `ReleaseStream` | Mở từng mốc |
| Tra cứu lệnh | `CliReference` | Tìm không dấu |
| Xếp ưu tiên lỗi | `IssuePriority` | Di chuyển lên xuống |
| Quy trình triển khai | `DeployTrack` | Tiến lùi từng bước |
| Máy hiện sóng | `WaveScope` | Điều chỉnh tần số |
| Công tắc thiết bị | `DeviceSwitches` | Bật tắt từng kênh |
| Nhật ký cảm biến | `SensorRecords` | Lọc dòng nhật ký |
| Đơn vị tần số | `SignalQuiz` | Kiểm tra đáp án |
| Biển chữ quảng cáo | `BillboardHeadline` | Viết và xem trước |
| Màu chiến dịch | `CampaignTone` | Thử màu và xem mã |
| Tỷ lệ biển quảng cáo | `MediaFormat` | Thử khung hiển thị |
| Lịch chạy quảng cáo | `CampaignPlan` | Lên lịch cá nhân |
| Tỷ trọng kênh | `ChannelShare` | Khám phá tỷ trọng |
| Chi phí mỗi nghìn lượt | `CpmBudget` | Tính chi phí theo số lượng |
| Chọn thông điệp | `CreativeVote` | Bình chọn thử và xem tỷ lệ |
| Hiển thị theo kênh | `AdDelivery` | So sánh và đổi đơn vị |
| Bản đồ gian hàng | `ActivationBooth` | Chọn điểm trên sơ đồ |
| Giờ trải nghiệm | `PromoSlots` | Chọn khung còn trống |
| Thẻ khách mời | `GuestBadge` | Viết và xem trước |
| Quà quan tâm | `PrizeWallet` | Lưu trong phiên xem |
| Màu tai nghe | `HeadphoneFinish` | Thử màu và xem mã |
| So sánh thời lượng pin | `HeadphoneSpec` | Đặt hai thông số cạnh nhau |
| Bộ chỉnh âm | `Equalizer` | Trộn ba kênh |
| Phụ kiện âm thanh | `AudioExtras` | Tăng giảm số lượng |
| Góc nhìn ống kính | `FocalPreview` | Phóng chi tiết |
| Khung ảnh | `PhotoFrame` | Thử khung hiển thị |
| Bộ ống kính | `LensShelf` | Lưu trong phiên xem |
| Túi máy ảnh | `CameraBag` | Đánh dấu tiến độ |
| Bề mặt gỗ | `WoodGrain` | Thử màu và xem mã |
| Kích thước mặt bàn | `DeskWidth` | Đặt mốc trên thước |
| Tiện ích bàn | `DeskOptions` | Bật tắt từng kênh |
| Giờ giao nội thất | `DeliveryWindow` | Chọn khung còn trống |
| Kính soi thực vật | `LeafMicroscope` | Phóng chi tiết |
| Tủ tiêu bản | `SlideIndex` | Tìm không dấu |
| Lớp ảnh thực vật | `LeafLayers` | Bật tắt từng kênh |
| Ghi chú tiêu bản | `SampleNotes` | Viết và xem lại bản nháp |
| Lát cắt địa tầng | `RockStrata` | Xem từng tầng |
| Độ cứng khoáng vật | `MineralHardness` | Đặt hai thông số cạnh nhau |
| Điểm lấy mẫu | `SurveyStops` | Chọn điểm trên sơ đồ |
| Thẻ địa chất | `GeologyCards` | Lật thẻ xem đáp án |
| Tìm công trình | `PaperSearch` | Tìm không dấu |
| Trích dẫn nhanh | `CitationCard` | Đổi định dạng nguồn |
| Tiến độ bản thảo | `ManuscriptFlow` | Tiến lùi từng bước |
| Thứ tự phản biện | `ReviewPriority` | Di chuyển lên xuống |
| Giỏ rau củ | `ProduceBag` | Tăng giảm số lượng |
| Giá bơ theo quầy | `MarketPrice` | Sắp theo giá trị |
| Giờ lấy hàng | `PickupClock` | Chọn khung còn trống |
| Hóa đơn đi chợ | `MarketReceipt` | Áp dụng chiết khấu |
| Kệ sách nổi bật | `BookWindow` | Lật áp phích |
| Đọc thử sách | `BookSample` | Chỉnh cỡ chữ |
| Trang đang đọc | `PageMarker` | Đặt mốc trên thước |
| Gói thuê sách | `LibraryRental` | So giá và chọn gói |
| Xếp giá giày | `SneakerSort` | Sắp theo giá trị |
| Màu giày | `ShoeDye` | Thử màu và xem mã |
| Chọn cỡ EU | `ShoeSize` | Chọn khung còn trống |
| Hành trình kiện hàng | `ParcelProgress` | Tiến lùi từng bước |
| Doanh thu theo ngày | `SalesSpark` | Đổi chuỗi và dò số liệu |
| Cơ cấu doanh thu | `SalesMix` | Khám phá tỷ trọng |
| Xếp hạng sản phẩm | `SalesLeaders` | So sánh và đổi đơn vị |
| Mức đạt chỉ tiêu | `SalesTarget` | Đọc chỉ số |
| Giờ truy cập | `VisitGrid` | Dò từng ô dữ liệu |
| Lượt giới thiệu | `ReferrerList` | Sắp theo giá trị |
| Phễu chuyển đổi | `ConversionPath` | Xem từng tầng |
| Nhật ký phiên | `SessionLog` | Lọc dòng nhật ký |
| Công suất nhóm | `WorkCapacity` | Đọc chỉ số |
| Phân bổ giờ | `WorkloadMix` | Trộn ba kênh |
| Ưu tiên công việc | `TaskRank` | Di chuyển lên xuống |
| Nhịp sprint | `SprintHistory` | Dò từng ô dữ liệu |
| Dự báo thành phố | `LocalForecast` | Đổi thành phố và đơn vị |
| Đường đi mặt trời | `HourlySun` | Kéo giờ mô phỏng |
| Độ ẩm tương đối | `HumidityBars` | So sánh và đổi đơn vị |
| Theo dõi thời tiết | `RainWatch` | Bật tắt từng kênh |
| Trạm khí tượng | `CoastStation` | Chọn điểm trên sơ đồ |
| Hướng gió | `WindVane` | Chọn phương vị |
| Mô phỏng sóng | `SwellLab` | Điều chỉnh tần số |
| Mốc thủy triều | `TideWindow` | Mở từng mốc |
| Lịch mưa | `RainDays` | Dò từng ô dữ liệu |
| Lượng mưa theo vùng | `RainVolume` | Đặt hai thông số cạnh nhau |
| Mực nước hồ | `ReservoirLevel` | Đọc chỉ số |
| Bản ghi trạm | `StationEvents` | Lọc dòng nhật ký |
| Vòng quay hành tinh | `PlanetOrbit` | Xem chu kỳ và vị trí |
| Đường kính hành tinh | `PlanetScale` | Đặt hai thông số cạnh nhau |
| Thẻ hành tinh | `PlanetFacts` | Lật thẻ xem đáp án |
| Hành tinh gần Mặt Trời nhất | `OrbitQuestion` | Kiểm tra đáp án |
| Hồ sơ nhiệm vụ | `MissionCard` | Lật áp phích |
| Liên lạc vô tuyến | `RadioLink` | Điều chỉnh tần số |
| Nhật ký chuyến bay | `FlightEvents` | Lọc dòng nhật ký |
| Đếm ngược phóng | `LaunchClock` | Bắt đầu và tạm dừng |
| Chu kỳ mặt trăng | `LunarCycle` | Thay đổi độ sáng |
| Góc ngắm bầu trời | `SkyBearing` | Chọn phương vị |
| Sổ ngắm sao | `StargazingLog` | Viết và xem lại bản nháp |
| Bộ dụng cụ thiên văn | `NightEquipment` | Đánh dấu tiến độ |
| Ga dọc tuyến | `RailRoute` | Mở từng mốc |
| Sơ đồ toa tàu | `RailCar` | Chọn nhiều chỗ và tính tiền |
| Giá vé tàu | `RailFare` | Tính chi phí theo số lượng |
| Thẻ hành lý | `RailPass` | Viết và xem trước |
| Hạng phòng | `RoomPlans` | So giá và chọn gói |
| Dịch vụ lưu trú | `ResortServices` | Bật tắt từng kênh |
| Lịch nghỉ dưỡng | `ResortDay` | Lên lịch cá nhân |
| Lời nhắn lễ tân | `ResortInbox` | Viết và xem lại bản nháp |
| Địa hình cung đường | `TrailProfile` | Đổi chuỗi và dò số liệu |
| Tra cứu điểm nghỉ | `TrailGuide` | Tìm không dấu |
| Đồ đi bộ | `TrailLoad` | Đánh dấu tiến độ |
| Khoảng cách tuyến | `TrailDistance` | Đặt mốc trên thước |
| Thực đơn bếp Việt | `StreetMenu` | Tăng giảm số lượng |
| Gia vị | `SauceMix` | Trộn ba kênh |
| Phiếu tính tiền | `KitchenTicket` | Áp dụng chiết khấu |
| Món mới tuần sau | `DishPoll` | Bình chọn thử và xem tỷ lệ |
| Chuyện lá trà | `TeaStories` | Duyệt tiêu điểm |
| Đồng hồ ủ trà | `TeaTimer` | Bắt đầu và tạm dừng |
| Trà yêu thích | `TeaShelf` | Lưu trong phiên xem |
| Lời người làm trà | `TeaNotes` | Chuyển trích đoạn |
| Hộp bánh | `CakeBundle` | So giá và chọn gói |
| Chữ trên bánh | `IcingText` | Viết và xem trước |
| Khung giờ nhận bánh | `BakerySlots` | Chọn khung còn trống |
| Tiến độ làm bánh | `CakeSteps` | Tiến lùi từng bước |
| Tần số · Thủy Âm | `LabThuyAmScene` | Điều chỉnh tần số |
| Dải âm · Thủy Âm | `LabThuyAmBand` | Thử dải âm |
| Nhật ký lặn · Thủy Âm | `LabThuyAmLog` | Thử nhật ký lặn |
| Phát quang · Trôi | `LabSuaBienScene` | Điều chỉnh phát quang |
| Suất tham quan · Trôi | `LabSuaBienSlots` | Thử suất tham quan |
| Vé thủy cung · Trôi | `LabSuaBienCart` | Thử vé thủy cung |
| Mật độ · Rạn Sống | `LabRanSongScene` | Điều chỉnh mật độ |
| Sinh cảnh · Rạn Sống | `LabRanSongLayers` | Thử sinh cảnh |
| Ươm san hô · Rạn Sống | `LabRanSongGoal` | Thử ươm san hô |
| Góc tới · Phổ Sắc | `LabLangKinhScene` | Điều chỉnh góc tới |
| Đèn màu · Phổ Sắc | `LabLangKinhRgb` | Thử đèn màu |
| Kính lọc · Phổ Sắc | `LabLangKinhDye` | Thử kính lọc |
| Độ phóng đại · Trong Veo | `LabMatKinhScene` | Điều chỉnh độ phóng đại |
| Độ dày tròng · Trong Veo | `LabMatKinhCompare` | Thử độ dày tròng |
| Gọng kính · Trong Veo | `LabMatKinhExtras` | Thử gọng kính |
| Mặt gương · Vạn Hoa | `LabVanHoaScene` | Điều chỉnh mặt gương |
| Thứ tự lớp · Vạn Hoa | `LabVanHoaStack` | Thử thứ tự lớp |
| Thẻ tác phẩm · Vạn Hoa | `LabVanHoaNote` | Thử thẻ tác phẩm |
| Góc nắng · Nhà Trong | `LabNhaKinhScene` | Điều chỉnh góc nắng |
| Mặt bằng · Nhà Trong | `LabNhaKinhPlan` | Thử mặt bằng |
| Diện tích sàn · Nhà Trong | `LabNhaKinhArea` | Thử diện tích sàn |
| Độ mở mái · Nếp Gấp | `LabDuongNetScene` | Điều chỉnh độ mở mái |
| Chiều rộng mái · Nếp Gấp | `LabDuongNetBand` | Thử chiều rộng mái |
| Sổ công trình · Nếp Gấp | `LabDuongNetLog` | Thử sổ công trình |
| Giờ trong ngày · Căn Hộ 07 | `LabCanHoScene` | Điều chỉnh giờ trong ngày |
| Diện tích · Căn Hộ 07 | `LabCanHoRange` | Thử diện tích |
| Lịch xem nhà · Căn Hộ 07 | `LabCanHoSlots` | Thử lịch xem nhà |
| Độ ngân · Pha Lê | `LabPhaLeScene` | Điều chỉnh độ ngân |
| Phím thủy tinh · Pha Lê | `LabPhaLeKeys` | Thử phím thủy tinh |
| Nhịp trống · Pha Lê | `LabPhaLeBeat` | Thử nhịp trống |
| Biên độ · Tần Sâu | `LabTanSauScene` | Điều chỉnh biên độ |
| Bàn trộn · Tần Sâu | `LabTanSauCross` | Thử bàn trộn |
| Phòng nghe · Tần Sâu | `LabTanSauMix` | Thử phòng nghe |
| Vị trí · Băng Từ | `LabBangTuScene` | Điều chỉnh vị trí |
| Vùng lặp · Băng Từ | `LabBangTuLoop` | Thử vùng lặp |
| Hàng đợi · Băng Từ | `LabBangTuStack` | Thử hàng đợi |
| Chu kỳ · Tĩnh | `LabThienScene` | Điều chỉnh chu kỳ |
| Cảnh âm · Tĩnh | `LabThienMix` | Thử cảnh âm |
| Một ngày · Tĩnh | `LabThienJournal` | Thử một ngày |
| Độ tối · Đêm Êm | `LabDemEmScene` | Điều chỉnh độ tối |
| Khoảng nghỉ · Đêm Êm | `LabDemEmSleep` | Thử khoảng nghỉ |
| Nghi thức tối · Đêm Êm | `LabDemEmCheck` | Thử nghi thức tối |
| Hơi nước · Suối Ấm | `LabSuoiAmScene` | Điều chỉnh hơi nước |
| Gói thư giãn · Suối Ấm | `LabSuoiAmCart` | Thử gói thư giãn |
| Giờ đón khách · Suối Ấm | `LabSuoiAmSlots` | Thử giờ đón khách |
| Mực tiết kiệm · Đầy Dần | `LabDayDanScene` | Điều chỉnh mực tiết kiệm |
| Quỹ đi xa · Đầy Dần | `LabDayDanGoal` | Thử quỹ đi xa |
| Ngân sách · Đầy Dần | `LabDayDanSplit` | Thử ngân sách |
| Tỷ lệ chi · Dòng Tiền | `LabDongTienScene` | Điều chỉnh tỷ lệ chi |
| Sổ tháng · Dòng Tiền | `LabDongTienBalance` | Thử sổ tháng |
| Nhóm chi · Dòng Tiền | `LabDongTienBars` | Thử nhóm chi |
| Phản chiếu · Ví Mây | `LabViSoScene` | Điều chỉnh phản chiếu |
| Quyền thẻ · Ví Mây | `LabViSoSwitch` | Thử quyền thẻ |
| Chia hóa đơn · Ví Mây | `LabViSoDivide` | Thử chia hóa đơn |
| Độ rủ · Lụa Bay | `LabLuaBayScene` | Điều chỉnh độ rủ |
| Màu sợi · Lụa Bay | `LabLuaBayDye` | Thử màu sợi |
| Cuộn lụa · Lụa Bay | `LabLuaBayQty` | Thử cuộn lụa |
| Độ mở · Túi Gấp | `LabTuiGapScene` | Điều chỉnh độ mở |
| Sức chứa · Túi Gấp | `LabTuiGapPack` | Thử sức chứa |
| Tùy biến túi · Túi Gấp | `LabTuiGapExtras` | Thử tùy biến túi |
| Vệt đèn · Sàn Diễn | `LabSanDienScene` | Điều chỉnh vệt đèn |
| Lịch diễn · Sàn Diễn | `LabSanDienAgenda` | Thử lịch diễn |
| Thiết kế yêu thích · Sàn Diễn | `LabSanDienVote` | Thử thiết kế yêu thích |
| Góc nắng · Thu Nắng | `LabThuNangScene` | Điều chỉnh góc nắng |
| Điện mặt trời · Thu Nắng | `LabThuNangPower` | Thử điện mặt trời |
| Hiệu suất · Thu Nắng | `LabThuNangBars` | Thử hiệu suất |
| Dung lượng · Nạp | `LabNapScene` | Điều chỉnh dung lượng |
| Thời gian nạp · Nạp | `LabNapSpeed` | Thử thời gian nạp |
| Công suất trụ · Nạp | `LabNapCompare` | Thử công suất trụ |
| Vận tốc · Đón Gió | `LabDonGioScene` | Điều chỉnh vận tốc |
| Cụm tua bin · Đón Gió | `LabDonGioMap` | Thử cụm tua bin |
| Kiểm tra trạm · Đón Gió | `LabDonGioCheck` | Thử kiểm tra trạm |
| Độ ẩm · Vườn Kín | `LabNhaLaScene` | Điều chỉnh độ ẩm |
| Chậu cây · Vườn Kín | `LabNhaLaLayers` | Thử chậu cây |
| Nhà ươm · Vườn Kín | `LabNhaLaSwitch` | Thử nhà ươm |
| Ngày ươm · Ươm Mầm | `LabUomMamScene` | Điều chỉnh ngày ươm |
| Tiến độ vườn · Ươm Mầm | `LabUomMamSteps` | Thử tiến độ vườn |
| Sổ gieo · Ươm Mầm | `LabUomMamLog` | Thử sổ gieo |
| Độ nở · Một Bó | `LabBoHoaScene` | Điều chỉnh độ nở |
| Chọn cành · Một Bó | `LabBoHoaCart` | Thử chọn cành |
| Thiệp hoa · Một Bó | `LabBoHoaNote` | Thử thiệp hoa |
| Tốc độ · Lướt | `LabXeDienScene` | Điều chỉnh tốc độ |
| Sơn xe · Lướt | `LabXeDienDye` | Thử sơn xe |
| Tầm chạy · Lướt | `LabXeDienDistance` | Thử tầm chạy |
| Nhịp đạp · Đạp Phố | `LabXeDapScene` | Điều chỉnh nhịp đạp |
| Trạm xe · Đạp Phố | `LabXeDapMap` | Thử trạm xe |
| Thuê xe · Đạp Phố | `LabXeDapQty` | Thử thuê xe |
| Hành trình · Tuyến Xanh | `LabMetroScene` | Điều chỉnh hành trình |
| Ga kế tiếp · Tuyến Xanh | `LabMetroRoute` | Thử ga kế tiếp |
| Vé lượt · Tuyến Xanh | `LabMetroQty` | Thử vé lượt |
| Độ chảy · Men Chảy | `LabMenMauScene` | Điều chỉnh độ chảy |
| Men thử · Men Chảy | `LabMenMauRgb` | Thử men thử |
| Sổ lò nung · Men Chảy | `LabMenMauLog` | Thử sổ lò nung |
| Độ mở rèm · Phòng Ảnh | `LabPhongAnhScene` | Điều chỉnh độ mở rèm |
| Đường xem ảnh · Phòng Ảnh | `LabPhongAnhRoute` | Thử đường xem ảnh |
| Giải khán giả · Phòng Ảnh | `LabPhongAnhVote` | Thử giải khán giả |
| Độ loang · Loang | `LabLoangScene` | Điều chỉnh độ loang |
| Khổ tranh · Loang | `LabLoangArea` | Thử khổ tranh |
| Mực in · Loang | `LabLoangDye` | Thử mực in |
| Tiến độ nét · Nét Chữ | `LabNetChuScene` | Điều chỉnh tiến độ nét |
| Thẻ Kanji · Nét Chữ | `LabNetChuMatch` | Thử thẻ kanji |
| Từ mới · Nét Chữ | `LabNetChuGoal` | Thử từ mới |
| Cao độ · Ngữ Điệu | `LabNguDieuScene` | Điều chỉnh cao độ |
| Trọng âm · Ngữ Điệu | `LabNguDieuStress` | Thử trọng âm |
| Đoạn luyện tập · Ngữ Điệu | `LabNguDieuLoop` | Thử đoạn luyện tập |
| Trang hồ sơ · Mở Lối | `LabDuHocScene` | Điều chỉnh trang hồ sơ |
| Hồ sơ nhập học · Mở Lối | `LabDuHocCheck` | Thử hồ sơ nhập học |
| Sinh hoạt phí · Mở Lối | `LabDuHocBalance` | Thử sinh hoạt phí |
| Độ bổng · Chạm Bóng | `LabChamBongScene` | Điều chỉnh độ bổng |
| Đội hình · Chạm Bóng | `LabChamBongFormation` | Thử đội hình |
| Bảng tỷ số · Chạm Bóng | `LabChamBongScore` | Thử bảng tỷ số |
| Sải chân · Bứt Tốc | `LabButTocScene` | Điều chỉnh sải chân |
| Thời gian chạy · Bứt Tốc | `LabButTocPace` | Thử thời gian chạy |
| Chia chặng · Bứt Tốc | `LabButTocBars` | Thử chia chặng |
| Tần số sóng · Làn Xanh | `LabLanXanhScene` | Điều chỉnh tần số sóng |
| Đếm lượt bơi · Làn Xanh | `LabLanXanhLaps` | Thử đếm lượt bơi |
| Làn còn trống · Làn Xanh | `LabLanXanhSlots` | Thử làn còn trống |
| Độ cao · Trên Mây | `LabTrenMayScene` | Điều chỉnh độ cao |
| Điểm dừng · Trên Mây | `LabTrenMayRoute` | Thử điểm dừng |
| Thẻ hành lý · Trên Mây | `LabTrenMayNote` | Thử thẻ hành lý |
| Độ căng · Dù Lượn | `LabDuLuonScene` | Điều chỉnh độ căng |
| Bãi cất cánh · Dù Lượn | `LabDuLuonMap` | Thử bãi cất cánh |
| Bay đôi · Dù Lượn | `LabDuLuonExtras` | Thử bay đôi |
| Thể tích · Rực Trời | `LabKhiCauScene` | Điều chỉnh thể tích |
| Thứ tự bay · Rực Trời | `LabKhiCauStack` | Thử thứ tự bay |
| Đài quan sát · Rực Trời | `LabKhiCauCart` | Thử đài quan sát |
| Độ sủi · Sủi | `LabSodaScene` | Điều chỉnh độ sủi |
| Pha vị · Sủi | `LabSodaMix` | Thử pha vị |
| Thêm vị · Sủi | `LabSodaExtras` | Thử thêm vị |
| Áp suất · Chiết Xuất | `LabEspressoScene` | Điều chỉnh áp suất |
| Tỷ lệ pha · Chiết Xuất | `LabEspressoRatio` | Thử tỷ lệ pha |
| Đồng hồ pha · Chiết Xuất | `LabEspressoTimer` | Thử đồng hồ pha |
| Độ chín · Nho Chín | `LabNhoScene` | Điều chỉnh độ chín |
| Vườn nho · Nho Chín | `LabNhoMap` | Thử vườn nho |
| Hương vị · Nho Chín | `LabNhoTags` | Thử hương vị |
| Góc khớp · Khớp Nối | `LabKhopScene` | Điều chỉnh góc khớp |
| Vị trí · Khớp Nối | `LabKhopJoystick` | Thử vị trí |
| Chuỗi lệnh · Khớp Nối | `LabKhopStack` | Thử chuỗi lệnh |
| Vạch quét · Mắt Máy | `LabMatMayScene` | Điều chỉnh vạch quét |
| Ngưỡng lọc · Mắt Máy | `LabMatMayThreshold` | Thử ngưỡng lọc |
| Phân loại · Mắt Máy | `LabMatMayTags` | Thử phân loại |
| Góc nghiêng · Cánh Quạt | `LabDroneScene` | Điều chỉnh góc nghiêng |
| Quãng bay · Cánh Quạt | `LabDroneDistance` | Thử quãng bay |
| Điểm khảo sát · Cánh Quạt | `LabDroneRoute` | Thử điểm khảo sát |
| Thời gian hiện ảnh · Buồng Tối | `LabBuongToiScene` | Điều chỉnh thời gian hiện ảnh |
| Ảnh âm bản · Buồng Tối | `LabBuongToiWipe` | Thử ảnh âm bản |
| Sổ cuộn phim · Buồng Tối | `LabBuongToiLog` | Thử sổ cuộn phim |
| Màn trập · Vệt Đêm | `LabVetDemScene` | Điều chỉnh màn trập |
| Cân bằng trắng · Vệt Đêm | `LabVetDemKelvin` | Thử cân bằng trắng |
| Cắt khung · Vệt Đêm | `LabVetDemCrop` | Thử cắt khung |
| Giờ vàng · Ngoại Cảnh | `LabNgoaiCanhScene` | Điều chỉnh giờ vàng |
| Lịch chụp · Ngoại Cảnh | `LabNgoaiCanhAgenda` | Thử lịch chụp |
| Balo máy ảnh · Ngoại Cảnh | `LabNgoaiCanhPack` | Thử balo máy ảnh |
| Cao độ · Đồng Mức | `LabDongMucScene` | Điều chỉnh cao độ |
| Chênh cao · Đồng Mức | `LabDongMucCompare` | Thử chênh cao |
| Trạm đo · Đồng Mức | `LabDongMucMap` | Thử trạm đo |
| Chiều dài · Sông Uốn | `LabSongUonScene` | Điều chỉnh chiều dài |
| Lưu vực · Sông Uốn | `LabSongUonSplit` | Thử lưu vực |
| Phù sa · Sông Uốn | `LabSongUonLayers` | Thử phù sa |
| Vùng sáng · Thạch Nhũ | `LabThachNhuScene` | Điều chỉnh vùng sáng |
| Nhận diện đá · Thạch Nhũ | `LabThachNhuMatch` | Thử nhận diện đá |
| Sổ hang · Thạch Nhũ | `LabThachNhuLog` | Thử sổ hang |
| Màn sương · Hương Sớm | `LabHuongSomScene` | Điều chỉnh màn sương |
| Tháp hương · Hương Sớm | `LabHuongSomMix` | Thử tháp hương |
| Nhãn nước hoa · Hương Sớm | `LabHuongSomNote` | Thử nhãn nước hoa |
| Kích thước giọt · Giọt Mềm | `LabSerumScene` | Điều chỉnh kích thước giọt |
| Ngăn chăm sóc · Giọt Mềm | `LabSerumStack` | Thử ngăn chăm sóc |
| Dung tích chai · Giọt Mềm | `LabSerumCompare` | Thử dung tích chai |
| Độ phủ · Sắc Môi | `LabSacMoiScene` | Điều chỉnh độ phủ |
| Tông son · Sắc Môi | `LabSacMoiDye` | Thử tông son |
| Bộ son · Sắc Môi | `LabSacMoiCart` | Thử bộ son |
| Hướng nhìn · Mèo Nhà | `LabMeoScene` | Điều chỉnh hướng nhìn |
| Tính cách · Mèo Nhà | `LabMeoTags` | Thử tính cách |
| Ghé trạm · Mèo Nhà | `LabMeoSlots` | Thử ghé trạm |
| Độ dài bước · Dấu Chân | `LabDauChanScene` | Điều chỉnh độ dài bước |
| Đi dạo · Dấu Chân | `LabDauChanRoute` | Thử đi dạo |
| Túi đi dạo · Dấu Chân | `LabDauChanCheck` | Thử túi đi dạo |
| Bọt khí · Bể Xanh | `LabBeCaScene` | Điều chỉnh bọt khí |
| Đèn bể cá · Bể Xanh | `LabBeCaRgb` | Thử đèn bể cá |
| Thể tích bể · Bể Xanh | `LabBeCaTank` | Thử thể tích bể |
| Số nan · Đan Tre | `LabDanTreScene` | Điều chỉnh số nan |
| Hoa văn · Đan Tre | `LabDanTreWeave` | Thử hoa văn |
| Kích thước phên · Đan Tre | `LabDanTreArea` | Thử kích thước phên |
| Lớp mài · Vàng Son | `LabSonMaiScene` | Điều chỉnh lớp mài |
| Lớp sơn · Vàng Son | `LabSonMaiLayers` | Thử lớp sơn |
| Quy trình mài · Vàng Son | `LabSonMaiSteps` | Thử quy trình mài |
| Định lượng · Giấy Dó | `LabGiayDoScene` | Điều chỉnh định lượng |
| Triện cá nhân · Giấy Dó | `LabGiayDoNote` | Thử triện cá nhân |
| Tập giấy · Giấy Dó | `LabGiayDoQty` | Thử tập giấy |
| Độ bung · Pháo Hoa | `LabPhaoScene` | Điều chỉnh độ bung |
| Màu pháo · Pháo Hoa | `LabPhaoRgb` | Thử màu pháo |
| Kịch bản bắn · Pháo Hoa | `LabPhaoBeat` | Thử kịch bản bắn |
| Dây diều · Cánh Diều | `LabDieuScene` | Điều chỉnh dây diều |
| Hướng gió · Cánh Diều | `LabDieuCompass` | Thử hướng gió |
| Bãi thả diều · Cánh Diều | `LabDieuMap` | Thử bãi thả diều |
| Độ sáng · Hóa Trang | `LabMatNaScene` | Điều chỉnh độ sáng |
| Phục trang · Hóa Trang | `LabMatNaTags` | Thử phục trang |
| Thẻ dạ hội · Hóa Trang | `LabMatNaNote` | Thử thẻ dạ hội |
| Cát còn lại · Cát Thời Gian | `LabCatScene` | Điều chỉnh cát còn lại |
| Phiên tập trung · Cát Thời Gian | `LabCatTimer` | Thử phiên tập trung |
| Việc ưu tiên · Cát Thời Gian | `LabCatStack` | Thử việc ưu tiên |
| Độ bóc · Bảng Ghim | `LabGhimScene` | Điều chỉnh độ bóc |
| Góc ý tưởng · Bảng Ghim | `LabGhimJournal` | Thử góc ý tưởng |
| Nhãn ghi chú · Bảng Ghim | `LabGhimTags` | Thử nhãn ghi chú |
| Độ tập trung · Chung Nhịp | `LabNhomScene` | Điều chỉnh độ tập trung |
| Giờ họp · Chung Nhịp | `LabNhomVote` | Thử giờ họp |
| Phòng họp · Chung Nhịp | `LabNhomSwitch` | Thử phòng họp |
| Băng còn lại · Băng Tan | `LabTanBangScene` | Điều chỉnh băng còn lại |
| Diện tích băng · Băng Tan | `LabTanBangBars` | Thử diện tích băng |
| Năm quan sát · Băng Tan | `LabTanBangRange` | Thử năm quan sát |
| Lực nén · Vòng Đời | `LabTaiCheScene` | Điều chỉnh lực nén |
| Phân loại · Vòng Đời | `LabTaiCheMatch` | Thử phân loại |
| Thu gom · Vòng Đời | `LabTaiCheGoal` | Thử thu gom |
| Bụi mô phỏng · Không Khí | `LabKhongKhiScene` | Điều chỉnh bụi mô phỏng |
| Ngưỡng cảm biến · Không Khí | `LabKhongKhiThreshold` | Thử ngưỡng cảm biến |
| Mạng trạm · Không Khí | `LabKhongKhiMap` | Thử mạng trạm |
| Độ xoắn · Mã Sống | `LabXoanScene` | Điều chỉnh độ xoắn |
| Thuật ngữ · Mã Sống | `LabXoanMatch` | Thử thuật ngữ |
| Nhãn minh họa · Mã Sống | `LabXoanNote` | Thử nhãn minh họa |
| Tốc độ xung · Tia Nghĩ | `LabNeuronScene` | Điều chỉnh tốc độ xung |
| Phản xạ màu · Tia Nghĩ | `LabNeuronReaction` | Thử phản xạ màu |
| Ghi chú buổi học · Tia Nghĩ | `LabNeuronLog` | Thử ghi chú buổi học |
| Sải cánh · Lột Xác | `LabBuomScene` | Điều chỉnh sải cánh |
| Biến thái · Lột Xác | `LabBuomSteps` | Thử biến thái |
| Điểm ngắm · Lột Xác | `LabBuomMap` | Thử điểm ngắm |
| Hệ số a · Đường Cong | `LabParabolScene` | Điều chỉnh hệ số a |
| Hàm bậc hai · Đường Cong | `LabParabolQuadratic` | Thử hàm bậc hai |
| Tọa độ · Đường Cong | `LabParabolJoystick` | Thử tọa độ |
| Tách lớp · Lập Phương | `LabLapPhuongScene` | Điều chỉnh tách lớp |
| Cạnh và thể tích · Lập Phương | `LabLapPhuongCube` | Thử cạnh và thể tích |
| Mặt chữ nhật · Lập Phương | `LabLapPhuongArea` | Thử mặt chữ nhật |
| Hàng chốt · Cơ Hội | `LabXacSuatScene` | Điều chỉnh hàng chốt |
| Tung đồng xu · Cơ Hội | `LabXacSuatCoin` | Thử tung đồng xu |
| Xúc xắc · Cơ Hội | `LabXacSuatDice` | Thử xúc xắc |
| Độ dài · Kéo Sợi | `LabMiScene` | Điều chỉnh độ dài |
| Bột theo phần · Kéo Sợi | `LabMiRatio` | Thử bột theo phần |
| Đồng hồ bếp · Kéo Sợi | `LabMiTimer` | Thử đồng hồ bếp |
| Độ sánh · Mật Vàng | `LabMatOngScene` | Điều chỉnh độ sánh |
| Khối lượng lọ · Mật Vàng | `LabMatOngCompare` | Thử khối lượng lọ |
| Hộp quà · Mật Vàng | `LabMatOngExtras` | Thử hộp quà |
| Số viên · Mát Lạnh | `LabKemScene` | Điều chỉnh số viên |
| Quầy kem · Mát Lạnh | `LabKemCart` | Thử quầy kem |
| Vị mới · Mát Lạnh | `LabKemVote` | Thử vị mới |
| Số mặt · Mặt Cắt | `LabTrangSucScene` | Điều chỉnh số mặt |
| Đá quý · Mặt Cắt | `LabTrangSucDye` | Thử đá quý |
| Khắc chữ · Mặt Cắt | `LabTrangSucNote` | Thử khắc chữ |
| Phút · Giờ Địa Phương | `LabDongHoScene` | Điều chỉnh phút |
| Đổi múi giờ · Giờ Địa Phương | `LabDongHoZone` | Thử đổi múi giờ |
| Dây đồng hồ · Giờ Địa Phương | `LabDongHoDye` | Thử dây đồng hồ |
| Vành mũ · Bóng Râm | `LabBongRamScene` | Điều chỉnh vành mũ |
| Cỡ mũ · Bóng Râm | `LabBongRamFit` | Thử cỡ mũ |
| Họa tiết thêu · Bóng Râm | `LabBongRamTags` | Thử họa tiết thêu |
| Cường độ · Dải Đèn | `LabDaiDenScene` | Điều chỉnh cường độ |
| Nhiệt độ đèn · Dải Đèn | `LabDaiDenKelvin` | Thử nhiệt độ đèn |
| Vùng đèn · Dải Đèn | `LabDaiDenSwitch` | Thử vùng đèn |
| Độ mở · Nắng Qua Rèm | `LabRemScene` | Điều chỉnh độ mở |
| Hẹn mở rèm · Nắng Qua Rèm | `LabRemAgenda` | Thử hẹn mở rèm |
| Rèm theo phòng · Nắng Qua Rèm | `LabRemMix` | Thử rèm theo phòng |
| Mức đặt · Vùng Nhiệt | `LabVungNhietScene` | Điều chỉnh mức đặt |
| Chế độ phòng · Vùng Nhiệt | `LabVungNhietBand` | Thử chế độ phòng |
| Hướng gió quạt · Vùng Nhiệt | `LabVungNhietCompass` | Thử hướng gió quạt |
| Độ phân giải · Ô Màu | `LabPixelScene` | Điều chỉnh độ phân giải |
| Bảng pixel · Ô Màu | `LabPixelWeave` | Thử bảng pixel |
| Màu pixel · Ô Màu | `LabPixelRgb` | Thử màu pixel |
| Nhịp · Bắt Nhịp | `LabNhipTayScene` | Điều chỉnh nhịp |
| Bàn phím nhịp · Bắt Nhịp | `LabNhipTayBeat` | Thử bàn phím nhịp |
| Bắt đèn · Bắt Nhịp | `LabNhipTayReaction` | Thử bắt đèn |
| Số lá · Lật Thẻ | `LabTriNhoScene` | Điều chỉnh số lá |
| Nhớ vị trí · Lật Thẻ | `LabTriNhoMemory` | Thử nhớ vị trí |
| Tỷ số ván · Lật Thẻ | `LabTriNhoScore` | Thử tỷ số ván |
| Bến mây | `AlpineDock` | Liquid glass · menu |
| Bảng công cụ | `PrismRail` | Liquid glass · menu |
| Tìm đường mòn | `DeltaHeader` | Liquid glass · header |
| Trạm tin | `PulseHeader` | Liquid glass · header |
| Thủy triều | `TideForecast` | Liquid glass · content |
| Vé hòa nhạc | `OpalTicket` | Liquid glass · content |
| Thư từ xưởng | `HaloFooter` | Liquid glass · footer |
| Giờ của studio | `MeridianFooter` | Liquid glass · footer |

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

[Mở demo Bản đồ hạ tầng](https://vietblock.io.vn/?lang=vi&demo=network-atlas) · [Xem mã nguồn](src/blocks/network-atlas.tsx)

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
