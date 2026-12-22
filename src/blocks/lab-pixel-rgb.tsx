import React from "react";
export function LabPixelRgb({
  locale = "vi",
  onColor,
}: {
  locale?: "vi" | "en";
  onColor?: (hex: string) => void;
}) {
  const en = locale === "en",
    heading = en ? "Pixel color" : "Màu pixel";
  const [list, setList] = React.useState<number[]>([249, 55, 96]);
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
      className="vb-root vb-lab-pixel-rgb vb-instrument"
      data-kind="rgb"
      data-face="5"
      style={
        {
          "--night": "#24171a",
          "--beam": "#ffa678",
          "--spark": "#ec5577",
        } as React.CSSProperties
      }
    >
      <small>{en ? "Pixel art" : "Ô Màu"} / 02</small>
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
