import React from "react";
export function LabPhongAnhRoute({ locale = "vi" }: { locale?: "vi" | "en" }) {
  const en = locale === "en",
    heading = en ? "Gallery walk" : "Đường xem ảnh";
  const [a, setA] = React.useState(0);
  const labels = [
    en ? "City" : "Phố",
    en ? "Portrait" : "Người",
    en ? "Nature" : "Rừng",
  ];
  const values = [8, 16, 24];

  return (
    <section
      className="vb-root vb-lab-phong-anh-route vb-instrument"
      data-kind="route"
      data-face="2"
      style={
        {
          "--night": "#062736",
          "--beam": "#36e1ed",
          "--spark": "#ffc271",
        } as React.CSSProperties
      }
    >
      <small>{en ? "Gallery" : "Phòng Ảnh"} / 01</small>
      <h3>{heading}</h3>
      <progress aria-label={heading} value={a} max={2} />
      <div className="vb-choices">
        {labels.map((s, i) => (
          <button
            type="button"
            key={s}
            aria-pressed={a === i}
            onClick={() => setA(i)}
          >
            {s}
          </button>
        ))}
      </div>
      <output>{labels[a] + " · " + values[a] + " min"}</output>
      <button type="button" onClick={() => setA((a + 1) % 3)}>
        {en ? "Next" : "Tiếp theo"} →
      </button>
    </section>
  );
}
