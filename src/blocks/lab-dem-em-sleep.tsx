import React from "react";
export function LabDemEmSleep({ locale = "vi" }: { locale?: "vi" | "en" }) {
  const en = locale === "en",
    heading = en ? "Sleep window" : "Khoảng nghỉ";
  const [a, setA] = React.useState(22);
  const [b, setB] = React.useState(7);

  return (
    <section
      className="vb-root vb-lab-dem-em-sleep vb-instrument"
      data-kind="sleep"
      data-face="2"
      style={
        {
          "--night": "#251544",
          "--beam": "#f586db",
          "--spark": "#96ffd0",
        } as React.CSSProperties
      }
    >
      <small>{en ? "Bedtime" : "Đêm Êm"} / 01</small>
      <h3>{heading}</h3>
      <label>
        <span>{en ? "Bedtime" : "Ngủ"}</span>
        <input
          aria-label={en ? "Bedtime" : "Ngủ"}
          type="range"
          min={0}
          max={23}
          value={a}
          onChange={(e) => setA(e.currentTarget.valueAsNumber)}
        />
        <b>{a}</b>
      </label>
      <label>
        <span>{en ? "Wake" : "Dậy"}</span>
        <input
          aria-label={en ? "Wake" : "Dậy"}
          type="range"
          min={0}
          max={23}
          value={b}
          onChange={(e) => setB(e.currentTarget.valueAsNumber)}
        />
        <b>{b}</b>
      </label>
      <output>{((24 + b - a) % 24) + " h"}</output>
    </section>
  );
}
