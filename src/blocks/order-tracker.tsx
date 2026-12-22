import React from "react";
import { Icon, StatusBadge, type OrderStatus } from "./shared";
export interface OrderTrackerProps {
  orderId?: string;
  status?: OrderStatus;
  customer?: string;
  address?: string;
  estimatedDelivery?: string;
  onStatusChange?: (status: OrderStatus) => void;
}
export function OrderTracker({
  orderId = "MC10247",
  status = "shipping",
  customer = "Trần Hoàng Nam",
  address = "Địa chỉ nhận hàng mẫu, TP. Hồ Chí Minh",
  estimatedDelivery = "Ngày giao dự kiến do hệ thống của bạn cung cấp",
  onStatusChange,
}: OrderTrackerProps) {
  const steps = [
    ["pending", "Đã đặt hàng", "Cửa hàng đã nhận đơn của bạn."],
    ["processing", "Đang chuẩn bị", "Đóng gói và bàn giao vận chuyển."],
    ["shipping", "Đang giao hàng", "Đơn hàng đang trên đường đến bạn."],
    ["completed", "Giao thành công", "Cảm ơn bạn đã mua sắm!"],
  ];
  const current = steps.findIndex(([key]) => key === status);
  return (
    <section className="vb-root vb-card vb-tracker">
      <div className="vb-card-head">
        <div>
          <span className="vb-eyebrow">HÀNH TRÌNH ĐƠN HÀNG</span>
          <h2>Đơn #{orderId}</h2>
        </div>
        <StatusBadge status={status} />
      </div>
      <div className="vb-tracker-body">
        <h3>
          {status === "cancelled"
            ? "Đơn hàng đã được hủy"
            : status === "completed"
              ? "Món đồ của bạn đã đến nơi."
              : "Đơn hàng của bạn đã được tiếp nhận."}
        </h3>
        <p className="vb-muted">
          {status === "shipping"
            ? estimatedDelivery
            : "Theo dõi các mốc xử lý đơn hàng bên dưới."}
        </p>
        <ol className="vb-timeline">
          {steps.map(([key, title, description], index) => (
            <li
              key={key}
              aria-current={index === current ? "step" : undefined}
              className={
                status === "cancelled"
                  ? ""
                  : index < current
                    ? "done"
                    : index === current
                      ? "current"
                      : ""
              }
            >
              <span className="vb-step-icon">
                {index < current ? <Icon name="check" size={16} /> : <span />}
              </span>
              <div>
                <strong>{title}</strong>
                <p>{description}</p>
              </div>
            </li>
          ))}
        </ol>
        <div className="vb-delivery">
          <span className="vb-product-icon">
            <Icon name="box" />
          </span>
          <div>
            <strong>{customer}</strong>
            <p>{address}</p>
          </div>
        </div>
        {onStatusChange && (
          <label className="vb-field vb-demo-control">
            Thử trạng thái hiển thị
            <select
              value={status}
              onChange={(e) => onStatusChange(e.target.value as OrderStatus)}
            >
              <option value="pending">Chờ xác nhận</option>
              <option value="processing">Đang xử lý</option>
              <option value="shipping">Đang giao</option>
              <option value="completed">Hoàn thành</option>
              <option value="cancelled">Đã hủy</option>
            </select>
          </label>
        )}
      </div>
    </section>
  );
}
