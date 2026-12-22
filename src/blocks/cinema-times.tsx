import React from "react";
export interface CinemaTimesProps {
  onTime?: (value: string) => void;
  locale?: "vi" | "en";
  film?: string;
  onShow?: (value: string) => void;
}
const venues = [
  ["Bến Sông", "Bến Bạch Đằng", 10.774, 106.707],
  ["Chợ Cũ", "Bến Thành", 10.772, 106.698],
  ["Vườn Đêm", "Tao Đàn", 10.775, 106.693],
] as const;
export function CinemaTimes({
  locale = "vi",
  film = "",
  onTime,
  onShow,
}: CinemaTimesProps = {}) {
  const t = (vi: string, en: string) => (locale === "vi" ? vi : en);
  const [venue, change] = React.useState(0),
    [day, pick] = React.useState(0),
    [slot, book] = React.useState(0);
  const days = React.useMemo(
    () =>
      Array.from({ length: 5 }, (_, i) => {
        const d = new Date();
        d.setDate(d.getDate() + 1 + i);
        return d.toLocaleDateString(locale === "vi" ? "vi-VN" : "en-GB", {
          weekday: "short",
          day: "2-digit",
          month: "2-digit",
        });
      }),
    [locale],
  );
  const [name, district, lat, lon] = venues[venue];
  const offset =
    (venue +
      day +
      (film === "Đêm xanh" || film === "Blue night"
        ? 1
        : film === "Phố nhỏ" || film === "Small town"
          ? 2
          : 0)) %
    3;
  const times = [860, 1005, 1150, 1290, 1360, 1385].map((m) => {
    m -= offset * 25;
    return Math.floor(m / 60) + ":" + String(m % 60).padStart(2, "0");
  });
  const format = (i: number) => (i % 2 ? "Dolby 7.1" : "2D");
  const current = times[slot];
  const show = [name, days[day], current, format(slot)].join(" · ");
  React.useEffect(() => {
    onTime?.(current);
  }, [current, onTime]);
  React.useEffect(() => {
    onShow?.(show);
  }, [show, onShow]);
  return (
    <section
      className="vb-root vb-card vb-cinema-times vx-box vx-layout-slots"
      lang={locale}
    >
      <header>
        <small>TP.HCM · {t("Rạp minh họa", "Demo venues")}</small>
        <h2>{t("Rạp & suất chiếu", "Cinemas & times")}</h2>
      </header>
      <div
        className="vx-neighborhood"
        role="group"
        aria-label={t("Sơ đồ rạp", "Venue diagram")}
      >
        <svg
          viewBox="0 0 440 150"
          preserveAspectRatio="none"
          width="100%"
          height="100%"
          aria-hidden="true"
        >
          <rect width="440" height="150" fill="#233042" />
          <path d="M0 0H110L92 55L0 96ZM245 0h46l17 35-49 13Z" fill="#2c5f54" />
          <path
            d="M390 -20Q360 40 430 87T407 186"
            stroke="#3c79b2"
            strokeWidth="46"
            fill="none"
          />
          <g fill="none" stroke="#516475">
            <path
              d="M-10 100L319 0M92 150L380 32M9 0L115 150M130 0L230 150M340 0L278 150M0 13L413 140M204 0L405 86"
              strokeWidth="5"
            />
            {Array.from({ length: 16 }, (_, i) => (
              <path
                key={i}
                d={"M" + i * 25 + " 0l-43 150M0 " + i * 23 + "l370 -110"}
              />
            ))}
          </g>
        </svg>
        {venues.map(([title, area, y, x], i) => (
          <button
            type="button"
            key={title}
            style={{
              left: ((x - 106.688) / 0.024) * 100 + "%",
              top: ((10.777 - y) / 0.007) * 100 + "%",
            }}
            aria-label={title + " · " + area}
            aria-pressed={i === venue}
            onClick={() => {
              change(i);
              book(0);
            }}
          >
            {title}
          </button>
        ))}
      </div>
      <div className="vx-row">
        <b>
          {name} · {district}
        </b>
        <a
          href={
            "https://www.openstreetmap.org/?mlat=" +
            lat +
            "&mlon=" +
            lon +
            "#map=16/" +
            lat +
            "/" +
            lon
          }
          target="_blank"
          rel="noreferrer"
        >
          {t("Xem khu vực", "Area map")} ↗
        </a>
      </div>
      <div className="vx-dates">
        {days.map((d, i) => (
          <button
            type="button"
            key={d}
            aria-pressed={i === day}
            onClick={() => {
              pick(i);
              book(0);
            }}
          >
            {d}
          </button>
        ))}
      </div>
      <div className="vx-grid">
        {times.map((time, i) => (
          <button
            type="button"
            key={i}
            disabled={i === 2 + offset}
            aria-pressed={i === slot}
            onClick={() => book(i)}
          >
            {time}
            <small>{i === 2 + offset ? t("Hết chỗ", "Full") : format(i)}</small>
          </button>
        ))}
      </div>
      <output>
        {film || t("Đã chọn", "Selected")}
        <b>{current}</b>
      </output>
    </section>
  );
}
