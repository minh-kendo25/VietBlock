import React from "react";

export interface SneakerSortProps {
  locale?: "vi" | "en";
}
export function SneakerSort({ locale = "vi" }: SneakerSortProps = {}) {
  const t = (vi: string, en: string) => (locale === "vi" ? vi : en);
  const names =
    locale === "vi" ? ["Sprint", "Track", "Flex"] : ["Sprint", "Track", "Flex"];
  const values = [895, 720, 990];
  const [asc, set] = React.useState(true);
  return (
    <section
      className="vb-root vb-card vb-sneaker-sort vx-box vx-layout-sort"
      lang={locale}
    >
      <header>
        <small>Bước Nhẹ　/　01</small>
        <h2>{t("Xếp giá giày", "Sneaker prices")}</h2>
      </header>
      <button type="button" onClick={() => set(!asc)}>
        {asc
          ? t("Thấp đến cao ↑", "Low to high ↑")
          : t("Cao đến thấp ↓", "High to low ↓")}
      </button>
      {names
        .map((name, i) => ({ name, value: values[i] }))
        .sort((a, b) => (a.value - b.value) * (asc ? 1 : -1))
        .map((x, i) => (
          <div className="vx-row" key={x.name}>
            <small>0{i + 1}</small>
            <span>{x.name}</span>
            <b>{x.value} k ₫</b>
          </div>
        ))}
    </section>
  );
}
