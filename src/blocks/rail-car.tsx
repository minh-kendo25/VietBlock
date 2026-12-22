import React from "react";

export interface RailCarProps {
  onCount?: (count: number) => void;
  rate?: number;
  locale?: "vi" | "en";
}
export function RailCar({ locale = "vi", onCount, rate }: RailCarProps = {}) {
  const t = (vi: string, en: string) => (locale === "vi" ? vi : en);
  const names =
    locale === "vi" ? ["01", "02", "03", "04"] : ["01", "02", "03", "04"];
  const cash = (n: number) =>
    Math.round(n * 1000).toLocaleString("vi-VN") + " ₫";
  const [picked, update] = React.useState([6, 7]);
  function select(next: number[]) {
    update(next);
    onCount?.(next.length);
  }
  const fare = rate ?? 90;
  return (
    <section
      className="vb-root vb-card vb-rail-car vx-box vx-layout-seats"
      lang={locale}
    >
      <header>
        <small>Chuyến Tàu　/　02</small>
        <h2>{t("Sơ đồ toa tàu", "Rail carriage")}</h2>
      </header>
      <div className="vx-screen">{t("Đầu tàu", "Engine")}</div>
      <div className="vx-seats">
        {Array.from({ length: 20 }, (_, i) => (
          <button
            type="button"
            key={i}
            disabled={[3, 12, 16].includes(i)}
            aria-pressed={picked.includes(i)}
            onClick={() =>
              select(
                picked.includes(i)
                  ? picked.filter((x) => x !== i)
                  : [...picked, i],
              )
            }
          >
            {names[Math.floor(i / 5)]}
            {(i % 5) + 1}
          </button>
        ))}
      </div>
      <output>
        {picked.length} {t("chỗ", "seats")}
        <b>{cash(picked.length * fare)}</b>
      </output>
    </section>
  );
}
