import React, { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import { CartDrawer, type CartDrawerProps } from "./vietblock/cart-drawer/cart-drawer";
import { CheckoutForm, type CheckoutValues } from "./vietblock/checkout-form/checkout-form";
import { OrderTracker } from "./vietblock/order-tracker/order-tracker";
import type { OrderStatus } from "./vietblock/order-tracker/shared";
import "./vietblock/cart-drawer/styles.css";
import "./vietblock/checkout-form/styles.css";
import "./vietblock/order-tracker/styles.css";
import "./app.css";

const steps = ["cart", "checkout", "tracking"] as const;
type Step = (typeof steps)[number];
const copy: Record<Step, { name: string; title: string; help: string }> = {
  cart: {
    name: "Giỏ hàng",
    title: "Giỏ hàng của bạn",
    help: "Thử đổi số lượng rồi chọn Tiếp tục đặt hàng. Các món trong giỏ sẽ chuyển sang form đặt hàng.",
  },
  checkout: {
    name: "Đặt hàng",
    title: "Thông tin giao hàng",
    help: "Dùng dữ liệu mẫu để thử. Bạn có thể nhập Nguyễn Minh Anh, số 0900 000 000 và địa chỉ 12 Đường Mẫu, TP. Hồ Chí Minh.",
  },
  tracking: {
    name: "Theo dõi",
    title: "Theo dõi đơn của bạn",
    help: "Dùng ô Thử trạng thái hiển thị để xem các mốc giao hàng thay đổi.",
  },
};
const sampleItems = [
  { id: "sotay", name: "Sổ gáy vải", price: 129000, quantity: 1 },
  { id: "tuivai", name: "Túi vải Mộc", price: 189000, quantity: 2 },
];

function stepFromUrl(): Step {
  const requested = new URL(location.href).searchParams.get("step");
  return steps.find((step) => step === requested) ?? "cart";
}

function App() {
  const [step, setStep] = useState(stepFromUrl);
  const [items, setItems] = useState(sampleItems);
  const [recipient, setRecipient] = useState<CheckoutValues | null>(null);
  const [status, setStatus] = useState<OrderStatus>("shipping");
  const [dark, setDark] = useState(() => matchMedia("(prefers-color-scheme: dark)").matches);

  useEffect(() => {
    function syncStep() { setStep(stepFromUrl()); }
    window.addEventListener("popstate", syncStep);
    return () => window.removeEventListener("popstate", syncStep);
  }, []);
  useEffect(() => {
    document.documentElement.dataset.theme = dark ? "dark" : "light";
  }, [dark]);

  function goTo(next: Step) {
    if (next === step) return;
    const url = new URL(location.href);
    url.searchParams.set("step", next);
    history.pushState(null, "", url);
    setStep(next);
  }
  const checkout: NonNullable<CartDrawerProps["onCheckout"]> = (cart) => {
    setItems(cart);
    goTo("checkout");
  };
  function placeOrder(values: CheckoutValues) {
    setRecipient(values);
    setStatus("pending");
    goTo("tracking");
  }

  return (
    <>
      <header className="shop-header">
        <div className="shop-header-inner">
          <span className="shop-brand"><span aria-hidden="true">M</span> Tiệm Mộc</span>
          <div className="shop-actions">
            <button type="button" aria-pressed={dark} onClick={() => setDark(!dark)}>Giao diện tối</button>
            <a href="../../?lang=vi#blocks">Về VietBlock ↗</a>
          </div>
        </div>
      </header>
      <main className="shop-main">
        <div className="shop-intro">
          <p className="shop-kicker">Đặt hàng thử · Dữ liệu minh họa</p>
          <h1>{copy[step].title}</h1>
          <p className="shop-help">{copy[step].help}</p>
        </div>
        <nav className="shop-steps" aria-label="Các bước mua hàng">
          {steps.map((value, index) => (
            <button
              key={value}
              type="button"
              aria-current={value === step ? "step" : undefined}
              onClick={() => goTo(value)}
            >
              <span aria-hidden="true">{index + 1}</span> {copy[value].name}
            </button>
          ))}
        </nav>
        <div hidden={step !== "cart"}>
          <CartDrawer initialItems={sampleItems} onCheckout={checkout} />
        </div>
        {step === "checkout" && <CheckoutForm items={items} onSubmit={placeOrder} />}
        {step === "tracking" && (
          <OrderTracker
            orderId="MOC1050"
            status={status}
            customer={recipient?.name ?? "Nguyễn Minh Anh"}
            address={recipient?.address ?? "12 Đường Mẫu, TP. Hồ Chí Minh"}
            estimatedDelivery="Dự kiến giao trong 2–3 ngày"
            onStatusChange={setStatus}
          />
        )}
      </main>
    </>
  );
}

createRoot(document.getElementById("root")!).render(<App />);
