import React from "react";

export interface ReferrerListProps {
  locale?: "vi" | "en";
}
export function ReferrerList({ locale = "vi" }: ReferrerListProps = {}) {
  const t = (vi: string, en: string) => (locale === "vi" ? vi : en);
  const names =
    locale === "vi"
      ? ["Threads", "Facebook", "X"]
      : ["Threads", "Facebook", "X"];
  const values = [834, 1260, 327];
  const [asc, set] = React.useState(true);
  return (
    <section
      className="vb-root vb-card vb-referrer-list vx-box vx-layout-sort"
      lang={locale}
    >
      <header>
        <small>Dòng Khách　/　02</small>
        <h2>{t("Lượt giới thiệu", "Referral visits")}</h2>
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
            <b>{x.value}</b>
          </div>
        ))}
    </section>
  );
}
