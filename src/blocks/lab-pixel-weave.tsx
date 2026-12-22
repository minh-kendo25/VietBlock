import React from "react";
export function LabPixelWeave({
  locale = "vi",
  onPattern,
  tint = "#f93760",
}: {
  locale?: "vi" | "en";
  onPattern?: (cells: number[]) => void;
  tint?: string;
}) {
  const en = locale === "en",
    heading = en ? "Pixel pad" : "Bảng pixel";
  const [list, setList] = React.useState<number[]>([
    0, 1, 1, 0, 1, 1, 1, 1, 0, 1, 1, 0, 1, 0, 1, 1, 0, 1, 0, 1, 1, 0, 1, 1, 1,
    1, 0, 1, 1, 0, 1, 0, 1, 1, 0, 1,
  ]);
  const edit = (at: number, n: number) => {
    const next = list.map((v, i) => (i === at ? n : v));
    setList(next);
    onPattern?.(next);
  };

  return (
    <section
      className="vb-root vb-lab-pixel-weave vb-instrument"
      data-kind="weave"
      data-face="4"
      style={
        {
          "--night": "#24171a",
          "--beam": "#ffa678",
          "--spark": "#ec5577",
        } as React.CSSProperties
      }
    >
      <small>{en ? "Pixel art" : "Ô Màu"} / 01</small>
      <h3>{heading}</h3>
      <div className="vb-pattern">
        {list.map((n, i) => (
          <button
            key={i}
            type="button"
            aria-label={heading + " " + (i + 1)}
            style={{ backgroundColor: n ? tint : undefined }}
            aria-pressed={!!n}
            onClick={() => edit(i, +!n)}
          />
        ))}
      </div>
    </section>
  );
}
