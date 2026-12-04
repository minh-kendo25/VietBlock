import React, { useState } from "react";
import { currency, Icon, Notice } from "./shared";
export interface InvoiceItem {
  id: string;
  name: string;
  quantity: number;
  price: number;
  variant?: string;
}
export interface InvoiceCardProps {
  invoiceId?: string;
  storeName?: string;
  customer?: string;
  issuedAt?: string;
  items?: InvoiceItem[];
  shippingFee?: number;
  discount?: number;
  paid?: boolean;
}
const defaultItems: InvoiceItem[] = [
  { id: "a", name: "Áo thun Essential", quantity: 2, price: 249000 },
  { id: "b", name: "Túi tote Mộc", quantity: 1, price: 189000 },
];
export function InvoiceCard({
  invoiceId = "HD-2026-0128",
  storeName = "Mộc Studio",
  customer = "Nguyễn Minh Anh",
  issuedAt = "04/12/2026",
  items = defaultItems,
  shippingFee = 30000,
  discount = 20000,
  paid = true,
}: InvoiceCardProps) {
  const [copied, setCopied] = useState("");
  const subtotal = items.reduce((sum, i) => sum + i.price * i.quantity, 0);
  async function copy() {
    try {
      await navigator.clipboard.writeText(invoiceId);
      setCopied("Đã sao chép mã phiếu.");
    } catch {
      setCopied(`Mã phiếu: ${invoiceId}`);
    }
  }
  return (
    <section className="vb-root vb-card vb-invoice">
      <div className="vb-invoice-top">
        <span className="vb-store-mark">
          <Icon name="box" size={25} />
        </span>
        <h2>{storeName}</h2>
        <p>PHIẾU ĐƠN HÀNG</p>
        <span
          className={`vb-badge ${paid ? "vb-badge-completed" : "vb-badge-pending"}`}
        >
          {paid ? "Đã thanh toán · mẫu" : "Chờ thanh toán · mẫu"}
        </span>
      </div>
      <div className="vb-invoice-body">
        <div className="vb-invoice-meta">
          <div>
            <small>Mã phiếu</small>
            <strong>{invoiceId}</strong>
          </div>
          <div>
            <small>Ngày lập</small>
            <strong>{issuedAt}</strong>
          </div>
          <div>
            <small>Khách hàng</small>
            <strong>{customer}</strong>
          </div>
        </div>
        <div className="vb-totals">
          {items.map((item) => (
            <p key={item.id}>
              <span>
                {item.name}
                <small>
                  SL {item.quantity} × {currency(item.price)}
                </small>
              </span>
              <b>{currency(item.quantity * item.price)}</b>
            </p>
          ))}
          <p>
            <span>Phí vận chuyển</span>
            <span>{currency(shippingFee)}</span>
          </p>
          <p>
            <span>Giảm giá</span>
            <span>−{currency(discount)}</span>
          </p>
          <p className="vb-total">
            <strong>Tổng thanh toán</strong>
            <strong>
              {currency(Math.max(0, subtotal + shippingFee - discount))}
            </strong>
          </p>
        </div>
        <button type="button" className="vb-button vb-wide" onClick={copy}>
          <Icon name="copy" />
          Sao chép mã phiếu
        </button>
        {copied && <Notice>{copied}</Notice>}
        <p className="vb-fine-print vb-center">
          Cảm ơn bạn đã chọn {storeName}.<br />
          Mẫu giao diện, không phải hóa đơn điện tử hợp lệ.
        </p>
      </div>
    </section>
  );
}
