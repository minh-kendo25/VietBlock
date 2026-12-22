import React from "react";
export function LabPhaoRgb({
  locale = "vi",
  onColor,
}: {
  locale?: "vi" | "en";
  onColor?: (hex: string) => void;
}) {
  const en = locale === "en",
    heading = en ? "Star color" : "Màu pháo";
  const [list, setList] = React.useState<number[]>([246, 84, 32]);
  const edit = (at: number, n: number) => {
    const next = list.map((v, i) => (i === at ? n : v));
    setList(next);
    onColor?.(
      "#" +
        next.map((channel) => channel.toString(16).padStart(2, "0")).join(""),
    );
  };
  const labels = ["R", "G", "B"];

  return (
    <section
      className="vb-root vb-lab-phao-rgb vb-instrument"
      data-kind="rgb"
      data-face="4"
      style={
        {
          "--night": "#28211f",
          "--beam": "#f97843",
          "--spark": "#d7ba89",
        } as React.CSSProperties
      }
    >
      <small>{en ? "Fireworks" : "Pháo Hoa"} / 01</small>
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
