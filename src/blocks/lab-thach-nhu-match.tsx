import React from "react";
export function LabThachNhuMatch({ locale = "vi" }: { locale?: "vi" | "en" }) {
  const en = locale === "en",
    heading = en ? "Rocks" : "Nhận diện đá";
  const [a, setA] = React.useState(0);
  const [b, setB] = React.useState(0);
  const labels = [
    en ? "Karst" : "Karst",
    en ? "Limestone" : "Đá vôi",
    en ? "Quartz" : "Quartz",
    en ? "Crystal" : "Thạch anh",
    en ? "Basalt" : "Basalt",
    en ? "Lava" : "Đá bazan",
  ];

  return (
    <section
      className="vb-root vb-lab-thach-nhu-match vb-instrument"
      data-kind="match"
      data-face="0"
      style={
        {
          "--night": "#223461",
          "--beam": "#83befc",
          "--spark": "#ffac87",
        } as React.CSSProperties
      }
    >
      <small>{en ? "Karst" : "Thạch Nhũ"} / 01</small>
      <h3>{heading}</h3>
      <output>{labels[a * 2]}</output>
      <div className="vb-choices">
        {[3, 5, 1].map((i) => (
          <button
            key={i}
            type="button"
            onClick={() => {
              if (i === a * 2 + 1) {
                setA((a + 1) % 3);
                setB(1);
              } else setB(-1);
            }}
          >
            {labels[i]}
          </button>
        ))}
      </div>
      <output>{b === 1 ? "✓" : b === -1 ? "↺" : "…"}</output>
    </section>
  );
}
