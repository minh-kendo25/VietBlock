import React from "react";

export interface TrailGuideProps {
  locale?: "vi" | "en";
}
export function TrailGuide({ locale = "vi" }: TrailGuideProps = {}) {
  const t = (vi: string, en: string) => (locale === "vi" ? vi : en);
  const names =
    locale === "vi"
      ? ["Suối", "Đồi cỏ", "Thung lũng", "Cầu gỗ"]
      : ["Stream", "Grass hill", "Valley", "Bridge"];
  const [q, set] = React.useState("");
  const norm = (s: string) =>
    s
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replaceAll("đ", "d");
  const hits = names.filter((x) => norm(x).includes(norm(q.trim())));
  return (
    <section
      className="vb-root vb-card vb-trail-guide vx-box vx-layout-search"
      lang={locale}
    >
      <header>
        <small>Đường Mòn　/　02</small>
        <h2>{t("Tra cứu điểm nghỉ", "Rest stop finder")}</h2>
      </header>
      <input
        type="search"
        value={q}
        onChange={(e) => set(e.target.value)}
        aria-label={t("Tìm", "Search")}
        placeholder={t("Tìm kiếm…", "Search…")}
      />
      {hits.map((x) => (
        <div key={x} className="vx-row">
          <small>0{names.indexOf(x) + 1}</small>
          {x}
        </div>
      ))}
      <output>
        {hits.length} {t("kết quả", "results")}
      </output>
    </section>
  );
}
