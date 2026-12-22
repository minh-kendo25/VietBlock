import React from "react";
export function LabTrangSucNote({ locale = "vi" }: { locale?: "vi" | "en" }) {
  const en = locale === "en",
    heading = en ? "Engraving" : "Khắc chữ";
  const [text, write] = React.useState("");

  return (
    <section
      className="vb-root vb-lab-trang-suc-note vb-instrument"
      data-kind="note"
      data-face="5"
      style={
        {
          "--night": "#063933",
          "--beam": "#baff66",
          "--spark": "#ff7844",
        } as React.CSSProperties
      }
    >
      <small>{en ? "Jewelry" : "Mặt Cắt"} / 02</small>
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
        {text || (en ? "Jewelry" : "Mặt Cắt")}
      </output>
    </section>
  );
}
