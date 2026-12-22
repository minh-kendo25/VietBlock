import React from "react";

export interface AudioExtrasProps {
  locale?: "vi" | "en";
}
export function AudioExtras({ locale = "vi" }: AudioExtrasProps = {}) {
  const t = (vi: string, en: string) => (locale === "vi" ? vi : en);
  const names =
    locale === "vi"
      ? ["Cáp bện", "Hộp đựng", "Đệm tai"]
      : ["Braided cable", "Case", "Ear pads"];
  const values = [90, 180, 120];
  const cash = (n: number) =>
    Math.round(n * 1000).toLocaleString("vi-VN") + " ₫";
  const [qty, set] = React.useState([1, 0, 1]);
  return (
    <section
      className="vb-root vb-card vb-audio-extras vx-box vx-layout-cart"
      lang={locale}
    >
      <header>
        <small>Stereo　/　04</small>
        <h2>{t("Phụ kiện âm thanh", "Audio extras")}</h2>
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
