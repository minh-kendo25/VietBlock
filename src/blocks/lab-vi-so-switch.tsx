import React from "react";
export function LabViSoSwitch({
  locale = "vi",
  onAccess,
}: {
  locale?: "vi" | "en";
  onAccess?: (value: string) => void;
}) {
  const en = locale === "en",
    heading = en ? "Card controls" : "Quyền thẻ";
  const [list, setList] = React.useState<number[]>([1, 0, 0]);
  const edit = (at: number, n: number) => {
    const next = list.map((v, i) => (i === at ? n : v));
    setList(next);
    onAccess?.(next.join(""));
  };
  const labels = [
    en ? "Tap" : "Chạm",
    en ? "Online" : "Trực tuyến",
    en ? "Global" : "Quốc tế",
  ];

  return (
    <section
      className="vb-root vb-lab-vi-so-switch vb-instrument"
      data-kind="switch"
      data-face="0"
      style={
        {
          "--night": "#101624",
          "--beam": "#66cfff",
          "--spark": "#ffd476",
        } as React.CSSProperties
      }
    >
      <small>{en ? "Wallet" : "Ví Mây"} / 01</small>
      <h3>{heading}</h3>
      <div className="vb-choices">
        {labels.map((s, i) => (
          <button
            type="button"
            key={s}
            aria-pressed={!!list[i]}
            onClick={() => edit(i, +!list[i])}
          >
            {list[i] ? "✓ " : ""}
            {s}
          </button>
        ))}
      </div>
      <output>
        {list.some(Boolean)
          ? list.filter(Boolean).length + " / " + labels.length
          : en
            ? "Card locked"
            : "Thẻ đã khóa"}
      </output>
    </section>
  );
}
