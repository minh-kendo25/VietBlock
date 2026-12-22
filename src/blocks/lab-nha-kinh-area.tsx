import React from "react";
export function LabNhaKinhArea({
  locale = "vi",
  room,
}: {
  locale?: "vi" | "en";
  room?: string;
}) {
  const en = locale === "en",
    heading = en ? "Floor area" : "Diện tích sàn";
  const [w, h] = (room && ["6x4", "5x3", "6x6"].includes(room) ? room : "9x7")
    .split("x")
    .map(Number);
  const [a, setA] = React.useState(w);
  const [b, setB] = React.useState(h);

  return (
    <section
      className="vb-root vb-lab-nha-kinh-area vb-instrument"
      data-kind="area"
      data-face="2"
      style={
        {
          "--night": "#221836",
          "--beam": "#c8a6ff",
          "--spark": "#ff7441",
        } as React.CSSProperties
      }
    >
      <small>{en ? "Atrium" : "Nhà Trong"} / 02</small>
      <h3>{heading}</h3>
      <output>{Number((a * b).toFixed(2)) + " m²"}</output>
      <label>
        <span>{en ? "Width (m)" : "Rộng (m)"}</span>
        <input
          aria-label={en ? "Width (m)" : "Rộng (m)"}
          type="range"
          min={1}
          max={27}
          value={a}
          onChange={(e) => setA(e.currentTarget.valueAsNumber)}
        />
        <b>{a}</b>
      </label>
      <label>
        <span>{en ? "Length (m)" : "Dài (m)"}</span>
        <input
          aria-label={en ? "Length (m)" : "Dài (m)"}
          type="range"
          min={1}
          max={21}
          value={b}
          onChange={(e) => setB(e.currentTarget.valueAsNumber)}
        />
        <b>{b}</b>
      </label>
      <div
        className="vb-sample-box"
        style={{
          width: a * 7,
          height: b * 7,
          minHeight: 0,
          minWidth: 0,
          background:
            "repeating-linear-gradient(45deg,transparent 0 4px,currentColor 4px 5px)",
          border: "1px solid currentColor",
          borderRadius: 0,
        }}
      />
    </section>
  );
}
