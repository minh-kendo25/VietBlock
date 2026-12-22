import React from "react";
export function LabUomMamLog({ locale = "vi" }: { locale?: "vi" | "en" }) {
  const en = locale === "en",
    heading = en ? "Planting log" : "Sổ gieo";
  const [text, write] = React.useState("");
  const [notes, save] = React.useState<string[]>([]);
  return (
    <section
      className="vb-root vb-lab-uom-mam-log vb-instrument"
      data-kind="log"
      data-face="3"
      style={
        {
          "--night": "#24171a",
          "--beam": "#ffa678",
          "--spark": "#ec5577",
        } as React.CSSProperties
      }
    >
      <small>{en ? "Sprout" : "Ươm Mầm"} / 02</small>
      <h3>{heading}</h3>
      <input
        type="text"
        aria-label={heading}
        placeholder={en ? "Write here…" : "Viết tại đây…"}
        maxLength={90}
        value={text}
        onChange={(e) => write(e.target.value)}
      />
      <button
        type="button"
        disabled={!text.trim()}
        onClick={() => {
          save([text.trim(), ...notes].slice(0, 8));
          write("");
        }}
      >
        ＋ {en ? "Add entry" : "Thêm ghi chú"}
      </button>
      {notes.map((n, i) => (
        <button
          type="button"
          key={i}
          onClick={() => save(notes.filter((_, j) => j !== i))}
        >
          {n} ×
        </button>
      ))}
    </section>
  );
}
