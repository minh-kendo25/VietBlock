import React from "react";
export function LabNgoaiCanhPack({ locale = "vi" }: { locale?: "vi" | "en" }) {
  const en = locale === "en",
    heading = en ? "Camera bag" : "Balo máy ảnh";
  const [list, setList] = React.useState<number[]>([1, 0, 0]);
  const edit = (at: number, n: number) =>
    setList(list.map((v, i) => (i === at ? n : v)));
  const labels = [
    en ? "Lens" : "Lens",
    en ? "Tripod" : "Chân",
    en ? "Body" : "Thân",
  ];
  const values = [640, 980, 570];

  return (
    <section
      className="vb-root vb-lab-ngoai-canh-pack vb-instrument"
      data-kind="pack"
      data-face="4"
      style={
        {
          "--night": "#063933",
          "--beam": "#baff66",
          "--spark": "#ff7844",
        } as React.CSSProperties
      }
    >
      <small>{en ? "Locations" : "Ngoại Cảnh"} / 02</small>
      <h3>{heading}</h3>
      <div className="vb-choices">
        {labels.map((s, i) => (
          <button
            type="button"
            key={s}
            aria-pressed={!!list[i]}
            onClick={() => edit(i, +!list[i])}
          >
            {list[i] ? "✓ " : ""}
            {s}
          </button>
        ))}
      </div>
      <output>
        {list.reduce((sum, v, i) => sum + v * values[i], 0) + " g"}
      </output>
    </section>
  );
}
