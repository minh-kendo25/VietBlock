import React, { useRef, useState } from "react";
import { currency, Icon, Notice } from "./shared";
export interface CartItem {
  id: string;
  name: string;
  quantity: number;
  price: number;
  variant?: string;
}
export interface CheckoutValues {
  name: string;
  phone: string;
  address: string;
  note: string;
  method: "cod" | "transfer";
}
export interface CheckoutFormProps {
  items?: CartItem[];
  shippingFee?: number;
  onSubmit?: (values: CheckoutValues) => void | Promise<void>;
}
export const sampleCart: CartItem[] = [
  {
    id: "shirt",
    name: "Áo thun Essential",
    quantity: 2,
    price: 249000,
    variant: "Trắng · Size M",
  },
  {
    id: "tote",
    name: "Túi tote Mộc",
    quantity: 1,
    price: 189000,
    variant: "Canvas tự nhiên",
  },
];
export function CheckoutForm({
  items = sampleCart,
  shippingFee = 30000,
  onSubmit,
}: CheckoutFormProps) {
  const [method, setMethod] = useState<"cod" | "transfer">("cod");
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);
  const submitting = useRef(false);
  const subtotal = items.reduce((sum, i) => sum + i.price * i.quantity, 0);
  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitting.current || !items.length) return;
    const f = new FormData(event.currentTarget);
    const values = {
      name: String(f.get("name")).trim(),
      phone: String(f.get("phone")).trim(),
      address: String(f.get("address")).trim(),
      note: String(f.get("note") || "").trim(),
      method,
    };
    if (!values.name || !values.address) {
      setMessage("Vui lòng nhập họ tên và địa chỉ.");
      return;
    }
    if (!/^[0-9]{8,20}$/.test(values.phone.replaceAll(" ", ""))) {
      setMessage("Vui lòng nhập số điện thoại có ít nhất 8 chữ số.");
      return;
    }
    submitting.current = true;
    setMessage("");
    setBusy(true);
    try {
      if (onSubmit) {
        await onSubmit(values);
        setMessage("Đã gửi thông tin qua onSubmit.");
      } else
        setMessage("Đã nhận thông tin mẫu. Chưa tạo đơn hoặc thu tiền thật.");
    } catch {
      setMessage("Chưa gửi được thông tin. Vui lòng thử lại.");
    } finally {
      submitting.current = false;
      setBusy(false);
    }
  }
  return (
    <section className="vb-root vb-card vb-checkout-card">
      <div className="vb-card-head">
        <div>
          <span className="vb-eyebrow">HOÀN TẤT ĐƠN HÀNG</span>
          <h2>Một chút thông tin để giao đến bạn.</h2>
        </div>
        <Icon name="box" />
      </div>
      <div className="vb-checkout">
        <form onSubmit={submit}>
          <h3>Thông tin nhận hàng</h3>
          <div className="vb-form-grid">
            <label className="vb-field">
              Họ và tên
              <input
                name="name"
                required
                autoComplete="name"
                placeholder="Nguyễn Minh Anh"
                maxLength={80}
              />
            </label>
            <label className="vb-field">
              Số điện thoại
              <input
                name="phone"
                type="tel"
                required
                pattern="[0-9 ]{8,20}"
                autoComplete="tel"
                placeholder="0900 000 000"
              />
            </label>
            <label className="vb-field vb-full">
              Địa chỉ nhận hàng
              <input
                name="address"
                required
                autoComplete="street-address"
                placeholder="Số nhà, đường, phường/xã, tỉnh/thành"
                maxLength={200}
              />
            </label>
            <label className="vb-field vb-full">
              Ghi chú <span className="vb-muted">(không bắt buộc)</span>
              <textarea
                name="note"
                placeholder="Ví dụ: Gọi trước khi giao"
                rows={2}
                maxLength={300}
              />
            </label>
          </div>
          <h3 className="vb-section-title">Phương thức thanh toán</h3>
          <div className="vb-payment-options">
            {[
              [
                "cod",
                "Thanh toán khi nhận hàng",
                "Trả tiền cho đơn vị giao hàng",
              ],
              [
                "transfer",
                "Chuyển khoản ngân hàng",
                "Thông tin chuyển khoản do ứng dụng của bạn cung cấp",
              ],
            ].map(([value, title, description]) => (
              <label
                key={value}
                className={method === value ? "is-selected" : ""}
              >
                <input
                  type="radio"
                  name="method"
                  value={value}
                  checked={method === value}
                  onChange={() => setMethod(value as "cod" | "transfer")}
                />
                <span>
                  <strong>{title}</strong>
                  <small>{description}</small>
                </span>
              </label>
            ))}
          </div>
          <button
            className="vb-button vb-primary vb-wide"
            disabled={busy || !items.length}
          >
            {busy ? "Đang gửi…" : "Xác nhận thông tin"}
          </button>
          {message && <Notice>{message}</Notice>}
        </form>
        <aside className="vb-summary">
          <h3>Đơn hàng của bạn</h3>
          {items.map((item) => (
            <div className="vb-summary-item" key={item.id}>
              <span className="vb-product-icon">
                <Icon name="box" />
              </span>
              <div>
                <strong>{item.name}</strong>
                <small>
                  {item.variant} · SL {item.quantity}
                </small>
              </div>
              <b>{currency(item.quantity * item.price)}</b>
            </div>
          ))}
          <div className="vb-totals">
            <p>
              <span>Tạm tính</span>
              <span>{currency(subtotal)}</span>
            </p>
            <p>
              <span>Phí vận chuyển</span>
              <span>{currency(shippingFee)}</span>
            </p>
            <p className="vb-total">
              <span>Tổng cộng</span>
              <strong>{currency(subtotal + shippingFee)}</strong>
            </p>
          </div>
          <p className="vb-fine-print">
            Dữ liệu mẫu. Giá và thanh toán cần được backend xác thực khi tích
            hợp.
          </p>
        </aside>
      </div>
    </section>
  );
}
