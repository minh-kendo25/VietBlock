import React from "react";
export function LabTrenMayNote({
  locale = "vi",
  stop = 0,
}: {
  locale?: "vi" | "en";
  stop?: number;
}) {
  const en = locale === "en",
    heading = en ? "Bag tag" : "Thẻ hành lý";
  const [text, write] = React.useState("");

  return (
    <section
      className="vb-root vb-lab-tren-may-note vb-instrument"
      data-kind="note"
      data-face="5"
      style={
        {
          "--night": "#202718",
          "--beam": "#a6d457",
          "--spark": "#f8a954",
        } as React.CSSProperties
      }
    >
      <small>{en ? "Flight" : "Trên Mây"} / 02</small>
      <h3>{heading}</h3>
      <input
        type="text"
        aria-label={heading}
        placeholder={en ? "Name on tag…" : "Tên trên thẻ…"}
        maxLength={28}
        value={text}
        onChange={(e) => write(e.target.value)}
      />
      <output className="vb-stamp">
        <b>{["HAN", "DAD", "PQC"][stop]}　·　TM 402</b>
        <br />
        {text || (en ? "Passenger" : "Hành khách")}
      </output>
    </section>
  );
}
