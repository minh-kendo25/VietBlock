// A self-contained stylesheet per SVG, also used in the downloaded page.
// Keep transforms on nested artwork intact. Use individual scale/rotate/translate
// properties on groups that already have a transform attribute.
function cue(selector, name, seconds, keys, options = {}) {
  const {
    time = "ease-in-out",
    origin = "center",
    extra = "",
    box = "fill-box",
  } = options;
  return `@keyframes ${name}{${keys}}
 ${selector}{transform-box:${box};transform-origin:${origin};animation-name:${name};animation-duration:${seconds}s;animation-timing-function:${time};animation-iteration-count:infinite;${extra}}\n`;
}
const stagger = (selector, count, interval, start = 1, child = "") =>
  Array.from(
    { length: count },
    (_, i) =>
      `${selector}:nth-of-type(${start + i})${child}{animation-delay:-${((count - i) * interval).toFixed(3)}s}`,
  ).join("\n");
const trace = (selector, name, length, duration, opts = {}) =>
  cue(
    selector,
    name,
    duration,
    `0%,6%{stroke-dashoffset:${length}}52%,85%{stroke-dashoffset:0}100%{stroke-dashoffset:-${length}}`,
    { extra: `stroke-dasharray:${length} ${length}`, ...opts },
  );
const linear = { time: "linear" };
// SVG user coordinates use the drawing centre (0,0) even with a negative viewBox.
const center = { origin: "0 0", box: "view-box" };
const surf =
  cue(
    "svg>path:nth-last-child(-n+7)",
    "whitecap",
    4.1,
    "0%,100%{translate:-8px 1px}25%{translate:0 -6px}50%{translate:8px 0}75%{translate:0 5px}",
    linear,
  ) + stagger("svg>path", 7, 0.39);
const scenes = {
  in:
    cue(
      ".overprint ellipse",
      "press",
      4,
      "0%,100%{scale:1}45%{scale:.18 .85;stroke:#da4439}",
    ) + stagger(".overprint>g", 15, 0.11, 1, " ellipse"),
  khoi:
    cue("svg>path", "sea", 6, "0%,100%{translate:0}45%{translate:0 -10px}") +
    stagger("svg>path", 14, 0.27) +
    cue(".sail path:nth-child(3)", "wind", 5, "50%{scale:.84 1}", {
      origin: "left",
    }) +
    cue("svg>g:not(.sail) path", "wings", 1.4, "50%{scale:1 -.56}", {
      origin: "bottom",
    }),
  phin:
    cue(
      ".cream path",
      "latte",
      7,
      "0%,100%{scale:1}34%{scale:.32 .65}74%{scale:1.11 .99}",
      { origin: "bottom" },
    ) + stagger(".cream>g", 12, 0.2, 1, " path"),
  chay:
    cue(".lap", "track", 3, "to{stroke-dashoffset:-1496}", linear) +
    cue(
      "svg>g path",
      "sprint",
      1.5,
      "0%,24%,100%{scale:1}15%{scale:1.18;fill:#ffe452}",
    ),
  tan:
    cue(
      ".osc path",
      "oscilloscope",
      3,
      "0%,100%{scale:1 .65}27%{scale:1 1.14}64%{scale:1 .85}",
      center,
    ) + stagger(".osc path", 42, 0.1),
  nep:
    cue(
      "svg>g:last-child",
      "collection",
      6,
      "0%,100%{clip-path:inset(0)}40%,60%{clip-path:inset(0 0 0 100%)}",
    ) +
    cue(
      "svg>g:first-of-type",
      "reveal",
      6,
      "0%,100%{translate:0}40%,60%{translate:56px 0;rotate:14deg}",
    ),
  lac: cue(".flock", "migration", 26, "to{rotate:360deg}", {
    ...linear,
    ...center,
  }),
  net:
    cue("svg>g>g rect", "petals", 3.7, "0%,100%{scale:1}46%{scale:.68 .48}", {
      origin: "bottom",
    }) + stagger("svg>g>g", 14, 0.24, 1, " rect"),
  dia: cue("svg>circle:last-of-type", "groove", 1.8, "to{rotate:360deg}", {
    ...linear,
    ...center,
  }),
  la:
    cue(
      "svg>g>g path",
      "sprout",
      7,
      "0%,76%,100%{scale:1}16%{scale:.32 .54}51%{scale:1.08}",
      { origin: "bottom left" },
    ) + stagger("svg>g>g", 14, 0.16, 1, " path"),
  nhip:
    trace("svg>g path", "check", 40, 4.6) +
    stagger("svg>g", 3, 0.7, 1, " path") +
    cue(
      "svg>g rect:nth-of-type(2)",
      "task",
      4.6,
      "0%,100%{scale:.35 1}40%,70%{scale:1}",
      { origin: "left" },
    ) +
    stagger("svg>g", 3, 0.7, 1, " rect:nth-of-type(2)"),
  relay:
    cue(
      "svg>g>g path",
      "ping",
      3.2,
      "0%,55%,100%{stroke:#86eada}24%{stroke:#fff;fill:#279f91;translate:0 -11px}",
    ) + stagger("svg>g>g", 10, 0.19, 1, " path"),
  "du-lieu":
    cue(
      "svg>rect:not(:first-of-type)",
      "histogram",
      3.7,
      "0%,100%{scale:1}30%{scale:1 .4}65%{scale:1 .78}",
      { origin: "bottom" },
    ) + stagger("svg>rect", 12, 0.26, 2),
  khung:
    cue(
      "svg>g>g circle:nth-last-child(2)",
      "focus",
      5,
      "0%,100%{translate:0}36%{translate:48px 15px;scale:1.23}45%{scale:.5}73%{translate:-6px 37px}",
    ) +
    cue(
      "svg>g>g circle:nth-of-type(n+3):nth-of-type(-n+9)",
      "apertureRing",
      5,
      "0%,100%{scale:1}44%{scale:.57;stroke:#c2faf2}",
    ) +
    stagger("svg>g>g circle", 7, 0.075, 3),
  moc:
    cue(
      "svg>g:last-child>g path",
      "foil",
      4.6,
      "0%,60%,100%{fill:#f7d79a}30%{fill:white;scale:1 1.16}",
      { origin: "bottom" },
    ) + stagger("svg>g:last-child>g", 14, 0.16, 1, " path"),
  sao:
    cue(
      "svg>g ellipse",
      "stardust",
      14,
      "to{stroke-dashoffset:-1010}",
      linear,
    ) +
    stagger("svg>g ellipse", 8, 0.27) +
    cue("svg>circle:last-child", "satellite", 19, "to{rotate:360deg}", {
      ...linear,
      ...center,
    }),
  bep:
    cue(
      "svg>g>circle",
      "broth",
      4,
      "0%,100%{scale:.93;opacity:.64}50%{scale:1.05;opacity:1}",
    ) + stagger("svg>g", 23, 0.2, 1, " circle"),

  "duong-sat":
    cue(
      ".tie",
      "ties",
      0.96,
      "0%{scale:.06}50%{scale:.23}80%{scale:.56}100%{scale:1.18}",
      { ...center, origin: "0 36px", ...linear },
    ) +
    cue(".gantry", "pass", 2.6, "0%{scale:.28}50%{scale:.51}100%{scale:1.48}", {
      ...center,
      origin: "0 36px",
      ...linear,
    }) +
    cue(
      ".rush",
      "streak",
      1.16,
      "0%{opacity:0;scale:.65}45%{opacity:.85}100%{opacity:0;scale:1.8}",
      { ...center, ...linear },
    ) +
    cue(
      ".reflection",
      "glass",
      3.4,
      "0%,28%{translate:-86px 0}62%,100%{translate:345px 0}",
    ) +
    cue(
      ".beam",
      "tunnel",
      2.6,
      "0%,60%,100%{opacity:.52;scale:.8}76%{opacity:.95;scale:1.18}",
    ) +
    cue(".row0", "city", 12, "to{translate:-144px 0}", linear) +
    cue(".row1", "near", 6, "to{translate:-144px 0}", linear),
  rap:
    cue(
      ".buoy",
      "clapper",
      3.4,
      "0%,17%,100%{rotate:0deg}24%,29%{rotate:14deg}32%{rotate:9deg}36%{rotate:14deg}57%,87%{rotate:-4deg}",
      { ...center, origin: "-170px -89px" },
    ) +
    cue(
      "svg>g:not(:last-child)>rect",
      "action",
      3.4,
      "0%,21%,52%,100%{opacity:.36}26%{opacity:1;scale:1.23}",
    ),
  "lien-hoan":
    cue(
      ".buoy",
      "admit",
      4,
      "0%,100%{translate:0 0}36%,66%{translate:-12px 36px;rotate:-6deg}",
    ) +
    cue(
      ".buoy rect:nth-of-type(n+5)",
      "barcode",
      2,
      "0%,22%,75%,100%{opacity:1}40%{opacity:.22;scale:1 .55}",
    ) +
    stagger(".buoy rect", 11, 0.055, 5),
  "san-thuong":
    cue(
      "svg>rect:last-of-type",
      "projection",
      5,
      "0%,90%,100%{fill:#fff7df}18%,54%{fill:#f9ad66}57%,80%{fill:#98e4cd}",
    ) +
    cue(
      "svg>path",
      "play",
      5,
      "0%,100%{scale:1}14%{scale:1.2}20%,76%{scale:.8;opacity:.22}",
    ) +
    cue(
      "svg>g:has(>rect)",
      "audience",
      5,
      "0%,65%,100%{translate:0}70%{translate:0 -12px}",
    ) +
    stagger("svg>g", 5, 0.14, 34),
  "nhat-bao":
    cue(
      ".buoy",
      "print",
      5.7,
      "0%,70%,100%{clip-path:inset(0)}83%{clip-path:inset(100% 0 0)}84%{clip-path:inset(0 0 100%)}",
    ) +
    cue(
      ".buoy rect:nth-child(n+6)",
      "column",
      5.7,
      "0%,24%{scale:0 1}45%,100%{scale:1}",
      { origin: "left" },
    ) +
    stagger(".buoy rect", 26, 0.036, 5),
  "diem-tin":
    cue(
      ".wheel circle",
      "wire",
      4.5,
      "0%{offset-distance:0%}100%{offset-distance:100%}",
      {
        ...linear,
        extra:
          'offset-path:path("M245 0a245 73 0 1 1 -490 0a245 73 0 1 1 490 0");offset-anchor:center;offset-rotate:0deg',
      },
    ) +
    cue(
      "svg>g:last-child path",
      "dispatch",
      4.5,
      "0%,31%,63%,100%{scale:.5}44%{scale:1.4}",
    ),
  "tap-chi":
    trace(".buoy path", "engrave", 380, 6) +
    stagger(".buoy path", 10, 0.14) +
    cue(
      ".buoy circle",
      "sunrise",
      6,
      "0%,100%{translate:0 15px;fill:#ff6844}48%{translate:0 -32px;fill:#ffc462}",
    ),
  "dam-may":
    cue(
      ".buoy path+path",
      "upload",
      2.4,
      "0%{translate:0 40px;opacity:0}32%,64%{translate:0;opacity:1}100%{translate:0 -33px;opacity:0}",
    ) +
    cue(
      "svg>g>circle",
      "ack",
      2.4,
      "0%,45%,100%{fill:#18436b}54%,85%{fill:#bafa88}",
    ) +
    stagger("svg>g", 3, 0.18, 35, " >circle"),
  "ban-phat-hanh":
    cue(".buoy", "cursor", 1.85, "0%,100%{scale:.12 1}50%,78%{scale:1.5 1}", {
      time: "steps(7)",
      origin: "left",
    }) +
    cue(
      "svg>g",
      "release",
      5,
      "0%,100%{translate:0}45%,65%{translate:23px 18px}",
    ) +
    "svg>g:first-of-type{animation-delay:-2s}svg>g:nth-of-type(2){animation-delay:-1s}",
  mach:
    trace("svg>path", "pulse", 320, 2.5) +
    cue(".wheel path", "current", 1.3, "to{stroke-dashoffset:-110}", {
      ...linear,
      extra: "stroke-dasharray:14 96",
    }) +
    stagger(".wheel>g>g", 7, 0.13, 1, " path"),
  "ap-phich":
    cue(
      ".buoy",
      "blast",
      2.7,
      "0%,40%,100%{scale:1}12%,26%{scale:.92 1.03}17%,31%{scale:1.05 .98}",
    ) +
    cue(
      ".wheel",
      "sonar",
      2.7,
      "0%,13%,27%{scale:.65;opacity:.6}23%,50%{scale:1.14;opacity:1}67%,100%{scale:1;opacity:.6}",
    ),
  "truyen-thong":
    cue(
      ".wheel path",
      "reach",
      3.4,
      "0%,60%,100%{scale:1}25%{scale:1.17;fill:#fef6da}",
      center,
    ) +
    stagger(".wheel>g", 9, 0.18, 1, " path") +
    trace("svg>path", "uptick", 160, 3.4),
  "kich-hoat":
    cue(
      "svg>g:last-child>rect:nth-of-type(n+3):nth-of-type(-n+9)",
      "awning",
      4,
      "0%,80%,100%{scale:1}88%{scale:1 .52}",
      { origin: "top" },
    ) +
    stagger("svg>g:last-child>rect", 7, 0.12, 3) +
    cue(
      ".buoy path",
      "prize",
      4,
      "0%,20%,56%,100%{scale:.8}36%{scale:1.28;fill:white}",
    ),

  "am-thanh":
    cue(
      ".buoy g>g",
      "bass",
      1.7,
      "0%,23%,55%,100%{scale:1}9%,38%{scale:1.12 1.03}18%,44%{scale:.98}",
    ) +
    cue(
      "svg>circle:last-of-type",
      "pressure",
      1.7,
      "0%,32%{scale:.72;opacity:1}29%,100%{scale:1.24;opacity:0}",
      { extra: "stroke-width:5" },
    ),
  "may-anh":
    cue(
      ".wheel",
      "aperture",
      4.3,
      "0%,40%,100%{scale:1;stroke-width:2}46%,50%{scale:.3}56%{scale:1.07}",
    ) +
    cue(
      "svg>g:last-child>circle:nth-last-of-type(2)",
      "expose",
      4.3,
      "0%,44%,62%,100%{opacity:1}50%{opacity:.15}",
    ) +
    cue(
      "svg>g:last-child>circle:last-child",
      "flash",
      4.3,
      "0%,48%,58%,100%{opacity:.76;scale:1}50%{opacity:1;scale:5.2}",
    ),
  "ban-go":
    cue(
      "svg>rect:nth-of-type(5),svg>rect:nth-of-type(6)",
      "drawer",
      5.2,
      "0%,45%,100%{translate:0}58%,82%{translate:0 18px;scale:1.04 1}",
    ) +
    cue(
      ".buoy path",
      "polish",
      5.2,
      "0%,55%,84%,100%{scale:.56}65%{scale:1.22;fill:white}",
    ),
  "vi-sinh":
    cue(
      "svg>g:not(.wheel)>.buoy",
      "mitosis",
      5.6,
      "0%,100%{scale:1}25%{scale:.84 1.05}45%{scale:1.08 .74}76%{scale:.94}",
    ) +
    stagger("svg>g", 6, 0.67, 2, " .buoy") +
    cue(
      "svg>circle:last-child",
      "division",
      5.6,
      "0%,90%,100%{translate:0;scale:1}35%,62%{translate:22px 17px;scale:.7}",
    ),
  "khao-sat":
    Array.from({ length: 5 }, (_, i) =>
      cue(
        "svg>g:nth-of-type(" + (i + 1) + ")",
        "core" + i,
        5.4,
        "0%,20%,100%{translate:0}43%,71%{translate:" +
          (i % 2 ? 12 : -12) +
          "px " +
          (i - 2) * 12 +
          "px}",
      ),
    ).join("") +
    cue(
      ".buoy",
      "summit",
      5.4,
      "0%,20%,100%{translate:0}43%,71%{translate:0 -53px}",
    ),
  "luan-van":
    cue(
      "svg>g:last-child",
      "search",
      7,
      "0%,100%{translate:0}23%{translate:-70px -61px}46%{translate:-5px -61px}60%{translate:-60px 32px}82%{translate:21px 32px}",
    ) +
    cue(".buoy path", "found", 7, "0%,57%,85%,100%{scale:.4}70%{scale:1.3}"),
  "tap-hoa":
    cue(
      ".buoy>g",
      "basket",
      4,
      "0%,52%,100%{translate:0}64%{translate:0 -65px}79%{translate:0 9px}86%{translate:0 -8px}",
    ) + stagger(".buoy>g", 4, 0.26),
  "tiem-sach":
    cue(
      "svg>g:not(.buoy)",
      "shelve",
      6,
      "0%,68%,100%{translate:0}76%{translate:-46px 0}94%{translate:5px 0}",
    ) +
    stagger("svg>g", 4, 0.47) +
    cue(".buoy", "mark", 6, "0%,58%,100%{scale:1 1}66%,89%{scale:1 .36}", {
      origin: "top",
    }),
  giay:
    cue(
      ".buoy",
      "stride",
      2.5,
      "0%,100%{translate:0 -31px;rotate:-7deg}30%{translate:-6px 44px;rotate:13deg;scale:1 .94}39%{translate:0 36px;rotate:22deg}62%{translate:22px -20px;rotate:4deg}",
    ) +
    cue(
      "svg>g:not(.buoy) rect",
      "impact",
      2.5,
      "0%,25%,63%,100%{scale:1 .5;opacity:.38}34%{scale:1 1.48;opacity:1}",
    ),
  "du-lieu-ban":
    cue(
      "svg>rect",
      "sales",
      4.7,
      "0%,80%,100%{scale:1}15%{scale:1 .32}43%{scale:1 1.06}54%{scale:1}",
      { origin: "bottom" },
    ) +
    stagger("svg>rect", 5, 0.24) +
    trace(".buoy path", "forecast", 452, 4.7),
  "luu-luong":
    cue(".wheel path", "flow", 2.6, "to{stroke-dashoffset:-560}", {
      ...linear,
      extra: "stroke-dasharray:98 42 12 16 15 377",
    }) +
    stagger(".wheel>g", 14, 0.19, 1, " path") +
    cue("svg>g:last-child path", "hub", 1.3, "50%{scale:.64;fill:white}"),
  "hieu-suat":
    cue(
      "svg>circle",
      "meter",
      6,
      "0%,82%,100%{stroke-dashoffset:0}18%{stroke-dashoffset:-620;opacity:.25}45%{stroke-dashoffset:-90}",
    ) + stagger("svg>circle", 4, 0.32),
  troi:
    cue(
      "svg>g.buoy",
      "breeze",
      9,
      "0%,100%{translate:-44px 0}40%,56%{translate:56px 8px}",
    ) +
    cue(".wheel rect", "heat", 4.5, "50%{scale:1 1.8;fill:#fff7ba}") +
    stagger(".wheel>g", 18, 0.13, 1, " rect"),
  bien:
    surf +
    cue(
      ".buoy",
      "beacon",
      4.6,
      "0%,100%{scale:1 .54;opacity:.92}27%,76%{scale:.12 1.33;opacity:.28}50%{scale:1 .9;opacity:1}",
    ),
  "luong-mua":
    cue(
      "svg>g:not(.buoy) rect",
      "downpour",
      1.08,
      "0%{translate:0 -36px;scale:1 .3;opacity:0}17%{opacity:1}60%{translate:0 56px;scale:1 1}68%,100%{translate:0 84px;scale:1 0;opacity:0}",
      linear,
    ) +
    cue(
      "svg>g:not(.buoy) circle",
      "splash",
      1.08,
      "0%,55%,100%{opacity:0;scale:.2}62%{opacity:1;scale:1}96%{scale:2.9 .4;opacity:0}",
    ) +
    stagger("svg>g", 7, 0.41, 2, ">*"),
  "hanh-tinh": Array.from({ length: 4 }, (_, i) =>
    cue(
      ".wheel>g:nth-of-type(" + (i + 1) + ")",
      "planet" + i,
      [6, 11, 18, 30][i],
      "to{rotate:360deg}",
      { ...linear, ...center },
    ),
  ).join(""),
  "tram-khong-gian":
    cue(
      ".buoy path:nth-last-of-type(-n+2)",
      "exhaust",
      0.63,
      "0%,100%{scale:1 .94}15%,49%{scale:.88 .68}36%,81%{scale:.73 1.1}68%{scale:1 .85}",
      { origin: "top" },
    ) +
    cue(
      "svg>g:not(.buoy) path",
      "lift",
      1.6,
      "0%{opacity:0;translate:42px -73px}38%{opacity:1}100%{opacity:0;translate:-60px 104px}",
      linear,
    ) +
    stagger("svg>g", 33, 0.217, 1, " path"),
  trang:
    cue(
      "svg>circle:nth-last-of-type(1)",
      "phase",
      11,
      "0%,100%{translate:0}42%,62%{translate:95px -22px;opacity:0}20%,80%{opacity:.82}",
    ) + cue(".buoy path", "starlight", 11, "0%,100%{scale:1}35%,68%{scale:0}"),
  nghi:
    surf +
    cue(
      ".buoy",
      "passage",
      12,
      "0%,100%{translate:-91px 27px;scale:.7}38%{translate:-11px 7px;scale:1}60%{translate:77px 21px;scale:.84}",
    ),
  "di-bo":
    cue(
      "svg>circle:not(:last-of-type)",
      "contours",
      5.8,
      "0%,100%{stroke-dashoffset:0}68%{stroke-dashoffset:1300}",
      { extra: "stroke-dasharray:108 18 4 12" },
    ) +
    stagger("svg>circle", 7, 0.34) +
    cue(
      ".buoy path+path",
      "campfire",
      2.7,
      "0%,100%{fill:#ce5217}37%,70%{fill:#ffef93}56%{fill:#ffa32a}",
    ),
  pho:
    cue(
      "svg>g:first-of-type>g:has(circle)",
      "simmer",
      3.9,
      "0%,100%{scale:1}45%{scale:.78 1.06;translate:0 -6px}",
    ) +
    cue(
      ".buoy",
      "chopsticks",
      3.9,
      "0%,100%{translate:0}45%{translate:22px -24px;rotate:-9deg}62%{translate:21px -9px;rotate:-3deg}",
    ),
  tra:
    cue(
      ".buoy path",
      "steam",
      3.7,
      "0%{stroke-dashoffset:174;opacity:0}38%{opacity:1}100%{stroke-dashoffset:-174;opacity:0}",
      { ...linear, extra: "stroke-dasharray:108 242;stroke-linecap:round" },
    ) + stagger(".buoy>g", 3, 1.15, 1, " path"),
  banh:
    cue(
      ".buoy path",
      "candle",
      0.97,
      "0%,100%{scale:1}23%{scale:.84 1.12}52%{scale:1 .84;fill:#ffba33}73%{scale:.94 1.06;rotate:9deg}",
      { origin: "bottom" },
    ) + stagger("svg>g", 3, 0.31, 37, " .buoy path"),

  sen:
    cue(
      "svg>circle:nth-of-type(-n+6)",
      "ripples",
      5,
      "0%{scale:.64;opacity:0}40%{opacity:1}100%{scale:1.04;opacity:0}",
    ) +
    stagger("svg>circle", 6, 0.8) +
    cue(
      ".buoy>g:nth-child(-n+3)",
      "lotus",
      9,
      "0%,100%{scale:1}38%{scale:.61;rotate:14deg}65%{scale:1.06}",
    ) +
    stagger(".buoy>g", 3, 0.51),
  film:
    cue(".wheel", "reel", 5, "to{rotate:360deg}", {
      ...linear,
      time: "steps(48)",
    }) +
    cue(
      "svg>g:first-of-type rect:nth-last-child(-n+6)",
      "frames",
      1.5,
      "50%{fill:#ffd283}",
    ) +
    stagger("svg>g:first-of-type rect", 6, 0.21, 36),
  "vu-tru":
    cue(".buoy>g>path", "dust", 12, "to{stroke-dashoffset:-430}", {
      ...linear,
      extra: "stroke-dasharray:94 5 105 32 180 14",
    }) +
    cue(
      "svg>circle:nth-last-of-type(2)",
      "eclipse",
      14,
      "50%{translate:-82px -42px;scale:.64}",
    ),
  gom:
    cue(
      "#kiln + g>path",
      "glaze",
      6,
      "0%,66%,100%{opacity:1}36%{opacity:.15;translate:23px 0}",
    ) +
    cue(
      "#kiln + g>g:nth-of-type(3)>g path:first-child",
      "cobalt",
      6,
      "0%,84%,100%{scale:1}30%{scale:.18;fill:#83cdff}",
      { origin: "bottom" },
    ) +
    stagger("#kiln + g>g:nth-of-type(3)>g", 8, 0.23, 1, " path:first-child"),
  echo:
    cue(
      ".beat",
      "beat",
      0.91,
      "0%,100%{scale:1 .38}20%{scale:1 1.1}59%{scale:1 .71}72%{scale:1 1.26}",
    ) +
    cue(
      ".wheel ellipse",
      "reverb",
      3.64,
      "0%,100%{scale:1}10%{scale:1.06 .62}42%{scale:.92 1.04}68%{scale:.8 .88}",
    ) +
    stagger(".wheel>g", 28, 0.067, 1, " ellipse"),
  nhua:
    cue(
      ".buoy>g>g",
      "unfurl",
      8,
      "0%,75%,100%{scale:1}15%{scale:.34 .79}46%{scale:1.04}",
    ) + stagger(".buoy>g>g", 15, 0.19),
  mau:
    trace("svg>g>g:nth-of-type(2) path", "pattern", 300, 4.5) +
    stagger("svg>g>g:nth-of-type(2) path", 8, 0.2) +
    cue(
      "svg>g>g:nth-of-type(3) circle",
      "tiles",
      3.6,
      "50%{scale:.55;fill:#ffecc3}",
    ) +
    stagger("svg>g>g:nth-of-type(3) circle", 16, 0.13),
  dot:
    cue(
      "svg>g:nth-last-of-type(-n+4)",
      "swell",
      4.5,
      "0%,100%{translate:-12px 0}40%{translate:1px -34px}70%{translate:12px 2px}",
    ) +
    stagger("svg>g", 4, 0.45, 2) +
    cue(
      ".buoy",
      "surf",
      4.5,
      "0%,100%{translate:0}42%{translate:4px -21px;rotate:12deg}",
    ),
};
export function motionFor(id) {
  return scenes[id]
    ? "<style>@media(prefers-reduced-motion:no-preference){" +
        scenes[id] +
        "}</style>"
    : "";
}
