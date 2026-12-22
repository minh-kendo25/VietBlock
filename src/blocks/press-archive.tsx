import React from "react";

export interface PressArchiveProps {
  articles?: { title: string; body: string }[];
  selected?: number;
  onSelect?: (index: number) => void;
  locale?: "vi" | "en";
}
export function PressArchive({
  locale = "vi",
  articles,
  selected,
  onSelect,
}: PressArchiveProps = {}) {
  const t = (vi: string, en: string) => (locale === "vi" ? vi : en);
  const names = articles?.length
    ? articles.map((x) => x.title)
    : locale === "vi"
      ? ["Tháng 3 · Sông", "Tháng 6 · Núi", "Tháng 9 · Đảo", "Tháng 12 · Phố"]
      : [
          "March · Rivers",
          "June · Mountains",
          "September · Islands",
          "December · City",
        ];
  const [local, pick] = React.useState(-1);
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
      className="vb-root vb-card vb-press-archive vx-box vx-layout-search"
      lang={locale}
    >
      <header>
        <small>Nhật Báo　/　04</small>
        <h2>{t("Kho số báo", "Issue archive")}</h2>
      </header>
      <input
        type="search"
        value={q}
        onChange={(e) => set(e.target.value)}
        aria-label={t("Tìm", "Search")}
        placeholder={t("Tìm kiếm…", "Search…")}
      />
      {hits.map((x) => (
        <button
          type="button"
          key={x}
          className="vx-row"
          aria-pressed={(selected ?? local) === names.indexOf(x)}
          onClick={() => {
            pick(names.indexOf(x));
            onSelect?.(names.indexOf(x));
          }}
        >
          <small>0{names.indexOf(x) + 1}</small>
          {x}
        </button>
      ))}
      <output>
        {hits.length} {t("kết quả", "results")}
      </output>
    </section>
  );
}
