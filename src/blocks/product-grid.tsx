import React, { useState } from "react";
import { currency, Notice, Icon } from "./shared";
export interface ProductGridProps {
  products?: { id: string; name: string; price: number; category: string }[];
  onAdd?: (id: string) => void;
}
export function ProductGrid({
  products = [
    { id: "a", name: "Túi Everyday", price: 189000, category: "Phụ kiện" },
    { id: "b", name: "Bình Daily", price: 329000, category: "Đời sống" },
    { id: "c", name: "Sổ Slow Notes", price: 129000, category: "Văn phòng" },
    { id: "d", name: "Nón Weekend", price: 199000, category: "Phụ kiện" },
  ],
  onAdd,
}: ProductGridProps) {
  const [filter, setFilter] = useState<string | null>(null);
  const [message, setMessage] = useState("");
  const categories = [...new Set(products.map((p) => p.category))];
  const activeFilter =
    filter !== null && categories.includes(filter) ? filter : null;
  return (
    <section className="vb-root vb-card vb-product-grid">
      <div className="vb-card-head">
        <div>
          <span className="vb-eyebrow">BỘ SƯU TẬP MINH HỌA</span>
          <h2>Những điều nhỏ, dùng mỗi ngày.</h2>
        </div>
      </div>
      <div
        className="vb-shop-filters"
        role="group"
        aria-label="Danh mục sản phẩm"
      >
        <button
          type="button"
          aria-pressed={activeFilter === null}
          onClick={() => setFilter(null)}
        >
          Tất cả
        </button>
        {categories.map((c) => (
          <button
            type="button"
            key={c}
            aria-pressed={activeFilter === c}
            onClick={() => setFilter(c)}
          >
            {c === "Tất cả" ? "Danh mục “Tất cả”" : c}
          </button>
        ))}
      </div>
      <div className="vb-shop-grid">
        {products
          .filter((p) => activeFilter === null || p.category === activeFilter)
          .map((p, i) => (
            <article key={p.id}>
              <div className={`vb-shop-art art-${i % 4}`}>
                <span>{p.name.split(" ")[0]}</span>
                <i />
              </div>
              <div>
                <strong>{p.name}</strong>
                <small>{currency(p.price)}</small>
                <button
                  type="button"
                  className="vb-icon-button"
                  aria-label={`Thêm ${p.name}`}
                  onClick={() => {
                    onAdd?.(p.id);
                    setMessage(
                      `Đã chọn ${p.name}.${onAdd ? "" : " Đây là thao tác mẫu."}`,
                    );
                  }}
                >
                  <Icon name="plus" size={16} />
                </button>
              </div>
            </article>
          ))}
      </div>
      {message && <Notice>{message}</Notice>}
    </section>
  );
}
