import React from "react";
export function LabNguDieuLoop({ locale = "vi" }: { locale?: "vi" | "en" }) {
  const en = locale === "en",
    heading = en ? "Practice loop" : "Đoạn luyện tập";
  const [a, setA] = React.useState(0);
  const [b, setB] = React.useState(45);

  return (
    <section
      className="vb-root vb-lab-ngu-dieu-loop vb-instrument"
      data-kind="loop"
      data-face="0"
      style={
        {
          "--night": "#143637",
          "--beam": "#98ded1",
          "--spark": "#ff9156",
        } as React.CSSProperties
      }
    >
      <small>{en ? "Pitch" : "Ngữ Điệu"} / 02</small>
      <h3>{heading}</h3>
      <label>
        <span>{en ? "Start" : "Từ"}</span>
        <input
          aria-label={en ? "Start" : "Từ"}
          type="range"
          min={0}
          max={b}
          value={a}
          onChange={(e) => setA(e.currentTarget.valueAsNumber)}
        />
        <b>{a}</b>
      </label>
      <label>
        <span>{en ? "End" : "Đến"}</span>
        <input
          aria-label={en ? "End" : "Đến"}
          type="range"
          min={a}
          max={45}
          value={b}
          onChange={(e) => setB(e.currentTarget.valueAsNumber)}
        />
        <b>{b}</b>
      </label>
      <output>{b - a + " s"}</output>
    </section>
  );
}
