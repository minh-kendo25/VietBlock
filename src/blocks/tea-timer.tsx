import React from "react";

export interface TeaTimerProps {
  locale?: "vi" | "en";
}
export function TeaTimer({ locale = "vi" }: TeaTimerProps = {}) {
  const t = (vi: string, en: string) => (locale === "vi" ? vi : en);
  const names =
    locale === "vi"
      ? ["Trà xanh", "Ô long", "Hồng trà"]
      : ["Green", "Oolong", "Black"];
  const values = [90, 120, 180];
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
      className="vb-root vb-card vb-tea-timer vx-box vx-layout-timer"
      lang={locale}
    >
      <header>
        <small>Hiên Trà　/　02</small>
        <h2>{t("Đồng hồ ủ trà", "Steeping timer")}</h2>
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
