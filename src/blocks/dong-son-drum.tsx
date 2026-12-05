import React, { useCallback, useState } from "react";
import { HeritageCanvas } from "./heritage-canvas";

const layers = [
  { vi: "Mặt trời", en: "Sun", note: { vi: "Mười bốn tia tỏa từ tâm, lấy cảm hứng từ mặt trống Ngọc Lũ.", en: "Fourteen rays radiate from the center, inspired by the Ngoc Lu drum." } },
  { vi: "Chim Lạc", en: "Flying birds", note: { vi: "Những dáng chim mỏ dài nối tiếp nhau trên một vành tròn.", en: "Long-beaked birds follow one another around an engraved band." } },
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
  const metal = context.createRadialGradient(-124, -156, 6, 24, 32, 367);
  const tones = ["#e3b880", "#9e6240", "#5e432d", "#203b31"];
  tones.forEach((tone, index) => metal.addColorStop(index / (tones.length - 1), tone));
  context.fillStyle = metal;
  context.beginPath();
  context.arc(0, 0, rim, 0, turn);
  context.fill();
  context.save();
  context.clip();

  for (let i = 0; i < 13500; i++) {
    const angle = i * 2.399963;
    const radius = Math.sqrt(i / 13500) * rim;
    context.fillStyle = i % 3 === 0 ? "#ffe7a121" : "#110b071d";
    context.fillRect(Math.cos(angle) * radius, Math.sin(angle) * radius, i % 7 === 0 ? 2 : 1, 1);
  }

  for (const radius of [77, 90, 120, 132, 148, 216, 229, 251, 263, 285, 300, 310]) {
    line(radius + 2, "#26180fad", 2.4);
    line(radius, "#f5cf8d9e", radius > 284 ? 2 : 1.5);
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

  const bird = new Path2D("M-38 14 L-14 4 L-8 -9 L-36 -24 L-14 -21 L9 -13 L23 -12 L31 -8 L45 -9 L64 -3 L34 0 L17 10 L5 16 L-19 20 L-36 23 L-22 14 Z");
  const feather = new Path2D("M-23 -17 L2 -7 L16 0 L-11 10 M-18 -13 L-6 -2 M-10 -9 L0 0 M-4 -7 L5 1 M-18 15 L5 8");
  for (let n = 0; n < 12; n++) {
    const angle = -n * turn / 12;
    context.save();
    context.rotate(angle);
    context.translate(0, -176);
    context.scale(0.74, 0.74);
    context.fillStyle = selected === 1 ? "#ffe5a5" : "#e5b67c";
    context.fill(bird);
    context.strokeStyle = "#59402a";
    context.lineWidth = 1.8;
    context.stroke(bird);
    context.stroke(feather);
    context.fillStyle = "#583626";
    context.beginPath();
    context.arc(26, -7, 1.8, 0, turn);
    context.fill();
    context.restore();
  }
  line([84, 213, 283][selected], "#fff0bb", 2.8);
  context.restore();
  line(rim, "#e9bd82", 2);
  context.restore();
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
    <section className="vb-root vb-heritage vb-drum" lang={locale} data-preview={preview}>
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
        </div>
      </div>
    </section>
  );
}
