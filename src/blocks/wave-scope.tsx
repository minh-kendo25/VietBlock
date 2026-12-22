import React from "react";

export interface WaveScopeProps {
  locale?: "vi" | "en";
}
export function WaveScope({ locale = "vi" }: WaveScopeProps = {}) {
  const t = (vi: string, en: string) => (locale === "vi" ? vi : en);
  const names =
    locale === "vi"
      ? ["Sin", "Xung", "Tam giác"]
      : ["Sine", "Square", "Triangle"];
  const [index, setIndex] = React.useState(0);
  const [hz, set] = React.useState(4);
  const points = Array.from({ length: 321 }, (_, i) => {
    const y = Math.sin((i * hz * Math.PI) / 160);
    return (
      i +
      "," +
      (60 +
        40 *
          (index === 0
            ? y
            : index === 1
              ? Math.sign(y)
              : (2 * Math.asin(y)) / Math.PI))
    );
  }).join(" ");
  return (
    <section
      className="vb-root vb-card vb-wave-scope vx-box vx-layout-wave"
      lang={locale}
    >
      <header>
        <small>Mạch Số　/　01</small>
        <h2>{t("Máy hiện sóng", "Oscilloscope")}</h2>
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
      <svg
        key={index}
        className="vx-plot"
        viewBox="0 0 320 120"
        aria-hidden="true"
      >
        <polyline
          fill="none"
          strokeWidth="2.5"
          stroke="currentColor"
          pathLength={1}
          points={points}
        />
        <polyline
          aria-hidden="true"
          fill="none"
          points={points}
          className="vx-sweep"
          pathLength={1}
        />
      </svg>
      <input
        type="range"
        min={1}
        max={12}
        aria-label="Hz"
        value={hz}
        onChange={(e) => set(+e.target.value)}
      />
      <output>{hz} Hz</output>
    </section>
  );
}
