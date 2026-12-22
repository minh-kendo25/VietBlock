import React from "react";
export function LabPhaLeKeys({ locale = "vi" }: { locale?: "vi" | "en" }) {
  const en = locale === "en",
    heading = en ? "Glass keys" : "Phím thủy tinh";
  const [a, setA] = React.useState(-1);
  const labels = [
    en ? "Do" : "Do",
    en ? "Re" : "Re",
    en ? "Mi" : "Mi",
    en ? "Fa" : "Fa",
    en ? "Sol" : "Sol",
    en ? "La" : "La",
    en ? "Si" : "Si",
  ];

  return (
    <section
      className="vb-root vb-lab-pha-le-keys vb-instrument"
      data-kind="keys"
      data-face="4"
      style={
        {
          "--night": "#101624",
          "--beam": "#66cfff",
          "--spark": "#ffd476",
        } as React.CSSProperties
      }
    >
      <small>{en ? "Crystal" : "Pha Lê"} / 01</small>
      <h3>{heading}</h3>
      <div className="vb-keys">
        {labels.map((s, i) => (
          <button
            type="button"
            key={s}
            aria-pressed={a === i}
            onClick={() => {
              setA(i);
              const ctx = new AudioContext();
              const osc = ctx.createOscillator(),
                g = ctx.createGain();
              osc.frequency.value = [262, 294, 330, 349, 392, 440, 494][i];
              osc.connect(g).connect(ctx.destination);
              g.gain.value = 0.09;
              g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.7);
              osc.onended = () => void ctx.close();
              osc.start();
              osc.stop(ctx.currentTime + 0.8);
            }}
          >
            {s}
          </button>
        ))}
      </div>
    </section>
  );
}
