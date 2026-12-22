import React from "react";

export interface RailFareProps {
  count?: number;
  onRate?: (amount: number) => void;
  locale?: "vi" | "en";
}
export function RailFare({ locale = "vi", count, onRate }: RailFareProps = {}) {
  const t = (vi: string, en: string) => (locale === "vi" ? vi : en);
  const names =
    locale === "vi"
      ? ["Ngồi mềm", "Giường nằm", "Khoang riêng"]
      : ["Soft seat", "Berth", "Cabin"];
  const values = [90, 180, 320];
  const cash = (n: number) =>
    Math.round(n * 1000).toLocaleString("vi-VN") + " ₫";
  const [index, setIndex] = React.useState(0);
  const [qty, set] = React.useState(2);
  const amount = count ?? qty;
  return (
    <section
      className="vb-root vb-card vb-rail-fare vx-box vx-layout-scale"
      lang={locale}
    >
      <header>
        <small>Chuyến Tàu　/　03</small>
        <h2>{t("Giá vé tàu", "Rail fares")}</h2>
      </header>
      <div className="vx-tabs">
        {names.map((n, i) => (
          <button
            type="button"
            key={n}
            aria-pressed={index === i}
            onClick={() => {
              setIndex(i);
              onRate?.(values[i]);
            }}
          >
            {n}
          </button>
        ))}
      </div>
      <div className="vx-big" key={index}>
        {cash(values[index] * amount)}
      </div>
      {count === undefined && (
        <input
          aria-label={t("vé", "tickets")}
          type="range"
          min={1}
          max={10}
          value={amount}
          onChange={(e) => set(+e.target.value)}
        />
      )}
      <output>
        {amount} {t("vé", "tickets")}
        <b>× {cash(values[index])}</b>
      </output>
    </section>
  );
}
