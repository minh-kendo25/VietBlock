import React from "react";
export function LabEspressoTimer({
  locale = "vi",
  onDuration,
}: {
  locale?: "vi" | "en";
  onDuration?: (time: number) => void;
}) {
  const en = locale === "en",
    heading = en ? "Shot timer" : "Đồng hồ pha";
  const [a, setA] = React.useState(25);
  const [b, setB] = React.useState(0);
  const values = [25, 30, 35];
  const [duration, choose] = React.useState(25);
  React.useEffect(() => {
    if (!b || !a) return;
    const timer = setTimeout(() => setA(a - 1), 1000);
    return () => clearTimeout(timer);
  }, [a, b]);
  return (
    <section
      className="vb-root vb-lab-espresso-timer vb-instrument"
      data-kind="timer"
      data-face="3"
      style={
        {
          "--night": "#410f14",
          "--beam": "#ff6868",
          "--spark": "#e3b252",
        } as React.CSSProperties
      }
    >
      <small>{en ? "Espresso" : "Chiết Xuất"} / 02</small>
      <h3>{heading}</h3>
      <div className="vb-choices">
        {values.map((v) => (
          <button
            key={v}
            aria-pressed={v === duration}
            type="button"
            onClick={() => {
              setA(v);
              choose(v);
              onDuration?.(v);
              setB(0);
            }}
          >
            {v}s
          </button>
        ))}
      </div>
      <output>{a + " s"}</output>
      <button
        type="button"

        onClick={() => {
          if (!a) setA(duration);
          setB(!a ? 1 : +!b);
        }}
      >
        {!a
          ? en
            ? "Restart"
            : "Chạy lại"
          : b
            ? en
              ? "Pause"
              : "Tạm dừng"
            : en
              ? "Start"
              : "Bắt đầu"}
      </button>
    </section>
  );
}
