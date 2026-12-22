import React from "react";
export function LabXoanNote({ locale = "vi" }: { locale?: "vi" | "en" }) {
  const en = locale === "en",
    heading = en ? "Diagram label" : "Nhãn minh họa";
  const [text, write] = React.useState("");

  return (
    <section
      className="vb-root vb-lab-xoan-note vb-instrument"
      data-kind="note"
      data-face="2"
      style={
        {
          "--night": "#102653",
          "--beam": "#50e8ff",
          "--spark": "#ff716b",
        } as React.CSSProperties
      }
    >
      <small>{en ? "Helix" : "Mã Sống"} / 02</small>
      <h3>{heading}</h3>
      <input
        type="text"
        aria-label={heading}
        placeholder={en ? "Write here…" : "Viết tại đây…"}
        maxLength={28}
        value={text}
        onChange={(e) => write(e.target.value)}
      />
      <output className="vb-stamp">{text || (en ? "Helix" : "Mã Sống")}</output>
    </section>
  );
}
