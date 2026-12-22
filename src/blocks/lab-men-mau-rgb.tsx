import React from "react";
export function LabMenMauRgb({ locale = "vi" }: { locale?: "vi" | "en" }) {
  const en = locale === "en",
    heading = en ? "Glaze mixer" : "Men thử";
  const [list, setList] = React.useState<number[]>([42, 143, 148]);
  const edit = (at: number, n: number) =>
    setList(list.map((v, i) => (i === at ? n : v)));
  const labels = [en ? "R" : "R", en ? "G" : "G", en ? "B" : "B"];

  return (
    <section
      className="vb-root vb-lab-men-mau-rgb vb-instrument"
      data-kind="rgb"
      data-face="1"
      style={
        {
          "--night": "#223461",
          "--beam": "#83befc",
          "--spark": "#ffac87",
        } as React.CSSProperties
      }
    >
      <small>{en ? "Glaze" : "Men Chảy"} / 01</small>
      <h3>{heading}</h3>
      <div
        className="vb-glint"
        style={{ backgroundColor: "rgb(" + list.join(",") + ")" }}
      />
      <div>
        {labels.map((s, i) => (
          <label key={s}>
            {s}
            <input
              aria-label={s}
              type="range"
              min="0"
              max="255"
              value={list[i]}
              onChange={(e) => edit(i, e.currentTarget.valueAsNumber)}
            />
            <b>{list[i]}</b>
          </label>
        ))}
      </div>
    </section>
  );
}
