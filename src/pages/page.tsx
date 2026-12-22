import { useWording, type Wording } from "./wording";
import { degrees, Interior, type Chapter } from "./interior";
import { Exhibit, openings } from "./exhibits";
import { layout, gaps } from "./grid.mjs";
import { Effects } from "./effects";
import React, { useState } from "react";
import { ThemeFrame, type ThemeStyle } from "../blocks/theme-frame";

export interface Template {
  wording?: Wording;
  chapter?: Chapter;
  group?: string;
  category?: string[];
  artwork?: string;
  fresh?: boolean;
  id: string;
  name: string;
  title: string;
  edition: string;
  intro: string;
  action: string;
  actionTarget?: string;
  palette: string[];
  layout: string;
  theme: ThemeStyle;
  sections: string[];
  cells?: number[];
  /** Single-column blocks expanded to the entire row. */
  wide?: string[];
  news?: string;
  products?: [string, number][];
  sizes?: string[];
  images?: string[];
  faq?: [string, string][];
  features?: [string, string][];
  services?: [string, number, number][];
  slots?: string[];
}
type Grocery = { name: string; price: number; qty: number };
export type Renderers = Record<
  string,
  (props: {
    page: Template;
    choice: string;
    setChoice: (value: string) => void;
    place: string;
    setPlace: (value: string) => void;
    studio?: {
      bag: Grocery[];
      setBag: (rows: Grocery[]) => void;
      stall?: Grocery;
      setStall: (row?: Grocery) => void;
      articles?: { title: string; body: string }[];
      article?: number;
      read?: (index: number) => void;
      values: Record<string, string>;
      temperature?: number;
      change: (key: string, value: string) => void;
      score?: number[];
      setScore: (score: number[]) => void;
      pixels?: number[];
      setPixels: (cells: number[]) => void;
    };
    booking?: {
      title: string;
      session: string;
      film: (value: string) => void;
      time: (value: string) => void;
      seats: (value: { numbers: string[]; total: number }) => void;
      extras: (value: number) => void;
    };
  }) => React.ReactElement
>;

// Art direction belongs to the publication, not to the position of a tile.
const directions: Record<string, string> = {};
function collection(kind: string, ids: string) {
  for (const id of ids.split(" ")) directions[id] = kind;
}
collection(
  "tide",
  "lab-sua-bien lab-thuy-am lab-be-ca bien dot khoi lab-song-uon lab-lan-xanh lab-tan-bang",
);
collection(
  "press",
  "nhat-bao tap-chi diem-tin tiem-sach lab-ghim lab-net-chu lab-giay-do luan-van lab-du-hoc lab-van-hoa",
);
collection(
  "lab",
  "lab-lang-kinh lab-pha-le lab-xoan lab-neuron lab-parabol lab-lap-phuong lab-mat-kinh lab-ngu-dieu lab-vung-nhiet vi-sinh",
);
collection(
  "grove",
  "lab-buom lab-nha-la lab-uom-mam lab-bo-hoa lab-ran-song lab-tai-che la nhua tra sen lab-dau-chan",
);
collection(
  "sound",
  "lab-phao echo tan lab-tan-sau lab-nhip-tay lab-bang-tu lab-san-dien lab-dai-den",
);
collection(
  "switchboard",
  "lab-vi-so lab-dong-tien lab-day-dan lab-khong-khi lab-nhom lab-xac-suat dam-may du-lieu-ban luu-luong hieu-suat ban-phat-hanh truyen-thong nhip du-lieu relay",
);
collection(
  "draft",
  "lab-nha-kinh lab-can-ho lab-khop lab-mat-may lab-drone lab-thu-nang lab-nap lab-don-gio mach ban-go may-anh lab-duong-net lab-dong-ho lab-dan-tre",
);
collection(
  "trail",
  "lab-dieu lab-tren-may lab-du-luon lab-khi-cau lab-dong-muc lab-thach-nhu lab-ngoai-canh lab-suoi-am nghi di-bo khao-sat troi luong-mua",
);
collection(
  "race",
  "lab-cham-bong lab-but-toc lab-xe-dien lab-xe-dap lab-metro duong-sat giay chay",
);
collection(
  "boutique",
  "lab-lua-bay lab-tui-gap lab-serum lab-sac-moi lab-bong-ram lab-huong-som lab-trang-suc lab-rem lab-men-mau lab-loang lab-nho gom moc",
);
collection(
  "scoop",
  "lab-mi lab-soda lab-kem lab-mat-ong lab-meo lab-tri-nho lab-pixel lab-mat-na tap-hoa banh pho bep mau in ap-phich kich-hoat net",
);
collection(
  "lens",
  "lab-phong-anh lab-buong-toi lab-vet-dem lab-son-mai lab-espresso phin lab-cat lab-thien lab-dem-em",
);
collection("sky", "hanh-tinh tram-khong-gian trang vu-tru sao");
collection("cinema", "rap film lien-hoan san-thuong");
collection("sound", "am-thanh");
const tones: Record<string, string[]> = {
  grove: ["#f7f5e8", "#123e2c", "#106645"],
  lab: ["#f4f6ff", "#101f50", "#234af3"],
  draft: ["#e8e7e2", "#212322", "#bd370a"],
  press: ["#fbf6eb", "#282319", "#a5301c"],
  "lab-buom": ["#f1ead7", "#28281e", "#984319"],
  dia: ["#ff5329", "#181514", "#282424"],
  "lab-lang-kinh": ["#101525", "#eef6ff", "#94edfa"],
  "lab-sua-bien": ["#021326", "#f1fdff", "#83f7ea"],
  "lab-tren-may": ["#faf3de", "#112e67", "#144790"],
  "lab-vi-so": ["#101b22", "#edffe6", "#ddfb6e"],
  "lab-phao": ["#130918", "#fff2f3", "#ffa799"],
  "lab-nha-kinh": ["#e9e9df", "#202421", "#a72e0a"],
  "lab-mi": ["#ffce38", "#36120a", "#9f2010"],
  rap: ["#110f15", "#fff6eb", "#ffb064"],
  "lab-bo-hoa": ["#fff0f3", "#5c1d2f", "#8f253d"],
  "lab-thuy-am": ["#d4f4ff", "#022a47", "#1648cf"],
  "lab-lan-xanh": ["#e4fcff", "#03396b", "#0746aa"],
  "lab-soda": ["#e5faa4", "#10382f", "#1a593c"],
  "lab-tri-nho": ["#ffbfdb", "#300d29", "#752059"],
  "lab-kem": ["#ffe3ca", "#551831", "#9e2a3d"],
  "lab-meo": ["#fff0b6", "#291651", "#68269c"],
  "lab-giay-do": ["#f5dec2", "#672d13", "#9e2914"],
  "lab-van-hoa": ["#fbe8ec", "#46153b", "#9e2951"],
  "lab-dong-muc": ["#efe8cb", "#153c37", "#8e2b17"],
  "lab-bong-ram": ["#d3edfa", "#032338", "#124bb4"],
  "lab-serum": ["#f8e2e0", "#622e43", "#882849"],
  "lab-tui-gap": ["#eeeac9", "#253215", "#505f26"],
  "lab-cham-bong": ["#ceff52", "#112712", "#304122"],
  "lab-but-toc": ["#fc5438", "#120e16", "#301116"],
  "lab-huong-som": ["#ffebca", "#421f27", "#88332d"],
  "lab-tai-che": ["#d1ed99", "#0b3027", "#184a39"],
};
export function artDirection(page: Template) {
  return ["left", "center", "wide"].includes(page.layout)
    ? "free"
    : (directions[page.id] ?? "original");
}
function Finder({
  labels,
  ids,
}: {
  labels: Record<string, string>;
  ids: string[];
}) {
  const [query, search] = useState(""),
    [open, toggle] = useState(false);
  const input = React.useRef<HTMLInputElement>(null),
    trigger = React.useRef<HTMLButtonElement>(null);
  const fold = (s: string) =>
    s
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replaceAll("đ", "d");
  const matches = ids.filter(
    (id) =>
      !query.trim() ||
      fold(
        labels[id] + " " + (document.getElementById(id)?.textContent ?? ""),
      ).includes(fold(query.trim())),
  );
  function close() {
    toggle(false);
    search("");
  }
  function go(id: string) {
    close();
    const section = document.getElementById(id);
    section?.focus({ preventScroll: true });
    section?.scrollIntoView({ block: "start" });
  }
  React.useEffect(() => {
    if (open) input.current?.focus();
  }, [open]);
  if (!ids.length) return null;
  return (
    <div
      className="site-find"
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) close();
      }}
      onKeyDown={(e) => {
        if (e.key === "Escape") {
          close();
          trigger.current?.focus();
        }
      }}
    >
      <button
        ref={trigger}
        aria-label="Tìm trong trang"
        aria-expanded={open}
        onClick={() => toggle(!open)}
      >
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          aria-hidden="true"
        >
          <circle cx="10" cy="10" r="7" />
          <path d="m15 15 6 6" />
        </svg>
      </button>
      {open && (
        <form
          role="search"
          onSubmit={(e) => {
            e.preventDefault();
            if (matches.length) go(matches[0]);
          }}
        >
          <input
            type="search"
            ref={input}
            aria-label="Tìm nội dung"
            placeholder="Tìm trong trang…"
            value={query}
            onChange={(e) => search(e.target.value)}
          />
          {matches.map((id) => (
            <button type="button" key={id} onClick={() => go(id)}>
              {labels[id]} ↗
            </button>
          ))}
          {!matches.length && (
            <span role="status">Không tìm thấy nội dung.</span>
          )}
        </form>
      )}
    </div>
  );
}

function Backdrop({ kind }: { kind: string }) {
  if (kind === "tide")
    return (
      <svg
        className="tide-lines"
        viewBox="0 0 1000 500"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        {["#2199fa", "#246bda", "#114394", "#062456"].map((fill, i) => (
          <path
            key={i}
            fill={fill}
            d={
              "M" +
              (380 + i * 110) +
              " -10 C900 103 202 235 716 328 Q951 410 625 510 H1200 V-10Z"
            }
            transform={"translate(" + i * 67 + " 0)"}
          />
        ))}
        <path
          fill="#58d6f4"
          d="M560 115q-58 42-20 55q36 3 20-55M485 318q-39 29-14 38q24 2 14-38"
        />
      </svg>
    );
  if (kind === "trail")
    return (
      <svg
        className="panorama"
        viewBox="0 0 1000 400"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        {["#97b2aa", "#4f8585", "#244e53", "#112e38"].map((fill, i) => (
          <path
            fill={fill}
            key={i}
            d={
              "M0 420V" +
              (81 + i * 70) +
              Array.from(
                { length: 51 },
                (_, k) =>
                  "L" +
                  k * 20 +
                  " " +
                  Math.round(
                    166 +
                      i * 63 +
                      Math.sin(k * 0.35 + i) * 47 +
                      Math.sin(k * 0.9 + i) * 14 +
                      Math.cos(k * 6.5) * 36 +
                      Math.sin(k * 4.4) * 7,
                  ),
              ).join("") +
              "V420Z"
            }
          />
        ))}
      </svg>
    );
  if (kind === "sound")
    return (
      <div className="spectrum" aria-hidden="true">
        {Array.from({ length: 46 }, (_, i) => (
          <i
            key={i}
            style={{
              height:
                12 +
                Math.sin(i * 0.18) ** 2 * 62 +
                Math.sin(i * 5.2) ** 2 * 26 +
                "%",
              animationDelay: -i * 0.17 + "s",
            }}
          />
        ))}
      </div>
    );
  if (kind === "grove")
    return (
      <svg
        className="botany"
        aria-hidden="true"
        viewBox="0 0 800 200"
        preserveAspectRatio="none"
      >
        {Array.from({ length: 13 }, (_, i) => (
          <g
            key={i}
            transform={
              "translate(" +
              i * 68 +
              " 204) rotate(" +
              (i % 2 ? 30 : -30) +
              ") scale(" +
              (1.04 - 0.5 * Math.sin(i * 0.29) ** 2) +
              ")"
            }
          >
            <path
              fill={["#155339", "#82ae5a", "#278058", "#164d36"][i % 4]}
              d="M0 0Q-74 -60 5 -157Q74 -33 0 0"
            />
            <path
              d="M0 0L5 -135M2 -55L-19 -91M2 -69L23 -99"
              stroke="#fffbda"
              opacity=".5"
              fill="none"
            />
          </g>
        ))}
      </svg>
    );
  return null;
}
export function Front({
  page,
  art,
  thumbnail,
  eager,
  target,
  scene,
}: {
  page: Template;
  art: string;
  thumbnail: boolean;
  eager: boolean;
  target: string;
  scene?: React.ReactNode;
}) {
  const kind = artDirection(page),
    Heading = thumbnail ? "span" : "h1";
  const meta = page.category?.[0] ?? page.edition;
  const alt =
    kind === "press"
      ? "Chuyên mục"
      : kind === "trail"
        ? "Điểm đến"
        : kind === "cinema"
          ? "Lịch chiếu"
          : kind === "switchboard"
            ? "Tổng quan"
            : (page.category?.[0] ?? page.edition);
  const compact =
    kind === "switchboard" ||
    ["nhat-bao", "tap-hoa", "duong-sat"].includes(page.id) ||
    (kind === "cinema" && page.id === "rap");
  return (
    <div
      className="vb-front"
      data-style={kind}
      data-scene={page.id}
      data-mini={thumbnail}
      data-compact={compact}
    >
      <Backdrop kind={kind} />
      {thumbnail && (
        <span className="mast-mini">
          <b>{page.name}</b>
          <span>
            {alt}　　{page.action}　　☰
          </span>
        </span>
      )}
      <div className="opening">
        <small>{kind === "press" ? page.edition : meta}</small>
        <Heading>{page.title}</Heading>
        {!thumbnail && <p>{page.intro}</p>}
        {!!target &&
          (thumbnail ? (
            <em>{page.action} ↗</em>
          ) : (
            <a
              href={"#" + target}
              onClick={(event) => {
                if (scene && target === page.id + "-scene") {
                  const slider = event.currentTarget
                    .closest(".vb-front")
                    ?.querySelector<HTMLInputElement>("input[type=range]");
                  if (slider) {
                    event.preventDefault();
                    slider.focus();
                    slider.scrollIntoView({ block: "center" });
                  }
                }
              }}
            >
              {page.action} <span>↗</span>
            </a>
          ))}
      </div>
      <div className="object">
        {scene ?? (
          <img
            loading={thumbnail && !eager ? "lazy" : "eager"}
            width="540"
            height="540"
            src={art}
            alt=""
          />
        )}
      </div>
      {kind === "draft" && (
        <span className="measure" aria-hidden="true">
          +　{alt}　 /　{page.edition}　+
        </span>
      )}
    </div>
  );
}
export function palette(page: Template) {
  const kind = artDirection(page);
  const [paper, ink, accent] =
    kind === "free"
      ? page.palette
      : (tones[page.id] ?? tones[kind] ?? page.palette);
  return {
    "--paper": paper,
    "--ink": ink,
    "--accent": accent,
  } as React.CSSProperties;
}

export function Cover({
  value,
  pick,
  page,
  art,
  scene,
  thumbnail = false,
  eager = false,
}: {
  page: Template;
  art: string;
  scene?: React.ReactNode;
  value?: string;
  pick?: (title: string) => void;
  thumbnail?: boolean;
  eager?: boolean;
}) {
  const target =
    page.actionTarget && page.sections.includes(page.actionTarget)
      ? page.actionTarget
      : page.sections[0];
  if (artDirection(page) !== "free" && openings[page.id])
    return (
      <Exhibit {...{ page, art, thumbnail, target, scene, value, pick }} />
    );
  if (!["original", "free"].includes(artDirection(page)))
    return <Front {...{ page, art, thumbnail, eager, target, scene }} />;
  const Heading = thumbnail ? "span" : "h1";
  return (
    <div className="cover" data-layout={page.layout} data-scene={page.id}>
      {(!thumbnail || ["signal", "may", "dang", "relay"].includes(page.id)) && (
        <Effects id={page.id} small={thumbnail} />
      )}
      <div className="cover-copy">
        <small>{page.edition}</small>
        <Heading className="cover-title">{page.title}</Heading>
        {!thumbnail && <p>{page.intro}</p>}
        {!!page.sections.length &&
          (thumbnail ? (
            <b>{page.action} ↘</b>
          ) : (
            <a href={"#" + target}>{page.action} ↘</a>
          ))}
      </div>
      {page.id === "nep" && (
        <div className="fashion-type" aria-hidden="true">
          NẾP
        </div>
      )}
      {page.id === "signal" && (
        <div className="bars" aria-hidden="true">
          {Array.from({ length: 44 }, (_, i) => (
            <i
              key={i}
              style={{
                animationDelay: -i * 0.13 + "s",
                height: 22 + Math.sin(i * 4) * 15 + "%",
              }}
            />
          ))}
        </div>
      )}
      {page.id === "khung" && (
        <div className="focus-frame" aria-hidden="true" />
      )}
      <img
        src={art}
        alt=""
        width="540"
        height="540"
        loading={thumbnail && !eager ? "lazy" : "eager"}
      />
    </div>
  );
}

export function Page({
  page,
  sections,
  art,
  labels,
  editor,
}: {
  editor?: {
    tile: (id: string, cell: number) => React.ReactNode;
    empty: (cell: number) => React.ReactNode;
  };
  page: Template;
  sections: Renderers;
  art: string;
  labels: Record<string, string>;
}) {
  const sampleRoot = React.useRef<HTMLElement>(null);
  useWording(sampleRoot, page.wording?.text);
  React.useEffect(() => {
    const root = sampleRoot.current;
    if (!root || !window.IntersectionObserver) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries)
          entry.target.toggleAttribute("data-sleep", !entry.isIntersecting);
      },
      { rootMargin: "60px 0px" },
    );
    const sections = root.querySelectorAll(".sample-section");
    sections.forEach((section) => observer.observe(section));
    return () => {
      observer.disconnect();
      sections.forEach((section) => section.removeAttribute("data-sleep"));
    };
  }, [page.sections]);
  const tiles = layout(page.sections, page.cells, page.wide);
  const chapter =
    !editor && !page.cells && page.chapter?.order === page.sections.join(",")
      ? page.chapter
      : undefined;
  const [menuOpen, setMenuOpen] = useState(false);
  const trigger = React.useRef<HTMLButtonElement>(null);
  React.useEffect(() => {
    const id = location.hash.slice(1);
    if (id && page.sections.includes(id)) {
      const frame = requestAnimationFrame(() =>
        document.getElementById(id)?.scrollIntoView(),
      );
      return () => cancelAnimationFrame(frame);
    }
  }, []);
  const [choice, setChoice] = useState(page.id === "dia" ? "Đèn khuya" : "");
  const [place, setPlace] = useState("Đà Lạt");
  const [receipt, setReceipt] = useState("");
  const [order, restart] = useState(0);
  const [film, setFilm] = useState("");
  const [time, setTime] = useState("");
  const [seats, setSeats] = useState<{ numbers: string[]; total: number }>({
    numbers: [],
    total: 0,
  });
  const [extras, setExtras] = useState(0);
  const showTicket =
    !editor &&
    ["cinema-bill", "cinema-times", "cinema-hall"].every((id) =>
      page.sections.includes(id),
    );
  const [values, setValues] = React.useState<Record<string, string>>({});
  const [pixels, setPixels] = React.useState<number[]>();
  const [score, setScore] = React.useState<number[]>();
  const [bag, setBag] = useState<Grocery[]>([]);
  const [stall, setStall] = useState<Grocery>();
  const [article, pickArticle] = useState(0);
  const stories =
    page.id === "nhat-bao"
      ? [
          {
            title: "Phố sách mở cửa tới khuya",
            body: "Phố sách kéo dài giờ mở cửa đến 22 giờ trong ba tối cuối tuần. Từ 18 giờ, hàng hiên phía đông trở thành góc đổi sách. Mỗi người có thể mang một cuốn đã đọc, viết vài lời cho độc giả tiếp theo rồi chọn một cuốn khác mang về.",
          },
          {
            title: "Đi bảo tàng sau hoàng hôn",
            body: "Đèn trong gian chính dịu xuống khi nhóm khách cuối ngày bước qua cửa. Trên mặt trống, ánh sáng chiếu ngang làm hiện rõ những cánh chim khắc chìm. Mỗi lượt tham quan kéo dài 40 phút, bắt đầu từ sân trong.",
          },
          {
            title: "Chuyến tàu chậm ven biển",
            body: "Đoàn tàu dừng ở ba ga nhỏ dọc bờ biển. Thay vì dành cả ngày để đi một mạch, nhóm bạn trẻ xuống ga thứ hai và men theo đường làng ra bến cá. Đến chiều họ trở lại, đón chuyến cuối khi mặt trời đã nằm sau dãy núi.",
          },
        ]
      : undefined;
  const props = {
    studio: {
      bag,
      setBag,
      stall,
      setStall,
      articles: stories,
      article: stories ? article : undefined,
      read: stories
        ? (n: number) => {
            pickArticle(n);
            const reader =
              sampleRoot.current?.querySelector<HTMLElement>("#reader-font");
            if (reader && !reader.contains(document.activeElement))
              reader.focus();
          }
        : undefined,
      values,
      temperature: chapter && page.id === "troi" ? degrees(values) : undefined,
      change: (key: string, value: string) =>
        setValues((prev) => ({ ...prev, [key]: value })),
      score,
      setScore,
      pixels,
      setPixels,
    },
    booking: showTicket
      ? {
          title: film,
          session: film + time,
          film: setFilm,
          time: setTime,
          seats: setSeats,
          extras: setExtras,
        }
      : undefined,
    page,
    choice,
    setChoice,
    place: page.sections.includes("terrain-postcards") ? place : "",
    setPlace,
  };
  const sceneId =
    !editor && !page.cells && page.artwork && artDirection(page) !== "free"
      ? page.sections.find((id) => id === page.id + "-scene")
      : undefined;
  const Scene = sceneId ? sections[sceneId] : null;
  React.useEffect(() => {
    setReceipt("");
  }, [film, time, seats, extras]);
  const ticket = [
    page.name + " · Vé minh họa",
    film,
    time,
    "Ghế " + seats.numbers.join(", "),
    "Vé " + seats.total.toLocaleString("vi-VN") + " ₫",
    ...(page.sections.includes("snack-box")
      ? ["Bắp nước " + extras.toLocaleString("vi-VN") + " ₫"]
      : []),
    "Tổng " +
      (
        seats.total + (page.sections.includes("snack-box") ? extras : 0)
      ).toLocaleString("vi-VN") +
      " ₫",
    "Không có giá trị thanh toán hoặc vào rạp.",
  ].join("\n");
  return (
    <main
      ref={sampleRoot}
      className="sample"
      id="top"
      data-design={page.id}
      data-kind={artDirection(page)}
      data-flow={
        editor || page.cells ? "custom" : showTicket ? "booking" : "native"
      }
      style={palette(page)}
      lang="vi"
    >
      <header
        className="sample-top"
        data-open={menuOpen}
        onKeyDown={(e) => {
          if (menuOpen && e.key === "Escape") {
            e.preventDefault();
            setMenuOpen(false);
            trigger.current?.focus();
          }
        }}
        onBlur={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget)) setMenuOpen(false);
        }}
      >
        <strong>
          <a href="#top">{page.name}</a>
        </strong>
        <Finder ids={page.sections} labels={labels} />
        {page.sections.length > 0 && (
          <button
            ref={trigger}
            className="sample-menu"
            type="button"
            aria-expanded={menuOpen}
            aria-controls="sample-nav"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? "Đóng" : "Menu"}
            <svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true">
              <path
                d={menuOpen ? "M4 4L16 16M16 4L4 16" : "M2 6H18M2 14H18"}
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
              />
            </svg>
          </button>
        )}
        <nav
          id="sample-nav"
          aria-label="Trong trang"
          onClick={() => setMenuOpen(false)}
        >
          {page.sections.map((id) => (
            <a key={id} href={"#" + id}>
              {labels[id]}
            </a>
          ))}
          {showTicket && <a href="#ticket">Vé của tôi</a>}
        </nav>
      </header>
      <Cover
        value={
          page.id === "lab-tren-may"
            ? values.stop
            : page.id === "lab-vi-so"
              ? [values.split ?? "465,3", values.locks ?? "100"].join(",")
              : page.id === "lab-phao"
                ? values.phao
                : page.id === "nhat-bao"
                  ? String(article)
                  : page.id === "lab-buom"
                    ? values.butterfly
                    : page.id === "dia"
                      ? choice
                      : page.id === "rap"
                        ? film
                        : undefined
        }
        pick={
          page.id === "lab-tren-may"
            ? (v) => props.studio.change("stop", v)
            : page.id === "nhat-bao"
              ? (num) => pickArticle(Number(num))
              : page.id === "lab-buom"
                ? (id) => setValues((prev) => ({ ...prev, butterfly: id }))
                : page.id === "dia"
                  ? setChoice
                  : page.id === "rap"
                    ? setFilm
                    : undefined
        }
        page={page}
        art={art}
        scene={
          Scene && sceneId ? (
            <div
              className="sample-section"
              tabIndex={-1}
              aria-label={labels[sceneId]}
              id={sceneId}
            >
              <ThemeFrame theme={page.theme}>
                <Scene {...props} />
              </ThemeFrame>
            </div>
          ) : undefined
        }
      />
      <ThemeFrame theme={page.theme}>
        <div
          className={chapter ? "vb-chapters" : "page-cells"}
          data-story={
            chapter
              ? page.artwork
                ? "workshop"
                : page.sections.length === 4
                  ? "series"
                  : "classic"
              : undefined
          }
          data-arranging={!!editor}
          data-grid={!!page.cells || !!page.artwork}
        >
          <Interior
            page={page}
            chapter={chapter}
            kind={artDirection(page)}
            labels={labels}
            state={values}
            film={film}
            change={props.studio.change}
          >
            {page.sections.map((id, i) => {
              if (id === sceneId) return null;
              const Section = sections[id];
              return (
                <div
                  className="sample-section"
                  key={id + order}
                  id={id}
                  aria-label={labels[id]}
                  role="region"
                  tabIndex={-1}
                  data-slot={tiles[i].at}
                  data-size={tiles[i].size}
                  style={
                    {
                      order: tiles[i].at,
                      "--cell-row": (tiles[i].at >> 1) + 1,
                      "--cell-column":
                        (tiles[i].at % 2) + 1 + " / span " + tiles[i].size,
                    } as React.CSSProperties
                  }
                >
                  {editor?.tile(id, tiles[i].at)}
                  {editor && (
                    <div className="section-label">
                      <span>
                        <b>{String(i + 1).padStart(2, "0")}</b>
                        {labels[id]}
                      </span>
                      <a href="#top" aria-label="Lên đầu trang">
                        ↑
                      </a>
                    </div>
                  )}
                  {editor ? (
                    <div className="edit-content" inert>
                      <Section {...props} />
                    </div>
                  ) : (
                    <>
                      <Section {...props} />
                      {showTicket && id.startsWith("cinema-") && (
                        <a
                          className="step-link"
                          href={
                            "#" +
                            (id === "cinema-bill"
                              ? "cinema-times"
                              : id === "cinema-times"
                                ? "cinema-hall"
                                : "ticket")
                          }
                        >
                          {id === "cinema-bill"
                            ? "Chọn rạp và giờ"
                            : id === "cinema-times"
                              ? "Xem sơ đồ ghế"
                              : "Xem vé"}{" "}
                          →
                        </a>
                      )}
                    </>
                  )}
                </div>
              );
            })}
          </Interior>
          {editor &&
            gaps(tiles).map((cell: number) => (
              <div
                className="empty-slot"
                key={cell}
                data-slot={cell}
                style={{
                  order: cell,
                  gridRow: (cell >> 1) + 1,
                  gridColumn: (cell % 2) + 1,
                }}
              >
                {editor.empty(cell)}
              </div>
            ))}
        </div>
      </ThemeFrame>
      {showTicket && film && time && (
        <aside id="ticket" className="cinema-ticket" aria-live="polite">
          <div>
            <small>Vé mẫu · {page.name}</small>
            <strong>
              {film} · {time}
            </strong>
          </div>
          <div>
            <small>Ghế</small>
            <strong>{seats.numbers.join(", ") || "Chọn ghế"}</strong>
          </div>
          <div>
            <small>
              {page.sections.includes("snack-box")
                ? "Tổng vé + bắp nước"
                : "Tổng vé"}
            </small>
            <strong>
              {(
                seats.total + (page.sections.includes("snack-box") ? extras : 0)
              ).toLocaleString("vi-VN")}{" "}
              ₫
            </strong>
          </div>
          {receipt === ticket ? (
            <div>
              <strong>Đã tạo vé mẫu</strong>
              <a
                download="ve-mau.txt"
                href={
                  "data:text/plain;charset=utf-8," + encodeURIComponent(ticket)
                }
              >
                Lưu vé ↓
              </a>
              <button
                onClick={() => {
                  setReceipt("");
                  restart((n) => n + 1);
                  sampleRoot.current?.querySelector("input")?.focus();
                }}
              >
                Đặt lại
              </button>
            </div>
          ) : seats.numbers.length ? (
            <button onClick={() => setReceipt(ticket)}>Xác nhận vé mẫu</button>
          ) : (
            <a href="#cinema-hall">Chọn ghế →</a>
          )}
        </aside>
      )}
      <footer className="edition-foot">
        <strong>{page.name}</strong>
        <nav aria-label="Liên kết cuối trang">
          {page.sections.map((id) => (
            <a href={"#" + id} key={id}>
              {labels[id]}
            </a>
          ))}
        </nav>
        <span>{page.category?.[0]} · Dữ liệu minh họa</span>
        <a href="#top">Về đầu trang ↑</a>
      </footer>
    </main>
  );
}
