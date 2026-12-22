import React from "react";
export function LabVanHoaNote({ locale = "vi" }: { locale?: "vi" | "en" }) {
  const en = locale === "en",
    heading = en ? "Artwork label" : "Thẻ tác phẩm";
  const [text, write] = React.useState("");

  return (
    <section
      className="vb-root vb-lab-van-hoa-note vb-instrument"
      data-kind="note"
      data-face="1"
      style={
        {
          "--night": "#192230",
          "--beam": "#f9c362",
          "--spark": "#70c8ec",
        } as React.CSSProperties
      }
    >
      <small>{en ? "Kaleidoscope" : "Vạn Hoa"} / 02</small>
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
        {text || (en ? "Kaleidoscope" : "Vạn Hoa")}
      </output>
    </section>
  );
}
