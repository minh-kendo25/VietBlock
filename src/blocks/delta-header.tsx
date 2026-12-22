import React from "react";
import { Pane, PaneIcon, type PaneProps } from "./liquid-frame";
import { normalize } from "./shared";
function Contours({ active }: { active: number }) {
  const [path, x, y] = (
    [
      [
        "M186 235 Q226 215 274 242 T374 270 C426 246 354 195 449 201 S533 262 570 219 Q583 202 549 183 T579 115",
        579,
        115,
      ],
      [
        "M186 235 C116 145 360 210 336 285 S312 340 403 325 S510 252 589 289 Q660 310 684 234",
        684,
        234,
      ],
      [
        "M186 235 C339 250 190 120 325 144 S490 268 463 316 Q429 390 585 355",
        585,
        355,
      ],
    ] as const
  )[active];
  return (
    <>
      <svg
        className="vl-land"
        viewBox="0 0 760 420"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <g stroke="#bfe5a1" strokeWidth="1.25" fill="none">
          {[
            [96, 94],
            [504, 82],
            [714, 428],
          ].map(([cx, cy], n) => (
            <g
              key={n}
              transform={
                "translate(" +
                cx +
                " " +
                cy +
                ") rotate(" +
                (-35 + n * 32) +
                ")"
              }
            >
              {Array.from({ length: 22 }, (_, i) => (
                <path
                  key={i}
                  transform={"scale(" + (0.1 + i * 0.074) + ")"}
                  opacity={i % 4 ? 0.3 : 0.65}
                  d="M0 -120C133 -230 269 -14 159 60S98 155 -30 153S-177 253 -204 114S-109 0 0 -120Z"
                />
              ))}
            </g>
          ))}
        </g>
        <path
          d="M250 -10Q349 77 295 138T356 220T441 280T393 430"
          stroke="#5099aa"
          fill="none"
          strokeWidth="16"
        />
        <path
          d={path}
          fill="none"
          stroke="#241b16"
          strokeWidth="10"
          opacity=".58"
        />
        <path
          key={active}
          className="vl-trace"
          d={path}
          fill="none"
          stroke="#ffb15a"
          strokeWidth="6"
          strokeLinecap="round"
          pathLength="1"
        />
      </svg>
      {[
        [186, 235],
        [x, y],
      ].map(([left, top], i) => (
        <span
          aria-hidden="true"
          key={i}
          className="vl-stop"
          style={{
            left: (left / 760) * 100 + "%",
            top: (top / 420) * 100 + "%",
          }}
        >
          {i === 1 && <span className="vl-beacon" />}
        </span>
      ))}
    </>
  );
}

export function DeltaHeader({ locale = "vi", backdrop = true }: PaneProps) {
  const en = locale === "en";
  const [open, set] = React.useState(false),
    [q, search] = React.useState(""),
    [active, choose] = React.useState(0);
  const trigger = React.useRef<HTMLButtonElement>(null);
  const places = en
    ? ["Silver pass", "Pine ridge", "Cloud lake"]
    : ["Đèo Bạc", "Đồi Thông", "Hồ Mây"];
  function close() {
    set(false);
    search("");
    trigger.current?.focus();
  }
  return (
    <Pane
      className="vb-root vb-delta-header vl-shell"
      backdrop={backdrop}
      scene="map"
    >
      {backdrop && <Contours active={active} />}
      <header
        className="vl-surface vl-trail"
        onKeyDown={(e) => {
          if (open && e.key === "Escape") {
            e.preventDefault();
            e.stopPropagation();
            close();
          }
        }}
      >
        <div>
          <PaneIcon name="peak" />
          <b>Nord</b>
        </div>
        <span>{places[active]}</span>
        <button
          ref={trigger}
          aria-label={en ? "Search trails" : "Tìm đường mòn"}
          aria-expanded={open}
          onClick={() => (open ? close() : set(true))}
        >
          <PaneIcon name={open ? "x" : "search"} />
        </button>
        {open && (
          <div className="vl-results">
            <input
              autoFocus
              type="text"
              value={q}
              onChange={(e) => search(e.target.value)}
              aria-label={en ? "Trail" : "Cung đường"}
              placeholder={en ? "Find a trail…" : "Tìm cung đường…"}
            />
            {places.map(
              (v, i) =>
                normalize(v).includes(normalize(q)) && (
                  <button
                    key={i}
                    onClick={() => {
                      choose(i);
                      close();
                    }}
                  >
                    {v}
                    <span>{[4, 8, 12][i]} km</span>
                  </button>
                ),
            )}
            {!places.some((v) => normalize(v).includes(normalize(q))) && (
              <small>
                {en ? "No trails found" : "Không tìm thấy đường mòn"}
              </small>
            )}
          </div>
        )}
      </header>
      {backdrop && (
        <div className="vl-route" aria-live="polite">
          <b>{[4, 8, 12][active]}</b> km　/　{[1, 3, 5][active]} h
        </div>
      )}
    </Pane>
  );
}
