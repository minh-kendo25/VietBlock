import React from "react";

export interface SnackBoxProps {
  onExtras?: (value: number) => void;
  locale?: "vi" | "en";
}
export function SnackBox({ locale = "vi", onExtras }: SnackBoxProps = {}) {
  const t = (vi: string, en: string) => (locale === "vi" ? vi : en);
  const names =
    locale === "vi"
      ? ["Bắp caramel", "Trà đào", "Combo đôi"]
      : ["Caramel", "Peach tea", "Duo combo"];
  const values = [45, 25, 95];
  const cash = (n: number) =>
    Math.round(n * 1000).toLocaleString("vi-VN") + " ₫";
  const [qty, set] = React.useState([0, 0, 0]);
  const subtotal = qty.reduce((a, q, i) => a + q * values[i], 0);
  React.useEffect(() => {
    onExtras?.(subtotal * 1000);
  }, [subtotal, onExtras]);
  return (
    <section
      className="vb-root vb-card vb-snack-box vx-box vx-layout-cart"
      lang={locale}
    >
      <header>
        <small>Rạp Đèn　/　04</small>
        <h2>{t("Bắp và nước", "Snack counter")}</h2>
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
        <b key={qty.join("-")}>{cash(subtotal)}</b>
      </output>
    </section>
  );
}
