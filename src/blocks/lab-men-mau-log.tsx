import React from "react";
export function LabMenMauLog({ locale = "vi" }: { locale?: "vi" | "en" }) {
  const en = locale === "en",
    heading = en ? "Kiln log" : "Sổ lò nung";
  const [text, write] = React.useState("");
  const [notes, save] = React.useState<string[]>([]);
  return (
    <section
      className="vb-root vb-lab-men-mau-log vb-instrument"
      data-kind="log"
      data-face="2"
      style={
        {
          "--night": "#223461",
          "--beam": "#83befc",
          "--spark": "#ffac87",
        } as React.CSSProperties
      }
    >
      <small>{en ? "Glaze" : "Men Chảy"} / 02</small>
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
