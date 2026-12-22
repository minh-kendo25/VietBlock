import React from "react";
export function LabEspressoRatio({
  locale = "vi",
  onBrew,
}: {
  locale?: "vi" | "en";
  onBrew?: (grams: number, ratio: number) => void;
}) {
  const en = locale === "en",
    heading = en ? "Brew ratio" : "Tỷ lệ pha";
  const [a, setA] = React.useState(18);
  const [b, setB] = React.useState(2);

  return (
    <section
      className="vb-root vb-lab-espresso-ratio vb-instrument"
      data-kind="ratio"
      data-face="2"
      style={
        {
          "--night": "#410f14",
          "--beam": "#ff6868",
          "--spark": "#e3b252",
        } as React.CSSProperties
      }
    >
      <small>{en ? "Espresso" : "Chiết Xuất"} / 01</small>
      <h3>{heading}</h3>
      <output>{Number((a * b).toFixed(2)) + " g"}</output>
      <label>
        <span>g</span>
        <input
          aria-label={en ? "Ground coffee (g)" : "Lượng cà phê (g)"}
          type="range"
          min={1}
          max={54}
          value={a}
          onChange={(e) => {
            setA(+e.currentTarget.value);
            onBrew?.(+e.currentTarget.value, b);
          }}
        />
        <b>{a}</b>
      </label>
      <label>
        <span>1:</span>
        <input
          aria-label={en ? "Brew ratio" : "Hệ số pha"}
          type="range"
          min={1}
          max={6}
          value={b}
          onChange={(e) => {
            setB(+e.currentTarget.value);
            onBrew?.(a, +e.currentTarget.value);
          }}
        />
        <b>{b}</b>
      </label>
    </section>
  );
}
