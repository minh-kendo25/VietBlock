import React from "react";
import { Pane, PaneIcon, type PaneProps } from "./liquid-frame";

export function TideForecast({ locale = "vi", backdrop = true }: PaneProps) {
  const en = locale === "en";
  const [hour, set] = React.useState(3);
  const levels = [
    1.3, 1.7, 2.3, 2.5, 2.2, 1.8, 1.2, 0.9, 1.1, 1.6, 2, 2.2, 1.8,
  ];
  const id = React.useId().replace(/[^a-z0-9]/gi, "");
  const points = levels.map((h, i) => [i * 30, 100 - h * 33]);
  const d = points
    .map(([x, y], i) =>
      i
        ? "C" +
          (x - 15) +
          " " +
          points[i - 1][1] +
          " " +
          (x - 15) +
          " " +
          y +
          " " +
          x +
          " " +
          y
        : "M" + x + " " + y,
    )
    .join("");
  return (
    <Pane
      className="vb-root vb-tide-forecast vl-shell"
      backdrop={backdrop}
      scene="water"
    >
      <div className="vl-surface vl-tide">
        <div>
          <PaneIcon name="wave" />
          <b>{en ? "Tide · Demo" : "Thủy triều · Mẫu"}</b>
          <span>{String(hour * 2).padStart(2, "0")}:00</span>
        </div>
        <output>
          {levels[hour].toFixed(1)} <small>m</small>
        </output>
        <svg viewBox="0 0 360 110" aria-hidden="true">
          <defs>
            <linearGradient id={"water" + id} x2="0" y2="1">
              <stop stopColor="#abfffa" stopOpacity=".5" />
              <stop offset="1" stopColor="#87fffc" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path d={d + "V110H0Z"} fill={"url(#water" + id + ")"} />
          <path d={d} fill="none" stroke="#c6fffe" strokeWidth="3" />
          <path
            d="M0 5V108"
            stroke="#fff9"
            transform={"translate(" + points[hour][0] + " 0)"}
          />
          <circle
            cx={points[hour][0]}
            cy={points[hour][1]}
            r="6"
            fill="white"
          />
        </svg>
        <input
          type="range"
          value={hour}
          min={0}
          max={12}
          aria-label={en ? "Hour" : "Giờ"}
          aria-valuetext={hour * 2 + ":00"}
          onChange={(e) => set(e.target.valueAsNumber)}
        />
        <div>
          <small>00h</small>
          <small>12h</small>
          <small>24h</small>
        </div>
      </div>
    </Pane>
  );
}
