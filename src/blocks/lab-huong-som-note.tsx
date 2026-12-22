import React from "react";
export function LabHuongSomNote({ locale = "vi" }: { locale?: "vi" | "en" }) {
  const en = locale === "en",
    heading = en ? "Monogram" : "Nhãn nước hoa";
  const [text, write] = React.useState("");

  return (
    <section
      className="vb-root vb-lab-huong-som-note vb-instrument"
      data-kind="note"
      data-face="2"
      style={
        {
          "--night": "#062736",
          "--beam": "#36e1ed",
          "--spark": "#ffc271",
        } as React.CSSProperties
      }
    >
      <small>{en ? "Perfume" : "Hương Sớm"} / 02</small>
      <h3>{heading}</h3>
      <input
        type="text"
        aria-label={heading}
        placeholder={en ? "Write here…" : "Viết tại đây…"}
        maxLength={28}
        value={text}
        onChange={(e) => write(e.target.value)}
      />
      <output className="vb-stamp">
        {text || (en ? "Perfume" : "Hương Sớm")}
      </output>
    </section>
  );
}
