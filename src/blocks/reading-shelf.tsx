import React from "react";

export interface ReadingShelfProps {
  articles?: { title: string; body: string }[];
  selected?: number;
  onSelect?: (index: number) => void;
  locale?: "vi" | "en";
}
export function ReadingShelf({
  locale = "vi",
  articles,
  selected,
  onSelect,
}: ReadingShelfProps = {}) {
  const t = (vi: string, en: string) => (locale === "vi" ? vi : en);
  const names = articles?.length
    ? articles.map((x) => x.title)
    : locale === "vi"
      ? ["Bản tin sáng", "Phóng sự ảnh", "Góc nhìn"]
      : ["Morning digest", "Photo essay", "Opinion"];
  const [saved, set] = React.useState<number[]>([]);
  const [only, filter] = React.useState(false);
  return (
    <section
      className="vb-root vb-card vb-reading-shelf vx-box vx-layout-save"
      lang={locale}
    >
      <header>
        <small>Nhật Báo　/　03</small>
        <h2>{t("Danh sách đọc sau", "Reading queue")}</h2>
      </header>
      <button type="button" aria-pressed={only} onClick={() => filter(!only)}>
        {t("Đã lưu", "Saved")} · {saved.length}
      </button>
      {names.map((n, i) =>
        !only || saved.includes(i) ? (
          <div className="vx-row" key={n}>
            {onSelect && (
              <button
                type="button"
                aria-pressed={selected === i}
                onClick={() => onSelect(i)}
              >
                {n}
              </button>
            )}
            <button
              aria-label={t("Lưu ", "Save ") + n}
              type="button"
              aria-pressed={saved.includes(i)}
              onClick={() =>
                set(
                  saved.includes(i)
                    ? saved.filter((k) => k !== i)
                    : [...saved, i],
                )
              }
            >
              {!onSelect && <span>{n}</span>}
              {saved.includes(i) ? "♥" : "♡"}
            </button>
          </div>
        ) : null,
      )}
      {only && !saved.length && <p>{t("Chưa lưu mục nào", "Nothing saved")}</p>}
    </section>
  );
}
