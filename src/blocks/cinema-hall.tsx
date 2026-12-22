import React from "react";

export interface CinemaHallProps {
  onSeats?: (value: { numbers: string[]; total: number }) => void;
  locale?: "vi" | "en";
}
export function CinemaHall({ locale = "vi", onSeats }: CinemaHallProps = {}) {
  const t = (vi: string, en: string) => (locale === "vi" ? vi : en);
  const names = ["A", "B", "C", "D", "E", "F"];
  const cash = (n: number) =>
    Math.round(n * 1000).toLocaleString("vi-VN") + " ₫";
  const [picked, select] = React.useState<number[]>([]);
  const total = picked.reduce((sum, id) => sum + (id >= 32 ? 140 : 95), 0);
  React.useEffect(() => {
    onSeats?.({
      numbers: picked.map(
        (i) => String.fromCharCode(65 + Math.floor(i / 8)) + ((i % 8) + 1),
      ),
      total: total * 1000,
    });
  }, [picked, onSeats]);
  return (
    <section
      className="vb-root vb-card vb-cinema-hall vx-box vx-layout-seats"
      lang={locale}
    >
      <header>
        <small>Rạp Đèn　/　03</small>
        <h2>{t("Chọn ghế rạp", "Cinema seats")}</h2>
      </header>
      <div className="vx-screen">{t("Màn chiếu", "Screen")}</div>
      <div className="vx-seats">
        {Array.from({ length: 48 }, (_, i) => (
          <button
            type="button"
            key={i}
            data-premium={i >= 32}
            disabled={[3, 4, 12, 15, 16, 26, 27, 38, 42].includes(i)}
            aria-pressed={picked.includes(i)}
            onClick={() =>
              select(
                picked.includes(i)
                  ? picked.filter((x) => x !== i)
                  : [...picked, i],
              )
            }
          >
            {names[Math.floor(i / 8)]}
            {(i % 8) + 1}
          </button>
        ))}
      </div>
      <small>
        {t(
          "A–D · 95.000 ₫　 E–F · 140.000 ₫　 Gạch ngang · đã bán",
          "A–D · 95,000 ₫　 E–F · 140,000 ₫　 Struck out · sold",
        )}
      </small>
      <output>
        {picked.length} {t("chỗ", "seats")}
        <b>{cash(total)}</b>
      </output>
    </section>
  );
}
