import React from "react";

export interface ReaderFontProps {
  articles?: { title: string; body: string }[];
  selected?: number;
  onSelect?: (index: number) => void;
  locale?: "vi" | "en";
}
export function ReaderFont({
  locale = "vi",
  articles,
  selected,
  onSelect,
}: ReaderFontProps = {}) {
  const t = (vi: string, en: string) => (locale === "vi" ? vi : en);
  const names = articles?.length
    ? articles.map((x) => x.title)
    : locale === "vi"
      ? ["Thành phố lúc bình minh", "Chợ nổi vào mùa", "Nhịp cầu qua sông"]
      : ["The city at dawn", "Floating market season", "Across the river"];
  const stories = articles?.length
    ? articles.map((x) => x.body)
    : locale === "vi"
      ? [
          "Sáu giờ sáng, những hàng quán đầu tiên mở cửa bên con kênh xanh.",
          "Từng ghe hàng chở đầy trái cây từ các vườn ven sông.",
          "Nhịp cầu mới nối hai khu dân cư dọc bờ sông.",
        ]
      : [
          "At six, the first shops open along the canal.",
          "Boats bring fresh fruit from riverside orchards.",
          "A new bridge joins two riverside neighbourhoods.",
        ];
  const [local, update] = React.useState(0);
  const index = Math.max(0, Math.min(selected ?? local, names.length - 1));
  function setIndex(i: number) {
    update(i);
    onSelect?.(i);
  }
  const label = names[index];
  const [font, resize] = React.useState(18);
  return (
    <section
      className="vb-root vb-card vb-reader-font vx-box vx-layout-reader"
      lang={locale}
    >
      <header>
        <small>Nhật Báo　/　02</small>
        <h2>{t("Cỡ chữ bài báo", "Reading size")}</h2>
      </header>
      <div className="vx-row">
        <span>{label}</span>
        <button type="button" onClick={() => resize(Math.max(14, font - 2))}>
          A−
        </button>
        <button type="button" onClick={() => resize(Math.min(32, font + 2))}>
          A+
        </button>
      </div>
      <p className="vx-prose" style={{ fontSize: font }}>
        {stories[index]}
      </p>
      <div className="vx-row">
        <button
          type="button"
          aria-label={t("Trước", "Previous")}
          onClick={() => setIndex((index + names.length - 1) % names.length)}
        >
          ←
        </button>
        <span>
          {index + 1} / {names.length}
        </span>
        <button
          type="button"
          aria-label={t("Tiếp", "Next")}
          onClick={() => setIndex((index + 1) % names.length)}
        >
          →
        </button>
      </div>
    </section>
  );
}
