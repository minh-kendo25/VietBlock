import React from "react";

export interface RooftopTicketsProps {
  locale?: "vi" | "en";
}
export function RooftopTickets({ locale = "vi" }: RooftopTicketsProps = {}) {
  const t = (vi: string, en: string) => (locale === "vi" ? vi : en);
  const names =
    locale === "vi"
      ? ["Vé sân thượng", "Kèm đồ uống", "Vé chăn ấm"]
      : ["Rooftop ticket", "Drink included", "Blanket included"];
  const values = [85, 105, 125];
  const cash = (n: number) =>
    Math.round(n * 1000).toLocaleString("vi-VN") + " ₫";
  const [index, setIndex] = React.useState(0);
  const [amount, set] = React.useState(2);
  return (
    <section
      className="vb-root vb-card vb-rooftop-tickets vx-box vx-layout-scale"
      lang={locale}
    >
      <header>
        <small>Rạp Trên Mây　/　02</small>
        <h2>{t("Đặt vé nhóm", "Group booking")}</h2>
      </header>
      <div className="vx-tabs">
        {names.map((n, i) => (
          <button
            type="button"
            key={n}
            aria-pressed={index === i}
            onClick={() => {
              setIndex(i);
            }}
          >
            {n}
          </button>
        ))}
      </div>
      <div className="vx-big" key={index}>
        {cash(values[index] * amount)}
      </div>
      <input
        aria-label={t("vé", "tickets")}
        type="range"
        min={1}
        max={8}
        value={amount}
        onChange={(e) => set(+e.target.value)}
      />
      <output>
        {amount} {t("vé", "tickets")}
        <b>× {cash(values[index])}</b>
      </output>
    </section>
  );
}
