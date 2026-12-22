import React from "react";
export function LabNhaKinhPlan({
  locale = "vi",
  onRoom,
}: {
  locale?: "vi" | "en";
  onRoom?: (room: string) => void;
}) {
  const en = locale === "en",
    heading = en ? "Floor plan" : "Mặt bằng";
  const [a, setA] = React.useState(0);
  function choose(i: number) {
    setA(i);
    onRoom?.(["6x4", "5x3", "6x6"][i]);
  }
  const labels = [
    en ? "Lobby" : "Sảnh",
    en ? "Kitchen" : "Bếp",
    en ? "Studio" : "Studio",
  ];
  const values = [24, 15, 36];

  return (
    <section
      className="vb-root vb-lab-nha-kinh-plan vb-instrument"
      data-kind="plan"
      data-face="1"
      style={
        {
          "--night": "#221836",
          "--beam": "#c8a6ff",
          "--spark": "#ff7441",
        } as React.CSSProperties
      }
    >
      <small>{en ? "Atrium" : "Nhà Trong"} / 01</small>
      <h3>{heading}</h3>
      <div className="vb-choices">
        {labels.map((s, i) => (
          <button
            type="button"
            key={s}
            aria-pressed={a === i}
            onClick={() => choose(i)}
          >
            {s}
          </button>
        ))}
      </div>
      <output aria-live="polite">{values[a] + " m²"}</output>
      <svg
        viewBox="0 0 328 207"
        style={{
          display: "block",
          width: "100%",
          maxWidth: 440,
          margin: "auto",
          color: "#212f30",
          background: "#f5f4e9",
        }}
        role="img"
        aria-label={labels[a] + " · " + values[a] + " m²"}
      >
        <g stroke="currentColor" fill="none" strokeWidth=".65">
          <path d="M20 8H308M20 4V14M308 4V14M10 20V188M6 20H14M6 188H14" />
        </g>
        <g transform="translate(20 20)" stroke="#202524">
          <path d="M0 0H288V168H0Z" fill="#deddd4" strokeWidth="4" />
          {[
            [0, 0, 144, 96],
            [0, 96, 120, 72],
            [144, 0, 144, 144],
          ].map(([x, y, w, h], i) => (
            <g key={i} style={{ cursor: "pointer" }} onClick={() => choose(i)}>
              <rect
                x={x}
                y={y}
                width={w}
                height={h}
                fill={a === i ? "#ffae66" : "#fbfaf1"}
                strokeWidth="3"
              />
              <text
                x={x + w / 2}
                y={y + h / 2 + 4}
                fontSize="12"
                fontWeight="700"
                textAnchor="middle"
                fill="currentColor"
                stroke="none"
              >
                {labels[i]}
              </text>
            </g>
          ))}
          <g pointerEvents="none" strokeWidth="1.1" fill="none">
            <path d="M6 5H72V25H6ZM6 15H72M12 15V25M66 15V25M8 100H24V148H88V162H8ZM160 6H218V59H160ZM160 22H218M238 8H280V21H238ZM280 21V54H263V21M84 115H105V134H84Z" />
            <path d="M106 96V72Q82 72 82 96M144 105H168Q168 129 144 129M120 139H96Q96 163 120 163" />
            <path
              d="M83 96H105M144 106V128M120 140V162"
              stroke="#f5f4e9"
              strokeWidth="4"
            />
            <path
              d="M80 0H125M175 0H214M288 55V98M20 168H70"
              stroke="#518591"
              strokeWidth="5"
            />
            <circle cx="49" cy="155" r="4" />
            <circle cx="63" cy="155" r="4" />
          </g>
        </g>
        <text
          x="164"
          y="201"
          textAnchor="middle"
          fill="currentColor"
          fontSize="9"
          fontFamily="monospace"
        >
          12.0 × 7.0 m
        </text>
      </svg>
    </section>
  );
}
