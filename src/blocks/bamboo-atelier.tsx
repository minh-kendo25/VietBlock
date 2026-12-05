import React, { useId, useState } from "react";

const materials = [
  {
    id: "grove",
    name: { vi: "Tre xanh", en: "Green bamboo" },
    description: { vi: "Gió lùa qua lũy tre, làm ngọn tre nghiêng và lá tre rung nhẹ.", en: "A breeze bends the bamboo and stirs the narrow leaves." },
  },
  {
    id: "smoked",
    name: { vi: "Tre hun", en: "Smoked bamboo" },
    description: { vi: "Tông nâu mật với đốt tre sẫm và bề mặt ấm.", en: "Honey-brown tones, dark joints and a warm finish." },
  },
  {
    id: "woven",
    name: { vi: "Nan đan", en: "Woven strips" },
    description: { vi: "Từng nan tre luồn trên dưới, để lộ vân sợi và bóng ở chỗ giao nhau.", en: "Alternating strips pass over and under, with visible grain and shadows at each crossing." },
  },
] as const;

const stems = [
  { x: 16, width: 3, angle: -8, bend: 4, delay: -3.7, opacity: .42, background: true },
  { x: 42, width: 3, angle: 6, bend: 6, delay: -2.7, opacity: .52, background: true },
  { x: 82, width: 3, angle: 14, bend: 5, delay: -1.3, opacity: .55, background: true },
  { x: 98, width: 4, angle: 4, bend: 4, delay: -4.5, opacity: .57, background: true },
  { x: 8, width: 5, angle: -5, bend: 6, delay: -4, opacity: .89, background: false },
  { x: 31, width: 6, angle: 7, bend: 8, delay: -2, opacity: .94, background: false },
  { x: 56, width: 4.5, angle: -11, bend: 7, delay: -1.1, opacity: .86, background: false },
  { x: 69, width: 7, angle: 2, bend: 5, delay: -3.4, opacity: 1, background: false },
  { x: 90, width: 5, angle: -4, bend: 7, delay: -.7, opacity: .87, background: false },
] as const;

function Grove() {
  return stems.map(({ x, width, angle, bend, delay, opacity, background }, index) => (
    <div
      key={x}
      className="vb-bamboo-stem"
      data-depth={background ? "back" : "front"}
      style={{
        "--stem-x": `${x}%`,
        "--stem-w": `${width}%`,
        "--stem-angle": `${angle}deg`,
        "--stem-bend": `${bend}deg`,
        "--stem-delay": `${delay}s`,
        "--stem-duration": `${5.7 + index * .34}s`,
        opacity,
      } as React.CSSProperties}
    >
      {!background && (
        <>
          <span className="vb-bamboo-spray"><i /><i /><i /><i /><i /></span>
          <span className="vb-bamboo-spray"><i /><i /><i /><i /><i /></span>
        </>
      )}
    </div>
  ));
}

function WovenBamboo() {
  const id = useId();
  const warp = `${id}-warp`;
  const weft = `${id}-weft`;
  const weave = `${id}-weave`;
  const vertical = `url(#${warp})`;
  const horizontal = `url(#${weft})`;
  return (
    <svg className="vb-bamboo-fabric" viewBox="0 0 470 470" preserveAspectRatio="xMidYMid slice">
      <defs>
        <linearGradient id={warp}>
          <stop offset="0" stopColor="#80502d" />
          <stop offset=".16" stopColor="#b17a49" />
          <stop offset=".25" stopColor="#e2bd82" />
          <stop offset=".77" stopColor="#be9156" />
          <stop offset=".93" stopColor="#8e592e" />
          <stop offset="1" stopColor="#714326" />
        </linearGradient>
        <linearGradient id={weft} x2="0" y2="1">
          <stop offset="0" stopColor="#6c442c" />
          <stop offset=".15" stopColor="#a16c49" />
          <stop offset=".26" stopColor="#d6a879" />
          <stop offset=".78" stopColor="#bd8a56" />
          <stop offset=".96" stopColor="#80502d" />
          <stop offset="1" stopColor="#5e3825" />
        </linearGradient>
        <pattern id={weave} width="56" height="56" patternUnits="userSpaceOnUse">
          <rect width="56" height="56" fill="#624127" />
          <rect x="2" width="24" height="56" fill={vertical} />
          <rect x="30" width="24" height="56" fill={vertical} />
          <rect y="2" width="56" height="24" fill={horizontal} />
          <rect y="30" width="56" height="24" fill={horizontal} />
          <path d="M1 2h26v24H1zM29 30h26v24H29z" fill="#4f2a1880" />
          <rect x="2" width="24" height="28" fill={vertical} />
          <rect x="30" y="28" width="24" height="28" fill={vertical} />
          <path d="M9 0v27m5-27v27m6-27v27m16 1v28m6-27v26m5-25v25M28 8h27m-28 6h27m-25 6h26M0 36h28m-28 7h28m-28 6h28" stroke="#fff0c24d" strokeWidth=".65" />
          <path d="M2 27h24m4 1h24M0 26h1m26 0h29M0 54h29m26 0h1" stroke="#513018" strokeOpacity=".58" fill="none" />
        </pattern>
      </defs>
      <rect width="470" height="470" fill={`url(#${weave})`} />
    </svg>
  );
}

export interface BambooAtelierProps {
  locale?: "vi" | "en";
  preview?: boolean;
}

export function BambooAtelier({ locale = "vi", preview = false }: BambooAtelierProps) {
  const en = locale === "en";
  const [selected, setSelected] = useState(0);
  const material = materials[selected];

  return (
    <section className="vb-root vb-heritage vb-bamboo" lang={locale} data-material={material.id} data-preview={preview}>
      <div className="vb-bamboo-art" aria-hidden="true">
        {material.id === "woven" ? <WovenBamboo /> : <Grove />}
      </div>
      <div className="vb-bamboo-copy">
        <p className="vb-heritage-kicker">{en ? "Vietnamese materials" : "Chất liệu Việt"}</p>
        <h2>{en ? "Bamboo atelier" : "Xưởng tre"}</h2>
        <p>{en ? "From the bamboo grove to the weaving table." : "Từ bóng lũy tre đến mặt nan đan."}</p>
        <div className="vb-heritage-options" role="group" aria-label={en ? "Bamboo finishes" : "Chọn chất liệu tre"}>
          {materials.map((item, index) => (
            <button key={item.id} type="button" aria-pressed={index === selected} onClick={() => setSelected(index)}>
              {item.name[locale]}
            </button>
          ))}
        </div>
        <p className="vb-heritage-reading" aria-live="polite">{material.description[locale]}</p>
      </div>
    </section>
  );
}
