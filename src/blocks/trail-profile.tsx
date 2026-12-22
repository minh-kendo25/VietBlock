import React from "react";

export interface TrailProfileProps {
  locale?: "vi" | "en";
}
export function TrailProfile({ locale = "vi" }: TrailProfileProps = {}) {
  const t = (vi: string, en: string) => (locale === "vi" ? vi : en);
  const names =
    locale === "vi"
      ? ["Đồi thông", "Thác", "Đỉnh"]
      : ["Pine hill", "Waterfall", "Peak"];
  const values = [66, 38, 91];
  const [index, setIndex] = React.useState(0);
  const [point, move] = React.useState(6);
  const series = values
    .map((v, i) => [
      v * 0.54,
      v * 0.65 + i * 4,
      v * 0.45,
      v * 0.87 - i * 6,
      v * 0.72,
      v * 0.96,
      v,
    ])
    .map((row) => row.map(Math.round))[index];
  return (
    <section
      className="vb-root vb-card vb-trail-profile vx-box vx-layout-trend"
      lang={locale}
    >
      <header>
        <small>Đường Mòn　/　01</small>
        <h2>{t("Địa hình cung đường", "Trail elevation")}</h2>
      </header>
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
      <svg className="vx-plot" viewBox="0 0 320 122" aria-hidden="true">
        <path
          key={index}
          pathLength={1}
          fill="none"
          stroke="currentColor"
          strokeWidth="3"
          d={series
            .map((v, i) => (i ? "L" : "M") + (10 + i * 50) + " " + (110 - v))
            .join(" ")}
        />
        {series.map((v, i) => (
          <circle
            key={i}
            cx={10 + i * 50}
            cy={110 - v}
            r={point === i ? 7 : 3}
            fill="currentColor"
          />
        ))}
      </svg>
      <input
        type="range"
        aria-label={t("Mốc", "Point")}
        min={0}
        max={6}
        value={point}
        onChange={(e) => move(+e.target.value)}
      />
      <output>
        0{point + 1} / 07<b>{series[point]} m</b>
      </output>
    </section>
  );
}
