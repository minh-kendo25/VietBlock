import React from "react";
export function LabBoHoaNote({ locale = "vi" }: { locale?: "vi" | "en" }) {
  const en = locale === "en",
    heading = en ? "Flower card" : "Thiệp hoa";
  const [text, write] = React.useState("");

  return (
    <section
      className="vb-root vb-lab-bo-hoa-note vb-instrument"
      data-kind="note"
      data-face="4"
      style={
        {
          "--night": "#143637",
          "--beam": "#98ded1",
          "--spark": "#ff9156",
        } as React.CSSProperties
      }
    >
      <small>{en ? "Bouquet" : "Một Bó"} / 02</small>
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
        {text || (en ? "Bouquet" : "Một Bó")}
      </output>
    </section>
  );
}
