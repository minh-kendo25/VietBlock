import React from "react";

export interface ProduceBagProps {
  onBag?: (items: { name: string; price: number; qty: number }[]) => void;
  locale?: "vi" | "en";
}
export function ProduceBag({ locale = "vi", onBag }: ProduceBagProps = {}) {
  const t = (vi: string, en: string) => (locale === "vi" ? vi : en);
  const names =
    locale === "vi"
      ? ["Cà chua", "Bí đỏ", "Cải xanh"]
      : ["Tomato", "Pumpkin", "Greens"];
  const values = [18, 26, 12];
  const cash = (n: number) =>
    Math.round(n * 1000).toLocaleString("vi-VN") + " ₫";
  const [qty, set] = React.useState([0, 0, 0]);
  function adjust(index: number, d: number) {
    const next = qty.map((q, i) => q + (index === i ? d : 0));
    set(next);
    onBag?.(
      next
        .map((qty, i) => ({ name: names[i], price: values[i] * 1000, qty }))
        .filter((row) => row.qty > 0),
    );
  }
  return (
    <section
      className="vb-root vb-card vb-produce-bag vx-box vx-layout-cart"
      lang={locale}
    >
      <header>
        <small>Chợ Sáng　/　01</small>
        <h2>{t("Giỏ rau củ", "Produce bag")}</h2>
      </header>
      {names.map((n, i) => (
        <div className="vx-row" key={n}>
          <span>
            {n}
            <small>{cash(values[i])}</small>
          </span>
          <button
            type="button"
            aria-label={"− " + n}
            disabled={!qty[i]}
            onClick={() => adjust(i, -1)}
          >
            −
          </button>
          <b>{qty[i]}</b>
          <button
            type="button"
            aria-label={"+ " + n}
            onClick={() => adjust(i, 1)}
          >
            +
          </button>
        </div>
      ))}
      <output>
        {t("Tạm tính", "Subtotal")}
        <b key={qty.join("-")}>
          {cash(qty.reduce((a, q, i) => a + q * values[i], 0))}
        </b>
      </output>
    </section>
  );
}
