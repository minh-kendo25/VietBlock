import React from "react";
export function LabMiTimer({ locale = "vi" }: { locale?: "vi" | "en" }) {
  const en = locale === "en",
    heading = en ? "Kitchen timer" : "Đồng hồ bếp";
  const [a, setA] = React.useState(60);
  const [b, setB] = React.useState(0);
  const values = [60, 120, 180];
  React.useEffect(() => {
    if (!b || !a) return;
    const timer = setTimeout(() => setA(a - 1), 1000);
    return () => clearTimeout(timer);
  }, [a, b]);
  return (
    <section
      className="vb-root vb-lab-mi-timer vb-instrument"
      data-kind="timer"
      data-face="2"
      style={
        {
          "--night": "#202718",
          "--beam": "#a6d457",
          "--spark": "#f8a954",
        } as React.CSSProperties
      }
    >
      <small>{en ? "Noodles" : "Kéo Sợi"} / 02</small>
      <h3>{heading}</h3>
      <div className="vb-choices">
        {values.map((v) => (
          <button
            key={v}
            type="button"
            onClick={() => {
              setA(v);
              setB(0);
            }}
          >
            {v}s
          </button>
        ))}
      </div>
      <output>
        {a
          ? Math.floor(a / 60) + ":" + String(a % 60).padStart(2, "0")
          : en
            ? "Time’s up"
            : "Hết giờ"}
      </output>
      <button
        type="button"
        aria-label={b ? (en ? "Pause" : "Tạm dừng") : en ? "Start" : "Bắt đầu"}
        disabled={!a}
        onClick={() => setB(+!b)}
      >
        {b ? "Ⅱ" : "▷"}
      </button>
    </section>
  );
}
