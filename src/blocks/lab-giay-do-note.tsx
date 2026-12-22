import React from "react";
export function LabGiayDoNote({ locale = "vi" }: { locale?: "vi" | "en" }) {
  const en = locale === "en",
    heading = en ? "Seal" : "Triện cá nhân";
  const [text, write] = React.useState("");

  return (
    <section
      className="vb-root vb-lab-giay-do-note vb-instrument"
      data-kind="note"
      data-face="3"
      style={
        {
          "--night": "#062736",
          "--beam": "#36e1ed",
          "--spark": "#ffc271",
        } as React.CSSProperties
      }
    >
      <small>{en ? "Paper" : "Giấy Dó"} / 01</small>
      <h3>{heading}</h3>
      <input
        type="text"
        aria-label={heading}
        placeholder={en ? "Write here…" : "Viết tại đây…"}
        maxLength={28}
        value={text}
        onChange={(e) => write(e.target.value)}
      />
      <output className="vb-stamp">{text || (en ? "Paper" : "Giấy Dó")}</output>
    </section>
  );
}
