import React from "react";

export interface DailyFeatureProps {
  articles?: { title: string; body: string }[];
  selected?: number;
  onSelect?: (index: number) => void;
  locale?: "vi" | "en";
}
export function DailyFeature({
  locale = "vi",
  articles,
  selected,
  onSelect,
}: DailyFeatureProps = {}) {
  const t = (vi: string, en: string) => (locale === "vi" ? vi : en);
  const names = articles?.length
    ? articles.map((x) => x.title)
    : locale === "vi"
      ? [
          "Phố sách mở cửa tới khuya",
          "Bảo tàng đón khách đêm",
          "Tuyến tàu mới ven biển",
        ]
      : [
          "Book street stays open late",
          "Museum launches night tours",
          "New coastal railway",
        ];
  const stories = articles?.length
    ? articles.map((x) => x.body)
    : locale === "vi"
      ? [
          "Các gian hàng sáng đèn đến 22 giờ trong ba tối cuối tuần.",
          "Khách có thể đăng ký chuyến tham quan sau hoàng hôn.",
          "Đoàn tàu dừng tại ba ga nhỏ dọc bờ biển.",
        ]
      : [
          "Stalls stay open until 10 pm on weekend nights.",
          "Visitors can book a tour after sunset.",
          "The train calls at three small coastal stations.",
        ];
  const [local, update] = React.useState(0);
  const index = Math.max(0, Math.min(selected ?? local, names.length - 1));
  function setIndex(i: number) {
    update(i);
    onSelect?.(i);
  }
  const label = names[index];

  return (
    <section
      className="vb-root vb-card vb-daily-feature vx-box vx-layout-story"
      lang={locale}
    >
      <header>
        <small>Nhật Báo　/　01</small>
        <h2>{t("Tiêu điểm hôm nay", "Today's front page")}</h2>
      </header>
      <div key={index} className="vx-story">
        <div
          className="vx-art"
          style={{ "--turn": index * 63 + "deg" } as React.CSSProperties}
        />
        <div>
          <small>
            0{index + 1} / {names.length}
          </small>
          <strong>{label}</strong>
          <p>
            {articles ? stories[index].split(". ")[0] + "." : stories[index]}
          </p>
        </div>
      </div>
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
