import React from "react";

export interface RailPassProps {
  stop?: string;
  locale?: "vi" | "en";
}
export function RailPass({ locale = "vi", stop }: RailPassProps = {}) {
  const t = (vi: string, en: string) => (locale === "vi" ? vi : en);
  const names =
    locale === "vi"
      ? ["Huế", "Đà Nẵng", "Nha Trang"]
      : ["Hue", "Da Nang", "Nha Trang"];
  const [index, setIndex] = React.useState(0);
  const label = stop ?? names[index];
  const [text, set] = React.useState("");
  return (
    <section
      className="vb-root vb-card vb-rail-pass vx-box vx-layout-stamp"
      lang={locale}
    >
      <header>
        <small>Chuyến Tàu　/　04</small>
        <h2>{t("Thẻ hành lý", "Luggage tag")}</h2>
      </header>
      <div className="vx-stamp" key={index}>
        <small>{label} / 026</small>
        <strong>{text || label}</strong>
        <i />
      </div>
      <input
        maxLength={24}
        placeholder={t("Nhập chữ…", "Type here…")}
        aria-label={t("Nội dung", "Text")}
        value={text}
        onChange={(e) => set(e.target.value)}
      />
      {!stop && (
        <div className="vx-tabs">
          {names.map((n, i) => (
            <button
              type="button"
              key={n}
              aria-pressed={index === i}
              onClick={() => {
                setIndex(i);
              }}
            >
              {n}
            </button>
          ))}
        </div>
      )}
    </section>
  );
}
