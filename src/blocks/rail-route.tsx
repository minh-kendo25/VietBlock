import React from "react";

export interface RailRouteProps {
  onStop?: (stop: string) => void;
  locale?: "vi" | "en";
}
export function RailRoute({ locale = "vi", onStop }: RailRouteProps = {}) {
  const t = (vi: string, en: string) => (locale === "vi" ? vi : en);
  const names =
    locale === "vi"
      ? ["07:15 · Huế", "08:50 · Lăng Cô", "10:10 · Đà Nẵng"]
      : ["07:15 · Hue", "08:50 · Lang Co", "10:10 · Da Nang"];
  const [index, update] = React.useState(0);
  function setIndex(i: number) {
    update(i);
    onStop?.(names[i]);
  }
  const label = names[index];

  return (
    <section
      className="vb-root vb-card vb-rail-route vx-box vx-layout-timeline"
      lang={locale}
    >
      <header>
        <small>Chuyến Tàu　/　01</small>
        <h2>{t("Ga dọc tuyến", "Train stops")}</h2>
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
      <div className="vx-trip" aria-hidden="true">
        <svg viewBox="0 0 420 120" preserveAspectRatio="none">
          <circle cx="321" cy="53" r="37" fill="#fff4ca" />
          <path
            fill="#a5b495"
            d="M0 66L65 42 89 50 167 22 192 48 246 39 280 68 360 39 420 61V120H0Z"
          />
          <path
            className="vx-range"
            fill="#327464"
            d="M-80 76L24 54 112 79 160 46 265 81 331 68 414 90 490 54V120H-80Z"
            style={{ translate: (1 - index) * 24 + "px 0" }}
          />
          <path d="M0 86H420" stroke="#142d37" strokeWidth="6" />
          <path
            d="M0 91H420"
            stroke="#142d37"
            strokeWidth="16"
            strokeDasharray="8 20"
          />
          <path fill="#132f36" d="M0 96H420V120H0Z" />
        </svg>
        <div style={{ left: [18, 50, 82][index] + "%" }}>
          <svg viewBox="0 0 108 36">
            <path fill="#fff9d6" d="M1 5H80Q92 5 107 27V31H1Z" />
            <path fill="#123447" d="M82 9H90L100 21H83ZM7 10H75V20H7Z" />
            <path
              d="M21 9V21M38 9V21M55 9V21"
              stroke="#fff9d6"
              strokeWidth="4"
            />
            <path d="M1 25H105" stroke="#f34e2e" strokeWidth="4" />
            <path
              d="M5 32H102"
              stroke="#142b39"
              strokeWidth="5"
              strokeDasharray="10 4"
            />
          </svg>
        </div>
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
