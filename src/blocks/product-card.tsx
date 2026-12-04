import React, { useState } from "react";
import { currency, Notice } from "./shared";
export interface ProductCardProps {
  name?: string;
  price?: number;
  onAdd?: (quantity: number) => void;
}
export function ProductCard({
  name = "Bình Daily",
  price = 329000,
  onAdd,
}: ProductCardProps) {
  const [quantity, setQuantity] = useState(0);
  const [color, setColor] = useState("green");
  return (
    <section className="vb-root vb-card vb-product">
      <div
        className={`vb-product-scene product-${color}`}
        aria-label={`Minh họa bình giữ nhiệt màu ${color}`}
      >
        <span className="vb-product-label">THIẾT KẾ MẪU</span>
        <div className="vb-bottle">
          <i />
          <b>daily.</b>
          <span />
        </div>
        <div className="vb-product-shadow" />
      </div>
      <div className="vb-product-info">
        <div className="vb-product-title">
          <h2>{name}</h2>
          <strong>{currency(price)}</strong>
        </div>
        <p>Mang một chút tươi mới theo bạn mỗi ngày.</p>
        <div
          className="vb-product-colors"
          role="group"
          aria-label="Màu sản phẩm"
        >
          {[
            ["green", "Xanh"],
            ["blue", "Lam"],
            ["pink", "Hồng"],
          ].map(([key, label]) => (
            <button
              type="button"
              key={key}
              className={`product-${key}`}
              aria-label={label}
              aria-pressed={color === key}
              onClick={() => setColor(key)}
            />
          ))}
        </div>
        <button
          type="button"
          className="vb-button vb-primary vb-wide"
          onClick={() => {
            setQuantity(quantity + 1);
            onAdd?.(quantity + 1);
          }}
        >
          {quantity ? `Đã thêm ${quantity} sản phẩm` : "Thêm vào giỏ"}
        </button>
        {quantity > 0 && !onAdd && (
          <Notice>Giỏ hàng mô phỏng trong phiên xem.</Notice>
        )}
      </div>
    </section>
  );
}
