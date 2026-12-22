import React from "react";
export function LabDongHoDye({ locale = "vi" }: { locale?: "vi" | "en" }) {
  const en = locale === "en",
    heading = en ? "Band" : "Dây đồng hồ";
  const [a, setA] = React.useState(0);
  const labels = [
    en ? "Tan" : "Da",
    en ? "Steel" : "Thép",
    en ? "Black" : "Đen",
  ];
  const values = ["985631", "a3b8bf", "15191d"];

  return (
    <section
      className="vb-root vb-lab-dong-ho-dye vb-instrument"
      data-kind="dye"
      data-face="0"
      style={
        {
          "--night": "#410f14",
          "--beam": "#ff6868",
          "--spark": "#e3b252",
        } as React.CSSProperties
      }
    >
      <small>{en ? "Watch" : "Giờ Địa Phương"} / 02</small>
      <h3>{heading}</h3>
      <div className="vb-glint" style={{ backgroundColor: "#" + values[a] }} />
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
      <output>{"#" + values[a]}</output>
    </section>
  );
}
