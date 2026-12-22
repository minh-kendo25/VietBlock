import React from "react";

export interface StreetMenuProps {
  locale?: "vi" | "en";
}
export function StreetMenu({ locale = "vi" }: StreetMenuProps = {}) {
  const t = (vi: string, en: string) => (locale === "vi" ? vi : en);
  const names =
    locale === "vi"
      ? ["Phở bò", "Bún chả", "Nem"]
      : ["Beef pho", "Grilled pork", "Spring rolls"];
  const values = [65, 55, 32];
  const cash = (n: number) =>
    Math.round(n * 1000).toLocaleString("vi-VN") + " ₫";
  const [qty, set] = React.useState([1, 0, 1]);
  return (
    <section
      className="vb-root vb-card vb-street-menu vx-box vx-layout-cart"
      lang={locale}
    >
      <header>
        <small>Bếp Phố　/　01</small>
        <h2>{t("Thực đơn bếp Việt", "Vietnamese menu")}</h2>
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
            onClick={() => set(qty.map((q, k) => q - Number(k === i)))}
          >
            −
          </button>
          <b>{qty[i]}</b>
          <button
            type="button"
            aria-label={"+ " + n}
            onClick={() => set(qty.map((q, k) => q + Number(k === i)))}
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
