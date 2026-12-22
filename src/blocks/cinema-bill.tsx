import React from "react";
export interface CinemaBillProps {
  selectedFilm?: string;
  onFilm?: (value: string) => void;
  locale?: "vi" | "en";
}

// Three small, self-contained prints so the programme also works offline.
function Print({ id }: { id: number }) {
  return (
    <svg
      viewBox="0 0 260 315"
      aria-hidden="true"
      width="100%"
      style={{ display: "block" }}
    >
      {id === 0 ? (
        <>
          <path fill="#ff743c" d="M0 0H260V315H0Z" />
          <circle cx="125" cy="142" r="98" fill="#ffe299" />
          <path fill="#ef512c" d="M0 180Q40 187 94 173T260 156V315H0Z" />
          {Array.from({ length: 24 }, (_, i) => (
            <path
              key={i}
              d={
                "M0 " +
                (202 + i * 4) +
                "Q68 " +
                (188 + i * 8) +
                " 135 " +
                (179 + i * 5) +
                "T260 " +
                (190 + i * 6)
              }
              fill="none"
              stroke={i < 8 ? "#ffc65c" : "#431b24"}
              strokeWidth={1 + i * 0.19}
            />
          ))}
          <path
            d="M61 191h110l-21 10H79ZM113 190V65L57 172Q97 167 113 190ZM117 100L155 178L117 171Z"
            fill="#301e28"
          />
          <path
            d="M128 49q16 3 16 11q8-14 26-13M175 78q7-3 12 4q3-8 17-7"
            stroke="#301e28"
            fill="none"
            strokeWidth="3"
          />
        </>
      ) : id === 1 ? (
        <>
          <path fill="#153577" d="M0 0H260V315H0Z" />
          <circle cx="163" cy="91" r="54" fill="#a2edff" />
          <circle cx="144" cy="75" r="50" fill="#153577" />
          {Array.from({ length: 28 }, (_, i) => (
            <circle
              key={i}
              cx={(i * 47) % 260}
              cy={(i * 91) % 180}
              r={i % 3 ? 1 : 2}
              fill="#c1dcff"
            />
          ))}
          {Array.from({ length: 12 }, (_, i) => (
            <g
              key={i}
              transform={
                "translate(" + i * 23 + " " + (123 + ((i * 47) % 93)) + ")"
              }
            >
              <rect
                width="24"
                height="200"
                fill={i % 3 ? "#081632" : "#284db6"}
              />
              <path
                stroke="#70c6fc"
                strokeDasharray="3 8"
                strokeWidth="5"
                d="M7 8v68M16 20v44"
              />
            </g>
          ))}
          <path d="M-10 246L260 202V315H0" fill="#0c0b25" />
          <path d="M0 253L260 209" stroke="#ff72a4" strokeWidth="5" />
          <g fill="#0c0b25" transform="rotate(-9 123 220)">
            <circle cx="123" cy="170" r="9" />
            <path d="M103 220L110 183Q123 170 137 183L141 218L132 211V230H115V211Z" />
          </g>
        </>
      ) : (
        <>
          <path fill="#ffdbb0" d="M0 0H260V315H0Z" />
          <path fill="#ea5643" d="M0 34l105 129v152H0M260 0l-95 137v178h95" />
          <path
            fill="#16433f"
            d="M0 65l81 107v143H0M260 53l-65 108v154h65M80 209h116v106H80Z"
          />
          <path
            d="M0 92Q140 189 260 37M0 16Q100 137 260 14"
            fill="none"
            stroke="#15403f"
            strokeWidth="2"
          />
          <path d="M65 315l57-106h24l53 106" fill="#ffab57" />
          {Array.from({ length: 6 }, (_, i) => (
            <path
              key={i}
              d={
                "M0 " +
                (109 + i * 16) +
                "l70 " +
                (73 - i * 12) +
                "M260 " +
                (93 + i * 16) +
                "l-55 " +
                (88 - i * 12)
              }
              stroke="#58ae91"
              strokeWidth="4"
            />
          ))}
          <path
            d="M116 235q14-64 28 0ZM129 233v14"
            fill="#eb3438"
            stroke="#eb3438"
            strokeWidth="4"
          />
          <path d="M103 206q23-34 53 0z" fill="#fc3136" />
        </>
      )}
    </svg>
  );
}
export function CinemaBill({
  locale = "vi",
  onFilm,
  selectedFilm,
}: CinemaBillProps = {}) {
  const t = (vi: string, en: string) => (locale === "vi" ? vi : en);
  const movies = [
    [t("Mùa gió", "Wind season"), t("Phiêu lưu", "Adventure"), "108′", "P"],
    [t("Đêm xanh", "Blue night"), t("Bí ẩn", "Mystery"), "122′", "T16"],
    [t("Phố nhỏ", "Small town"), t("Tình cảm", "Romance"), "95′", "T13"],
  ];
  const [local, choose] = React.useState(0);
  const active = movies.findIndex((m) => m[0] === selectedFilm);
  const index = active < 0 ? local : active;
  const [query, search] = React.useState("");
  const clean = (s: string) =>
    s
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase()
      .replace(/đ/g, "d")
      .trim();
  const results = movies
    .map((m, i) => i)
    .filter((i) => clean(movies[i].join(" ")).includes(clean(query)));
  const label = movies[index][0];
  React.useEffect(() => {
    if (!selectedFilm) onFilm?.(label);
  }, [label, onFilm, selectedFilm]);
  return (
    <section
      className="vb-root vb-card vb-cinema-bill vx-box vx-layout-poster"
      lang={locale}
    >
      <header className="vx-row">
        <h2>{t("Đang chiếu", "Now showing")}</h2>
        <input
          type="search"
          aria-label={t("Tìm phim", "Find a movie")}
          value={query}
          onChange={(e) => search(e.target.value)}
          placeholder={t("Tìm phim, thể loại…", "Title or genre…")}
        />
      </header>
      <div className="vx-program">
        {results.map((i) => (
          <button
            type="button"
            key={i}
            onClick={() => {
              choose(i);
              if (selectedFilm !== undefined) onFilm?.(movies[i][0]);
            }}
            aria-pressed={i === index}
          >
            <Print id={i} />
            <b>{movies[i][0]}</b>
            <small>{movies[i].slice(1).join(" · ")}</small>
          </button>
        ))}
      </div>
      {!results.length && (
        <output>
          {t("Không tìm thấy phim", "No matches")}
          <button type="button" onClick={() => search("")}>
            {t("Xóa tìm kiếm", "Clear")}
          </button>
        </output>
      )}
      <output>
        {t("Đã chọn", "Selected")} <b>{label}</b>
      </output>
    </section>
  );
}
