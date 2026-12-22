import React from "react";

export interface ChannelShareProps {
  locale?: "vi" | "en";
}
export function ChannelShare({ locale = "vi" }: ChannelShareProps = {}) {
  const t = (vi: string, en: string) => (locale === "vi" ? vi : en);
  const names =
    locale === "vi"
      ? ["Video", "Search", "Social"]
      : ["Video", "Search", "Social"];
  const values = [47, 30, 23];
  const [index, setIndex] = React.useState(0);

  return (
    <section
      className="vb-root vb-card vb-channel-share vx-box vx-layout-donut"
      lang={locale}
    >
      <header>
        <small>Độ Phủ　/　01</small>
        <h2>{t("Tỷ trọng kênh", "Channel mix")}</h2>
      </header>
      <div
        className="vx-wheel"
        key={index}
        style={{ "--value": values[index] + "%" } as React.CSSProperties}
      >
        <b>{values[index]}%</b>
      </div>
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
    </section>
  );
}
