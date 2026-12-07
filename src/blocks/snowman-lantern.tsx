import React, { useId, useState } from "react";
import type { CSSProperties } from "react";
import { useMotionEnabled } from "./theme-frame";

const translations = {
  vi: {
    headline: "Đêm tuyết rơi",
    description: "Bật đèn lồng để sưởi ấm góc rừng của người tuyết.",
    lantern: "Đèn lồng",
  },
  en: {
    headline: "A snowy night",
    description: "Light the lantern to warm the snowman’s corner of the woods.",
    lantern: "Lantern",
  },
};

const firs = [
  [34, 483, 1.46, "#112d4b"],
  [116, 501, 1.18, "#1b4263"],
  [75, 516, .68, "#3f6180"],
  [174, 537, .90, "#284c6d"],
  [239, 526, .74, "#3b6483"],
  [303, 548, .72, "#426a89"],
  [582, 535, .74, "#426782"],
  [641, 532, .97, "#284b6b"],
  [757, 480, 1.76, "#152f4c"],
  [699, 520, 1.16, "#315b7a"],
  [807, 503, 1.63, "#1f3a58"],
  [783, 543, .84, "#4f6e8a"],
] as const;

const snowflakes = Array.from({ length: 32 }, (_, index) => {
  const near = index % 4 === 0;
  const size = near ? 3 + (index % 3) : 1 + (index % 3) * .5;
  return {
    "--flake-x": ((index * 137 + 33) % 503) / 5.03 + "%",
    "--flake-y": ((index * 83 + 51) % 269) / 2.69 + "%",
    "--flake-size": size + "px",
    "--flake-delay": -(index * 1.7 % 16) + "s",
    "--flake-duration": (near ? 10 : 14) + (index % 7) + "s",
    "--flake-drift": 2 + (index % 5) * .8 + "vw",
    "--flake-opacity": near ? .54 : .36 + (index % 5) * .11,
  } as CSSProperties;
});

function WinterIllustration() {
  const id = useId();
  const key = (name: string) => id + "-" + name;
  const paint = (name: string) => "url(#" + key(name) + ")";

  return (
    <svg className="vb-snowman-art" viewBox="0 0 840 800" aria-hidden="true">
      <defs>
        <radialGradient id={key("moon-glow")}>
          <stop stopColor="#ccedfc" stopOpacity=".24" />
          <stop offset="1" stopColor="#96c6eb" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={key("moon")} cx=".32" cy=".26" r=".84">
          <stop stopColor="#f5fbfa" />
          <stop offset=".74" stopColor="#c8dfeb" />
          <stop offset="1" stopColor="#799fbf" />
        </radialGradient>
        <linearGradient id={key("ground")} x2=".13" y2="1">
          <stop stopColor="#7297b4" />
          <stop offset=".37" stopColor="#486c8c" />
          <stop offset="1" stopColor="#18344f" />
        </linearGradient>
        <linearGradient id={key("bank")} x1="0" x2="1" y2=".45">
          <stop stopColor="#a7bfcd" />
          <stop offset=".43" stopColor="#89a9bf" />
          <stop offset="1" stopColor="#537694" />
        </linearGradient>
        <linearGradient id={key("ridge")} x1="0" x2=".1" y2="1">
          <stop stopColor="#2f5377" />
          <stop offset="1" stopColor="#456c88" />
        </linearGradient>
        <radialGradient id={key("body")} cx=".34" cy=".2" r=".87">
          <stop stopColor="#fffbf0" />
          <stop offset=".42" stopColor="#e0edf0" />
          <stop offset=".73" stopColor="#a5c2d9" />
          <stop offset=".93" stopColor="#6285aa" />
          <stop offset="1" stopColor="#b7d5e4" />
        </radialGradient>
        <radialGradient id={key("head")} cx=".37" cy=".24" r=".83">
          <stop stopColor="#fffdf4" />
          <stop offset=".49" stopColor="#eff4ef" />
          <stop offset=".82" stopColor="#aac7d7" />
          <stop offset="1" stopColor="#698da9" />
        </radialGradient>
        <linearGradient id={key("scarf")} x1="0" y1="0" x2=".8" y2="1">
          <stop stopColor="#ffb481" />
          <stop offset=".26" stopColor="#de7857" />
          <stop offset=".72" stopColor="#a63c38" />
          <stop offset="1" stopColor="#621e35" />
        </linearGradient>
        <linearGradient id={key("hat")} x1="0" y1=".42" x2="1" y2=".66">
          <stop stopColor="#30445a" />
          <stop offset=".37" stopColor="#1f3045" />
          <stop offset="1" stopColor="#0e1b30" />
        </linearGradient>
        <linearGradient id={key("carrot")} x1=".1" y1="0" x2="1" y2=".75">
          <stop stopColor="#fdb56e" />
          <stop offset=".64" stopColor="#e87341" />
          <stop offset="1" stopColor="#9c452e" />
        </linearGradient>
        <linearGradient id={key("iron")}>
          <stop stopColor="#182536" />
          <stop offset=".43" stopColor="#5e5b5b" />
          <stop offset=".68" stopColor="#2c3442" />
          <stop offset="1" stopColor="#162134" />
        </linearGradient>
        <linearGradient id={key("glass")} x2=".9" y2="1">
          <stop stopColor="#fff6cd" />
          <stop offset=".53" stopColor="#ffda86" />
          <stop offset="1" stopColor="#d78342" />
        </linearGradient>
        <radialGradient id={key("glow")}>
          <stop stopColor="#ffd08b" stopOpacity=".34" />
          <stop offset=".35" stopColor="#f3a458" stopOpacity=".22" />
          <stop offset="1" stopColor="#f4a45f" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={key("light-on-snow")}>
          <stop stopColor="#ffd198" stopOpacity=".53" />
          <stop offset="1" stopColor="#ffc078" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={key("shadow")}>
          <stop stopColor="#10263f" stopOpacity=".67" />
          <stop offset="1" stopColor="#17334d" stopOpacity="0" />
        </radialGradient>
        <g id={key("fir")}>
          <path d="M-5-2H5L2-161H-2Z" fill="#263f57" />
          <path d="M0-196c5 22 15 43 31 58l-13-1c8 14 16 24 30 34l-18-2c11 19 24 29 41 41l-28-2c9 13 24 24 41 31-22 6-49 5-65-4l-19 3-19-3c-18 9-45 10-65 4 19-10 34-21 41-31l-27 2c18-13 31-27 41-41l-19 2c12-8 23-21 30-34l-13 1C-14-154-4-176 0-196Z" fill="currentColor" />
          <path d="M0-160c8 15 17 24 31 28l-15-3M0-124c12 15 27 21 42 25l-15-2M0-82c16 14 33 22 49 23l-12-2M0-50c20 13 44 16 62 13" fill="none" stroke="#dbe9eb" strokeWidth="3" strokeLinecap="round" opacity=".25" />
        </g>
      </defs>

      <circle cx="529" cy="145" r="156" fill={paint("moon-glow")} />
      <circle cx="529" cy="145" r="26" fill={paint("moon")} />
      <path d="M514 134c5-5 10-3 14-6m8 25c3-1 8-2 10-7" fill="none" stroke="#7f9cba" strokeWidth="2" opacity=".38" />
      <path d="M0 496 109 422 191 451 259 367 313 403 352 374 423 465 502 410 550 442 637 355 712 426 772 385 840 432V606H0Z" fill={paint("ridge")} opacity=".59" />
      <path d="m622 379 15-24 75 71-37-24-21-8-11-15-29 12ZM246 385l13-18 52 34-26-9-21-4-14 8Z" fill="#81a4bb" opacity=".41" />
      <path d="M0 529c87-36 157-39 236-17 87 24 163 27 252 3 124-35 260-32 352 1v203H0Z" fill="#668da8" opacity=".47" />

      <g>
        {firs.map(([x, y, scale, tint]) => (
          <use href={"#" + key("fir")} key={x} transform={"translate(" + x + " " + y + ") scale(" + scale + ")"} color={tint} />
        ))}
      </g>

      <path d="M0 557c109-28 207-26 307-6 77 16 141 13 194-1 123-32 220-35 339-1v229H0Z" fill={paint("ground")} />
      <path d="M0 566c116-35 222-14 317 6 97 20 165 1 237-14 117-23 210-22 286 1" fill="none" stroke="#a8c3d5" strokeWidth="2" opacity=".43" />
      <path d="M0 626c131-53 264-40 383-16 143 28 286-52 457-28l-1 30c-146-14-276 32-405 41-147 12-277-43-434 5Z" fill={paint("bank")} opacity=".72" />

      <g transform="translate(177 485)">
        <ellipse cx="11" cy="48" rx="67" ry="15" fill="#274765" opacity=".38" />
        <path d="M-43 3-7-17 45 4 45 45-43 44Z" fill="#2a455f" />
        <path d="M-43 3-7-17 0 44-43 44Z" fill="#436078" />
        <path d="M21-20h13v19H21Z" fill="#30495f" />
        <path d="m-56 10 44-43L56 3 50 12-12-23-47 13Z" fill="#adbac8" />
        <path d="M-14 17H1v15h-15Zm32 2h15v13H18Z" fill="#dbaf80" />
        <path d="M-7 17v15m32-13v13" stroke="#775e54" strokeWidth="1.4" />
      </g>

      <path d="M0 711c141-75 248-38 357-26 139 17 316-45 483-33v148H0Z" fill="#274661" />
      <path d="M0 711c113-52 235-40 352-22 133 20 302-36 488-38" fill="none" stroke="#90b0c5" strokeWidth="2" opacity=".54" />
      <ellipse cx="461" cy="660" rx="206" ry="36" fill={paint("shadow")} />
      <ellipse cx="663" cy="639" rx="113" ry="31" fill={paint("light-on-snow")} className="vb-snowman-lantern-light" />

      <g fill="none" strokeLinecap="round">
        <path d="M353 463c-37-4-59-21-71-48m9 16-22-9m19 7 2-25" stroke="#223345" strokeWidth="10" />
        <path d="M353 460c-35-4-55-19-67-45m6 12-18-6m16 3 2-19" stroke="#a2897d" strokeWidth="3" opacity=".73" />
        <path d="M499 462c40-4 65-26 77-55m-7 16 22-12m-21 9-2-22" stroke="#233347" strokeWidth="9" />
        <path d="M503 459c34-5 59-24 70-51m-3 13 17-9m-15 5-3-17" stroke="#ac8c77" strokeWidth="2.5" opacity=".71" />
      </g>

      <path d="M434 503c63-1 112 31 116 80 5 51-41 76-109 78-70 2-120-19-119-65 1-50 44-92 112-93Z" fill={paint("body")} stroke="#93b4ca" strokeWidth="1.6" />
      <path d="M318 466c4-56 53-97 104-94 59 4 104 45 102 97-2 51-45 75-105 75-66 1-106-33-101-78Z" fill={paint("body")} stroke="#b0c8d7" strokeWidth="1.6" />
      <path d="M351 538c24 13 56 19 88 16 23-1 45-5 59-13-17 16-42 22-67 23-31 1-62-5-80-26Z" fill="#6081a2" opacity=".31" />
      <path d="M344 328c3-46 37-80 87-80 50 1 91 36 93 80 2 49-27 81-85 82-53 0-98-31-95-82Z" fill={paint("head")} stroke="#d6e8ed" strokeWidth="1.55" />
      <path d="M350 339c4-23 17-43 30-50m62-21c22 3 45 19 57 41" fill="none" stroke="#fff8ea" strokeWidth="3" strokeLinecap="round" opacity=".65" />

      <g transform="rotate(-10 430 266)">
        <path d="M362 274 364 201c4-9 22-15 51-15 31 0 55 6 57 15l11 71Z" fill={paint("hat")} stroke="#445a6f" strokeWidth="1.9" />
        <ellipse cx="418" cy="201" rx="54" ry="14" fill="#344b63" />
        <path d="M365 199c23-9 70-11 99 1" fill="none" stroke="#7f9bb0" strokeWidth="2" opacity=".77" />
        <path d="M362 249c28 12 84 11 116-3l3 24-119 9Z" fill="#b85d4b" />
        <path d="M363 253c25 9 83 9 114-2" fill="none" stroke="#e89270" strokeWidth="2" />
        <ellipse cx="423" cy="272" rx="93" ry="14" fill="#28374a" stroke="#43607a" strokeWidth="1.5" />
        <path d="M335 271c23-5 55-6 86-5" fill="none" stroke="#d2e4ec" strokeWidth="4" strokeLinecap="round" opacity=".77" />
        <path d="M456 256c5-13 18-20 31-18-3 12-13 22-27 24-3 2-5-2-4-6Z" fill="#557b66" />
        <path d="m457 259 23-17" stroke="#bed0a1" strokeWidth="1.3" />
        <circle cx="456" cy="259" r="4" fill="#ef9569" /><circle cx="463" cy="261" r="3.2" fill="#da634f" />
      </g>

      <path d="M348 375c10 24 64 36 114 21 18-5 33-18 39-27l13 13c12 20-26 41-62 46-52 9-102-5-112-23-5-9-3-24 8-30Z" fill={paint("scarf")} />
      <path d="M350 383c24 31 115 29 153 0M344 397c28 27 105 30 160 0" fill="none" stroke="#eb986f" strokeWidth="3" opacity=".62" />
      <path d="M476 410c16 10 23 25 28 42 4 16 20 39 33 50l-34 16c-19-23-24-41-29-61-3-15-7-26-17-33Z" fill={paint("scarf")} stroke="#9e4f48" strokeWidth="1" />
      <path d="M471 423c11 17 11 56 35 79m-17-80c12 20 18 55 42 76m-26 11 29-12" fill="none" stroke="#fbab84" strokeWidth="3" opacity=".73" />
      <path d="m506 512 3 10m4-13 4 10m4-14 4 11m4-14 4 9m2-12 6 9" fill="none" stroke="#bd594d" strokeWidth="3" strokeLinecap="round" />

      <ellipse cx="415" cy="320" rx="8.6" ry="9.5" fill="#273748" />
      <ellipse cx="468" cy="317" rx="8" ry="9" fill="#25364b" />
      <circle cx="413" cy="317" r="2.4" fill="#f5eddc" /><circle cx="466" cy="314" r="2.2" fill="#fcf3db" />
      <path d="M442 336c7-5 11-5 15-4l49 10c3 1 3 4 0 5l-52 9c-7 1-14-1-16-8-1-5 0-9 4-12Z" fill={paint("carrot")} stroke="#b9654a" strokeWidth="1.25" />
      <path d="m464 336-3 6m12-4-2 5m10-3-1 4" stroke="#c1684f" strokeWidth="2" strokeLinecap="round" />
      <path d="M417 361c9 10 23 13 36 6" fill="none" stroke="#344755" strokeWidth="3" strokeLinecap="round" strokeDasharray="2 6" />
      <ellipse cx="397" cy="344" rx="11" ry="4.9" fill="#d58a88" opacity=".32" />
      <ellipse cx="481" cy="341" rx="8" ry="3.9" fill="#d58a88" opacity=".3" />
      <g fill="#304659" stroke="#70858d" strokeWidth="1.6">
        <circle cx="438" cy="456" r="7.3" /><circle cx="445" cy="495" r="6.8" />
        <circle cx="456" cy="563" r="7.6" /><circle cx="459" cy="605" r="8.5" />
      </g>
      <g fill="#dfe7e2" opacity=".55">
        <circle cx="436" cy="454" r="2" /><circle cx="443" cy="493" r="1.6" />
        <circle cx="454" cy="561" r="1.6" /><circle cx="457" cy="603" r="1.9" />
      </g>

      <g transform="translate(651 361)">
        <ellipse cx="35" cy="1" rx="156" ry="183" fill={paint("glow")} className="vb-snowman-lantern-light" />
        <path d="M-17 274h36v8h-36Zm10-8h16v8H-7Z" fill="#233b51" />
        <rect x="-5" y="9" width="10" height="260" rx="4" fill={paint("iron")} />
        <path d="M0 30V-30c0-12 11-19 23-16 10 2 15 9 15 19" fill="none" stroke="#1a293a" strokeWidth="8" strokeLinecap="round" />
        <path d="M-2 24V-28c0-9 5-16 12-19" fill="none" stroke="#77909b" strokeWidth="2" strokeLinecap="round" />
        <path d="M37-30v14" stroke="#263343" strokeWidth="4" />
        <path d="m14 0 9 43h28l8-43Z" fill="#374251" stroke="#1c2937" strokeWidth="3" />
        <path d="m17 2 9 36h22l8-36Z" fill={paint("glass")} className="vb-snowman-lantern-light" />
        <path d="M38 34c-10-6-5-15 0-19 0 6 8 8 6 14-1 3-3 4-6 5Z" fill="#fff9d2" className="vb-snowman-lantern-light vb-snowman-flame" />
        <path d="m28 1 4 39m14-39-4 39" fill="none" stroke="#523d40" strokeWidth="2" />
        <path d="M10 4 37-14 63 4ZM21 39h32v7H21Z" fill="#253243" stroke="#172738" strokeWidth="2" strokeLinejoin="round" />
        <path d="M13 2 37-13 46-6" fill="none" stroke="#d6e1df" strokeWidth="3" strokeLinecap="round" />
        <path d="M-9 53h18m-15 12h12m-15 165h18m-16 10h14" fill="none" stroke="#4f6372" strokeWidth="3" strokeLinecap="round" />
      </g>

      <path d="M0 738c109-44 221-38 320-15 61 14 102 9 154 6-82 34-155 12-227 5-107-9-185 6-247 29Z" fill="#adc9d6" opacity=".28" />
      <path d="M713 720c50-13 86-11 127-7m-79 12c24-4 45-5 68-4M261 669c19-5 34-5 50-3m-89 14c24-7 39-4 57-3" fill="none" stroke="#a2bbcc" strokeWidth="2" strokeLinecap="round" opacity=".53" />
    </svg>
  );
}

export interface SnowmanLanternProps {
  locale?: "vi" | "en";
  preview?: boolean;
}

export function SnowmanLantern({ locale = "vi", preview = false }: SnowmanLanternProps) {
  const copy = translations[locale];
  const motion = useMotionEnabled() && !preview;
  const [lanternOn, setLanternOn] = useState(true);

  return (
    <section
      className="vb-root vb-snowman"
      lang={locale}
      data-preview={preview}
      data-lantern={lanternOn ? "on" : "off"}
      data-snow-motion={motion ? "on" : "off"}
    >
      <WinterIllustration />
      <div className="vb-snowman-snow" aria-hidden="true">
        {snowflakes.map((style, index) => (
          <i style={style} key={index} />
        ))}
      </div>
      <div className="vb-snowman-copy">
        <h2>{copy.headline}</h2>
        {!preview && (
          <>
            <p>{copy.description}</p>
            <button type="button" aria-pressed={lanternOn} onClick={() => setLanternOn((on) => !on)}>
              <svg width="17" height="19" viewBox="0 0 17 19" fill="none" stroke="currentColor" strokeWidth="1.45" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M6.5 4a2 2 0 1 1 4 0m-2 1-5 3 2 7h6l2-7-5-3ZM4 16h9M6 9l1 5m4-5-1 5" />
              </svg>
              {copy.lantern}
            </button>
          </>
        )}
      </div>
    </section>
  );
}
