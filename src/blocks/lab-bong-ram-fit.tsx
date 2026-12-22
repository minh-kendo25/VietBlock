import React from "react";
export function LabBongRamFit({ locale = "vi" }: { locale?: "vi" | "en" }) {
  const en = locale === "en",
    heading = en ? "Hat size" : "Cỡ mũ";
  const [a, setA] = React.useState(54);

  return (
    <section
      className="vb-root vb-lab-bong-ram-fit vb-instrument"
      data-kind="fit"
      data-face="0"
      style={
        {
          "--night": "#251544",
          "--beam": "#f586db",
          "--spark": "#96ffd0",
        } as React.CSSProperties
      }
    >
      <small>{en ? "Hats" : "Bóng Râm"} / 01</small>
      <h3>{heading}</h3>
      <output>{Number(a.toFixed(2)) + " cm"}</output>
      <label>
        <span>{"cm"}</span>
        <input
          aria-label={"cm"}
          type="range"
          min={54}
          max={62}
          value={a}
          onChange={(e) => setA(e.currentTarget.valueAsNumber)}
        />
        <b>{a}</b>
      </label>
      <output>{a < 56 ? "S" : a < 59 ? "M" : a < 61 ? "L" : "XL"}</output>
    </section>
  );
}
