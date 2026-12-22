import React from "react";
export function LabParabolQuadratic({
  locale = "vi",
}: {
  locale?: "vi" | "en";
}) {
  const en = locale === "en",
    heading = en ? "Quadratic" : "Hàm bậc hai";
  const [a, setA] = React.useState(2);
  const [b, setB] = React.useState(0);

  return (
    <section
      className="vb-root vb-lab-parabol-quadratic vb-instrument"
      data-kind="quadratic"
      data-face="4"
      style={
        {
          "--night": "#192230",
          "--beam": "#f9c362",
          "--spark": "#70c8ec",
        } as React.CSSProperties
      }
    >
      <small>{en ? "Parabola" : "Đường Cong"} / 01</small>
      <h3>{heading}</h3>
      <svg viewBox="-100 -58 200 116" width="100%" height="128">
        <path d="M-100 0H100M0 -58V58" stroke="currentColor" />
        <path
          d={
            "M-100 " +
            (-a * 20 - b) +
            "Q0 " +
            (a * 20 - b) +
            " 100 " +
            (-a * 20 - b)
          }
          stroke="var(--vb-brand)"
          strokeWidth="3"
          fill="none"
        />
      </svg>
      <label>
        <span>{"a"}</span>
        <input
          aria-label={"a"}
          type="range"
          min={-5}
          max={5}
          value={a}
          onChange={(e) => setA(e.currentTarget.valueAsNumber)}
        />
        <b>{a}</b>
      </label>
      <label>
        <span>{"c"}</span>
        <input
          aria-label={"c"}
          type="range"
          min={-25}
          max={25}
          value={b}
          onChange={(e) => setB(e.currentTarget.valueAsNumber)}
        />
        <b>{b}</b>
      </label>
    </section>
  );
}
