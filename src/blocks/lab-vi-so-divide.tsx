import React from "react";
export function LabViSoDivide({
  locale = "vi",
  onSplit,
}: {
  locale?: "vi" | "en";
  onSplit?: (value: string) => void;
}) {
  const en = locale === "en",
    heading = en ? "Split bill" : "Chia hóa đơn";
  const [a, setA] = React.useState(465);
  const [b, setB] = React.useState(3);
  const extra = (a * 1000) % b;

  return (
    <section
      className="vb-root vb-lab-vi-so-divide vb-instrument"
      data-kind="divide"
      data-face="1"
      style={
        {
          "--night": "#101624",
          "--beam": "#66cfff",
          "--spark": "#ffd476",
        } as React.CSSProperties
      }
    >
      <small>{en ? "Wallet" : "Ví Mây"} / 02</small>
      <h3>{heading}</h3>
      <output aria-live="polite">
        {Math.floor((a * 1000) / b).toLocaleString("vi-VN") + " ₫"}
      </output>
      <span>
        {extra
          ? en
            ? extra + " people pay 1 ₫ extra"
            : extra + " người trả thêm 1 ₫"
          : en
            ? "Per person"
            : "Mỗi người"}
      </span>
      <label>
        <span>{en ? "Total (k ₫)" : "Tổng (k ₫)"}</span>
        <input
          aria-label={en ? "Total (k ₫)" : "Tổng (k ₫)"}
          type="range"
          min={1}
          max={1395}
          value={a}
          onChange={(e) => {
            const n = e.currentTarget.valueAsNumber;
            setA(n);
            onSplit?.([n, b].join(","));
          }}
        />
        <b>{a}</b>
      </label>
      <label>
        <span>{en ? "People" : "Số người"}</span>
        <input
          aria-label={en ? "People" : "Số người"}
          type="range"
          min={1}
          max={9}
          value={b}
          onChange={(e) => {
            const n = e.currentTarget.valueAsNumber;
            setB(n);
            onSplit?.([a, n].join(","));
          }}
        />
        <b>{b}</b>
      </label>
    </section>
  );
}
