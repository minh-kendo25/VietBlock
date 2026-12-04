import React, { useState } from "react";

const stages = [
  { name: "The Dome", color: "#d9fa83" },
  { name: "Sub Room", color: "#ffabd2" },
  { name: "Daylight", color: "#a4ddef" },
] as const;

const dates = [
  {
    label: "12.06",
    vi: "Thứ Bảy",
    en: "Saturday",
    lineups: [
      [["18:00", "Forma", "Tech house"], ["19:45", "Việt Phase", "Progressive"], ["22:00", "Static Bloom", "Techno"]],
      [["18:30", "Low Index", "Garage"], ["20:15", "Lune Base", "UK bass"], ["23:00", "Circuit Ø", "Breakbeat"]],
      [["18:15", "Mơ Noon", "Downtempo"], ["20:00", "Paper Moon", "Disco"], ["21:45", "Tidal Stereo", "House"]],
    ],
  },
  {
    label: "13.06",
    vi: "Chủ Nhật",
    en: "Sunday",
    lineups: [
      [["18:00", "Glass Signal", "Deep house"], ["20:00", "Orbit LX", "Trance"], ["22:00", "Nova Frame", "Techno"]],
      [["18:45", "Loud Soft", "Breaks"], ["20:45", "Kite Unit", "Dubstep"], ["23:00", "Night Vector", "Drum & bass"]],
      [["18:15", "Bụi Hồng", "Balearic"], ["20:15", "Shade Theory", "Electro"], ["21:30", "Tone Garden", "Ambient"]],
    ],
  },
] as const;

export interface FestivalTimetableProps {
  locale?: "vi" | "en";
}

export function FestivalTimetable({ locale = "vi" }: FestivalTimetableProps) {
  const en = locale === "en";
  const [day, setDay] = useState(0);
  const [saved, setSaved] = useState<string[]>([]);
  const [onlySaved, setOnlySaved] = useState(false);
  const lineups = dates[day].lineups.map((sets) =>
    sets.filter(([, artist]) => !onlySaved || saved.includes(artist)),
  );

  function toggle(artist: string) {
    setSaved((current) =>
      current.includes(artist)
        ? current.filter((name) => name !== artist)
        : [...current, artist],
    );
  }

  return (
    <section className="vb-root vb-edm vb-festival" lang={locale}>
      <header className="vb-festival-header">
        <div>
          <p>Signal Field · 12–13.06.2027</p>
          <h2>{en ? "Set times" : "Lịch diễn"}</h2>
        </div>
        <button
          type="button"
          className="vb-festival-filter"
          aria-pressed={onlySaved}
          onClick={() => setOnlySaved(!onlySaved)}
        >
          <span aria-hidden="true">{onlySaved ? "★" : "☆"}</span>
          {en ? "Saved sets" : "Set đã lưu"}
        </button>
      </header>
      <div
        className="vb-festival-days"
        role="group"
        aria-label={en ? "Festival day" : "Ngày diễn"}
      >
        {dates.map((date, index) => (
          <button
            key={date.label}
            type="button"
            aria-pressed={day === index}
            onClick={() => setDay(index)}
          >
            <time dateTime={`2027-06-${12 + index}`}>{date.label}</time>
            <span>{date[locale]}</span>
          </button>
        ))}
      </div>
      {lineups.some((sets) => sets.length) ? (
        <div className="vb-festival-grid">
          {lineups.map((sets, index) =>
            sets.length ? (
              <section className="vb-festival-stage" key={stages[index].name}>
                <h3 style={{ background: stages[index].color }}>
                  {stages[index].name}
                </h3>
                <ul>
                  {sets.map(([time, artist, genre]) => {
                    const selected = saved.includes(artist);
                    return (
                      <li key={artist}>
                        <time>{time}</time>
                        <div>
                          <b>{artist}</b>
                          <small>{genre}</small>
                        </div>
                        <button
                          type="button"
                          aria-label={en ? `Save ${artist}` : `Lưu ${artist}`}
                          aria-pressed={selected}
                          onClick={() => toggle(artist)}
                        >
                          <span aria-hidden="true">{selected ? "★" : "☆"}</span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </section>
            ) : null,
          )}
        </div>
      ) : (
        <p className="vb-festival-empty" role="status">
          {en ? "No saved sets for this day." : "Chưa lưu set nào trong ngày này."}
        </p>
      )}
    </section>
  );
}
