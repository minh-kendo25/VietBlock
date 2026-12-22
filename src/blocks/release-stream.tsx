import React from "react";

export interface ReleaseStreamProps {
  locale?: "vi" | "en";
}
export function ReleaseStream({ locale = "vi" }: ReleaseStreamProps = {}) {
  const t = (vi: string, en: string) => (locale === "vi" ? vi : en);
  const names =
    locale === "vi"
      ? ["1.0 · Trình sửa", "1.1 · Đồng bộ", "1.2 · Cộng tác"]
      : ["1.0 · Editor", "1.1 · Sync", "1.2 · Multiplayer"];
  const [index, setIndex] = React.useState(0);
  const label = names[index];

  return (
    <section
      className="vb-root vb-card vb-release-stream vx-box vx-layout-timeline"
      lang={locale}
    >
      <header>
        <small>Ship Log　/　01</small>
        <h2>{t("Nhật ký phiên bản", "Release history")}</h2>
      </header>
      <div className="vx-line">
        {names.map((n, i) => (
          <button
            type="button"
            key={n}
            aria-pressed={i === index}
            onClick={() => setIndex(i)}
          >
            {n.split(" · ")[0]}
          </button>
        ))}
      </div>
      <div className="vx-big" key={index}>
        {label.split(" · ")[1]}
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
