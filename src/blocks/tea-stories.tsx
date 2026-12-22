import React from "react";

export interface TeaStoriesProps {
  locale?: "vi" | "en";
}
export function TeaStories({ locale = "vi" }: TeaStoriesProps = {}) {
  const t = (vi: string, en: string) => (locale === "vi" ? vi : en);
  const names =
    locale === "vi"
      ? ["Trà xanh đồi cao", "Ô long rang", "Sen đầu hạ"]
      : ["Highland green tea", "Roasted oolong", "Summer lotus"];
  const stories =
    locale === "vi"
      ? [
          "Chồi non được hái khi sương còn đọng bên sườn núi.",
          "Mẻ rang cuối để lại dư vị hạt dẻ.",
          "Những cánh trà được ướp cùng gạo sen trắng.",
        ]
      : [
          "Young shoots are picked in the morning mist.",
          "The last roast brings out notes of chestnut.",
          "Tea leaves rest among white lotus stamens.",
        ];
  const [index, setIndex] = React.useState(0);
  const label = names[index];

  return (
    <section
      className="vb-root vb-card vb-tea-stories vx-box vx-layout-story"
      lang={locale}
    >
      <header>
        <small>Hiên Trà　/　01</small>
        <h2>{t("Chuyện lá trà", "Tea origins")}</h2>
      </header>
      <div key={index} className="vx-story">
        <div
          className="vx-art"
          style={{ "--turn": index * 63 + "deg" } as React.CSSProperties}
        />
        <div>
          <small>0{index + 1} / 03</small>
          <strong>{label}</strong>
          <p>{stories[index]}</p>
        </div>
      </div>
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
