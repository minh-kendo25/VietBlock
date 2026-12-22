import React from "react";
export function LabMatNaNote({ locale = "vi" }: { locale?: "vi" | "en" }) {
  const en = locale === "en",
    heading = en ? "Party badge" : "Thẻ dạ hội";
  const [text, write] = React.useState("");

  return (
    <section
      className="vb-root vb-lab-mat-na-note vb-instrument"
      data-kind="note"
      data-face="1"
      style={
        {
          "--night": "#143637",
          "--beam": "#98ded1",
          "--spark": "#ff9156",
        } as React.CSSProperties
      }
    >
      <small>{en ? "Masks" : "Hóa Trang"} / 02</small>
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
        {text || (en ? "Masks" : "Hóa Trang")}
      </output>
    </section>
  );
}
