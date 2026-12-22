import React, { useState } from "react";
import type { Template } from "./page";

export type Chapter = {
  title: string;
  first: string;
  last: string;
  order: string;
};
type State = Record<string, string>;
type Input = { state: State; change: (key: string, value: string) => void };
const money = (n: number) => n.toLocaleString("vi-VN") + " ₫";
function Download({
  file,
  lines,
  label,
}: {
  file: string;
  lines: string[];
  label: string;
}) {
  return (
    <a
      className="io-action"
      download={file + ".txt"}
      href={
        "data:text/plain;charset=utf-8," +
        encodeURIComponent(["VietBlock · Bản minh họa", ...lines].join("\n"))
      }
    >
      {label} <span aria-hidden>↓</span>
    </a>
  );
}

function Night({ state, change }: Input) {
  const n = Number(state.screening ?? 0);
  return (
    <div className="io-night">
      {[
        ["Thứ sáu", "Mùa gió", "108 phút · P"],
        ["Thứ bảy", "Đêm xanh", "122 phút · T16"],
        ["Chủ nhật", "Phố nhỏ", "95 phút · T13"],
      ].map(([day, title, meta], i) => (
        <button
          key={title}
          aria-pressed={i === n}
          onClick={() => {
            if (i !== n) {
              change("screening", String(i));
              change("chairs", "B4,B5");
            }
          }}
        >
          <small>{day}　/　20:30</small>
          <strong>{title}</strong>
          <span>{meta}</span>
        </button>
      ))}
    </div>
  );
}
function SeatSlip({ state }: { state: State }) {
  const n = Number(state.screening ?? 0),
    chairs = state.chairs ?? "B4,B5";
  const lines = [
    ["Mùa gió · Thứ sáu", "Đêm xanh · Thứ bảy", "Phố nhỏ · Chủ nhật"][n],
    "Tầng thượng / 20:30",
    chairs ? "Ghế " + chairs.split(",").join(" · ") : "Chưa chọn ghế",
    money(chairs ? chairs.split(",").length * 120000 : 0),
  ];
  return (
    <div className="io-slip">
      <div>
        <small>Suất khuya　/　Vé mẫu</small>
        <h3>{lines[0]}</h3>
        {lines.slice(1).map((line) => (
          <p key={line}>{line}</p>
        ))}
      </div>
      {chairs ? (
        <Download lines={lines} file="suat-khuya" label="Lưu vé mẫu" />
      ) : (
        <a href="#seat-map">Chọn ghế ↑</a>
      )}
    </div>
  );
}
function Stay({ state, change }: Input) {
  const room = Number(state.stay ?? 0),
    services = state.services ?? "101",
    days = Number(state.nights ?? 1);
  const chosen = ["Ăn sáng", "Đón khách", "Xe đạp"].filter(
    (_, i) => services[i] === "1",
  );
  const agenda = [
    "07:30　Yoga bên hồ",
    "10:00　Chèo thuyền",
    "16:00　Trà chiều",
  ].filter((_, i) => (state.agenda ?? "0").split(",").includes(String(i)));
  const rate = [650, 880, 970][room],
    extra =
      (services[0] === "1" ? 85 * days : 0) +
      (services[1] === "1" ? 180 : 0) +
      (services[2] === "1" ? 40 * days : 0);
  const name = ["Vườn", "Hồ", "Gác mái"][room],
    total = money((rate * days + extra) * 1000);
  const lines = [
    "Trốn Phố · Phòng " + name + " · " + days + " đêm",
    ...chosen,
    ...agenda,
    state.reception ?? "",
    total,
    "Dự tính cho một khách. Chưa đặt phòng.",
  ].filter(Boolean);
  return (
    <section className="io-stay">
      <div>
        <small>Trốn Phố　/　Một khách</small>
        <h3>Phòng {name}</h3>
        <label>
          Số đêm{" "}
          <select
            value={days}
            onChange={(e) => change("nights", e.target.value)}
          >
            {[1, 2, 3, 4, 5, 6, 7].map((d) => (
              <option key={d}>{d}</option>
            ))}
          </select>
        </label>
        <p>
          Ăn sáng 85.000 ₫ và xe đạp 40.000 ₫ mỗi đêm. Đón khách 180.000 ₫ một
          lượt.
        </p>
      </div>
      <div>
        <small>Ngày thứ hai</small>
        <ul>
          {agenda.length ? (
            agenda.map((a) => <li key={a}>{a}</li>)
          ) : (
            <li>Lịch tự do</li>
          )}
        </ul>
        {state.reception && <p>{state.reception}</p>}
      </div>
      <div aria-live="polite">
        <small>Chi phí dự kiến</small>
        <h3>{total}</h3>
        <p>{chosen.join(" · ") || "Chỉ tiền phòng"}</p>
        <Download file="ky-nghi" lines={lines} label="Lưu lịch trình" />
      </div>
    </section>
  );
}
const weather = [
  [
    "Hà Nội",
    "Mây thấp buổi sáng, trời sáng dần sau 10 giờ.",
    [21, 23, 25, 28, 29, 27, 24, 22],
  ],
  [
    "Đà Nẵng",
    "Trời nắng, gió từ biển vào cuối chiều.",
    [25, 27, 30, 32, 33, 31, 29, 27],
  ],
  [
    "Đà Lạt",
    "Sương buổi sớm, mưa rào sau 14 giờ.",
    [15, 17, 19, 22, 20, 18, 17, 16],
  ],
] as const;
export function degrees(state: State) {
  const temps = weather[Number(state.city ?? 0)][2];
  const step = Math.max(0, (Number(state.hour ?? 10) - 6) / 2);
  return (temps[Math.floor(step)] + temps[Math.ceil(step)]) / 2;
}

function Forecast({ state }: { state: State }) {
  const [name, note, temps] = weather[Number(state.city ?? 0)];
  const h = Number(state.hour ?? 10);
  const imperial = state.imperial === "1";
  const unit = imperial ? "°F" : "°C";
  const display = (v: number) => Math.round(imperial ? v * 1.8 + 32 : v);
  const y = (value: number) => 95 - (value - Math.min(...temps)) * 9;
  const points = temps.map((v, i) => 20 + i * 80 + "," + y(v)).join(" ");
  return (
    <div className="io-weather">
      <div>
        <small>Dự báo mẫu　/　{name}</small>
        <h3>
          {h}:00 · {display(degrees(state))}
          {unit}
        </h3>
        <p>{note}</p>
      </div>
      <svg
        role="img"
        aria-label={temps
          .map((n, i) => 6 + 2 * i + " giờ " + display(n) + unit)
          .join(", ")}
        viewBox="0 0 600 145"
      >
        <polyline
          fill="none"
          points={points}
          stroke="currentColor"
          strokeWidth="2.8"
        />
        {temps.map((v, i) => (
          <g
            key={i}
            transform={"translate(" + (20 + i * 80) + " 0)"}
            fill="currentColor"
            textAnchor="middle"
            fontSize="17"
          >
            <circle cy={y(v)} r={Math.abs(h - (6 + i * 2)) <= 1 ? 8 : 3.4} />
            <text y={y(v) - 14}>{display(v)}°</text>
            <text y="134">{6 + 2 * i}h</text>
          </g>
        ))}
      </svg>
    </div>
  );
}

function Programme({ film }: { film: string }) {
  const [title, duration, desc] =
    film === "Phố nhỏ"
      ? [
          "Phố nhỏ",
          "95 phút · T13",
          "Tiệm ảnh cuối phố sắp đóng cửa. Hai người bạn trở về để tráng nốt cuộn phim họ đã bỏ quên suốt mười năm.",
        ]
      : film === "Đêm xanh"
        ? [
            "Đêm xanh",
            "122 phút · T16",
            "Những cửa sổ sáng đèn theo một quy luật kỳ lạ. Từ ban công đối diện, một nữ nhạc công bắt đầu chép chúng thành bản nhạc.",
          ]
        : [
            "Mùa gió",
            "108 phút · P",
            "Một người sửa buồm nhận lá thư không địa chỉ. Manh mối duy nhất là hình hòn đảo được vẽ bằng mực ở mặt sau.",
          ];
  return (
    <aside className="io-programme" aria-live="polite">
      <div>
        <small>Phim đã chọn　/　{duration}</small>
        <h3>{title}</h3>
      </div>
      <p>{desc}</p>
      <a href="#cinema-times">Xem suất →</a>
    </aside>
  );
}
function Brew({ state }: { state: State }) {
  const [g, r] = (state.brew ?? "18,2").split(",").map(Number);
  const [flavour, set] = useState("");
  const stats = [
    g + " g bột",
    "1 : " + r,
    g * r + " g trong tách",
    (state.duration ?? "25") + " giây",
  ];
  return (
    <section className="io-brew">
      <div>
        <small>Sổ pha　/　Espresso</small>
        <h3>{stats[2]}</h3>
        <p>
          {stats[0]}　·　{stats[1]}　·　{stats[3]}
        </p>
      </div>
      <label>
        Dư vị của lần pha này
        <input
          placeholder="Ví dụ, cam chín và ca cao"
          value={flavour}
          maxLength={120}
          onChange={(e) => set(e.target.value)}
        />
      </label>
      <Download
        lines={[...stats, flavour]}
        file="so-pha"
        label="Lưu công thức"
      />
    </section>
  );
}
function Ocean({ state }: { state: State }) {
  const h = state.visit;
  return (
    <div className="io-ocean">
      <div>
        <small>{h ? "Giờ vào · " + h : "Tầng B1　/　45 phút"}</small>
        <h3>Lộ trình xem sứa</h3>
      </div>
      <ol>
        {["Bể trăng", "Hành lang ánh sáng", "Vòm biển sâu"].map((a, i) => {
          const m = h
            ? Number(h.slice(0, 2)) * 60 + Number(h.slice(3)) + 15 * i
            : 0;
          return (
            <li key={a}>
              <b>
                {h
                  ? String(Math.floor(m / 60)).padStart(2, "0") +
                    ":" +
                    String(m % 60).padStart(2, "0")
                  : "0" + (i + 1)}
              </b>
              {a}
            </li>
          );
        })}
      </ol>
    </div>
  );
}
function Habitat({ state }: { state: State }) {
  const i = Number(state.habitat ?? 0),
    n = Number(state.phase ?? 0);
  return (
    <aside className="io-habitat">
      <div>
        <small>Sổ tay thực địa　/　{["Rừng", "Suối", "Vườn"][i]}</small>
        <h3>{["Dọc lối mòn", "Bên bãi đá ẩm", "Sau luống hoa"][i]}</h3>
        <p>
          {
            [
              "Ánh sáng lọt qua vòm lá thành những đốm nhỏ. Dừng ở rìa khoảng sáng để nhìn rõ mặt dưới lá.",
              "Lần theo mép nước, nơi những viên đá nhỏ vừa lộ khỏi mặt suối.",
              "Chọn một cụm hoa có cả nụ và hoa đang nở. Nhìn từ phía bên để tránh che nắng.",
            ][i]
          }
        </p>
      </div>
      <div>
        <small>Dấu hiệu cần tìm</small>
        <h3>{["Sâu non", "Nhộng", "Bướm trưởng thành"][n]}</h3>
        <p>
          {
            [
              "Tìm mép lá có những khuyết nhỏ và nhìn xuống cuống lá.",
              "Quan sát những vật nhỏ treo sát cành, có màu gần giống lá khô.",
              "Chờ lúc bướm dừng và khép cánh để so hoa văn hai mặt.",
            ][n]
          }
        </p>
      </div>
    </aside>
  );
}

// A snapshot is explicit and local. Only read the blocks' public result/choice labels.
// Never collect free text, email, passwords or the surrounding page.
function Notebook({
  page,
  labels,
  ids,
}: {
  page: Template;
  labels: Record<string, string>;
  ids: string[];
}) {
  const [records, save] = useState<string[][]>([]);
  function capture() {
    const results = ids.flatMap((id) => {
      const root = document.getElementById(id);
      if (!root) return [];
      const texts = Array.from(
        root.querySelectorAll(
          'output,button[aria-pressed="true"],button[aria-checked="true"]',
        ),
        (e) => e.textContent?.trim().replace(/\s+/g, " "),
      ).filter((s): s is string => !!s && s.length < 125);
      return texts.length
        ? [labels[id] + " · " + Array.from(new Set(texts)).join(" / ")]
        : [];
    });
    save((rows) => [
      ...rows.slice(-1),
      results.length
        ? results
        : ["Chưa có kết quả hiển thị. Hãy thử một lựa chọn khác."],
    ]);
  }
  return (
    <section className="io-notes">
      <div>
        <h3>So hai lần thử</h3>
        <p>
          Giữ kết quả, đổi một thông số rồi lưu lần nữa. Chỉ hai lần gần nhất
          được giữ trong phiên này.
        </p>
      </div>
      <div>
        <button type="button" className="io-action" onClick={capture}>
          {records.length ? "Ghi lần tiếp" : "Ghi kết quả"} <span>＋</span>
        </button>
        {records.length > 0 && (
          <button className="io-drop" type="button" onClick={() => save([])}>
            Xóa
          </button>
        )}
      </div>
      {records.length > 0 && (
        <div className="io-log" aria-live="polite">
          {records.map((row, i) => (
            <div key={i}>
              <small>Lần {i + 1}</small>
              {row.map((line, j) => (
                <p key={j}>{line}</p>
              ))}
            </div>
          ))}
          <Download
            file={page.id}
            label="Tải ghi chép"
            lines={[
              page.name,
              ...records.flatMap((rows, i) => ["Lần " + (i + 1), ...rows]),
            ]}
          />
        </div>
      )}
    </section>
  );
}
function Sketch({ kind, id }: { kind: string; id: string }) {
  const series = (n: number, f: (i: number) => React.ReactNode) =>
    Array.from({ length: n }, (_, i) => f(i));
  return (
    <svg
      className="io-sketch"
      viewBox="0 0 300 120"
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
    >
      {kind === "tide" ? (
        <>
          {series(17, (i) => (
            <path
              key={i}
              d={
                "M0 " +
                (70 + i * 2) +
                " Q65 " +
                (8 + i * 6) +
                " 145 " +
                (52 + i * 3) +
                " T300 " +
                (26 + i * 5)
              }
              opacity={1 - i * 0.04}
            />
          ))}
          <circle cx="219" cy="35" r="19" fill="currentColor" stroke="none" />
        </>
      ) : kind === "sound" || kind === "switchboard" ? (
        series(55, (i) => {
          let h = 4 + Math.abs(Math.sin(i * 0.19) * Math.sin(i * 0.5)) * 48;
          return (
            <path
              key={i}
              d={"M" + (i * 5 + 12) + " " + (60 - h) + "v" + 2 * h}
              strokeWidth="3"
              opacity={i % 5 ? 0.6 : 1}
            />
          );
        })
      ) : kind === "grove" ? (
        <>
          {[42, 113, 178, 246].map((x, n) => (
            <g
              key={n}
              transform={
                "translate(" + x + " 105) rotate(" + (n % 2 ? 17 : -13) + ")"
              }
            >
              <path d="M0 4Q-62 -46 0 -99Q54 -46 0 0ZM0 -95V12" />
              {series(7, (i) => (
                <path key={i} d={"M-22 " + (-34 - i * 8) + "l22 16 20 -18"} />
              ))}
            </g>
          ))}
        </>
      ) : kind === "trail" || kind === "race" ? (
        <>
          {series(12, (i) => (
            <path
              key={i}
              d={
                "M5 107L91 " +
                (37 + i * 6) +
                "l32 23L188 " +
                (9 + i * 7) +
                "L294 105"
              }
            />
          ))}
          <circle cx="241" cy="33" r="19" fill="currentColor" />
        </>
      ) : id === "lab-espresso" || id === "phin" ? (
        <>
          <path
            strokeWidth="3"
            d="M75 49h120q-5 54-61 54T75 49ZM195 54C236 40 225 83 184 82M48 105H230"
          />
          {series(3, (i) => (
            <path
              key={i}
              transform={"translate(" + (114 + i * 20) + " 0)"}
              d="M0 38Q-9 30 0 22T0 5"
            />
          ))}
        </>
      ) : kind === "cinema" || kind === "lens" ? (
        <>
          {series(13, (i) => (
            <g key={i} transform={"translate(" + (49 + i * 17) + " 60)"}>
              <ellipse rx="42" ry="46" />
              <ellipse rx="17" ry="18" />
            </g>
          ))}
        </>
      ) : kind === "press" ? (
        <>
          {series(5, (i) => (
            <path
              key={i}
              transform={"translate(" + i * 35 + " 0)"}
              d="M14 36L125 10L153 87L41 114ZM33 48L111 30M39 61L117 43M44 74L83 65"
            />
          ))}
        </>
      ) : kind === "scoop" || kind === "boutique" ? (
        series(14, (i) => (
          <rect
            key={i}
            x="70"
            width="160"
            y="24"
            height="72"
            rx="36"
            transform={"rotate(" + (i - 7) * 4 + " 150 60)"}
          />
        ))
      ) : (
        series(16, (i) => (
          <ellipse
            key={i}
            cx="150"
            cy="60"
            rx={126 - 4 * i}
            ry={16 + 2 * i}
            transform={"rotate(" + (i * 2 - 15) + " 150 60)"}
          />
        ))
      )}
    </svg>
  );
}
type Props = Input & {
  children: React.ReactNode;
  page: Template;
  labels: Record<string, string>;
  chapter?: Chapter;
  kind: string;
  film: string;
};
export function Interior({
  page,
  chapter,
  children,
  kind,
  labels,
  state,
  change,
  film,
}: Props) {
  if (!chapter) return <>{children}</>;
  const id = page.id;
  const cells = React.Children.toArray(children);
  const ids = page.sections.filter((k) => !page.artwork || k !== id + "-scene");
  const lab = page.artwork && cells.length === 2;
  const isNews = ids.includes("newsletter-form");
  const split = cells.length === 4;
  const note =
    lab &&
    ids.some((k) =>
      /-(goal|divide|ratio|balance|qty|area|distance|laps|power|speed|pace|compare|range|bars|cube|quadratic|split|tank|timer|band|threshold|kelvin|sleep|joystick|reaction|score|dice|coin|zone)$/.test(
        k,
      ),
    );
  const info = { state, change };
  const caption = page.name;
  return (
    <>
      <header className="io-lead">
        <div className="io-word">
          <small>
            {page.category?.[0] || page.name}　/　{caption}
          </small>
          <h2>{chapter.title}</h2>
        </div>
        <p>{chapter.first}</p>
        <Sketch kind={kind} id={id} />
      </header>
      {id === "film" && <Night {...info} />}
      {id === "nghi" && (
        <div className="io-rates">Giá theo đêm　/　01 khách</div>
      )}
      {cells.map((node, i) => {
        const final = i === cells.length - 1;
        const aside = final && !split && !lab && !isNews;
        return (
          <React.Fragment key={ids[i]}>
            {i === 2 && split && (
              <>
                {id === "rap" && <Programme film={film} />}
                {id === "troi" && <Forecast state={state} />}
                <div className="io-break">
                  <h3>
                    {(
                      {
                        rap: "Chọn ghế, thêm bắp nước",
                        troi: "Độ ẩm và cảnh báo",
                        nghi: "Lịch trình của bạn",
                        "nhat-bao": "Kệ đọc cá nhân",
                        "tap-hoa": "Nhận hàng tại chợ",
                        "duong-sat": "Chi tiết chuyến đi",
                        banh: "Hẹn ngày lấy bánh",
                        "am-thanh": "Chỉnh âm theo gu nghe",
                        "tiem-sach": "Giữ trang và hẹn ngày trả",
                        "dam-may": "Theo dõi tải và quyền truy cập",
                        "vi-sinh": "Từ lát cắt đến ghi chép",
                        "ap-phich": "Chuẩn bị bản in và lịch chạy",
                        "du-lieu-ban": "Khoảng cách tới mục tiêu",
                        "lien-hoan": "Lá phiếu của khán giả",
                        "san-thuong": "Mang gì đến buổi chiếu?",
                        "diem-tin": "Tiếng nói của bạn đọc",
                        "tap-chi": "Gắn bó với tòa soạn",
                        "ban-phat-hanh": "Trước giờ phát hành",
                        mach: "Đọc tín hiệu vừa thu",
                        "truyen-thong": "Chọn ý tưởng để lên sóng",
                        "kich-hoat": "Thẻ khách mời và quà tặng",
                        "may-anh": "Chọn ống kính mang theo",
                        "ban-go": "Hoàn thiện góc làm việc",
                        "khao-sat": "Điểm dừng và mẫu đá",
                        "luan-van": "Từ bản thảo đến phản biện",
                        giay: "Tìm cỡ vừa chân",
                        "luu-luong": "Khách rời đi ở bước nào?",
                        "hieu-suat": "Nhìn lại một chu kỳ làm việc",
                        bien: "Chọn giờ xuống nước",
                        "luong-mua": "Sau cơn mưa tại trạm",
                        "tram-khong-gian": "Đếm ngược tới giờ phóng",
                        trang: "Chuẩn bị một đêm quan sát",
                        "di-bo": "Cân ba lô, tính đường về",
                        tra: "Lưu hương vị vừa thử",
                        pho: "Từ bếp ra bàn",
                        "hanh-tinh": "Bạn nhớ được gì?",
                      } as Record<string, string>
                    )[id] ?? labels[ids[2]]}
                  </h3>
                  <p>{chapter.last}</p>
                </div>
              </>
            )}

            {aside && (
              <aside className="io-aside">
                <small>
                  {page.name}　/　{labels[ids[i]]}
                </small>
                <p>{chapter.last}</p>
              </aside>
            )}
            {node}
            {id === "film" && i === 0 && <SeatSlip state={state} />}
          </React.Fragment>
        );
      })}
      {lab && (
        <div className="io-tip">
          <span aria-hidden="true">↳</span>
          <p>{chapter.last}</p>
        </div>
      )}
      {id === "nghi" && <Stay {...info} />}
      {id === "lab-sua-bien" && <Ocean state={state} />}
      {id === "lab-buom" && <Habitat state={state} />}
      {id === "lab-espresso" ? (
        <Brew state={state} />
      ) : (
        note && <Notebook page={page} labels={labels} ids={ids} />
      )}
    </>
  );
}
