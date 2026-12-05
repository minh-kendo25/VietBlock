import React from "react";
import { useMotionEnabled } from "./theme-frame";

const center = 280;
const rayCount = 14;
const bandTicks = Array.from({ length: 112 }, (_, index) => index * 360 / 112);
const rimEyelets = Array.from({ length: 42 }, (_, index) => index * 360 / 42);
const haloMarks = Array.from({ length: 24 }, (_, index) => index * 15);
const birds = [
  { angle: 8, scale: 1 },
  { angle: 64, scale: .9 },
  { angle: 129, scale: .97 },
  { angle: 188, scale: .87 },
  { angle: 242, scale: .94 },
  { angle: 307, scale: .9 },
];

function pointAt(angle: number, radius: number) {
  const radians = angle * Math.PI / 180;
  return [Math.round(Math.cos(radians) * radius * 100) / 100, Math.round(Math.sin(radians) * radius * 100) / 100];
}

const sunOutline = Array.from({ length: rayCount * 2 }, (_, index) =>
  pointAt(index * 180 / rayCount - 90, index % 2 === 0 ? 63 : 24).join(",")
).join(" ");

function DrumEngraving() {
  return (
    <g transform="translate(280 280)" fill="none">
      <g className="vb-dong-son-orbit-rings">
        {[72, 79, 102, 113, 193, 217, 225, 245, 251].map((radius) => (
          <circle key={radius} r={radius} />
        ))}
        <circle className="vb-dong-son-orbit-hairline" r="184" strokeDasharray="1 4" />
        <circle className="vb-dong-son-orbit-hairline" r="120" strokeDasharray="1 4" />
      </g>
      <g className="vb-dong-son-orbit-ticks">
        {bandTicks.map((angle, index) => (
          <path
            key={angle}
            d={index % 4 === 0 ? "M0-197V-213" : "M0-201V-211"}
            transform={`rotate(${angle})`}
          />
        ))}
      </g>
      <g className="vb-dong-son-orbit-eyelets">
        {rimEyelets.map((angle, index) => (
          <g key={angle} transform={`rotate(${angle})`}>
            <circle cy="-235" r={index % 3 === 0 ? 3.35 : 2.1} />
            {index % 3 === 0 && <circle className="vb-dong-son-orbit-pin" cy="-235" r=".9" />}
          </g>
        ))}
      </g>
      <g className="vb-dong-son-orbit-halo">
        {haloMarks.map((angle, index) => (
          <path
            key={angle}
            d={index % 2 === 0 ? "M0-86 3-90 0-94-3-90Z" : "M0-88V-92"}
            transform={`rotate(${angle})`}
          />
        ))}
      </g>
      <g className="vb-dong-son-orbit-sun">
        <polygon points={sunOutline} />
        {Array.from({ length: rayCount }, (_, index) => (
          <path key={index} d="M0-20V-53" transform={`rotate(${index * 360 / rayCount})`} />
        ))}
        <circle r="16" />
        <circle r="5" />
      </g>
    </g>
  );
}

function DrumBirds() {
  return (
    <g className="vb-dong-son-orbit-flight">
      {birds.map(({ angle, scale }, index) => (
        <g
          key={angle}
          transform={`rotate(${angle} ${center} ${center}) translate(${center} 126) scale(${scale})`}
          style={{ "--bird-delay": `${index * -.33}s` } as React.CSSProperties}
        >
          <g className="vb-dong-son-orbit-wing vb-dong-son-orbit-wing-lower">
            <path d="M9 9Q-2 20-29 31L-23 22-30 23-18 11" />
            <path className="vb-dong-son-orbit-feathers" d="M-5 14-20 24M-15 15l-8 5" />
          </g>
          <path d="M45-11 25-6Q23 4 16 8 0 18-19 9L-38 15-34 7-44 5-35-1-40-10-23-5Q-8 0 4-4 9-6 11-12 14-18 20-16L27-13Z" />
          <g className="vb-dong-son-orbit-wing vb-dong-son-orbit-wing-upper">
            <path d="M7-4Q-3-26-28-34L-22-25-29-27-21-16Q-14-7-7-5" />
            <path className="vb-dong-son-orbit-feathers" d="M-21-25-4-11M-20-19l10 9" />
          </g>
          <path className="vb-dong-son-orbit-feathers" d="M-33 0-19 4M-31 8l12-2M-5 4Q9 4 15-3" />
          <circle className="vb-dong-son-orbit-eye" cx="20" cy="-12" r="1.25" />
        </g>
      ))}
    </g>
  );
}

export interface DongSonOrbitProps {
  locale?: "vi" | "en";
  preview?: boolean;
}

export function DongSonOrbit({ locale = "vi", preview = false }: DongSonOrbitProps) {
  const motion = useMotionEnabled() && !preview;
  const label = locale === "en"
    ? "Outlined Dong Son drum face with a radiating sun and birds flying around its inner band"
    : "Mặt trống Đông Sơn nét viền, với mặt trời tỏa tia và chim Lạc bay trong vành trống";

  return (
    <section
      className="vb-root vb-dong-son-orbit"
      lang={locale}
      data-preview={preview}
      data-orbit-motion={motion ? "on" : "off"}
    >
      <svg
        className="vb-dong-son-orbit-stage"
        viewBox="0 0 560 560"
        role={preview ? undefined : "img"}
        aria-hidden={preview || undefined}
        aria-label={preview ? undefined : label}
      >
        <DrumEngraving />
        <DrumBirds />
      </svg>
    </section>
  );
}
