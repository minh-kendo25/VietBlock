import React from "react";

export interface BookSampleProps {
  locale?: "vi" | "en";
}
export function BookSample({ locale = "vi" }: BookSampleProps = {}) {
  const t = (vi: string, en: string) => (locale === "vi" ? vi : en);
  const names =
    locale === "vi"
      ? ["Con đường qua miền gió", "Ngôi nhà cuối phố", "Một chuyến đò"]
      : ["A road through the wind", "The last house", "A ferry crossing"];
  const stories =
    locale === "vi"
      ? [
          "Từng đợt gió ùa qua cửa sổ. Tôi mở bản đồ và đi tìm tên một ngọn đồi.",
          "Căn gác có hai ô cửa, một nhìn ra phố, một nhìn vào khoảng trời mùa thu.",
          "Tôi nhận ra tiếng mái chèo quen thuộc từ bên kia sông.",
        ]
      : [
          "Gusts came through the window. I opened a map to find a hill.",
          "The attic had two windows, one on the street and one on the autumn sky.",
          "I knew the sound of the oars across the river.",
        ];
  const [index, setIndex] = React.useState(0);
  const label = names[index];
  const [font, resize] = React.useState(18);
  return (
    <section
      className="vb-root vb-card vb-book-sample vx-box vx-layout-reader"
      lang={locale}
    >
      <header>
        <small>Mọt Sách　/　02</small>
        <h2>{t("Đọc thử sách", "Book excerpt")}</h2>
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
          onClick={() => setIndex((index + 2) % 3)}
        >
          ←
        </button>
        <span>{index + 1} / 3</span>
        <button
          type="button"
          aria-label={t("Tiếp", "Next")}
          onClick={() => setIndex((index + 1) % 3)}
        >
          →
        </button>
      </div>
    </section>
  );
}
