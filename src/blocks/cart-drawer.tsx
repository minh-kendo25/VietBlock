import React, { useState } from "react";
import { currency, Icon, Notice } from "./shared";
export interface CartDrawerProps {
  initialItems?: {
    id: string;
    name: string;
    price: number;
    quantity: number;
  }[];
  onItemsChange?: (items: NonNullable<CartDrawerProps['initialItems']>) => void;
  onCheckout?: (
    items: { id: string; name: string; price: number; quantity: number }[],
  ) => void;
}
export function CartDrawer({
  initialItems = [
    { id: "a", name: "Túi Everyday", price: 189000, quantity: 1 },
    { id: "b", name: "Sổ Slow Notes", price: 129000, quantity: 2 },
  ],
  onCheckout,
  onItemsChange,
}: CartDrawerProps) {
  const [items, updateItems] = useState(initialItems);
  function setItems(change: React.SetStateAction<typeof items>) {
    const next = typeof change === 'function' ? change(items) : change;
    updateItems(next);
    onItemsChange?.(next);
  }
  const [message, setMessage] = useState("");
  const total = items.reduce((s, i) => s + i.price * i.quantity, 0);
  return (
    <section className="vb-root vb-card vb-cart">
      <div className="vb-card-head">
        <div>
          <span className="vb-eyebrow">MỘT CHÚT CHO BẠN</span>
          <h2>
            Giỏ hàng{" "}
            <span className="vb-count">
              {items.reduce((s, i) => s + i.quantity, 0)}
            </span>
          </h2>
        </div>
        <Icon name="box" />
      </div>
      <div className="vb-cart-body">
        {items.length ? (
          items.map((item, i) => (
            <article key={item.id}>
              <span className={`vb-cart-art art-${i % 4}`}>
                <Icon name="box" size={24} />
              </span>
              <div>
                <strong>{item.name}</strong>
                <small>{currency(item.price)}</small>
                <div className="vb-quantity">
                  <button
                    type="button"
                    aria-label={`Giảm ${item.name}`}
                    onClick={() =>
                      setItems((all) =>
                        all
                          .map((p) =>
                            p.id === item.id
                              ? { ...p, quantity: p.quantity - 1 }
                              : p,
                          )
                          .filter((p) => p.quantity > 0),
                      )
                    }
                  >
                    −
                  </button>
                  <span>{item.quantity}</span>
                  <button
                    type="button"
                    aria-label={`Tăng ${item.name}`}
                    onClick={() =>
                      setItems((all) =>
                        all.map((p) =>
                          p.id === item.id
                            ? { ...p, quantity: p.quantity + 1 }
                            : p,
                        ),
                      )
                    }
                  >
                    +
                  </button>
                </div>
              </div>
              <b>{currency(item.price * item.quantity)}</b>
            </article>
          ))
        ) : (
          <div className="vb-empty">
            <h3>Giỏ hàng đang trống.</h3>
            <button
              type="button"
              className="vb-link"
              onClick={() => setItems(initialItems)}
            >
              Khôi phục sản phẩm mẫu
            </button>
          </div>
        )}
        <div className="vb-cart-total">
          <span>Tạm tính</span>
          <strong>{currency(total)}</strong>
        </div>
        <small>Phí vận chuyển được tính khi đặt hàng.</small>
        <button
          type="button"
          className="vb-button vb-primary vb-wide"
          disabled={!items.length}
          onClick={() => {
            onCheckout?.(items);
            setMessage(
              onCheckout
                ? "Đã gọi onCheckout."
                : "Chưa thanh toán thật. Đây là dữ liệu giỏ hàng mẫu.",
            );
          }}
        >
          Tiếp tục đặt hàng
        </button>
        {message && <Notice>{message}</Notice>}
      </div>
    </section>
  );
}
