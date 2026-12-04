import React, { useState } from "react";

const programs = [
  {
    id: "fan",
    vi: "Xòe quạt",
    en: "Fan",
    blue: "#6adfff",
    purple: "#b593ff",
    beams: [-48, -32, -16, 0, 16, 32, 48],
  },
  {
    id: "cross",
    vi: "Đan chéo",
    en: "Cross",
    blue: "#ff75b7",
    purple: "#ffb35a",
    beams: [42, -36, 29, -22, 16, -10, 5],
  },
  {
    id: "tunnel",
    vi: "Đường hầm",
    en: "Tunnel",
    blue: "#afff81",
    purple: "#74f5e8",
    beams: [-36, -21, -7, 4, 8, 21, 36],
  },
] as const;

export interface LaserConsoleProps {
  locale?: "vi" | "en";
}

export function LaserConsole({ locale = "vi" }: LaserConsoleProps) {
  const en = locale === "en";
  const [active, setActive] = useState(0);
  const [power, setPower] = useState(76);
  const [blackout, setBlackout] = useState(false);
  const program = programs[active];

  return (
    <section
      className="vb-root vb-edm vb-laser"
      lang={locale}
      data-program={program.id}
      style={
        {
          "--laser-a": program.blue,
          "--laser-b": program.purple,
          "--laser-power": blackout ? 0 : power / 100,
        } as React.CSSProperties
      }
    >
      <div className="vb-laser-stage">
        <header className="vb-laser-title">
          <p>PHASE ARRAY</p>
          <h2>{en ? "Laser console" : "Điều khiển laser"}</h2>
        </header>
        <div className="vb-laser-room" aria-hidden="true">
          <div className="vb-laser-floor" />
          <div className="vb-laser-portal">
            <i />
            <i />
            <i />
          </div>
          <div className="vb-laser-beams">
            {program.beams.map((angle, index) => (
              <div
                key={index}
                className="vb-laser-beam"
                style={
                  {
                    "--laser-angle": `${angle}deg`,
                    "--laser-source": `${21 + index * 9.65}%`,
                    "--laser-delay": `${index * -0.55}s`,
                  } as React.CSSProperties
                }
              >
                <i />
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="vb-laser-controls">
        <div className="vb-laser-patterns" role="group" aria-label={en ? "Beam pattern" : "Dáng tia laser"}>
          {programs.map((item, index) => (
            <button
              type="button"
              key={item.id}
              aria-pressed={active === index}
              onClick={() => setActive(index)}
            >
              {item[locale]}
            </button>
          ))}
        </div>
        <label className="vb-laser-fader">
          <span>{en ? "Intensity" : "Cường độ"}</span>
          <input type="range" min="0" max="100" value={power} onChange={(event) => setPower(event.currentTarget.valueAsNumber)} />
          <output>{power}%</output>
        </label>
        <button
          type="button"
          className="vb-laser-blackout"
          aria-pressed={blackout}
          onClick={() => setBlackout(!blackout)}
        >
          {en ? "Blackout" : "Tắt đèn"}
        </button>
      </div>
    </section>
  );
}
