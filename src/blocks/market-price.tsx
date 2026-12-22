import React from "react";

export interface MarketPriceProps {
  onStall?: (item?: { name: string; price: number; qty: number }) => void;
  locale?: "vi" | "en";
}
export function MarketPrice({ locale = "vi", onStall }: MarketPriceProps = {}) {
  const t = (vi: string, en: string) => (locale === "vi" ? vi : en);
  const names =
    locale === "vi"
      ? ["Quầy A", "Quầy B", "Quầy C"]
      : ["Stall A", "Stall B", "Stall C"];
  const values = [58, 45, 52];
  const [stall, pick] = React.useState("");
  const [asc, set] = React.useState(true);
  return (
    <section
      className="vb-root vb-card vb-market-price vx-box vx-layout-sort"
      lang={locale}
    >
      <header>
        <small>Chợ Sáng　/　02</small>
        <h2>{t("Giá bơ theo quầy", "Avocado prices")}</h2>
      </header>
      <small>
        {t(
          "Chọn một quầy để thêm 1 kg bơ",
          "Choose a stall to add 1 kg of avocado",
        )}
      </small>
      <button type="button" onClick={() => set(!asc)}>
        {asc
          ? t("Thấp đến cao ↑", "Low to high ↑")
          : t("Cao đến thấp ↓", "High to low ↓")}
      </button>
      {names
        .map((name, i) => ({ name, value: values[i] }))
        .sort((a, b) => (a.value - b.value) * (asc ? 1 : -1))
        .map((x, i) => (
          <button
            type="button"
            className="vx-row"
            key={x.name}
            aria-pressed={stall === x.name}
            onClick={() => {
              const next = stall === x.name ? "" : x.name;
              pick(next);
              onStall?.(
                next
                  ? {
                      name: t("Bơ · ", "Avocado · ") + next,
                      price: x.value * 1000,
                      qty: 1,
                    }
                  : undefined,
              );
            }}
          >
            <small>0{i + 1}</small>
            <span>{x.name}</span>
            <b>{x.value} k ₫</b>
          </button>
        ))}
    </section>
  );
}
