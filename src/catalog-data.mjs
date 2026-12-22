import {glassBlocks} from "./liquid-data.mjs";
import { sectorBlocks } from "./sectors.mjs";
import { extraBlocks, makePresets } from "./extra-data.mjs";
import { experimentBlocks } from "./experiments-data.mjs";
import { themedBlocks } from "./themed-data.mjs";
import { installBlocks, installMetadata } from "./install-data.mjs";
export { styles, colors, exampleCode } from "./extra-data.mjs";
export const blocks = [
  {
    id: "orders-table",
    name: "Quản lý đơn hàng",
    component: "OrdersTable",
    category: "Bán hàng",
    tag: "Tìm kiếm · Lọc · Phân trang",
    description:
      "Bảng đơn hàng có tìm kiếm không dấu, bộ lọc, phân trang và chi tiết đơn. Nhận dữ liệu cùng callback cập nhật từ ứng dụng của bạn.",
    size: "wide",
    props: [
      ["orders", "Order[]", "Dữ liệu được quản lý bởi ứng dụng cha."],
      [
        "defaultOrders",
        "Order[]",
        "Dữ liệu khởi tạo khi dùng trạng thái nội bộ.",
      ],
      [
        "onStatusChange",
        "(id, status) => void",
        "Gọi khi người dùng đổi trạng thái; nối API của bạn tại đây.",
      ],
      ["onOrderClick", "(order) => void", "Nhận đơn được mở xem chi tiết."],
      ["pageSize", "number", "Số đơn trên một trang; mặc định 5."],
      ["labels", "OrdersTableLabels", "Tùy chỉnh tiêu đề, nhãn tìm kiếm, trạng thái và chi tiết đơn."],
    ],
  },
  {
    id: "checkout-form",
    name: "Thông tin đặt hàng",
    component: "CheckoutForm",
    category: "Bán hàng",
    tag: "Form · Giỏ hàng · Callback",
    description:
      "Form thông tin nhận hàng và tóm tắt giỏ hàng. Thu thập lựa chọn thanh toán, trả dữ liệu qua onSubmit; không xử lý tiền thật.",
    size: "wide",
    props: [
      ["items", "CartItem[]", "Danh sách sản phẩm, đơn giá và số lượng."],
      ["shippingFee", "number", "Phí giao hàng hiển thị, đơn vị VNĐ."],
      [
        "onSubmit",
        "(values) => void | Promise<void>",
        "Nhận thông tin khách và phương thức thanh toán.",
      ],
    ],
  },
  {
    id: "order-tracker",
    name: "Hành trình đơn hàng",
    component: "OrderTracker",
    category: "Bán hàng",
    tag: "Timeline · Trạng thái",
    description:
      "Timeline theo dõi từ đặt hàng đến giao thành công, có trạng thái hủy. Truyền trạng thái từ API giao vận hoặc đơn hàng của bạn.",
    size: "narrow",
    props: [
      ["orderId", "string", "Mã đơn cần hiển thị."],
      [
        "status",
        "OrderStatus",
        "pending, processing, shipping, completed hoặc cancelled.",
      ],
      ["customer / address", "string", "Tên và địa chỉ người nhận."],
      [
        "estimatedDelivery",
        "string",
        "Thông tin giao hàng do hệ thống của bạn cung cấp.",
      ],
      [
        "onStatusChange",
        "(status) => void",
        "Tùy chọn: hiện bộ chọn để mô phỏng trạng thái.",
      ],
    ],
  },
  {
    id: "invoice-card",
    name: "Phiếu đơn hàng",
    component: "InvoiceCard",
    category: "Bán hàng",
    tag: "Chi tiết tiền · Sao chép",
    description:
      "Phiếu đơn gọn gàng với sản phẩm, phí giao hàng và giảm giá. Có thao tác sao chép mã phiếu. Đây là mẫu giao diện, không phải hóa đơn điện tử.",
    size: "narrow",
    props: [
      ["invoiceId / storeName", "string", "Mã phiếu và tên cửa hàng."],
      ["customer / issuedAt", "string", "Tên người mua và ngày lập."],
      ["items", "InvoiceItem[]", "Sản phẩm và giá hiển thị."],
      ["shippingFee / discount", "number", "Phí giao hàng và tiền giảm giá."],
      ["paid", "boolean", "Trạng thái do hệ thống của bạn truyền vào."],
    ],
  },
  {
    id: "booking-form",
    name: "Đặt lịch dịch vụ",
    component: "BookingForm",
    category: "Dịch vụ",
    tag: "Ngày hẹn · Khung giờ",
    description:
      "Form chọn dịch vụ, ngày và khung giờ với thông tin khách hàng. Gửi yêu cầu qua callback để backend xác nhận lịch trống.",
    size: "narrow",
    props: [
      [
        "services",
        "Service[]",
        "Mỗi dịch vụ có id, name, duration (phút), price (VNĐ).",
      ],
      ["timeSlots", "string[]", "Danh sách giờ có thể chọn."],
      [
        "onSubmit",
        "(values) => void | Promise<void>",
        "Nhận dịch vụ, ngày, giờ và thông tin khách.",
      ],
    ],
  },
  {
    id: "pricing-table",
    name: "Bảng giá sản phẩm",
    component: "PricingTable",
    category: "SaaS",
    tag: "Tháng / Năm · Chọn gói",
    description:
      "Bảng giá có chuyển chu kỳ tháng/năm, gói nổi bật và danh sách quyền lợi. Trả lựa chọn để ứng dụng của bạn tiếp tục luồng đăng ký.",
    size: "wide",
    props: [
      [
        "plans",
        "PricingPlan[]",
        "Tên, mô tả, giá tháng/năm, quyền lợi và featured.",
      ],
      [
        "onSelect",
        "(plan, billing) => void",
        "Nhận gói và chu kỳ được chọn. Không tự đăng ký hoặc thu phí.",
      ],
    ],
  },
  ...extraBlocks,
  ...experimentBlocks,
  ...themedBlocks,
  ...sectorBlocks,
  ...glassBlocks,
].map((block) => Object.hasOwn(installBlocks, block.id)
  ? { ...block, install: installMetadata(block.id) }
  : block);
export const presets = makePresets(blocks);
