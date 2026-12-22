import React, { useState } from "react";
export interface RacePaceProps {
  locale?: "vi" | "en";
}
export function RacePace({ locale = "vi" }: RacePaceProps) {
  const t = (vi: string, en: string) => (locale === "en" ? en : vi);
  const [distance, select] = useState(10),
    [minutes, finish] = useState(55);
  const clock = (s: number) =>
    [Math.floor(s / 60), Math.floor(s % 60)]
      .map((v) => String(v).padStart(2, "0"))
      .join(":");
  const pace = (minutes * 60) / distance;
  return (
    <section className="vb-root vb-print vb-race-pace" lang={locale}>
      <small>{t("NHỊP CHẠY MỤC TIÊU", "TARGET PACE")}</small>
      <h2>
        {clock(Math.round(pace))} <span>min/km</span>
      </h2>
      <div className="vb-pick">
        {[5, 10, 21.0975, 42.195].map((km) => (
          <button
            key={km}
            type="button"
            aria-pressed={km === distance}
            onClick={() => {
              select(km);
              finish(Math.round(5.5 * km));
            }}
          >
            {Number(km.toFixed(1))} km
          </button>
        ))}
      </div>
      <label>
        {t("Về đích sau", "Finish in")} {minutes} {t("phút", "min")}
        <input
          type="range"
          value={minutes}
          min={Math.ceil(distance * 3)}
          max={Math.ceil(distance * 12)}
          onChange={(e) => finish(+e.target.value)}
        />
      </label>
      <div className="vb-splits" key={distance}>
        {[1, 2, 3, 4].map((n) => (
          <div key={n}>
            <b style={{ width: n * 25 + "%" }} />
            {n * 25}% <strong>{clock(Math.round(n * minutes * 15))}</strong>
          </div>
        ))}
      </div>
    </section>
  );
}
