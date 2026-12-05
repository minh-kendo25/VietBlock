import React, { useCallback, useState } from "react";
import { HeritageCanvas } from "./heritage-canvas";

const layers = [
  { vi: "Mặt trời", en: "Sun", note: { vi: "Mười bốn tia tỏa từ tâm, lấy cảm hứng từ mặt trống Ngọc Lũ.", en: "Fourteen rays radiate from the center, inspired by the Ngoc Lu drum." } },
  { vi: "Chim Lạc", en: "Flying birds", note: { vi: "Đàn chim mỏ dài nối cánh ngược chiều kim đồng hồ, dọc theo một vành đồng.", en: "Long-billed birds fly counterclockwise within one engraved band." } },
  { vi: "Vành hoa văn", en: "Engraved bands", note: { vi: "Vạch ngắn, răng cưa và vòng tròn tạo nhịp trên nền đồng.", en: "Fine strokes, zigzags and circles set the rhythm of the bronze surface." } },
] as const;

function drawDrum(context: CanvasRenderingContext2D, selected: number) {
  const center = 360;
  const rim = 314;
  const turn = Math.PI * 2;
  const line = (radius: number, color: string, width = 1) => {
    context.beginPath();
    context.arc(0, 0, radius, 0, turn);
    context.strokeStyle = color;
    context.lineWidth = width;
    context.stroke();
  };
  context.save();
  context.translate(center, center);
  const metal = context.createRadialGradient(-126, -166, 0, 20, 46, 372);
  metal.addColorStop(0, "#f8cf8f");
  metal.addColorStop(0.43, "#b67a49");
  metal.addColorStop(0.7, "#875037");
  metal.addColorStop(0.91, "#624833");
  metal.addColorStop(1, "#303d2c");
  context.fillStyle = metal;
  context.beginPath();
  context.arc(0, 0, rim, 0, turn);
  context.fill();
  context.save();
  context.clip();

  for (let shade = 0; shade < 2; shade++) {
    context.fillStyle = shade === 0 ? "#ffe7a132" : "#1d130d36";
    for (let i = shade; i < 12500; i += 2) {
      const angle = i * 2.399963;
      const radius = Math.sqrt(i / 12500) * rim;
      context.fillRect(Math.cos(angle) * radius, Math.sin(angle) * radius, i % 7 === 0 ? 2 : 1, 1);
    }
  }

  for (const radius of [77, 90, 120, 132, 146, 207, 218, 251, 263, 285, 300, 310]) {
    line(radius + 2, "#26180fb8", 2.5);
    line(radius, "#f5cf8d9e", radius > 284 ? 2.25 : 1.3);
  }
  for (const radius of [100, 109, 240, 293]) {
    context.setLineDash([1, 3.9]);
    line(radius, radius > 230 && selected === 2 ? "#ffefb8" : "#fce0ae93", 2.6);
    context.setLineDash([]);
  }

  for (let i = 0; i < 96; i++) {
    const angle = i * turn / 96;
    const point = (radius: number, offset: number) => [Math.cos(angle + offset) * radius, Math.sin(angle + offset) * radius] as const;
    context.beginPath();
    context.moveTo(...point(267, 0));
    context.lineTo(...point(280, 0.026));
    context.lineTo(...point(267, 0.052));
    context.strokeStyle = selected === 2 ? "#ffebad" : "#e3b477b3";
    context.lineWidth = selected === 2 ? 1.8 : 1.15;
    context.stroke();
  }

  context.beginPath();
  for (let i = 0; i < 28; i++) {
    const angle = (i / 28) * turn - Math.PI / 2;
    const radius = i % 2 ? 26 : 70;
    context.lineTo(Math.cos(angle) * radius, Math.sin(angle) * radius);
  }
  context.closePath();
  context.fillStyle = selected === 0 ? "#ffe6a6" : "#e6b475";
  context.strokeStyle = "#452d20";
  context.lineWidth = 2;
  context.stroke();
  context.fill();
  line(15, "#715132", 1.5);

  for (let index = 0; index < 56; index++) {
    const angle = index * turn / 56;
    const x = Math.cos(angle) * 234;
    const y = Math.sin(angle) * 234;
    context.beginPath();
    context.arc(x, y, 4.5, 0, turn);
    context.strokeStyle = selected === 2 ? "#ffe9b7" : "#e6b97898";
    context.lineWidth = 1.35;
    context.stroke();
    context.fillStyle = "#75482e";
    context.fillRect(x - .85, y - .85, 1.7, 1.7);
  }
  line([84, 211, 283][selected], "#fff0bb", 2.8);
  context.restore();
  line(rim, "#e9bd82", 2);
  context.restore();
}

const flightAngles = Array.from({ length: 10 }, (_, index) => index * 36);

function DrumFlight() {
  return (
    <svg className="vb-drum-flight" viewBox="0 0 720 720" aria-hidden="true">
      <g className="vb-drum-flight-orbit">
        {flightAngles.map((angle, index) => (
          <g key={angle} transform={`rotate(${angle} 360 360) translate(360 185) scale(.75)`}>
            <path className="vb-drum-bird" d="M-57 3 -28-8Q-20-17-9-13L0-6 34 0 53-7 45 5 25 13 4 12-14 7-22-1Z" />
            <g className="vb-drum-wing" style={{ "--drum-wing-delay": `${index * -.19}s` } as React.CSSProperties}>
              <path className="vb-drum-bird" d="M17 1Q9-18 6-26L-6-42Q15-37 31-22L41-8 27-14 32-4 21-10Z" />
              <path className="vb-drum-feathers" d="M2-36 21-15M12-31 28-16M21-26 34-13" />
            </g>
            <path className="vb-drum-feathers" d="M35 5l21 0m-14 4 13 1M-4 2 13 8" />
            <circle className="vb-drum-bird-eye" cx="-20" cy="-8" r="1.8" />
          </g>
        ))}
      </g>
    </svg>
  );
}

export interface DongSonDrumProps {
  locale?: "vi" | "en";
  preview?: boolean;
}

export function DongSonDrum({ locale = "vi", preview = false }: DongSonDrumProps) {
  const en = locale === "en";
  const [layer, setLayer] = useState(1);
  const paint = useCallback((context: CanvasRenderingContext2D) => drawDrum(context, layer), [layer]);
  return (
    <section className="vb-root vb-heritage vb-drum" lang={locale} data-preview={preview} data-motif={layer}>
      <div className="vb-drum-copy">
        <p className="vb-heritage-kicker">{en ? "Dong Son · Bronze motifs" : "Đông Sơn · Hoa văn đồng"}</p>
        <h2>{en ? "Echoes in bronze" : "Âm vang Đông Sơn"}</h2>
        <p>{en ? "Explore the sun, flying birds and rhythms engraved on a bronze drum." : "Khám phá mặt trời, đàn chim và những nhịp hoa văn trên mặt trống đồng."}</p>
        <div className="vb-heritage-options" role="group" aria-label={en ? "Highlight a motif" : "Làm nổi họa tiết"}>
          {layers.map((item, index) => (
            <button key={item.en} type="button" aria-pressed={index === layer} onClick={() => setLayer(index)}>
              {item[locale]}
            </button>
          ))}
        </div>
        <p className="vb-heritage-reading" aria-live="polite">{layers[layer].note[locale]}</p>
      </div>
      <div className="vb-drum-art">
        <div className="vb-drum-disc">
          <HeritageCanvas width={720} height={720} paint={paint} />
          <DrumFlight />
        </div>
      </div>
    </section>
  );
}
