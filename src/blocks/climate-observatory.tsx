import React, { useState } from "react";
import { useMotionEnabled } from "./theme-frame";

const metrics = [
  {
    id: "temperature",
    vi: "Nhiệt độ",
    en: "Temperature",
    unit: "°C",
    max: 40,
    values: [20, 21, 24, 27, 29, 31, 32, 31, 28, 26, 23, 20],
  },
  {
    id: "rain",
    vi: "Lượng mưa",
    en: "Rainfall",
    unit: "mm",
    max: 240,
    values: [33, 22, 57, 85, 158, 174, 217, 204, 151, 160, 91, 41],
  },
  {
    id: "humidity",
    vi: "Độ ẩm",
    en: "Humidity",
    unit: "%",
    max: 100,
    values: [73, 68, 63, 65, 74, 80, 84, 86, 78, 79, 77, 72],
  },
] as const;

const months = {
  vi: ["T1", "T2", "T3", "T4", "T5", "T6", "T7", "T8", "T9", "T10", "T11", "T12"],
  en: [
    "Jan", "Feb", "Mar", "Apr", "May", "Jun",
    "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
  ],
};

const axisTicks = [1, 0.75, 0.5, 0.25, 0] as const;
type Weather = (typeof metrics)[number]["id"];

const rain = Array.from({ length: 26 }, (_, index) => ({
  left: (index * 37 + 7) % 101,
  top: -16 + ((index * 53 + 11) % 122),
  length: 12 + ((index * 17 + 2) % 23),
  speed: 0.8 + ((index * 13 + 4) % 16) / 20,
  phase: -((index * 19 + 3) % 31) / 13,
}));

function WeatherScene({ weather, strength }: { weather: Weather; strength: number }) {
  return (
    <div
      className="vb-weather-scene"
      aria-hidden="true"
      style={{ "--weather-strength": strength } as React.CSSProperties}
    >
      {weather === "temperature" && (
        <>
          <i className="vb-weather-rays" />
          <i className="vb-weather-sun" />
        </>
      )}
      <div className="vb-weather-ridge"><i /><i /></div>
      {weather === "rain" && (
        <div className="vb-weather-rain">
          {rain.map(({ left, top, length, speed, phase }) => (
            <i
              key={left}
              style={
                {
                  "--drop-left": `${left}%`,
                  "--drop-top": `${top}%`,
                  "--drop-length": `${length}px`,
                  "--drop-speed": `${speed}s`,
                  "--drop-phase": `${phase}s`,
                } as React.CSSProperties
              }
            />
          ))}
        </div>
      )}
      {weather === "humidity" && <div className="vb-weather-mist"><i /><i /><i /></div>}
    </div>
  );
}

export interface ClimateObservatoryProps {
  locale?: "vi" | "en";
  preview?: boolean;
}

export function ClimateObservatory({ locale = "vi", preview = false }: ClimateObservatoryProps) {
  const en = locale === "en";
  const motion = useMotionEnabled();
  const [metricIndex, setMetricIndex] = useState(0);
  const [month, setMonth] = useState(6);
  const [half, setHalf] = useState<0 | 1>(1);
  const metric = metrics[metricIndex];
  const monthLabels = months[locale];
  const offset = half * 6;
  const range = metric.values.slice(offset, offset + 6);
  const average = range.reduce((sum, value) => sum + value, 0) / range.length;
  const displayMonth = (index: number) =>
    en ? monthLabels[index] : `Tháng ${index + 1}`;

  return (
    <section
      className="vb-root vb-academic vb-climate"
      data-metric={metric.id}
      data-weather-motion={motion && !preview ? "on" : "off"}
      lang={locale}
    >
      <header className="vb-climate-header">
        <WeatherScene key={metric.id} weather={metric.id} strength={metric.values[month] / metric.max} />
        <div className="vb-climate-heading">
          <p className="vb-academic-kicker">
            {en ? "Climate observatory" : "Đài quan sát khí hậu"}
          </p>
          <h2>{en ? "A year in weather" : "Một năm thời tiết"}</h2>
          <p className="vb-climate-station">
            <strong>{en ? "Station 07" : "Trạm 07"}</strong>
            <span>{en ? "Simulated data" : "Dữ liệu mô phỏng"}</span>
          </p>
        </div>
      </header>
      <div className="vb-climate-metrics" role="group" aria-label={en ? "Metric" : "Chỉ số"}>
        {metrics.map((entry, index) => (
          <button
            type="button"
            key={entry.id}
            data-channel={entry.id}
            aria-pressed={metricIndex === index}
            onClick={() => setMetricIndex(index)}
          >
            {entry[locale]}
          </button>
        ))}
      </div>
      <div className="vb-climate-layout">
        <figure className="vb-climate-figure">
          <figcaption>
            <span>{metric[locale]} ({metric.unit})</span>
            <div
              className="vb-climate-range"
              role="group"
              aria-label={en ? "Months shown" : "Khoảng thời gian"}
            >
              {([0, 1] as const).map((value) => (
                <button
                  type="button"
                  key={value}
                  aria-pressed={half === value}
                  aria-label={`${displayMonth(value * 6)} – ${displayMonth(value * 6 + 5)}`}
                  onClick={() => {
                    if (value === half) return;
                    setHalf(value);
                    setMonth(value * 6);
                  }}
                >
                  {monthLabels[value * 6]}–{monthLabels[value * 6 + 5]}
                </button>
              ))}
            </div>
          </figcaption>
          <div
            className="vb-climate-plot"
            style={{ "--climate-average": average / metric.max } as React.CSSProperties}
          >
            <ol aria-hidden="true" className="vb-climate-axis">
              {axisTicks.map((tick) => <li key={tick}>{metric.max * tick}</li>)}
            </ol>
            <ol className="vb-climate-bars">
              {range.map((value, index) => {
                const absoluteMonth = offset + index;
                const label = monthLabels[absoluteMonth];
                return (
                  <li key={label}>
                    <button
                      type="button"
                      aria-pressed={absoluteMonth === month}
                      aria-label={`${displayMonth(absoluteMonth)}, ${value} ${metric.unit}`}
                      onClick={() => setMonth(absoluteMonth)}
                    >
                      <span
                        aria-hidden="true"
                        className="vb-climate-track"
                        style={{ "--bar-height": `${value / metric.max * 100}%` } as React.CSSProperties}
                      >
                        <i />
                        <b>{value}</b>
                      </span>
                      <span>{label}</span>
                    </button>
                  </li>
                );
              })}
            </ol>
          </div>
        </figure>
        <div className="vb-climate-readout">
          <dl>
            <div className="vb-climate-current" aria-live="polite">
              <dt>{displayMonth(month)} · {metric[locale]}</dt>
              <dd>{metric.values[month]} <span>{metric.unit}</span></dd>
            </div>
            <div className="vb-climate-period">
              <dt>{en ? "Six-month average" : "Trung bình 6 tháng"}</dt>
              <dd>{Math.round(average)} <span>{metric.unit}</span></dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  );
}
