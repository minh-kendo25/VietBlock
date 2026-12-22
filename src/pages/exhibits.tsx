import React, { useState, useRef, useEffect } from "react";
import type { Template } from "./page";

type OpeningProps = {
  page: Template;
  art: string;
  thumbnail: boolean;
  target: string;
  scene?: React.ReactNode;
  value?: string;
  pick?: (title: string) => void;
};
function jump(
  { thumbnail, page, target }: OpeningProps,
  label: string,
  id?: string,
) {
  const dest = id && page.sections.includes(id) ? id : target;
  return dest ? (
    thumbnail ? (
      <b className="edition-cta">{label} ↗</b>
    ) : (
      <a className="edition-cta" href={"#" + dest}>
        {label} ↗
      </a>
    )
  ) : null;
}
function Title({
  mini,
  children,
}: {
  mini: boolean;
  children: React.ReactNode;
}) {
  const Tag = mini ? "span" : "h1";
  return <Tag className="edition-title">{children}</Tag>;
}
function FeatureArt({ scene, art, thumbnail }: OpeningProps) {
  return (
    <div className="object">
      {scene ?? <img alt="" src={art} loading="eager" />}
    </div>
  );
}
function tracking(e: React.PointerEvent<HTMLDivElement>) {
  if (
    e.pointerType !== "mouse" ||
    matchMedia("(prefers-reduced-motion: reduce)").matches
  )
    return;
  const el = e.currentTarget,
    rect = el.getBoundingClientRect();
  el.style.setProperty(
    "--mx",
    (100 * (e.clientX - rect.left)) / rect.width + "%",
  );
  el.style.setProperty(
    "--my",
    (100 * (e.clientY - rect.top)) / rect.height + "%",
  );
}
function Pelagic(p: OpeningProps) {
  return (
    <>
      <div className="abyss" aria-hidden="true" />
      <div className="drifters" aria-hidden="true">
        {[1, 2, 3].map((i) => (
          <img key={i} src={p.art} loading="lazy" alt="" />
        ))}
      </div>
      <div className="dive-log">
        <i /> BỂ SỨA　/　01
      </div>
      <Title mini={p.thumbnail}>{p.page.title}</Title>
      <div className="dive-info">
        <strong>Thủy cung về đêm</strong>
        {!p.thumbnail && (
          <p>Ngắm những đàn sứa phát sáng khi đèn trong bể dần tắt.</p>
        )}
        {jump(p, "Đặt vé", "lab-sua-bien-slots")}
      </div>
      <FeatureArt {...p} />
      <div className="depth" aria-hidden="true">
        <span>00 m</span>
        <span>15 m</span>
        <span>30 m</span>
      </div>
    </>
  );
}
const specimens = [
  ["Bướm phượng", "Rừng ven suối", "Tháng 4 – 8", "01"],
  ["Bướm lam", "Tán cây thấp", "Tháng 5 – 9", "02"],
  ["Bướm chanh", "Vườn cây", "Tháng 3 – 7", "03"],
];
function Cabinet(p: OpeningProps) {
  const spec = Number(p.value ?? 0);
  const item = specimens[spec];
  return (
    <div className="case" data-spec={spec}>
      <div className="plate-text">
        <span>CÔN TRÙNG HỌC</span>
        <span>HỒ SƠ　/　{item[3]}</span>
      </div>
      <Title mini={p.thumbnail}>{p.page.title}</Title>
      <div className="plate-grid" aria-hidden="true">
        <i />
        <i />
        <i />
        <i />
      </div>
      <FeatureArt {...p} />
      <div className="plate-notes" aria-live="polite">
        <i>Hình {item[3]}.</i>
        <strong>{item[0]}</strong>
        {!p.thumbnail && (
          <span>
            {item[1]}
            <br />
            {item[2]} · minh họa
          </span>
        )}
      </div>
      <div className="wing-tray">
        {specimens.map((s, i) => {
          const icon = (
            <img
              alt=""
              src={p.art.replace("cover.svg", "still.svg")}
              loading="lazy"
            />
          );
          return p.thumbnail ? (
            <i key={i}>{icon}</i>
          ) : (
            <button
              key={i}
              onClick={() => p.pick?.(String(i))}
              title={s[0]}
              aria-label={s[0]}
              aria-pressed={spec === i}
            >
              {icon}
            </button>
          );
        })}
      </div>
      <div className="plate-more">{jump(p, "Vòng đời", "lab-buom-steps")}</div>
    </div>
  );
}
const records = ["Đèn khuya", "Mưa trên mái", "Phố lên đèn"];
const grooves = [
  [0, 7, 10, 14, 19, 14, 10, 7, 3, 10, 14, 17, 19, 17, 12, 10],
  [0, 12, 7, 14, 3, 10, 7, 14, 5, 12, 8, 15, 3, 10, 7, 14],
  [0, 4, 7, 11, 14, 11, 7, 4, 5, 9, 12, 16, 14, 12, 9, 7],
];
function RecordRoom(p: OpeningProps) {
  const [local, choose] = useState(records[0]),
    [playing, setPlaying] = useState(false),
    [error, setError] = useState(false);
  const index = Math.max(0, records.indexOf(p.value || local));
  const audio = useRef<AudioContext | null>(null);
  // Schedule a finite original 16-beat phrase. No idle process, fetch or autoplay.
  function stop() {
    const ctx = audio.current;
    audio.current = null;
    if (ctx && ctx.state !== "closed") void ctx.close();
    setPlaying(false);
  }
  useEffect(
    () => () => {
      void audio.current?.close();
      audio.current = null;
    },
    [index],
  );
  useEffect(() => {
    setPlaying(false);
  }, [index]);
  useEffect(() => {
    if (p.thumbnail) return;
    const hide = () => {
      if (document.hidden) stop();
    };
    document.addEventListener("visibilitychange", hide);
    return () => document.removeEventListener("visibilitychange", hide);
  }, [p.thumbnail]);
  async function play() {
    if (audio.current) {
      stop();
      return;
    }
    try {
      setError(false);
      const ctx = new AudioContext();
      audio.current = ctx;
      await ctx.resume();
      if (audio.current !== ctx) return;
      const step = [0.32, 0.47, 0.235][index],
        start = ctx.currentTime + 0.04;
      const note = (
        at: number,
        semitones: number,
        length: number,
        level: number,
        bass = false,
      ) => {
        const osc = ctx.createOscillator(),
          gain = ctx.createGain();
        osc.type = bass ? "sine" : "triangle";
        osc.frequency.value = 220 * 2 ** (semitones / 12);
        gain.gain.setValueAtTime(0.0001, at);
        gain.gain.exponentialRampToValueAtTime(level, at + 0.036);
        gain.gain.exponentialRampToValueAtTime(0.0001, at + length);
        osc.connect(gain).connect(ctx.destination);
        osc.start(at);
        osc.stop(at + length + 0.02);
        return osc;
      };
      grooves[index].forEach((n, i) => {
        const at = start + i * step;
        const lead = note(at, n, step * 2, 0.054);
        if (i % 4 === 0) note(at, n - 12, step * 3.6, 0.12, true);
        if (i % 2 === 0) note(at + 0.08, n + 7, step * 1.9, 0.023, true);
        if (i === 15)
          lead.onended = () => {
            if (audio.current === ctx) stop();
          };
      });
      setPlaying(true);
    } catch {
      stop();
      setError(true);
    }
  }
  function switchTo(i: number) {
    stop();
    choose(records[i]);
    p.pick?.(records[i]);
  }
  return (
    <div className="record-room" data-album={index} data-spin={playing}>
      <div className="record-head">
        <b>33⅓</b>
        <span>ĐĨA THAN　/　SIDE A</span>
        <span>STEREO　◉</span>
      </div>
      <Title mini={p.thumbnail}>{p.page.title}</Title>
      <div className="lp" aria-hidden="true">
        <div className="grooves">
          <i>
            <b>33⅓</b>
            <small>V I E T　 P R E S S</small>
          </i>
        </div>
      </div>
      <div className="sleeve" aria-hidden="true">
        <div className="sleeve-art">
          <b>0{index + 1}.</b>
          <span>{records[index]}</span>
          <svg viewBox="0 0 300 235">
            {Array.from({ length: 36 }, (_, i) => (
              <path
                key={i}
                fill="none"
                stroke="currentColor"
                strokeWidth="3.3"
                d={
                  "M-10 " +
                  (91 + i * 4) +
                  " C80 " +
                  (-170 + i * 9) +
                  " 188 " +
                  (367 - i * 4) +
                  " 318 " +
                  (12 + i * 6)
                }
              />
            ))}
          </svg>
        </div>
      </div>
      <div className="needle">
        <small>0{index + 1}　/　03</small>
        <strong>{records[index]}</strong>
        <span>{["Lo-fi jazz", "Ambient", "City pop"][index]}</span>
        {p.thumbnail ? (
          <i>▶　❙❙❙　❙❙❙❙❙　❙❙❙❙</i>
        ) : (
          <>
            <div className="listening">
              <button
                aria-label="Đĩa trước"
                onClick={() => switchTo((index + 2) % 3)}
              >
                ‹
              </button>
              <button
                aria-label={playing ? "Dừng" : "Nghe thử"}
                aria-pressed={playing}
                onClick={play}
              >
                {playing ? "Ⅱ" : "▶"}
              </button>
              <button
                aria-label="Đĩa sau"
                onClick={() => switchTo((index + 1) % 3)}
              >
                ›
              </button>
            </div>
            {error ? (
              <small role="alert">Không mở được âm thanh</small>
            ) : (
              <small>{playing ? "Đang phát" : "Nghe thử"}</small>
            )}
          </>
        )}
      </div>
      <div className="vinyl-shop">{jump(p, "Mua đĩa", "shop")}</div>
    </div>
  );
}
const movies = ["Mùa gió", "Đêm xanh", "Phố nhỏ"];
function Cinema(p: OpeningProps) {
  const [local, choose] = useState(movies[0]);
  const id = Math.max(0, movies.indexOf(p.value || local));
  const phase = React.useId().replace(/:/g, "");
  return (
    <div className="screen-print" data-movie={id}>
      <svg
        key={id}
        viewBox="0 0 1000 530"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={phase} x2="0" y2="1">
            <stop stopColor="var(--sky)" />
            <stop offset=".73" stopColor="var(--glow)" />
          </linearGradient>
        </defs>
        <path d="M0 0H1000V530H0Z" fill={"url(#" + phase + ")"} />
        <circle
          cx={id === 2 ? 535 : 710}
          cy={id === 1 ? 172 : 265}
          r={id === 1 ? 81 : 197}
          fill="var(--star)"
        />
        {id === 1 && <circle cx="670" cy="143" r="78" fill="#233281" />}
        {id === 0 ? (
          <g>
            <path
              d="M0 180L80 167L215 226L330 213L565 336L700 360L0 370ZM805 353L912 311L950 317L1000 253V378Z"
              fill="#c44b2b"
            />
            <path d="M0 240L73 211L226 278L260 275L530 373H0Z" fill="#97352b" />
            <g
              className="paper-birds"
              stroke="#2e1923"
              strokeWidth="3"
              fill="none"
            >
              <path d="M545 164q18-5 33 6q10-18 33-22M624 114q14-2 23 7q4-12 24-17M566 87q10 0 16 7q8-9 15-9" />
            </g>
            <g fill="#281629">
              <path d="M588 340H808L767 364H629ZM702 331V112Q697 201 604 314Q654 303 702 331ZM710 153L798 315L710 303Z" />
            </g>
          </g>
        ) : (
          <g>
            {Array.from({ length: 23 }, (_, i) => {
              const y = 205 + Math.sin(i * 3.47) * 38 + Math.cos(i * 0.82) * 64;
              return (
                <g key={i} transform={"translate(" + i * 47 + " " + y + ")"}>
                  <path
                    d="M0 0L28 -18L57 0V240H0Z"
                    fill={i % 2 ? "var(--city)" : "var(--water)"}
                  />
                  <path
                    d="M10 16V120M26 41V99M39 8V90"
                    strokeDasharray="6 13"
                    strokeWidth="6"
                    stroke={i % 3 ? "#fac777" : "#ff7e53"}
                  />
                </g>
              );
            })}
          </g>
        )}
        <path d="M0 363H1000V530H0Z" fill="var(--water)" />
        {Array.from({ length: 35 }, (_, i) => (
          <path
            className="screen-ripple"
            style={{ animationDelay: -i * 0.27 + "s" }}
            key={i}
            d={"M0 " + (365 + 5 * i) + "h1000"}
            strokeWidth={i % 5 ? 1 : 2.5}
            strokeDasharray={6 + i * 2 + " " + ((i % 4) * 22 + 3)}
            strokeDashoffset={i * 71}
            opacity={0.83 - i * 0.022}
            stroke="var(--glow)"
          />
        ))}
      </svg>
      <div className="credits">
        <span>RẠP ĐÈN</span> <span>SUẤT CHIẾU　/　0{id + 1}</span>
      </div>
      <div className="billboard">
        <small>
          {
            [
              "P　·　PHIÊU LƯU　·　108′",
              "T16　·　BÍ ẨN　·　122′",
              "T13　·　TÌNH CẢM　·　95′",
            ][id]
          }
        </small>
        <Title mini={p.thumbnail}>{movies[id]}</Title>
        {jump(p, "Đặt vé", "cinema-times")}
      </div>
      <div className="other-films">
        {movies.map((m, i) =>
          p.thumbnail ? (
            <i key={m}>{m}</i>
          ) : (
            <button
              type="button"
              key={m}
              onClick={() => {
                choose(m);
                p.pick?.(m);
              }}
              aria-pressed={i === id}
            >
              {m}
            </button>
          ),
        )}
      </div>
    </div>
  );
}
function Blueprint(p: OpeningProps) {
  return (
    <>
      <div className="drawing-key">
        <b>NT.</b>
        <span>HỒ SƠ CÔNG TRÌNH</span>
        <span>01 / 03</span>
      </div>
      <Title mini={p.thumbnail}>
        {p.page.title.split(" ").map((word, i) => (
          <span key={i} style={{ display: "block" }}>
            {word}{" "}
          </span>
        ))}
      </Title>
      <FeatureArt {...p} />
      <div className="drawing-foot">
        <span>HÌNH CHIẾU TRỤC ĐO</span>
        {jump(p, "Mặt bằng", "lab-nha-kinh-plan")}
      </div>
    </>
  );
}
function Optics(p: OpeningProps) {
  return (
    <>
      <div className="spectrum-grid" aria-hidden="true" />
      <Title mini={p.thumbnail}>
        {p.page.title.split(" ").map((word, i) => (
          <span key={i} style={{ display: "block" }}>
            {word}{" "}
          </span>
        ))}
      </Title>
      <FeatureArt {...p} />
      <div className="spectrum-key">
        380 <em /> 750 nm
      </div>
      <div className="spectrum-foot">
        {jump(p, "Pha ánh sáng", "lab-lang-kinh-rgb")}
      </div>
    </>
  );
}
const stories = [
  [
    "Phố sách mở cửa tới khuya",
    "Văn hóa",
    "Góc đổi sách dưới hiên mở từ 18 giờ, đón những cuốn sách cũ tìm người đọc mới.",
  ],
  [
    "Đi bảo tàng sau hoàng hôn",
    "Đời sống",
    "Một góc nhìn khác về những cánh chim khắc trên mặt trống khi ánh sáng trong gian chính dịu xuống.",
  ],
  [
    "Chuyến tàu chậm ven biển",
    "Du ký",
    "Xuống ga, đi bộ qua làng chài rồi quay về trên chuyến cuối ngày.",
  ],
];
function NewsArt({ index }: { index: number }) {
  return (
    <svg className="woodcut" viewBox="0 0 460 350" aria-hidden="true">
      <rect
        width="460"
        height="350"
        fill={["#1b3861", "#974532", "#69b5b4"][index]}
      />
      <circle cx={index === 1 ? 224 : 319} cy="112" r="81" fill="#ffc75b" />
      {Array.from({ length: 39 }, (_, i) => (
        <path
          key={i}
          d={"M0 " + i * 9 + "h460"}
          stroke="#f8ebcd"
          opacity=".28"
        />
      ))}
      {index === 0 ? (
        <g>
          {Array.from({ length: 14 }, (_, i) => (
            <path
              key={i}
              d={
                "M" + i * 34 + " 300v-" + Math.round(150 + 42 * Math.cos(i * 4))
              }
              stroke="#102032"
              strokeWidth="36"
            />
          ))}
          <path d="M0 250L242 202L460 261V350H0" fill="#ea8539" />
          <path
            d="M0 320L186 218L186 129L0 12M460 327L268 217V116L460 19Z"
            fill="#132a3d"
          />
          {[0, 1].map((n) => (
            <g key={n} transform={n ? "translate(460)scale(-1 1)" : ""}>
              <path
                d="M0 135L99 90L191 125L111 125L0 98M0 200L185 159V213L0 296"
                fill="#fcce73"
              />
              {Array.from({ length: 20 }, (_, i) => (
                <path
                  key={i}
                  d={
                    "M" +
                    (5 + i * 9) +
                    " " +
                    (214 - i * 2.35) +
                    "v" +
                    (74 - i * 2.4)
                  }
                  strokeWidth="6"
                  stroke={i % 3 ? "#aa3820" : "#19273d"}
                />
              ))}
              <path d="M41 0Q144 103 222 84" fill="none" stroke="#fff2c3" />
              {[0, 1, 2, 3, 4].map((i) => (
                <circle
                  key={i}
                  cx={65 + i * 35}
                  cy={22 + 25 * i - i * i * 2.45}
                  r={8 - i}
                  fill="#fff4ae"
                />
              ))}
            </g>
          ))}
          <path d="M202 230q11 -40 22 0l8 51h-37Z" fill="#0e1823" />
          <circle cx="213" cy="202" r="8" fill="#0e1823" />
        </g>
      ) : index === 1 ? (
        <g fill="#161e29">
          <path d="M0 349V302H49V144L228 44L411 144V302H460V349Z" />
          {Array.from({ length: 8 }, (_, i) => (
            <path
              key={i}
              d={"M" + (67 + i * 43) + " 296V178h26V296Z"}
              fill="#edb368"
            />
          ))}
          <path
            d="M30 154H435M40 312H421M14 331H440"
            stroke="#eeca8e"
            strokeWidth="6"
          />
        </g>
      ) : (
        <g>
          <path d="M0 68Q256 265 460 156V350H0Z" fill="#255b69" />
          <path d="M0 192Q120 170 460 350H0Z" fill="#142a30" />
          <g transform="translate(-15 135) rotate(13)">
            <rect width="380" height="88" rx="18" fill="#f4e7bd" />
            <path d="M0 71H380" stroke="#c6422a" strokeWidth="13" />
            {Array.from({ length: 10 }, (_, i) => (
              <rect
                key={i}
                x={12 + i * 36}
                y="14"
                width="26"
                height="34"
                fill="#213549"
              />
            ))}
          </g>
        </g>
      )}
    </svg>
  );
}
function Newspaper(p: OpeningProps) {
  const i = Number(p.value ?? 0),
    story = stories[i];
  return (
    <div className="gazette">
      <div className="folio">
        <span>BẢN CUỐI TUẦN</span>
        <span>SỐ 27</span>
      </div>
      <Title mini={p.thumbnail}>{p.page.title}</Title>
      <div className="lead">
        <NewsArt index={i} />
        <div className="headline" aria-live="polite">
          <em>{story[1]}</em>
          <strong>{story[0]}</strong>
          {!p.thumbnail && <p>{story[2]}</p>}
          {jump(p, "Đọc bài", "daily-feature")}
        </div>
      </div>
      <div className="other-news">
        {stories.map(([title], j) =>
          p.thumbnail ? (
            <b key={j}>
              0{j + 1}　{title}
            </b>
          ) : (
            <button
              type="button"
              key={j}
              aria-pressed={i === j}
              onClick={() => p.pick?.(String(j))}
            >
              <span>0{j + 1}</span>
              {title}
            </button>
          ),
        )}
      </div>
    </div>
  );
}

// No loop runs until a visitor launches a shell. Use CSS pixels for the physics.
function Fireworks(p: OpeningProps) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const active = useRef<
    { x: number; y: number; t: number; r: number; color: string }[]
  >([]);
  const frame = useRef(0);
  useEffect(() => () => cancelAnimationFrame(frame.current), []);
  function launch(e: React.MouseEvent<HTMLButtonElement>) {
    const el = canvas.current,
      ctx = el?.getContext("2d");
    if (!el || !ctx) return;
    const box = el.getBoundingClientRect(),
      scale = Math.min(2, window.devicePixelRatio || 1);
    const w = box.width,
      h = box.height;
    if (
      el.width !== Math.round(w * scale) ||
      el.height !== Math.round(h * scale)
    ) {
      el.width = Math.round(w * scale);
      el.height = Math.round(h * scale);
      ctx.setTransform(scale, 0, 0, scale, 0, 0);
    }
    const now = performance.now(),
      still = matchMedia("(prefers-reduced-motion:reduce)").matches;
    const value = Number(
      e.currentTarget
        .closest(".edition")
        ?.querySelector<HTMLInputElement>("input")?.value ?? 65,
    );
    active.current = [
      ...active.current.slice(-3),
      {
        x: e.detail ? e.clientX - box.x : 0.52 * w,
        y: e.detail ? e.clientY - box.y : 0.34 * h,
        t: now,
        r: Math.min(w, h) * (0.15 + 0.0023 * value),
        color: p.value || "#ff926a",
      },
    ];
    const draw = (time: number) => {
      ctx.clearRect(0, 0, w, h);
      ctx.globalCompositeOperation = "lighter";
      active.current = active.current.filter((s) => time - s.t < 2010);
      for (const s of active.current) {
        const age = still ? 0.93 : Math.max(0, (time - s.t) * 0.001);
        if (age < 0.36) {
          const v = age / 0.36;
          ctx.fillStyle = "#ffee99";
          for (let j = 0; j < 17; j++) {
            const k = v - j * 0.008;
            ctx.globalAlpha = 1 - j / 17;
            ctx.fillRect(
              s.x + (1 - k) * (0.5 * w - s.x),
              h + (s.y - h) * k,
              2.4,
              4,
            );
          }
          continue;
        }
        const t = age - 0.36;
        const halo = ctx.createRadialGradient(s.x, s.y, 0, s.x, s.y, s.r);
        halo.addColorStop(0, s.color);
        halo.addColorStop(1, "transparent");
        ctx.fillStyle = halo;
        ctx.globalAlpha = 0.66 * Math.exp(-3 * t);
        ctx.fillRect(s.x - s.r, s.y - s.r, 2 * s.r, 2 * s.r);
        for (let i = 0; i < 114; i++) {
          const a = 2.39996 * i,
            velocity = s.r * (0.46 + 0.6 * Math.sqrt((i % 33) / 32));
          ctx.strokeStyle = i % 3 ? s.color : "#fffacc";
          ctx.lineWidth = i % 3 ? 1.6 : 2.4;
          ctx.globalAlpha = Math.max(
            0,
            Math.min(1, (1.55 - t) * (0.75 + 0.32 * Math.cos(17 * t + i))),
          );
          ctx.beginPath();
          for (let j = 0; j < 5; j++) {
            const dt = Math.max(0, t - j * 0.035),
              distance = velocity * (1 - Math.exp(-2.64 * dt));
            ctx.lineTo(
              s.x + Math.cos(a) * distance,
              s.y + Math.sin(a) * distance + s.r * 0.26 * dt * dt,
            );
          }
          ctx.stroke();
        }
      }
      if (!still && active.current.length)
        frame.current = requestAnimationFrame(draw);
    };
    cancelAnimationFrame(frame.current);
    draw(now);
  }
  return (
    <>
      <div className="harbor" aria-hidden="true" />
      <FeatureArt {...p} />
      <Title mini={p.thumbnail}>{p.page.title}</Title>
      {!p.thumbnail && (
        <>
          <canvas ref={canvas} aria-hidden="true" />
          <button className="release" type="button" onClick={launch}>
            <span>✦　Chạm để bắn pháo hoa</span>
          </button>
        </>
      )}
      <div className="director">{jump(p, "Soạn nhịp", "lab-phao-beat")}</div>
    </>
  );
}

const legs = [
  ["HAN", "Hà Nội", "06:25"],
  ["DAD", "Đà Nẵng", "07:45"],
  ["PQC", "Phú Quốc", "09:30"],
];
function Cabin(p: OpeningProps) {
  const step = Number(p.value ?? 0);
  const leg = legs[step];
  return (
    <>
      <div className="fly-log">
        <div className="fly-line">
          <span>✈　TM 402</span>
          <span>HÀNH TRÌNH</span>
        </div>
        <Title mini={p.thumbnail}>{p.page.title}</Title>
        <div className="fly-stop" aria-live="polite">
          <b>{leg[0]}</b>
          <span>
            {leg[1]}
            <br />
            {leg[2]}
          </span>
        </div>
        <div className="fly-track">
          {legs.map(([code, name], i) =>
            p.thumbnail ? (
              <i key={code}>{code}</i>
            ) : (
              <button
                key={code}
                type="button"
                aria-label={name}
                aria-pressed={step === i}
                onClick={() => p.pick?.(String(i))}
              >
                {code}
              </button>
            ),
          )}
        </div>
      </div>
      <FeatureArt {...p} />
      <div className="fly-foot">
        <i aria-hidden="true" />
        {jump(p, "Thẻ hành lý", "lab-tren-may-note")}
      </div>
    </>
  );
}
function Ledger(p: OpeningProps) {
  const [total, people, locks] = (p.value ?? "465,3,100").split(",");
  const locked = locks === "000";
  const share = Math.floor((Number(total) * 1000) / Number(people));
  const rest = (Number(total) * 1000) % Number(people);
  const amount = (n: number) => n.toLocaleString("vi-VN") + " ₫";
  return (
    <>
      <div className="cash-rail">
        <Title mini={p.thumbnail}>{p.page.title}</Title>
        <span>{locked ? "Thẻ đã khóa" : "Thẻ ảo　•　0912"}</span>
      </div>
      <FeatureArt {...p} />
      <div className="receipt">
        <div className="till">
          <b>CHIA HÓA ĐƠN</b>
          <span>#027</span>
        </div>
        <div className="bill-rows" aria-live="polite">
          <span>Tổng cộng</span>
          <b>{amount(Number(total) * 1000)}</b>
          <span>Số người</span>
          <b>{people}</b>
          <strong>{amount(share)}</strong>
          <span>{rest ? rest + " người trả thêm 1 ₫" : "Mỗi người"}</span>
        </div>
        {jump(p, "Chia lại", "lab-vi-so-divide")}
        <div className="barcode" aria-hidden="true" />
      </div>
      <div className="lockline">
        {jump(p, locked ? "Mở quyền thẻ" : "Quyền thẻ", "lab-vi-so-switch")}
      </div>
    </>
  );
}

export const openings: Record<string, React.ComponentType<OpeningProps>> = {
  "lab-tren-may": Cabin,
  "lab-vi-so": Ledger,
  "lab-phao": Fireworks,
  "nhat-bao": Newspaper,
  "lab-nha-kinh": Blueprint,
  "lab-lang-kinh": Optics,
  "lab-sua-bien": Pelagic,
  "lab-buom": Cabinet,
  dia: RecordRoom,
  rap: Cinema,
};
export function Exhibit(p: OpeningProps) {
  const Interior = openings[p.page.id];
  return (
    <div
      className="vb-front edition"
      data-scene={p.page.id}
      data-mini={p.thumbnail}
      onPointerMove={p.thumbnail ? undefined : tracking}
    >
      <Interior {...p} />
    </div>
  );
}
