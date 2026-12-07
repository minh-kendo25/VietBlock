import React, { useState } from "react";
import { useMotionEnabled } from "./theme-frame";

export interface TypeStageProps {
  locale?: "vi" | "en";
  initialText?: string;
  preview?: boolean;
}

const designs = [
  ["echo", "Tiếng vọng", "Echo", -70],
  ["fold", "Nếp gấp", "Fold", -85],
  ["pulse", "Nhịp đập", "Pulse", -45],
] as const;

export function TypeStage({ locale = "vi", initialText, preview = false }: TypeStageProps) {
  const en = locale === "en";
  const motion = useMotionEnabled();
  const [text, setText] = useState(initialText ?? "");
  const [design, setDesign] = useState(0);
  const [spacing, setSpacing] = useState(0);
  const defaultText = initialText?.trim() || (en ? "RHYTHM" : "NHỊP ĐIỆU");
  const words = text.trim() || defaultText;

  return (
    <section className="vb-root vb-type-stage" data-design={designs[design][0]} data-motion={motion && !preview} lang={locale}>
      <header><h2>{en ? "Type in motion" : "Sân khấu chữ động"}</h2></header>
      <div className="vb-type-art" aria-label={words} role="img" style={{
        "--type-spacing": `${(designs[design][3] + spacing) / 1000}em`,
        "--type-size": Math.min(17, 91 / Array.from(words).length),
      } as React.CSSProperties}>
        <div className="vb-type-layers" aria-hidden="true" key={design}>
          <span>{words}</span><span>{words}</span><span>{words}</span>
        </div>
      </div>
      {!preview && (
        <div className="vb-type-controls">
          <fieldset>
            <legend>{en ? "Composition" : "Bố cục chữ"}</legend>
            {designs.map(([id, vi, english], index) => (
              <button type="button" key={id} aria-pressed={index === design} onClick={() => setDesign(index)}>
                {en ? english : vi}
              </button>
            ))}
          </fieldset>
          <label>{en ? "Your text" : "Chữ của bạn"}<input value={text} placeholder={defaultText} maxLength={24} onChange={(event) => setText(event.currentTarget.value)} /></label>
          <label>{en ? "Letter spacing" : "Khoảng cách chữ"}<input type="range" min={-20} max={100} value={spacing} onChange={(event) => setSpacing(event.currentTarget.valueAsNumber)} /></label>
        </div>
      )}
    </section>
  );
}
