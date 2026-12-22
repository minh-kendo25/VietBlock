import React, { useState } from "react";
export interface WaveTunerProps {
  locale?: "vi" | "en";
}
export function WaveTuner({ locale = "vi" }: WaveTunerProps) {
  const t = (vi: string, en: string) => (locale === "en" ? en : vi);
  const [hz, tune] = useState(220),
    [shape, choose] = useState<OscillatorType>("sine"),
    [playing, toggle] = useState(false);
  const sound = React.useRef<{
    ctx: AudioContext;
    wave: OscillatorNode;
  } | null>(null);
  React.useEffect(
    () => () => {
      sound.current?.ctx.close();
      sound.current = null;
    },
    [],
  );
  function listen() {
    if (sound.current) {
      sound.current.ctx.close();
      sound.current = null;
      toggle(false);
      return;
    }
    const ctx = new AudioContext(),
      wave = ctx.createOscillator(),
      volume = ctx.createGain();
    volume.gain.value = 0.035;
    wave.type = shape;
    wave.frequency.value = hz;
    wave.connect(volume).connect(ctx.destination);
    wave.start();
    sound.current = { ctx, wave };
    toggle(true);
  }
  const line = Array.from({ length: 541 }, (_, i) => {
    const x = (i * hz) / 22000;
    const value =
      shape === "sine"
        ? Math.sin(x * Math.PI * 2)
        : shape === "triangle"
          ? (2 / Math.PI) * Math.asin(Math.sin(x * Math.PI * 2))
          : Math.sign(Math.sin(x * Math.PI * 2));
    return (
      (i ? "L" : "M") +
      i +
      " " +
      (100 + value * 66 * Math.sin((i * Math.PI) / 540))
    );
  }).join(" ");
  return (
    <section className="vb-root vb-print vb-wave-tuner" lang={locale}>
      <small>OSC　/　01</small>
      <h2>
        {hz} Hz{" "}
        <button type="button" aria-pressed={playing} onClick={listen}>
          {playing ? t("Dừng", "Stop") : t("Nghe thử", "Listen")}
        </button>
      </h2>
      <svg viewBox="0 0 540 200" aria-hidden="true">
        {Array.from({ length: 14 }, (_, i) => (
          <path
            key={i}
            d={line}
            fill="none"
            stroke={i < 7 ? "#fb9f74" : "#87ffdc"}
            strokeWidth="1.6"
            transform={"translate(0 " + (i * 3 - 21) + ")"}
            opacity=".75"
          />
        ))}
      </svg>
      <input
        type="range"
        min="60"
        max="660"
        aria-label={t("Tần số", "Frequency")}
        value={hz}
        onChange={(e) => {
          const f = +e.target.value;
          tune(f);
          if (sound.current)
            sound.current.wave.frequency.setTargetAtTime(
              f,
              sound.current.ctx.currentTime,
              0.02,
            );
        }}
      />
      <div className="vb-pick">
        {(["sine", "triangle", "square"] as const).map((w, i) => (
          <button
            type="button"
            key={w}
            aria-pressed={shape === w}
            onClick={() => {
              choose(w);
              if (sound.current) sound.current.wave.type = w;
            }}
          >
            {locale === "en" ? w : ["Sin", "Tam giác", "Vuông"][i]}
          </button>
        ))}
      </div>
    </section>
  );
}
