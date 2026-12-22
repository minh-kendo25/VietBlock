import React from "react";
export function LabLangKinhDye({
  locale = "vi",
  onGel,
}: {
  locale?: "vi" | "en";
  onGel?: (hex: string) => void;
}) {
  const en = locale === "en",
    heading = en ? "Gels" : "Kính lọc";
  const [a, setA] = React.useState(0);
  const labels = [
    en ? "Ice" : "Băng",
    en ? "Sun" : "Nắng",
    en ? "Peach" : "Đào",
  ];
  const values = ["8edffc", "ffcc53", "ff776b"];

  return (
    <section
      className="vb-root vb-lab-lang-kinh-dye vb-instrument"
      data-kind="dye"
      data-face="5"
      style={
        {
          "--night": "#143637",
          "--beam": "#98ded1",
          "--spark": "#ff9156",
        } as React.CSSProperties
      }
    >
      <small>{en ? "Prism" : "Phổ Sắc"} / 02</small>
      <h3>{heading}</h3>
      <div className="vb-glint" style={{ backgroundColor: "#" + values[a] }} />
      <div className="vb-choices">
        {labels.map((s, i) => (
          <button
            type="button"
            key={s}
            aria-pressed={a === i}
            onClick={() => {
              setA(i);
              onGel?.("#" + values[i]);
            }}
          >
            {s}
          </button>
        ))}
      </div>
      <output>{"#" + values[a]}</output>
    </section>
  );
}
