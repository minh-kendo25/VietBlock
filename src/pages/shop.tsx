import React, { useState } from "react";
import { CartDrawer } from "../blocks/cart-drawer";
import {
  CheckoutForm,
  type CartItem,
  type CheckoutValues,
} from "../blocks/checkout-form";
import { OrderTracker } from "../blocks/order-tracker";
import { currency, type OrderStatus } from "../blocks/shared";
import type { Template } from "./page";

export function Shop({ page, choice }: { page: Template; choice: string }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [step, setStep] = useState("list");
  const [status, setStatus] = useState<OrderStatus>("pending");
  const [order, setOrder] = useState<CheckoutValues>();
  const total = items.reduce((sum, item) => sum + item.quantity, 0);
  function go(next: string) {
    setStep(next);
    requestAnimationFrame(() =>
      document.getElementById("shop")?.scrollIntoView(),
    );
  }
  function add(product: string, price: number, size: string) {
    const name = size ? product + " · " + size : product;
    setItems((all) =>
      all.some((item) => item.id === name)
        ? all.map((item) =>
            item.id === name ? { ...item, quantity: item.quantity + 1 } : item,
          )
        : [...all, { id: name, name, price, quantity: 1 }],
    );
  }
  function count(product: string) {
    return items.reduce(
      (sum, item) =>
        item.id === product || item.id.startsWith(product + " · ")
          ? sum + item.quantity
          : sum,
      0,
    );
  }
  return (
    <div className="shop-flow">
      {step === "list" && (
        <>
          <div className="goods">
            {page.products?.map(([name, price], i) => (
              <form
                key={name}
                data-chosen={choice === name}
                onSubmit={(event) => {
                  event.preventDefault();
                  add(
                    name,
                    price,
                    String(new FormData(event.currentTarget).get("size") ?? ""),
                  );
                }}
              >
                <small>
                  0{i + 1} {choice === name && " · Đang chọn trên mâm"}
                </small>
                <img
                  src={page.images?.[i] ?? "./item-" + i + ".svg"}
                  alt=""
                  loading="lazy"
                />
                <strong>{name}</strong>
                <span>{currency(price)}</span>
                {page.sizes && (
                  <label>
                    Cỡ áo{" "}
                    <select name="size" aria-label={"Cỡ " + name}>
                      {page.sizes.map((s) => (
                        <option key={s}>{s}</option>
                      ))}
                    </select>
                  </label>
                )}
                <div className="buy-actions">
                  <button>Thêm vào giỏ ＋</button>
                  {count(name) > 0 && (
                    <button
                      type="button"
                      className="cart-shortcut"
                      onClick={() => go("cart")}
                      aria-label={"Xem giỏ hàng, " + count(name) + " " + name}
                    >
                      Đã thêm {count(name)} · Xem giỏ →
                    </button>
                  )}
                </div>
              </form>
            ))}
          </div>
          <div className="basket-line">
            <div role="status">
              {items
                .map((item) => item.name + " × " + item.quantity)
                .join("  ·  ") || "Giỏ hàng trống"}
            </div>
            <button disabled={!items.length} onClick={() => go("cart")}>
              Xem giỏ hàng ({total}) →
            </button>
          </div>
        </>
      )}
      {step === "cart" && (
        <>
          <button onClick={() => go("list")}>← Tiếp tục mua</button>
          <CartDrawer
            initialItems={items}
            onItemsChange={setItems}
            onCheckout={(next) => {
              setItems(next);
              go("checkout");
            }}
          />
        </>
      )}
      {step === "checkout" && (
        <>
          <button onClick={() => go("cart")}>← Sửa giỏ hàng</button>
          <CheckoutForm
            items={items}
            onSubmit={(values) => {
              setOrder(values);
              go("track");
            }}
          />
        </>
      )}
      {step === "track" && order && (
        <>
          <OrderTracker
            orderId={page.id.toUpperCase() + "1050"}
            status={status}
            customer={order.name}
            address={order.address}
            onStatusChange={setStatus}
          />
          <button
            onClick={() => {
              setOrder(undefined);
              setStatus("pending");
              setItems([]);
              go("list");
            }}
          >
            Tạo đơn mẫu mới
          </button>
        </>
      )}
    </div>
  );
}
