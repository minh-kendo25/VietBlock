import React from "react";

export interface RegionPingProps {
  locale?: "vi" | "en";
}
export function RegionPing({ locale = "vi" }: RegionPingProps = {}) {
  const t = (vi: string, en: string) => (locale === "vi" ? vi : en);
  const names =
    locale === "vi"
      ? ["Tokyo", "Hà Nội", "Seoul", "Singapore"]
      : ["Tokyo", "Hanoi", "Seoul", "Singapore"];
  const values = [48, 14, 59, 34];
  const [asc, set] = React.useState(true);
  return (
    <section
      className="vb-root vb-card vb-region-ping vx-box vx-layout-sort"
      lang={locale}
    >
      <header>
        <small>Cloud Nine　/　02</small>
        <h2>{t("Độ trễ theo vùng", "Region latency")}</h2>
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
            <b>{x.value} ms</b>
          </div>
        ))}
    </section>
  );
}
