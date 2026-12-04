import React, { useId, useState } from "react";

const telemetry = {
  "15m": {
    latency: 42,
    throughput: 1480,
    errors: 0.08,
    values: [
      28, 32, 26, 39, 31, 34, 49, 41, 38, 42, 36, 54, 48, 58, 45, 37, 44, 42,
    ],
    ticks: ["09:45", "09:50", "09:55", "10:00"],
  },
  "1h": {
    latency: 48,
    throughput: 1210,
    errors: 0.13,
    values: [
      23, 30, 45, 68, 50, 57, 36, 30, 48, 61, 54, 42, 33, 38, 57, 51, 43, 48,
    ],
    ticks: ["09:00", "09:20", "09:40", "10:00"],
  },
  "24h": {
    latency: 57,
    throughput: 970,
    errors: 0.17,
    values: [
      34, 32, 29, 27, 31, 36, 42, 56, 62, 77, 83, 67, 54, 47, 52, 76, 64, 57,
    ],
    ticks: ["10:00", "18:00", "02:00", "10:00"],
  },
} as const;

type Period = keyof typeof telemetry;
const periods: Period[] = ["15m", "1h", "24h"];

export interface TelemetryConsoleProps {
  locale?: "vi" | "en";
}

export function TelemetryConsole({ locale = "vi" }: TelemetryConsoleProps) {
  const en = locale === "en";
  const titleId = useId();
  const [period, setPeriod] = useState<Period>("15m");
  const series = telemetry[period];
  const ranges = en
    ? { "15m": "15 min", "1h": "1 hr", "24h": "24 hr" }
    : { "15m": "15 phút", "1h": "1 giờ", "24h": "24 giờ" };
  const points = series.values.map((value, index) => ({
    x: (100 * index) / (series.values.length - 1),
    y: 100 - value,
  }));
  const trace = points.map(({ x, y }) => `${x}% ${y}%`).join(", ");
  const fill = `polygon(${trace}, 100% 100%, 0 100%)`;
  const line = `polygon(${trace}, ${points
    .slice()
    .reverse()
    .map(({ x, y }) => `${x}% ${y + 1.25}%`)
    .join(", ")})`;
  const format = new Intl.NumberFormat(en ? "en-US" : "vi-VN");
  const peak = Math.max(...series.values);

  return (
    <section
      lang={locale}
      className="vb-root vb-tech vb-telemetry"
      aria-labelledby={titleId}
    >
      <header className="vb-tech-header">
        <div>
          <p className="vb-tech-kicker">
            <span />
            {en ? "Sample telemetry" : "Số liệu mô phỏng"}
          </p>
          <h2 id={titleId}>{en ? "Signal desk" : "Bàn đo tín hiệu"}</h2>
        </div>
        <div
          className="vb-telemetry-periods"
          role="group"
          aria-label={en ? "Time range" : "Khoảng thời gian"}
        >
          {periods.map((range) => (
            <button
              key={range}
              type="button"
              aria-pressed={period === range}
              onClick={() => setPeriod(range)}
            >
              {ranges[range]}
            </button>
          ))}
        </div>
      </header>

      <div className="vb-telemetry-grid">
        <div className="vb-telemetry-chart-panel">
          <div className="vb-telemetry-chart-top">
            <p>{en ? "Response time · p95" : "Thời gian phản hồi · p95"}</p>
            <strong>
              {series.latency}
              <small>ms</small>
            </strong>
          </div>
          <div
            className="vb-telemetry-chart"
            role="img"
            aria-label={
              en
                ? `Response time over ${ranges[period]}, peak ${peak} milliseconds`
                : `Thời gian phản hồi trong ${ranges[period]}, cao nhất ${peak} mili giây`
            }
          >
            <div className="vb-telemetry-scale" aria-hidden="true">
              <span>100</span>
              <span>75</span>
              <span>50</span>
              <span>25</span>
              <span>0</span>
            </div>
            <div className="vb-telemetry-plot" aria-hidden="true">
              <div
                className="vb-telemetry-wave-fill"
                style={{ clipPath: fill }}
              />
              <div
                className="vb-telemetry-wave-line"
                style={{ clipPath: line }}
              />
              {points
                .filter(
                  (_, index) => index % 4 === 0 || index === points.length - 1,
                )
                .map(({ x, y }) => (
                  <i key={x} style={{ left: `${x}%`, top: `${y}%` }} />
                ))}
            </div>
            <div className="vb-telemetry-ticks" aria-hidden="true">
              {series.ticks.map((tick, index) => (
                <time key={index}>{tick}</time>
              ))}
            </div>
          </div>
        </div>
        <dl className="vb-telemetry-stats" aria-live="polite">
          <div>
            <dt>{en ? "Requests per second" : "Yêu cầu mỗi giây"}</dt>
            <dd>{format.format(series.throughput)}</dd>
          </div>
          <div>
            <dt>{en ? "Error rate" : "Tỷ lệ lỗi"}</dt>
            <dd>
              {format.format(series.errors)}
              <small>%</small>
            </dd>
          </div>
          <div>
            <dt>{en ? "Peak response" : "Độ trễ cao nhất"}</dt>
            <dd>
              {peak}
              <small>ms</small>
            </dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
