import React from "react";
export function LabMiRatio({ locale = "vi" }: { locale?: "vi" | "en" }) {
  const en = locale === "en",
    heading = en ? "Flour per serving" : "Bột theo phần";
  const [a, setA] = React.useState(3);
  const [b, setB] = React.useState(100);

  return (
    <section
      className="vb-root vb-lab-mi-ratio vb-instrument"
      data-kind="ratio"
      data-face="1"
      style={
        {
          "--night": "#202718",
          "--beam": "#a6d457",
          "--spark": "#f8a954",
        } as React.CSSProperties
      }
    >
      <small>{en ? "Noodles" : "Kéo Sợi"} / 01</small>
      <h3>{heading}</h3>
      <output>{Number((a * b).toFixed(2)) + " g"}</output>
      <label>
        <span>{en ? "Servings" : "Khẩu phần"}</span>
        <input
          aria-label={en ? "Servings" : "Khẩu phần"}
          type="range"
          min={1}
          max={9}
          value={a}
          onChange={(e) => setA(e.currentTarget.valueAsNumber)}
        />
        <b>{a}</b>
      </label>
      <label>
        <span>{en ? "Flour (g)" : "Bột (g)"}</span>
        <input
          aria-label={en ? "Flour (g)" : "Bột mỗi phần (g)"}
          type="range"
          min={1}
          max={300}
          value={b}
          onChange={(e) => setB(e.currentTarget.valueAsNumber)}
        />
        <b>{b}</b>
      </label>
    </section>
  );
}
