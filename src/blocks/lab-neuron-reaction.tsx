import React from "react";
export function LabNeuronReaction({ locale = "vi" }: { locale?: "vi" | "en" }) {
  const en = locale === "en",
    heading = en ? "Reaction" : "Phản xạ màu";
  const [a, setA] = React.useState(0);
  const [b, setB] = React.useState(0);
  React.useEffect(() => {
    if (a !== 1) return;
    const timer = setTimeout(
      () => {
        setB(performance.now());
        setA(2);
      },
      900 + Math.random() * 1800,
    );
    return () => clearTimeout(timer);
  }, [a]);
  return (
    <section
      className="vb-root vb-lab-neuron-reaction vb-instrument"
      data-kind="reaction"
      data-face="2"
      style={
        {
          "--night": "#063933",
          "--beam": "#baff66",
          "--spark": "#ff7844",
        } as React.CSSProperties
      }
    >
      <small>{en ? "Neurons" : "Tia Nghĩ"} / 01</small>
      <h3>{heading}</h3>
      <span>
        {en
          ? "Tap again when the dot appears."
          : "Bấm lần nữa khi chấm sáng xuất hiện."}
      </span>
      <button
        type="button"
        aria-pressed={a === 2}
        onClick={() => {
          if (a === 2) {
            setB(Math.round(performance.now() - b));
            setA(3);
          } else if (a === 1) setA(4);
          else setA(1);
        }}
      >
        {a === 2
          ? "● !"
          : a === 1
            ? "…"
            : a === 4
              ? en
                ? "Too soon"
                : "Quá sớm"
              : a === 3
                ? b + " ms"
                : en
                  ? "Start"
                  : "Bắt đầu"}
      </button>
    </section>
  );
}
