import React from "react";

export interface SlideIndexProps {
  locale?: "vi" | "en";
}
export function SlideIndex({ locale = "vi" }: SlideIndexProps = {}) {
  const t = (vi: string, en: string) => (locale === "vi" ? vi : en);
  const names =
    locale === "vi"
      ? ["Lá thông", "Rêu đá", "Lục bình", "Dương xỉ"]
      : ["Pine", "Moss", "Hyacinth", "Fern"];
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
      className="vb-root vb-card vb-slide-index vx-box vx-layout-search"
      lang={locale}
    >
      <header>
        <small>Vi Cảnh　/　02</small>
        <h2>{t("Tủ tiêu bản", "Specimen library")}</h2>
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
