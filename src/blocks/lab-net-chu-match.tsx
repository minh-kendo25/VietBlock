import React from "react";
export function LabNetChuMatch({ locale = "vi" }: { locale?: "vi" | "en" }) {
  const en = locale === "en",
    heading = en ? "Kanji" : "Thẻ Kanji";
  const [a, setA] = React.useState(0);
  const [b, setB] = React.useState(0);
  const labels = [
    en ? "山" : "山",
    en ? "Mountain" : "Núi",
    en ? "川" : "川",
    en ? "River" : "Sông",
    en ? "月" : "月",
    en ? "Moon" : "Trăng",
  ];

  return (
    <section
      className="vb-root vb-lab-net-chu-match vb-instrument"
      data-kind="match"
      data-face="4"
      style={
        {
          "--night": "#24171a",
          "--beam": "#ffa678",
          "--spark": "#ec5577",
        } as React.CSSProperties
      }
    >
      <small>{en ? "Writing" : "Nét Chữ"} / 01</small>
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
