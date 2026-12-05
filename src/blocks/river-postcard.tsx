import React, { useCallback, useState } from "react";
import { HeritageCanvas } from "./heritage-canvas";

const scenes = [
  {
    id: "dawn",
    name: { vi: "Bến sớm", en: "First light" },
    note: { vi: "Mặt nước đón nắng sớm khi những chiếc ghe rời bến.", en: "Sunrise warms the water as the boats leave the landing." },
    tones: ["#5d8586", "#ffbe88", "#ffe2a3", "#436a68", "#214544", "#bd8b64", "#173d42"],
  },
  {
    id: "market",
    name: { vi: "Chợ nổi", en: "Floating market" },
    note: { vi: "Ghe chở trái cây tụ lại, cây bẹo dựng cao để người mua nhận ra hàng từ xa.", en: "Fruit boats gather and bamboo poles display what each boat is selling." },
    tones: ["#6099ad", "#f0dba3", "#fff1ae", "#517c61", "#2e5844", "#82947a", "#235d67"],
  },
  {
    id: "dusk",
    name: { vi: "Rạch chiều", en: "Evening canal" },
    note: { vi: "Nắng hạ sau rặng dừa nước, để lại một dải sáng dài trên con rạch.", en: "The sun drops behind the water palms and leaves a trail of light across the canal." },
    tones: ["#343649", "#d77c61", "#ffc181", "#525259", "#292f37", "#86595b", "#202c40"],
  },
] as const;

const hull = "M-29 -4 Q-3 2 28 -6 L21 3 Q0 10 -21 4 Z";

function drawRiver(context: CanvasRenderingContext2D, scene: typeof scenes[number]) {
  const [sky, horizon, sun, foliage, shore, waterNear, waterFar] = scene.tones;
  const wash = context.createLinearGradient(0, 0, 0, 296);
  wash.addColorStop(0, sky);
  wash.addColorStop(1, horizon);
  context.fillStyle = wash;
  context.fillRect(0, 0, 920, 500);
  const sunY = scene.id === "market" ? 105 : 164;
  const light = context.createRadialGradient(486, sunY, 4, 486, sunY, 122);
  light.addColorStop(0, sun);
  light.addColorStop(1, sun + "00");
  context.fillStyle = light;
  context.fillRect(355, 0, 263, 288);
  context.fillStyle = sun;
  context.beginPath();
  context.arc(486, sunY, 36, 0, Math.PI * 2);
  context.fill();

  const water = context.createLinearGradient(0, 211, 0, 500);
  water.addColorStop(0, waterNear);
  water.addColorStop(1, waterFar);
  context.fillStyle = water;
  context.fillRect(0, 207, 920, 293);

  for (let i = 0; i < 215; i++) {
    const y = 211 + i * 1.34;
    const x = (i * 137.5) % 960 - 30;
    const distance = (y - 207) / 293;
    context.fillStyle = i % 4 === 0 ? sun + "58" : horizon + "23";
    context.fillRect(x, y, 7 + (i % 11) * (2 + distance * 11), 1 + distance * 0.75);
    if (i % 3 === 0) {
      context.fillStyle = sun + "56";
      const glint = 12 + (i % 16) * 3 * distance;
      context.fillRect(486 - glint / 2 + Math.sin(i) * distance * 56, y, glint, 1.4);
    }
  }

  function paintShore(right: boolean) {
    context.save();
    if (right) {
      context.translate(920, 12);
      context.scale(-1, 1);
    }
    context.fillStyle = foliage;
    context.fill(new Path2D("M0 164 Q96 160 187 188 Q242 203 412 208 Q330 219 231 226 Q112 246 0 269 Z"));
    context.fillStyle = shore;
    context.fill(new Path2D("M0 214 Q67 217 146 224 Q101 236 65 251 L0 279 Z"));
    for (let i = 0; i < 39; i++) {
      const x = i * 8.8 - 15;
      const base = 233 - i * 0.62;
      const scale = (1 - i / 49) * (0.75 + (i % 5) * 0.16);
      context.save();
      context.translate(x, base);
      context.scale(scale, scale);
      context.strokeStyle = i % 3 === 0 ? foliage : shore;
      context.lineWidth = 3.2;
      context.beginPath();
      context.moveTo(0, 0);
      context.quadraticCurveTo(7, -31, -3, -56);
      context.stroke();
      context.translate(-3, -56);
      for (let frond = 0; frond < 7; frond++) {
        context.save();
        context.rotate(-1.35 + frond * 0.46);
        context.fillStyle = i % 3 === 0 ? foliage : shore;
        context.fill(new Path2D("M0 3 Q-11 -12 1 -31 Q10 -15 0 3 Z"));
        context.restore();
      }
      context.restore();
    }
    context.restore();
  }
  paintShore(false);
  paintShore(true);

  const boats = scene.id === "market"
    ? [[240, 319, 1.1], [420, 263, 0.58], [680, 370, 1.45], [605, 300, 0.82], [355, 411, 1.55]]
    : scene.id === "dawn" ? [[234, 303, 0.74], [580, 348, 1.62], [724, 271, 0.48]] : [[340, 277, 0.6], [660, 323, 1.22]];

  boats.forEach(([x, y, size], index) => {
    context.save();
    context.translate(x, y);
    context.scale(size, size);
    context.strokeStyle = sun + "85";
    context.lineWidth = 0.9;
    context.stroke(new Path2D("M-56 6 Q-18 1 35 5 M-46 11 Q-17 8 21 10"));
    context.fillStyle = shore;
    context.fill(new Path2D(hull));
    context.strokeStyle = horizon;
    context.stroke(new Path2D("M-28 -4 Q0 2 28 -6"));
    context.fillStyle = index % 2 ? horizon : "#d67f47";
    context.fill(new Path2D("M-16 -6 L-11 -13 L7 -12 L14 -5 Z"));
    if (scene.id === "market") {
      context.strokeStyle = shore;
      context.stroke(new Path2D("M12 -4 L16 -40"));
      context.fillStyle = sun;
      context.beginPath();
      context.arc(18, -34, 3.4, 0, Math.PI * 2);
      context.fill();
    }
    context.restore();
  });
}

export interface RiverPostcardProps {
  locale?: "vi" | "en";
  preview?: boolean;
}

export function RiverPostcard({ locale = "vi", preview = false }: RiverPostcardProps) {
  const en = locale === "en";
  const [selected, setSelected] = useState(0);
  const scene = scenes[selected];
  const paint = useCallback((context: CanvasRenderingContext2D) => drawRiver(context, scene), [scene]);

  return (
    <section className="vb-root vb-heritage vb-river" lang={locale} data-preview={preview}>
      <div className="vb-river-art">
        <HeritageCanvas width={920} height={500} paint={paint} />
        <div className="vb-river-copy">
          <p className="vb-heritage-kicker">{en ? "Mekong Delta" : "Đồng bằng sông Cửu Long"}</p>
          <h2>{en ? "Life on the water" : "Theo dòng sông nước"}</h2>
        </div>
        <div className="vb-river-light" aria-hidden="true" />
      </div>
      <div className="vb-river-caption">
        <div className="vb-heritage-options" role="group" aria-label={en ? "Choose a river scene" : "Chọn cảnh sông nước"}>
          {scenes.map((item, index) => (
            <button key={item.id} type="button" aria-pressed={index === selected} onClick={() => setSelected(index)}>
              {item.name[locale]}
            </button>
          ))}
        </div>
        <p className="vb-heritage-reading" aria-live="polite">{scene.note[locale]}</p>
      </div>
    </section>
  );
}
