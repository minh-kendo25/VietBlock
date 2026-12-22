import React from "react";

export interface LaunchClockProps {
  locale?: "vi" | "en";
}
export function LaunchClock({ locale = "vi" }: LaunchClockProps = {}) {
  const t = (vi: string, en: string) => (locale === "vi" ? vi : en);
  const names =
    locale === "vi" ? ["T-10", "T-30", "T-60"] : ["T-10", "T-30", "T-60"];
  const values = [10, 30, 60];
  const [index, setIndex] = React.useState(0);
  const [left, set] = React.useState(values[0]);
  const deadline = React.useRef(0);
  const [running, run] = React.useState(false);
  React.useEffect(() => {
    if (!running) return;
    const end = deadline.current;
    const task = setInterval(() => {
      const seconds = Math.max(0, Math.ceil((end - Date.now()) / 1000));
      set(seconds);
      if (!seconds) run(false);
    }, 250);
    return () => clearInterval(task);
  }, [running]);
  return (
    <section
      className="vb-root vb-card vb-launch-clock vx-box vx-layout-timer"
      lang={locale}
    >
      <header>
        <small>Trạm Bay　/　04</small>
        <h2>{t("Đếm ngược phóng", "Launch countdown")}</h2>
      </header>
      <div className="vx-tabs">
        {names.map((n, i) => (
          <button
            type="button"
            key={n}
            aria-pressed={index === i}
            onClick={() => {
              setIndex(i);
              run(false);
              set(values[i]);
            }}
          >
            {n}
          </button>
        ))}
      </div>
      <div
        className="vx-runway"
        aria-hidden="true"
        data-flying={!left}
        data-running={running}
      >
        <svg viewBox="-28 -62 56 124">
          <path
            d="M-8 18L-20 32 -16 4 -8 -4M8 18L20 32 16 4 8 -4"
            fill="#ff6739"
          />
          <path fill="#fff1c7" d="M-9 20Q-18 -24 0 -45Q18 -24 9 20Z" />
          <circle
            cy="-10"
            r="7"
            fill="#00a9c5"
            stroke="#152842"
            strokeWidth="2"
          />
          <path fill="#ff6739" d="M-10 -27Q-6 -40 0 -45Q6 -40 10 -27Z" />
          <path
            className="vx-fire"
            fill="#ffbc48"
            d="M-7 21H7Q8 36 0 58Q-8 36 -7 21"
          />
        </svg>
      </div>
      <div className="vx-big" key={left}>
        {Math.floor(left / 60)}:{String(left % 60).padStart(2, "0")}
      </div>
      <progress value={left} max={values[index]} />
      <div className="vx-row">
        <button
          type="button"
          disabled={!left}
          onClick={() => {
            deadline.current = Date.now() + left * 1000;
            run(!running);
          }}
        >
          {running ? t("Tạm dừng", "Pause") : t("Bắt đầu", "Start")}
        </button>
        <button
          type="button"
          onClick={() => {
            run(false);
            set(values[index]);
          }}
        >
          {t("Đặt lại", "Reset")}
        </button>
      </div>
    </section>
  );
}
