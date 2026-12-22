import React from "react";
export function LabBuomMap({
  locale = "vi",
  onHabitat,
}: {
  locale?: "vi" | "en";
  onHabitat?: (i: number) => void;
}) {
  const en = locale === "en",
    heading = en ? "Habitats" : "Điểm ngắm";
  const [a, setValue] = React.useState(0);
  function setA(i: number) {
    setValue(i);
    onHabitat?.(i);
  }
  const labels = [
    en ? "Forest" : "Rừng",
    en ? "Stream" : "Suối",
    en ? "Garden" : "Vườn",
  ];
  const values = [14, 18, 37];

  return (
    <section
      className="vb-root vb-lab-buom-map vb-instrument"
      data-kind="map"
      data-face="4"
      style={
        {
          "--night": "#410f14",
          "--beam": "#ff6868",
          "--spark": "#e3b252",
        } as React.CSSProperties
      }
    >
      <small>{en ? "Butterfly" : "Lột Xác"} / 02</small>
      <h3>{heading}</h3>
      <div className="vb-pin">
        {labels.map((s, i) => (
          <button
            type="button"
            style={{ left: [4, 36, 65][i] + "%", top: [50, 12, 58][i] + "%" }}
            aria-pressed={a === i}
            key={s}
            onClick={() => setA(i)}
          >
            ⌖ {s}
          </button>
        ))}
      </div>
      <output>
        {labels[a]} · {values[a]}{" "}
        {en ? "species observed (sample)" : "loài ghi nhận (mẫu)"}
      </output>
    </section>
  );
}
