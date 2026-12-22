import React from "react";

export interface RoomPlansProps {
  locale?: "vi" | "en";
  onRoom?: (i: number) => void;
}
export function RoomPlans({ locale = "vi", onRoom }: RoomPlansProps = {}) {
  const t = (vi: string, en: string) => (locale === "vi" ? vi : en);
  const names =
    locale === "vi"
      ? ["Vườn", "Hồ", "Gác mái"]
      : ["Garden", "Lakeside", "Loft"];
  const values = [650, 880, 970];
  const cash = (n: number) =>
    Math.round(n * 1000).toLocaleString("vi-VN") + " ₫";
  const [index, setIndex] = React.useState(0);
  const label = names[index];

  return (
    <section
      className="vb-root vb-card vb-room-plans vx-box vx-layout-plans"
      lang={locale}
    >
      <header>
        <small>Trốn Phố　/　01</small>
        <h2>{t("Hạng phòng", "Room tiers")}</h2>
      </header>
      <div className="vx-plans">
        {names.map((n, i) => (
          <button
            type="button"
            key={n}
            aria-pressed={index === i}
            onClick={() => {
              setIndex(i);
              onRoom?.(i);
            }}
          >
            <svg viewBox="0 0 144 94" aria-hidden="true">
              <rect
                width="144"
                height="94"
                fill={["#e4da9f", "#e5c2a1", "#bdcccf"][i]}
              />
              <circle cx={93 - i * 21} cy="29" r="16" fill="#fff4d5" />
              <path
                d="M0 79V28L48 64 87 41 105 54 144 27V94H0"
                fill={["#88a263", "#528277", "#bb7348"][i]}
              />
              {!i ? (
                <g fill="#245841">
                  {[10, 38, 60, 130].map((x, k) => (
                    <path
                      key={x}
                      d={
                        "M" +
                        (x - 23) +
                        " 90l23 -" +
                        (80 - 13 * k) +
                        " 22 " +
                        (80 - 13 * k) +
                        "z"
                      }
                    />
                  ))}
                </g>
              ) : i === 1 ? (
                <>
                  <path fill="#28575a" d="M0 64H144V94H0z" />
                  <path d="M55 70h55m-67 6h45m-22 7h29" stroke="#fcdfae" />
                </>
              ) : (
                <path d="M0 72L31 42 61 72 98 29 144 68V94H0" fill="#843e2b" />
              )}
              <path
                d={
                  i === 2
                    ? "M0 0H144V66L72 9 0 66Z"
                    : "M0 0H9V94H0ZM133 0H144V94H133ZM70 0H74V94H70Z"
                }
                fill="#16362e"
              />
            </svg>
            <strong>{n}</strong>
            <b>{cash(values[i])}</b>
            {i === index ? "✓" : "○"}
          </button>
        ))}
      </div>
      <output>
        {t("Lựa chọn", "Selection")}
        <b>{label}</b>
      </output>
    </section>
  );
}
