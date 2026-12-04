import React, { useState } from "react";

const lineup = [
  {
    name: "LUMA",
    time: "21:30",
    sound: "Acid house",
    color: "#d8ff50",
    second: "#52ffdb",
    angle: "-27deg",
  },
  {
    name: "NEON TIDE",
    time: "23:00",
    sound: "Melodic techno",
    color: "#ff8bec",
    second: "#b0a3ff",
    angle: "18deg",
  },
  {
    name: "VOID MODE",
    time: "00:30",
    sound: "Industrial",
    color: "#ff9a51",
    second: "#fff382",
    angle: "-54deg",
  },
] as const;

export interface RavePosterProps {
  locale?: "vi" | "en";
}

export function RavePoster({ locale = "vi" }: RavePosterProps) {
  const en = locale === "en";
  const [selected, setSelected] = useState(0);
  const act = lineup[selected];

  return (
    <section
      className="vb-root vb-edm vb-rave-poster"
      lang={locale}
      style={
        {
          "--rave-light": act.color,
          "--rave-edge": act.second,
          "--rave-angle": act.angle,
        } as React.CSSProperties
      }
    >
      <header className="vb-rave-top">
        <p>{en ? "Warehouse electronic night" : "Đêm nhạc điện tử trong nhà kho"}</p>
        <time dateTime="2027-06-12">12.06.27 · ĐÀ NẴNG</time>
      </header>
      <div className="vb-rave-main">
        <div className="vb-rave-type">
          <h2 lang="en">
            AFTER<span>IMAGE</span>
          </h2>
          <div className="vb-rave-set" aria-live="polite">
            <time>{act.time}</time>
            <b>{act.name}</b>
            <span>{act.sound}</span>
          </div>
        </div>
        <div className="vb-rave-sculpture" aria-hidden="true">
          <div className="vb-rave-sculpture-orbit" />
          <div className="vb-rave-coil">
            <i />
            <i />
            <i />
          </div>
        </div>
      </div>
      <div
        className="vb-rave-lineup"
        role="group"
        aria-label={en ? "Select an artist" : "Chọn nghệ sĩ"}
      >
        {lineup.map((artist, index) => (
          <button
            key={artist.name}
            type="button"
            aria-pressed={selected === index}
            onClick={() => setSelected(index)}
          >
            <span>{artist.name}</span>
            <time>{artist.time}</time>
          </button>
        ))}
      </div>
    </section>
  );
}
