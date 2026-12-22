import React from "react";
export function LabDongHoZone({ locale = "vi" }: { locale?: "vi" | "en" }) {
  const en = locale === "en",
    heading = en ? "Time zones" : "Đổi múi giờ";
  const [a, setA] = React.useState(0);
  const [b, setB] = React.useState(0);
  const labels = [
    en ? "Hà Nội" : "Hà Nội",
    en ? "Tokyo" : "Tokyo",
    en ? "Paris" : "Paris",
  ];
  const values = [7, 9, 1];

  return (
    <section
      className="vb-root vb-lab-dong-ho-zone vb-instrument"
      data-kind="zone"
      data-face="5"
      style={
        {
          "--night": "#410f14",
          "--beam": "#ff6868",
          "--spark": "#e3b252",
        } as React.CSSProperties
      }
    >
      <small>{en ? "Watch" : "Giờ Địa Phương"} / 01</small>
      <h3>{heading}</h3>
      <div className="vb-choices">
        {labels.map((s, i) => (
          <button
            type="button"
            key={s}
            aria-pressed={a === i}
            onClick={() => setA(i)}
          >
            {s}
          </button>
        ))}
      </div>
      <output>
        {String((24 + b + values[a]) % 24).padStart(2, "0") +
          ":00 UTC+" +
          values[a]}
      </output>
      <label>
        <span>{"UTC"}</span>
        <input
          aria-label={"UTC"}
          type="range"
          min={0}
          max={23}
          value={b}
          onChange={(e) => setB(e.currentTarget.valueAsNumber)}
        />
        <b>{b}</b>
      </label>
    </section>
  );
}
