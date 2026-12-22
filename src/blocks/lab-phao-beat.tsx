import React from "react";
export function LabPhaoBeat({
  locale = "vi",
  onScore,
  color = "#f65420",
}: {
  locale?: "vi" | "en";
  onScore?: (score: number[]) => void;
  color?: string;
}) {
  const en = locale === "en",
    heading = en ? "Cues" : "Kịch bản bắn";
  const [list, setList] = React.useState<number[]>([
    1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 1, 0,
  ]);
  const edit = (at: number, n: number) => {
    const next = list.map((v, i) => (i === at ? n : v));
    setList(next);
    onScore?.(next);
  };
  const labels = [
    en ? "Custom" : "Màu đã pha",
    en ? "Blue" : "Lam",
    en ? "White" : "Trắng",
  ];

  return (
    <section
      className="vb-root vb-lab-phao-beat vb-instrument"
      data-kind="beat"
      data-face="5"
      style={
        {
          "--night": "#28211f",
          "--beam": "#f97843",
          "--spark": "#d7ba89",
        } as React.CSSProperties
      }
    >
      <small>{en ? "Fireworks" : "Pháo Hoa"} / 02</small>
      <h3>{heading}</h3>
      <span>
        {en ? "Six cues, 0.8 seconds apart" : "6 nhịp, mỗi nhịp 0,8 giây"}
      </span>
      {labels.map((s, i) => (
        <div
          className="vb-pattern"
          key={i}
          style={
            { "--cue": [color, "#94ddff", "#ffedbd"][i] } as React.CSSProperties
          }
        >
          <span>{s}</span>
          {Array.from({ length: 6 }, (_, j) => i * 6 + j).map((n) => (
            <button
              type="button"
              key={n}
              aria-label={s + " " + ((n % 6) + 1)}
              aria-pressed={!!list[n]}
              onClick={() => edit(n, +!list[n])}
            >
              {list[n] ? "●" : "·"}
            </button>
          ))}
        </div>
      ))}
    </section>
  );
}
