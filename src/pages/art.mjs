import { motionFor } from "./cover-motion.mjs";
// Original vector covers. Keep the gallery light even when several demos use WebGL.
const repeat = (n, fn) => Array.from({ length: n }, (_, i) => fn(i)).join("");
const ring = (r, color, w = 1) =>
  `<circle r="${r}" fill="none" stroke="${color}" stroke-width="${w}"/>`;
const dot = (x, y, r, c) =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
const move = (x, y, a, body) =>
  `<g transform="translate(${x} ${y}) rotate(${a})">${body}</g>`;
const radial = (n, body) => repeat(n, (i) => move(0, 0, (i * 360) / n, body));
const box = (x, y, w, h, r, c) =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}"/>`;
const path = (d, c, s = "none", w = 1) =>
  `<path d="${d}" fill="${c}" stroke="${s}" stroke-width="${w}"/>`;
const fabric = (color) =>
  path(
    "M-55 -174L-171 -128 -209 111 -148 125 -108 -51 -124 181Q0 195 124 181L108 -51 148 125 209 111 171 -128 55 -174Z",
    color,
    "#351522",
    3,
  ) +
  path("M-55 -174L0 -95 55 -174 46 -193 -46 -193Z", "#fff3d5", "#351522", 3) +
  path(
    "M-55 -174L-29 -89 0 -121 30 -89 55 -174 46 -193 0 -121 -46 -193Z",
    color,
    "#351522",
    3,
  ) +
  path(
    "M0 -120V186M-108 -51L-119 -121M108 -51L119 -121M26 -25H87V30L58 41 26 30Z",
    "none",
    "#351522",
    2,
  ) +
  repeat(6, (i) => dot(0, i * 44 - 76, 4, "#ffe6c2"));
const leaf = (angle, k, col) =>
  move(
    0,
    k,
    angle,
    path("M0 0Q28 -100 151 -66Q120 -6 0 0Z", col) +
      path("M0 0Q61 -57 137 -62", "none", "#dae79e", 2),
  );
const record =
  dot(0, 0, 218, "#201920") +
  repeat(36, (i) => ring(78 + i * 3.8, "#58494c", 1)) +
  dot(0, 0, 72, "#f64936") +
  ring(55, "#ffc47e", 2) +
  dot(0, 0, 8, "#ffe8b9");

const wheel = (body) => `<g class="wheel">${body}</g>`;
const drift = (body) => `<g class="buoy">${body}</g>`;
const oval = (rx, ry, c, w) =>
  `<ellipse rx="${rx}" ry="${ry}" fill="none" stroke="${c}" stroke-width="${w}"/>`;
const lotus = (count, length, half, fill, offset) =>
  move(
    0,
    0,
    offset,
    radial(
      count,
      path(
        `M0 0 Q${half * 1.9} ${-length * 0.42} 0 ${-length} Q${-half * 1.9} ${-length * 0.42} 0 0`,
        fill,
        "#c6726a",
        1.5,
      ) + path(`M0 0V${-length * 0.9}`, "none", "#d9897b", 1),
    ),
  );
const sen =
  repeat(6, (i) => ring(174 + 14 * i, "#97afa1", 1.25)) +
  move(
    -52,
    23,
    -25,
    path("M0 0L-151 -115A190 190 0 1 1 -187 -34Z", "#186959") +
      repeat(24, (i) =>
        move(
          0,
          0,
          -49 + i * 13,
          path("M0 0Q8 -110 0 -180", "none", "#68a68e", 1.5),
        ),
      ),
  ) +
  move(
    84,
    -78,
    0,
    dot(0, 0, 129, "#479680") +
      radial(20, path("M0 0L0 -120", "none", "#a4c196", 1)),
  ) +
  move(
    8,
    1,
    0,
    drift(
      lotus(10, 197, 58, "#ffb7ab", 12) +
        lotus(10, 155, 49, "#ffddcb", 30) +
        lotus(9, 113, 40, "#fffcdf", 12) +
        wheel(
          radial(
            22,
            path("M0 0V-57", "none", "#d57b22", 2) + dot(0, -56, 4, "#ffa930"),
          ),
        ) +
        dot(0, 0, 35, "#ffbe43") +
        radial(8, dot(0, 21, 4, "#ad571f")) +
        dot(0, 0, 5, "#ad571f"),
    ),
  ) +
  dot(-165, 130, 11, "#ceeacf") +
  dot(-145, 144, 4, "#fff");
const film =
  move(
    0,
    148,
    -12,
    box(-229, 0, 458, 75, 3, "#cf5535") +
      repeat(
        17,
        (i) =>
          box(-220 + i * 26, 5, 13, 7, 1, "#fff2cd") +
          box(-220 + i * 26, 63, 13, 7, 1, "#fff2cd"),
      ) +
      repeat(6, (i) => box(-220 + i * 74, 16, 67, 43, 1, "#521d26")),
  ) +
  move(
    0,
    -15,
    0,
    dot(0, 12, 206, "#9a4b35") +
      dot(0, 0, 207, "#f8b065") +
      ring(201, "#ffefb0", 6) +
      ring(191, "#461c2d", 3) +
      wheel(
        radial(
          6,
          move(
            0,
            -118,
            0,
            dot(0, 3, 51, "#ffe4a9") +
              dot(0, 0, 51, "#311925") +
              ring(43, "#8c4433", 2),
          ) +
            move(
              0,
              0,
              30,
              dot(0, -173, 7, "#542721") + dot(0, -77, 6, "#542721"),
            ),
        ) +
          ring(60, "#4a1727", 4) +
          dot(0, 0, 47, "#381b28") +
          radial(6, dot(0, -32, 5, "#ffcc75")) +
          box(-13, -13, 26, 26, 3, "#ffd982"),
      ),
  );
const cosmos =
  `<defs><clipPath id="world"><circle r="150"/></clipPath><radialGradient id="shadow" cx=".3" cy=".15" r=".83"><stop stop-color="#fff4c5" stop-opacity=".4"/><stop offset=".54" stop-color="#ee5b5b" stop-opacity=".1"/><stop offset="1" stop-color="#070c2a" stop-opacity=".91"/></radialGradient></defs>` +
  repeat(60, (i) =>
    dot(
      246 * Math.sin(i * 13.15),
      243 * Math.cos(i * 3.79),
      (i % 4) * 0.65 + 0.6,
      "#aff1ff",
    ),
  ) +
  drift(
    move(
      0,
      0,
      -22,
      repeat(6, (i) =>
        oval(184 + i * 15, 46 + i * 5, "#80bcfe", i === 1 ? 15 : 2),
      ) +
        dot(0, 0, 150, "#ffb375") +
        `<g clip-path="url(#world)">` +
        repeat(27, (i) =>
          path(
            `M-155 ${i * 13 - 175}q150 36 310 0`,
            "none",
            ["#db663f", "#fff6c8", "#fea652", "#9f534f"][i % 4],
            ((i * 7) % 13) + 1,
          ),
        ) +
        `</g>` +
        dot(0, 0, 150, "url(#shadow)") +
        ring(150, "#ffc997", 1.5) +
        repeat(6, (i) =>
          path(
            `M-${184 + i * 15} 0 a${184 + i * 15} ${46 + i * 5} 0 0 0 ${368 + i * 30} 0`,
            "none",
            i % 2 ? "#fff6dd" : "#89cfff",
            i === 1 ? 15 : 2,
          ),
        ),
    ),
  ) +
  dot(166, -170, 24, "url(#moon)") +
  dot(-151, 176, 13, "#ffd896");
const vase =
  "M-73 -186Q-44 -115 -106 -66C-186 0 -138 110 -84 180H84C138 110 186 0 106 -66Q44 -115 73 -186Z";
const gom =
  dot(18, -30, 207, "#d76539") +
  repeat(4, (i) => move(18, -30, 0, ring(220 + i * 6, "#c05b36"))) +
  move(0, 190, 0, oval(139, 12, "#b3744d", 6)) +
  drift(
    path(vase, "#fff5d9", "#164283", 5) +
      box(-79, -196, 158, 17, 6, "#1c4386") +
      box(-86, 174, 172, 15, 4, "#143978") +
      `<clipPath id="kiln"><path d="${vase}"/></clipPath><g clip-path="url(#kiln)">` +
      repeat(2, (i) =>
        move(
          0,
          i ? 125 : -78,
          0,
          box(-148, -4, 296, 6, 0, "#163f80") +
            box(-148, 3, 296, 2, 0, "#163f80") +
            repeat(14, (j) =>
              move(j * 23 - 152, 11, 45, box(0, 0, 12, 12, 0, "#275ca0")),
            ),
        ),
      ) +
      move(
        0,
        31,
        0,
        ring(83, "#295197", 3) +
          ring(76, "#295197", 1.5) +
          radial(
            8,
            path("M0 -9Q-33 -48 0 -69Q33 -48 0 -9", "#215697") +
              path("M0 -9V-58", "none", "#f4ebd1", 2),
          ) +
          dot(0, 0, 14, "#d65b38"),
      ) +
      repeat(2, (i) =>
        move(
          i ? 116 : -116,
          28,
          0,
          repeat(6, (j) => dot(0, j * 24 - 60, 7, "#274f95")),
        ),
      ) +
      path("M-44 -205C-94 -58 -145 -11 -56 191H-150V-202Z", "#83cdff38") +
      path("M29 -212Q19 -85 32 -74Q173 -9 42 187H160V-212Z", "#244a802b") +
      `</g>`,
  );
const echo =
  `<defs><linearGradient id="ray" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#8fffe8"/><stop offset=".36" stop-color="#7b76ff"/><stop offset=".64" stop-color="#ff42ba"/><stop offset="1" stop-color="#ffe47d"/></linearGradient></defs>` +
  wheel(
    repeat(28, (i) =>
      move(0, 0, i * 4.5, oval(247 - i * 6, 182 - i * 5, "url(#ray)", 3.5)),
    ),
  ) +
  dot(0, 0, 94, "#120e25") +
  ring(91, "#ffe1bc", 3) +
  repeat(13, (i) => {
    let h = 40 + Math.cos(i * 1.8) * 17;
    return `<g class="beat" style="animation-delay:-${i * 0.17}s">${box(-69 + i * 11, -h, 7, h * 2, 3, i % 3 === 0 ? "#ffafde" : "#bcfcee")}</g>`;
  });
const frond = repeat(15, (i) =>
  move(
    0,
    -190 + i * 26,
    0,
    repeat(
      2,
      (j) =>
        `<g transform="scale(${j ? -1 : 1} 1)"><g transform="scale(${0.32 + Math.sin((i * Math.PI) / 16) * 0.78})">` +
        path(
          "M0 22C10 -54 122 -42 170 -95Q146 -30 90 -7L119 -28Q60 13 0 22",
          i % 2 ? "#16816b" : "#0d6851",
          "#91c167",
          2,
        ) +
        path("M1 20Q44 -19 130 -57", "none", "#afda78", 2) +
        `</g></g>`,
    ),
  ),
);
const nhua =
  dot(-18, -18, 193, "#ffc767") +
  move(-18, -18, 0, ring(206, "#b9d293", 2) + ring(222, "#b9d293", 0.8)) +
  drift(move(8, 0, 27, frond + path("M0 248V-209", "none", "#edecac", 4))) +
  dot(-208, 90, 9, "#ecfff2") +
  dot(168, -156, 5, "#deffcc");
const mau = move(
  0,
  0,
  -9,
  box(-188, -179, 402, 402, 16, "#293341") +
    box(-200, -200, 398, 398, 16, "#fff2c6") +
    move(
      -99,
      -99,
      0,
      box(-95, -95, 190, 190, 12, "#d83723") +
        wheel(
          radial(12, box(-9, -88, 18, 68, 4, "#fff1c5")) +
            dot(0, 0, 16, "#fbc146"),
        ),
    ) +
    move(
      97,
      -99,
      0,
      box(-95, -95, 190, 190, 12, "#155fbc") +
        repeat(8, (i) =>
          path(
            `M-86 ${85 - i * 11} Q${85 - i * 11} ${85 - i * 11} ${85 - i * 11} -86`,
            "none",
            "#c0e6ed",
            6,
          ),
        ),
    ) +
    move(
      -99,
      97,
      0,
      box(-95, -95, 190, 190, 12, "#22303b") +
        repeat(4, (i) =>
          repeat(4, (j) =>
            dot(
              -69 + i * 46,
              -69 + j * 46,
              21,
              (i + j) % 2 ? "#f87c43" : "#f7cc31",
            ),
          ),
        ),
    ) +
    move(
      97,
      97,
      0,
      box(-95, -95, 190, 190, 12, "#ff945d") +
        wheel(
          repeat(4, (i) => move(0, 0, i * 90, dot(0, -47, 40, "#c1211c"))) +
            dot(0, 0, 25, "#fffab8"),
        ),
    ),
);
const surf =
  dot(25, -29, 190, "#ffaf69") +
  repeat(8, (i) => box(-192, 5 + i * 16, 426, 3 + i * 1.7, 1, "#12608a")) +
  move(
    -32,
    0,
    -34,
    drift(
      path(
        "M0 -244Q77 -215 46 179L0 162L-46 179Q-77 -215 0 -244",
        "#fff6de",
        "#172d45",
        4,
      ) +
        box(-12, -230, 24, 396, 8, "#ff5c34") +
        box(-23, -189, 6, 341, 2, "#ff7d45") +
        box(17, -189, 6, 341, 2, "#ff7d45"),
    ),
  ) +
  repeat(4, (i) =>
    move(
      -25 + i * 8,
      53 + i * 32,
      0,
      path(
        `M-218 0q${63 + i * 12} -88 174 -19 t272 1 q-80 137 -232 94t-214 -76`,
        ["#a2eee1", "#2bbfbe", "#0e84a2", "#103b68"][i],
        "#ffeeda",
        4,
      ) + path("M-177 -10Q-112 -46 -30 1T176 30", "none", "#ffeed8", 2),
    ),
  ) +
  repeat(15, (i) =>
    dot(
      -210 + i * 32,
      12 + Math.sin(i * 0.53) * -32,
      (i % 4) * 2 + 2,
      "#fff6d3",
    ),
  );
const red = "#fe5637",
  honey = "#ffc54a",
  paper = "#fff2cd",
  blue = "#164e9c",
  navy = "#10223a",
  mint = "#63d5b0",
  pine = "#12584e";
const ink = (d, c = navy, w = 7) => path(d, "none", c, w);
const lines = (x, y, width, n, c = navy, gap = 13) =>
  repeat(n, (i) =>
    box(x, y + i * gap, i === n - 1 ? width * 0.68 : width, 5, 2, c),
  );
const spark = (x, y, r, c = paper) =>
  move(
    x,
    y,
    0,
    path(`M0 -${r} Q1 0 ${r} 0Q1 1 0 ${r}Q-1 1 -${r} 0Q-1 -1 0 -${r}`, c),
  );
const starField = repeat(33, (i) =>
  spark(235 * Math.sin(i * 11.4), 225 * Math.cos(i * 4.7), (i % 4) * 3 + 3),
);
const hills =
  path("M-180 88L-55 -71L21 14L68 -29L185 88Z", pine) +
  path("M-92 -24L-55 -71L-16 -26L-47 -37L-56 -24Z", paper);
const sunDisc = dot(0, 0, 202, honey) + ring(216, honey, 2);
const racket = radial(28, box(-4, -213, 8, 30, 2, red));
const ticket =
  box(-172, -84, 344, 168, 12, honey) +
  lines(-140, -47, 144, 2) +
  box(-140, 3, 94, 47, 3, red) +
  repeat(11, (i) => box(55 + i * 8, -58, 3 + (i % 3), 116, 0, navy)) +
  repeat(11, (i) => dot(22, i * 15 - 74, 3, navy));
const journal =
  box(-147, -190, 294, 380, 4, paper) +
  box(-126, -165, 252, 32, 1, navy) +
  box(-125, -118, 250, 5, 1, navy) +
  box(-125, -94, 144, 115, 0, red) +
  dot(-61, -37, 35, honey) +
  lines(30, -94, 98, 8) +
  lines(-125, 40, 116, 10) +
  lines(6, 40, 120, 10);
const globe =
  dot(0, 0, 162, blue) +
  ring(162, paper, 4) +
  repeat(3, (i) => oval(37 + i * 46, 162, paper, 3)) +
  repeat(3, (i) => oval(162, 20 + i * 39, paper, 3));
const flare = radial(12, box(-4, -223, 8, 29, 4, honey));
const collectionA = {
  rap: () =>
    racket +
    move(
      0,
      9,
      -10,
      box(-170, -84, 340, 254, 18, red) +
        box(-141, 0, 282, 9, 0, paper) +
        lines(-134, 30, 242, 4, paper, 24) +
        box(-170, -86, 340, 54, 2, navy) +
        repeat(6, (i) =>
          path(`M${-149 + i * 56} -86l27 54h25l-27 -54Z`, paper),
        ) +
        drift(
          move(
            -170,
            -89,
            -14,
            box(0, -52, 340, 52, 4, navy) +
              repeat(6, (i) =>
                path(`M${12 + i * 55} -52l-12 52h25l12 -52Z`, paper),
              ) +
              dot(19, -18, 7, honey),
          ),
        ),
    ),
  "lien-hoan": () =>
    move(-36, -43, -30, ticket) +
    drift(
      move(23, 44, 12, ticket.replaceAll(honey, red).replaceAll(navy, paper)),
    ) +
    spark(169, -159, 44, navy),
  "san-thuong": () =>
    starField +
    dot(0, -12, 176, "#ff9c6b") +
    dot(50, -69, 66, paper) +
    box(-143, -75, 286, 168, 5, navy) +
    box(-128, -61, 256, 140, 4, paper) +
    path("M-22 -36L44 7 -22 51Z", red) +
    repeat(5, (i) =>
      move(
        -156 + i * 76,
        165,
        0,
        dot(0, 0, 33, navy) + box(-33, -7, 66, 55, 7, red),
      ),
    ) +
    drift(spark(-171, -158, 29)),
  "nhat-bao": () =>
    dot(0, 0, 216, red) +
    move(2, 6, 12, journal.replaceAll(paper, "#e8ad6a")) +
    drift(move(-9, -1, -8, journal)),
  "diem-tin": () =>
    globe +
    wheel(move(0, 0, 28, oval(245, 73, honey, 6) + dot(246, 0, 18, red))) +
    spark(-148, -154, 33),
  "tap-chi": () =>
    move(5, 10, 10, box(-160, -202, 320, 404, 4, navy)) +
    drift(
      move(
        -4,
        -4,
        -8,
        box(-154, -195, 308, 390, 3, blue) +
          box(-132, -169, 261, 33, 0, paper) +
          dot(0, -24, 87, red) +
          repeat(10, (i) =>
            ink(`M-151 ${45 + i * 13}q80 -63 151 -22t151 -6`, paper, 4),
          ) +
          lines(-125, -114, 62, 2, paper),
      ),
    ),
  "dam-may": () =>
    starField +
    drift(
      path(
        "M-154 68A65 65 0 1 1 -121 -60A123 123 0 0 1 121 -64A67 67 0 1 1 160 68Z",
        paper,
      ) + path("M-51 -34L0 -87 51 -34H17V37H-17V-34Z", blue),
    ) +
    repeat(3, (i) =>
      move(
        0,
        98 + 44 * i,
        0,
        box(-125, -20, 250, 39, 7, blue) +
          dot(94, 0, 7, mint) +
          lines(-100, -4, 90, 1, paper),
      ),
    ),
  "ban-phat-hanh": () =>
    dot(0, 0, 203, blue) +
    repeat(3, (i) =>
      move(
        -38 + i * 36,
        -31 + i * 36,
        -6,
        box(-152, -119, 304, 238, 9, navy) +
          box(-149, -116, 298, 232, 8, i === 2 ? paper : mint) +
          box(-149, -116, 298, 44, 6, navy) +
          repeat(3, (k) => dot(-125 + k * 22, -94, 6, [red, honey, mint][k])) +
          ink("M-108 -26L-75 4L-108 34", blue, 12) +
          drift(box(-55, 25, 76, 12, 0, red)),
      ),
    ),
  mach: () =>
    wheel(
      radial(
        4,
        repeat(7, (i) =>
          move(
            -99 + i * 33,
            -120,
            0,
            ink(`M0 0v-40l${i * 6 - 18} -19v-31`, mint, 4) +
              dot(i * 6 - 18, -90, 8, honey),
          ),
        ),
      ),
    ) +
    box(-130, -130, 260, 260, 29, mint) +
    box(-119, -119, 238, 238, 20, navy) +
    ink("M-103 0H-53L-28 -68L19 68L49 0H103", honey, 11),
  "ap-phich": () =>
    wheel(radial(16, box(-7, -229, 14, 197, 3, paper))) +
    drift(
      move(
        -6,
        1,
        -19,
        box(-140, -33, 230, 66, 17, navy) +
          box(-104, 17, 49, 140, 9, navy) +
          path("M-97 -59L115 -138V138L-97 58Z", honey) +
          box(97, -150, 36, 300, 12, navy) +
          repeat(3, (i) =>
            move(120, 0, (i - 1) * 35, box(40, -5, 51, 10, 1, navy)),
          ),
      ),
    ),
  "truyen-thong": () =>
    wheel(
      repeat(9, (i) =>
        move(
          0,
          0,
          i * 40,
          path(
            "M0 -217A217 217 0 0 1 119 -181L59 -90A108 108 0 0 0 0 -108Z",
            [blue, red, honey][i % 3],
          ),
        ),
      ),
    ) +
    dot(0, 0, 81, navy) +
    ink("M-42 17L-8 -13 10 9 46 -29", paper, 9),
  "kich-hoat": () =>
    starField +
    move(
      0,
      30,
      0,
      box(-168, -64, 336, 217, 9, paper) +
        box(-145, -39, 290, 134, 5, blue) +
        repeat(7, (i) =>
          box(-175 + i * 50, -113, 50, 89, 24, i % 2 ? red : honey),
        ) +
        box(-186, 84, 372, 28, 4, red) +
        drift(spark(0, 28, 52, honey)) +
        box(-5, -197, 10, 101, 0, paper) +
        path("M1 -202H125L89 -175L125 -146H1Z", red),
    ),
};

const microlens =
  dot(0, 0, 110, navy) +
  ring(105, paper, 4) +
  dot(0, 0, 94, "url(#lens)") +
  wheel(radial(8, ink("M0 -87L49 -36L44 17", mint, 2))) +
  dot(-22, -27, 13, paper);
const collectionB = {
  "am-thanh": () =>
    sunDisc +
    drift(
      move(
        0,
        0,
        -18,
        ink("M-156 65V-29A156 156 0 0 1 156 -29V65", navy, 28) +
          repeat(2, (i) =>
            move(
              i ? 147 : -147,
              78,
              0,
              box(-48, -79, 96, 158, 40, red) +
                box(i ? -63 : 19, -91, 44, 182, 22, navy) +
                lines(-18, -36, 31, 6, paper),
            ),
          ),
      ),
    ),
  "may-anh": () =>
    racket +
    move(
      0,
      0,
      7,
      box(-195, -120, 390, 253, 28, paper) +
        box(-195, -65, 390, 153, 0, pine) +
        box(-167, -148, 56, 29, 5, red) +
        box(-68, -165, 136, 48, 10, paper) +
        dot(151, -88, 13, red) +
        microlens,
    ),
  "ban-go": () =>
    dot(0, 0, 199, "#ffd672") +
    box(-172, 52, 344, 144, 8, "#9c4d30") +
    box(-118, -130, 229, 137, 10, navy) +
    box(-106, -119, 205, 110, 4, mint) +
    hills.replace("M-180 88", "M-145 52") +
    box(-220, 47, 440, 29, 4, "#753921") +
    box(-124, 91, 248, 85, 1, "#edbb98") +
    box(-41, 98, 82, 8, 2, navy) +
    drift(spark(175, -141, 36)),
  "vi-sinh": () =>
    wheel(
      radial(40, dot(0, -210, 5, mint)) +
        ring(221, mint, 2) +
        ring(191, mint, 3),
    ) +
    repeat(7, (i) =>
      move(
        123 * Math.cos(i * 1.05),
        123 * Math.sin(i * 1.05),
        i * 60,
        drift(
          dot(0, 0, 53, [honey, red, mint][i % 3]) +
            dot(0, 8, 29, pine) +
            radial(10, dot(0, -43, 4, paper)),
        ),
      ),
    ) +
    dot(0, 0, 65, paper) +
    dot(10, -10, 37, red),
  "khao-sat": () =>
    dot(0, -62, 158, red) +
    repeat(5, (i) =>
      move(
        0,
        i * 43 - 32,
        0,
        path(
          "M-189 -27L0 -98L189 -27V13L0 91L-189 13Z",
          [pine, paper, "#af6034", navy, "#62271b"][4 - i],
        ) +
          path("M-189 -27L0 45V91L-189 13Z", "#0003") +
          path("M0 45L189 -27V13L0 91Z", "#0006"),
      ),
    ) +
    drift(move(0, -70, 0, `<g transform="scale(.64)">${hills}</g>`)),
  "luan-van": () =>
    move(-20, -6, -8, journal) +
    move(
      44,
      13,
      -7,
      ink("M66 64L160 178", navy, 28) +
        dot(0, 0, 104, "#4dd8ef99") +
        ring(107, navy, 13) +
        drift(spark(24, -42, 33)),
    ),
  "tap-hoa": () =>
    dot(0, 0, 214, honey) +
    drift(
      repeat(4, (i) =>
        move(
          -130 + i * 83,
          -50,
          21 * i,
          dot(0, 0, 63, i % 2 ? pine : red) +
            path("M0 -52Q-64 -83 -45 -120Q13 -112 0 -52Z", pine),
        ),
      ),
    ) +
    box(-183, -27, 366, 206, 28, paper) +
    box(-201, -39, 402, 48, 9, red) +
    repeat(7, (i) => box(-149 + i * 46, 31, 19, 115, 8, red)) +
    ink("M-148 -36Q0 -340 148 -36", navy, 14),
  "tiem-sach": () =>
    repeat(4, (i) =>
      move(
        i % 2 ? 8 : -7,
        116 - i * 78,
        i % 2 ? 5 : -6,
        box(-180, -35, 360, 72, 12, [red, honey, mint, red][i]) +
          box(-154, -23, 334, 47, 4, paper) +
          lines(-149, -16, 310, 4, "#d7b490", 9),
      ),
    ) + drift(path("M45 -118H95V18L71 -1L45 18Z", navy)),
  giay: () =>
    racket +
    drift(
      move(
        0,
        -20,
        -22,
        path(
          "M-206 -88L-132 -18L-36 -119Q54 -22 173 24Q230 36 213 103H-201Z",
          paper,
          navy,
          8,
        ) +
          path("M-200 47Q40 68 217 50V103H-200Z", red) +
          path("M-199 -71L-87 9H-199Z", blue) +
          repeat(4, (i) =>
            move(-16 + 27 * i, -81 + 17 * i, 38, box(-6, -9, 13, 53, 6, navy)),
          ) +
          ink("M-186 83H191", paper, 7),
      ),
    ),
  "du-lieu-ban": () =>
    wheel(ring(202, mint, 2) + radial(44, dot(0, -219, 3, paper))) +
    repeat(5, (i) =>
      box(
        -157 + i * 67,
        137 - [86, 172, 136, 234, 283][i],
        46,
        [86, 172, 136, 234, 283][i],
        10,
        [mint, honey][i % 2],
      ),
    ) +
    drift(ink("M-168 -40L-75 -134L-14 -81L88 -184H46M88 -184V-140", paper, 10)),
  "luu-luong": () =>
    wheel(
      oval(218, 202, blue, 4) +
        repeat(14, (i) =>
          move(
            0,
            0,
            i * 26,
            ink("M0 -208Q-107 -68 35 22T0 202", i % 2 ? red : blue, 5) +
              dot(0, 202, 11, navy),
          ),
        ),
    ) +
    dot(0, 0, 61, navy) +
    spark(0, 0, 45, honey),
  "hieu-suat": () =>
    wheel(radial(60, box(0, -230, 4, 16, 1, paper))) +
    repeat(
      4,
      (i) =>
        `<circle fill="none" r="${174 - i * 35}" stroke="${[honey, red, mint, paper][i]}" stroke-width="26" stroke-linecap="round" stroke-dasharray="${[912, 546, 501, 252][i]} 1200" transform="rotate(-90)"/>`,
    ) +
    spark(0, 0, 42, mint),
};

const cloudlet = path(
  "M-147 72A58 58 0 1 1 -112 -40A103 103 0 0 1 87 -74A64 64 0 0 1 144 72Z",
  paper,
);
const waves = repeat(7, (i) =>
  ink(
    `M-201 ${66 + i * 19}q36 -27 66 0t66 0t66 0t66 0t66 0t66 0`,
    i % 2 ? mint : paper,
    7,
  ),
);
// Railway poster, front elevation. The rails and gantries share a vanishing point.
function express() {
  const window = box(-117, -112, 234, 110, 17, "url(#glass)");
  const lamp = (x) =>
    move(
      x,
      62,
      0,
      dot(0, 0, 21, navy) +
        dot(0, 0, 16, honey) +
        dot(0, 0, 11, "#fffee3") +
        '<circle class="beam" r="67" fill="url(#beam)"/>',
    );
  return (
    `<defs>
 <clipPath id="panorama"><circle r="245"/></clipPath>
 <clipPath id="windscreen">${window}</clipPath>
 <linearGradient id="sky" x2="0" y2="1"><stop stop-color="#f37939"/><stop offset=".64" stop-color="#ffe78e"/></linearGradient>
 <linearGradient id="glass" x2=".2" y2="1"><stop stop-color="#132e40"/><stop offset=".65" stop-color="#1e5861"/><stop offset="1" stop-color="#53b5a6"/></linearGradient>
 <linearGradient id="enamel" x2="0" y2="1"><stop stop-color="#249788"/><stop offset=".52" stop-color="#0c5a51"/><stop offset="1" stop-color="#07313b"/></linearGradient>
 <radialGradient id="beam"><stop stop-color="white"/><stop offset=".22" stop-color="#ffe885" stop-opacity=".78"/><stop offset="1" stop-color="#fe913600"/></radialGradient>
 </defs>` +
    ring(255, pine, 2) +
    `<g clip-path="url(#panorama)">` +
    dot(0, 0, 245, "url(#sky)") +
    dot(0, -51, 166, "#fff2b8") +
    repeat(
      2,
      (j) =>
        `<g class="skyline row${j}">` +
        repeat(32, (i) => {
          const y = -Math.round(
            75 + 45 * Math.sin((i % 6) * 2.7 + j * 1.7) + j * -54,
          );
          return (
            box(i * 24 - 340, y, 26, 230, 1, j ? "#226060" : "#d67639") +
            box(i * 24 - 336, y + 9, 13, 3, 1, honey)
          );
        }) +
        "</g>",
    ) +
    path("M-270 47H270V280H-270Z", navy) +
    path("M-18 36L-240 273H240L18 36Z", "#3e5060") +
    repeat(
      6,
      (i) =>
        `<g class="tie" style="animation-delay:-${i * 0.16}s">${path("M-226 250H226L201 224H-201Z", navy)}</g>`,
    ) +
    repeat(
      2,
      (i) =>
        `<g transform="scale(${i ? 1 : -1} 1)">` +
        path("M10 36L191 264H159L8 36Z", paper) +
        path("M9 36L172 264H157L7 36Z", red) +
        ink("M-17 28L238 -185", pine, 3) +
        ink("M0 27L92 -272", pine, 3) +
        repeat(
          2,
          (k) =>
            `<g class="gantry" style="animation-delay:-${k * 1.3}s">${path("M247 114V-222H256V118Z M88 -214H253V-205H88Z", navy) + ink("M252 -133L184 -214", navy, 5) + box(224, -62, 15, 42, 5, navy) + dot(231, -51, 4, honey)}</g>`,
        ) +
        repeat(
          4,
          (k) =>
            `<g class="rush" style="animation-delay:-${k * 0.29}s">${ink("M148 " + (k * 27 - 72) + "L302 " + (k * 46 - 141), paper, 2 + k)}</g>`,
        ) +
        "</g>",
    ) +
    move(
      0,
      -6,
      0,
      box(-111, 71, 222, 82, 18, navy) +
        box(-137, -167, 274, 286, 56, "url(#enamel)") +
        box(-96, -172, 192, 13, 6, pine) +
        box(-63, -156, 126, 25, 6, navy) +
        repeat(13, (i) =>
          box(-51 + 8 * i, -148, 5, i % 3 === 0 ? 6 : 10, 1, honey),
        ) +
        box(-123, -118, 246, 122, 21, paper) +
        window +
        '<g clip-path="url(#windscreen)"><g class="reflection">' +
        path(
          "M-195 0L-112 -119H-69L-152 0ZM-136 0L-53 -119H-43L-126 0Z",
          "#c5fff975",
        ) +
        "</g></g>" +
        box(-5, -118, 10, 122, 0, paper) +
        ink("M-88 -7L-45 -41M36 -7L79 -41", navy, 5) +
        path("M-137 17Q0 48 137 17V36Q0 71 -137 36Z", red) +
        ink("M-137 39Q0 74 137 39", paper, 4) +
        box(-48, 71, 96, 26, 6, navy) +
        lines(-38, 76, 76, 3, pine, 7) +
        box(-79, 109, 158, 19, 5, "#1d2432") +
        lamp(-92) +
        lamp(92),
    ) +
    "</g>"
  );
}

const collectionC = {
  troi: () =>
    move(
      41,
      -48,
      0,
      dot(0, 0, 128, honey) + wheel(radial(18, box(-6, -183, 12, 35, 5, red))),
    ) + drift(move(-14, 81, 0, cloudlet)),
  bien: () =>
    starField +
    move(
      0,
      0,
      0,
      path("M-69 71L-42 -109H42L69 71Z", paper) +
        path("M-62 5L47 -54L54 -14L-65 49Z", red) +
        box(-52, -162, 104, 55, 4, honey) +
        path("M-68 -165L0 -218L68 -165Z", red) +
        drift(path("M0 -140L231 -217V-63ZM0 -140L-229 -210V-64Z", "#ffda5555")),
    ) +
    waves,
  "luong-mua": () =>
    drift(move(0, -69, 0, cloudlet)) +
    repeat(7, (i) =>
      move(
        -147 + 47 * i,
        47 + (i % 2) * 37,
        13,
        box(-7, 0, 14, 83, 6, mint) + dot(0, 104, 7, honey),
      ),
    ),
  "hanh-tinh": () =>
    starField +
    wheel(
      repeat(
        4,
        (i) =>
          ring(85 + i * 45, "#97c8ff", 2) +
          move(
            0,
            0,
            i * 114,
            dot(
              0,
              -85 - i * 45,
              [10, 17, 20, 26][i],
              [red, mint, blue, honey][i],
            ),
          ),
      ),
    ) +
    dot(0, 0, 60, honey) +
    radial(18, dot(0, -68, 4, red)),
  "tram-khong-gian": () =>
    starField +
    drift(
      move(
        0,
        -9,
        32,
        path("M-62 59L-102 139L-40 95H40L102 139L62 59Z", red) +
          path("M-52 98Q-105 -122 0 -222Q105 -122 52 98Z", paper) +
          path("M-57 -128Q-33 -195 0 -224Q38 -183 57 -128Z", red) +
          dot(0, -47, 39, navy) +
          dot(0, -47, 30, mint) +
          path("M-34 105Q-45 151 0 236Q45 151 34 105Z", honey) +
          path("M-16 105L0 187L16 105Z", red),
      ),
    ),
  trang: () =>
    starField +
    dot(0, 0, 162, paper) +
    dot(56, -35, 136, navy) +
    wheel(
      ring(204, paper, 1) +
        ring(211, paper, 2) +
        radial(8, spark(0, -207, 18, honey)),
    ) +
    drift(spark(32, -34, 55)),
  "duong-sat": express,
  nghi: () =>
    dot(0, -48, 159, honey) +
    hills +
    waves +
    drift(
      path("M-92 5H89L63 32H-65Z", red) +
        path("M-4 0V-118L-75 0Z M6 -94V0H68Z", paper),
    ),
  "di-bo": () =>
    repeat(7, (i) => ring(159 + i * 13, pine, 2)) +
    dot(52, -76, 100, red) +
    hills +
    drift(
      path("M-73 138L0 8L93 138Z", honey, navy, 5) +
        path("M-27 138L0 52L38 138Z", red),
    ),
  pho: () =>
    sunDisc +
    move(
      0,
      6,
      0,
      dot(0, 0, 183, paper) +
        dot(0, 0, 160, "#b44e21") +
        repeat(14, (i) => move(0, 0, i * 16, oval(146, 57, "#ffcc75", 6))) +
        repeat(6, (i) =>
          move(
            0,
            0,
            i * 60,
            dot(0, -92, 37, i % 2 ? pine : red) +
              dot(0, -92, 24, i % 2 ? mint : paper),
          ),
        ),
    ) +
    drift(
      move(
        117,
        -56,
        34,
        box(0, -207, 11, 419, 4, navy) + box(25, -207, 11, 419, 4, navy),
      ),
    ),
  tra: () =>
    dot(-28, -17, 183, "#fbb95f") +
    move(126, 8, 0, ring(67, pine, 22)) +
    path("M-158 -40H136Q129 153 -7 153Q-143 153 -158 -40Z", pine) +
    move(-12, -38, 0, oval(139, 34, paper, 16) + oval(115, 21, honey, 18)) +
    drift(
      repeat(3, (i) =>
        move(i * 56 - 73, -95, 0, ink("M0 0Q36 -28 0 -61T0 -121", paper, 10)),
      ),
    ) +
    box(-173, 151, 342, 14, 6, pine),
  banh: () =>
    starField +
    repeat(3, (i) =>
      move(
        0,
        93 - 89 * i,
        0,
        box(
          -178 + i * 29,
          -29,
          356 - i * 58,
          100,
          15,
          i % 2 ? red : "#792b31",
        ) +
          box(-178 + i * 29, -26, 356 - i * 58, 34, 12, paper) +
          repeat(7, (j) =>
            box(
              -178 + i * 29 + ((356 - i * 58) * j) / 7,
              -19,
              (356 - i * 58) / 7,
              46,
              16,
              paper,
            ),
          ),
      ),
    ) +
    repeat(3, (i) =>
      move(
        -68 + i * 68,
        -170,
        0,
        box(-9, -16, 18, 72, 3, blue) +
          drift(path("M0 -74Q-41 -23 0 -20Q39 -23 0 -74Z", red)),
      ),
    ) +
    box(-206, 162, 412, 18, 7, navy),
};

const art = {
  ...collectionA,
  ...collectionB,
  ...collectionC,
  sen: () => sen,
  film: () => film,
  "vu-tru": () => cosmos,
  gom: () => gom,
  echo: () => echo,
  nhua: () => nhua,
  mau: () => mau,
  dot: () => surf,
  dang: () => {
    const lamp = (x, y, k, c) => {
      // Swing each cord from its own hook on the same circular frame.
      const hookY = -Math.sqrt(240 ** 2 - x ** 2);
      const anchor = (hookY - y) / k;
      return (
        dot(x, hookY, 5, "#ffdf93") +
        `<g transform="translate(${x} ${y}) scale(${k})"><g class="bob" style="transform-origin:0 ${anchor}px">
    <path d="M0 ${anchor}V-96M0 96V158" stroke="#ffc984" stroke-width="2"/>
    ${dot(0, 0, 144, "url(#flare)")}
    <ellipse rx="84" ry="98" fill="${c}"/>
    <ellipse rx="79" ry="92" fill="url(#silk)"/>
    ${repeat(3, (i) => `<ellipse rx="${22 + i * 24}" ry="96" fill="none" stroke="#9f292b" stroke-opacity=".7" stroke-width="2"/>`)}
    ${box(-21, -101, 42, 12, 3, "#ffe399")}${box(-22, 89, 44, 12, 3, "#feb655")}
    ${radial(8, path("M0 -38 Q17 -22 0 -4Q-17 -22 0 -38", "#fff3a5"))}
    ${box(-7, 118, 14, 40, 4, "#ff7841")}${dot(0, 116, 7, "#ffe997")}</g></g>`
      );
    };
    return (
      `<defs><radialGradient id="flare"><stop stop-color="#fa5221" stop-opacity=".88"/><stop offset="1" stop-color="#ff8c12" stop-opacity="0"/></radialGradient><radialGradient id="silk"><stop stop-color="#fff5ad"/><stop offset=".52" stop-color="#ffaf30"/><stop offset="1" stop-color="#ff572b" stop-opacity=".05"/></radialGradient></defs>
    <style>@media(prefers-reduced-motion:no-preference){.bob{animation:lamp 4.4s ease-in-out infinite alternate}g:nth-child(even)>.bob{animation-delay:-3s}@keyframes lamp{from{rotate:-3.6deg}to{rotate:3.6deg}}}</style>` +
      dot(63, -51, 143, "#ffe7ab") +
      dot(85, -71, 134, "#fcb975") +
      ring(240, "#ffbf6b80", 1.3) +
      ring(232, "#ffcf7b42") +
      lamp(-153, -79, 0.67, "#f76a32") +
      lamp(157, -109, 0.54, "#c92a29") +
      lamp(112, 60, 0.93, "#e54a28") +
      lamp(-51, 5, 1.29, "#e62a1e")
    );
  },
  in: () =>
    move(0, 0, -10, box(-188, -214, 376, 428, 1, "#152c6a")) +
    move(
      0,
      0,
      7,
      box(-176, -214, 352, 428, 1, "#ff6236") +
        box(-161, -197, 322, 394, 0, "#ffedb3") +
        '<g class="overprint">' +
        repeat(15, (i) =>
          move(
            0,
            0,
            i * 12,
            '<ellipse rx="48" ry="152" fill="none" stroke="#17389c" stroke-width="6"/>',
          ),
        ) +
        "</g>" +
        dot(0, 0, 56, "#ff643a") +
        dot(0, 0, 29, "#ffeeca") +
        repeat(2, (i) => box(-144, -176 + i * 342, 288, 8, 0, "#14357a")),
    ),
  khoi: () =>
    dot(16, -54, 169, "#ff8056") +
    ring(228, "#146678") +
    repeat(14, (i) =>
      path(
        `M-230 ${54 + i * 11}q73 -35 155 0t155 0t150 0`,
        "none",
        i < 6 ? "#167980" : "#193860",
        7,
      ),
    ) +
    '<g class="sail">' +
    path("M-122 18H122L83 55H-78Z", "#102d52") +
    path("M-13 -194L-106 4H-13Z", "#ffedc9") +
    path("M-1 -185Q100 -86 93 3H-1Z", "#fff8df") +
    path("M-14 -154L-74 -100H-14Z", "#193860") +
    path("M0 -55H74L85 -25H0Z", "#e84127") +
    "</g>" +
    repeat(4, (i) =>
      move(
        80 + i * 35,
        -155 + i * 11,
        10,
        path("M-17 0Q-6 -1 0 8 Q6 -1 17 0", "none", "#193860", 3),
      ),
    ),
  phin: () =>
    dot(0, 0, 221, "#d3753d") +
    ring(235, "#ffa060") +
    move(
      -14,
      0,
      20,
      box(116, -54, 137, 108, 48, "#ffedbd") +
        box(127, -29, 98, 58, 27, "#a24b27") +
        dot(0, 0, 170, "#ffefc9") +
        dot(0, 0, 148, "#8d3d1e") +
        dot(0, 0, 136, "#b95923") +
        '<g class="cream">' +
        repeat(12, (i) =>
          move(
            0,
            0,
            i * 30,
            path(
              "M0 0C-88 -73 -5 -140 28 -101 C-13 -98 -36 -60 0 0",
              "#ffe3aa",
            ),
          ),
        ) +
        dot(0, 0, 21, "#ffe9bd") +
        "</g>",
    ),
  chay: () =>
    move(
      0,
      0,
      -26,
      repeat(
        6,
        (i) =>
          `<rect x="${-226 + i * 22}" y="${-182 + i * 22}" width="${452 - i * 44}" height="${364 - i * 44}" rx="${182 - i * 22}" fill="none" stroke="#0a3768" stroke-width="15"/>`,
      ) +
        '<rect class="lap" x="-226" y="-182" width="452" height="364" rx="182" fill="none" stroke="#fc5723" stroke-width="18" stroke-dasharray="112 1384" pathLength="1496"/>' +
        path("M0 -105L-82 26H-10L-23 111L80 -15H4L41 -105Z", "#ff5425") +
        repeat(4, (i) =>
          box(-262, 75 + i * 23, 175 - i * 24, 10, 2, "#ff5425"),
        ),
    ),
  tan: () =>
    ring(236, "#75f9c566") +
    ring(213, "#96ffd24d") +
    radial(60, box(-1, -229, 2, 9, 0, "#6fae99")) +
    '<g class="osc">' +
    repeat(42, (i) =>
      path(
        `M-237 ${i * 4 - 90} C-123 ${-220 + i * 9} -105 ${260 - i * 8} 0 0 S115 ${i * 10 - 262} 237 ${86 - i * 4}`,
        "none",
        i < 20 ? "#5afcc4" : "#ff9769",
        2,
      ),
    ) +
    "</g>" +
    dot(0, 0, 12, "#fffbdf"),

  nep: () =>
    move(-62, 6, -18, fabric("#f5c192")) + move(30, 6, 13, fabric("#d7452e")),
  signal: () =>
    repeat(
      68,
      (i) =>
        `<ellipse rx="238" ry="74" transform="rotate(${i * 2.65}) translate(${Math.sin(i / 7) * 28} 0)" stroke="${i < 34 ? "#ebff59" : "#ff8bdf"}" stroke-width="2.4" fill="none"/>`,
    ) + dot(0, 0, 24, "#efff79"),
  may: () =>
    `<clipPath id="a"><rect x="-235" y="-240" width="470" height="480" rx="220"/></clipPath><g clip-path="url(#a)">` +
    box(-240, -250, 480, 510, 0, "#ffdec1") +
    dot(54, -117, 66, "#ec6843") +
    ["#efaf91", "#abaf93", "#6e9c8f", "#337c74", "#16524e", "#0d3736"]
      .map((c, i) =>
        move(
          0,
          i * 52 - 90,
          0,
          path(
            "M-250 2" +
              repeat(
                32,
                (j) =>
                  ` L${-250 + j * 16} ${45 * Math.sin(j * 0.21 + i * 3) + 14 * Math.sin(j * 0.68 + i) + 5 * Math.cos(i + j * 5)}`,
              ) +
              "V400H-250Z",
            c,
          ),
        ),
      )
      .join("") +
    repeat(12, (i) =>
      move(
        i * 20 - 178,
        160 + Math.sin(i / 3) * 32,
        i - 6,
        path(
          "M0 -80L-11 -38H-6L-18 -12H-12L-22 14H22L12 -12H18L6 -38H11Z",
          "#0a3432",
        ),
      ),
    ) +
    "</g>",
  khung: () =>
    move(
      0,
      0,
      -12,
      box(-182, -144, 82, 48, 8, "#978e81") +
        box(84, -163, 81, 48, 12, "#d7d3cb") +
        box(-222, -129, 444, 271, 22, "url(#metal)") +
        box(-222, -64, 444, 182, 9, "#121319") +
        box(-199, -108, 67, 25, 7, "#1b2021") +
        dot(167, -90, 10, "#ec4e22") +
        move(
          17,
          20,
          0,
          dot(0, 0, 153, "#090c0f") +
            ring(152, "#98968f", 6) +
            repeat(7, (i) => ring(104 + i * 6, "#56545a", 2)) +
            dot(0, 0, 99, "url(#lens)") +
            ring(88, "#798587", 3) +
            dot(-28, -37, 16, "#fff8") +
            dot(42, 43, 24, "#cc88ef33"),
        ),
    ),
  bep: () =>
    dot(0, 0, 218, "#fff1c8") +
    ring(196, "#24564c", 5) +
    ring(179, "#24564c", 2) +
    dot(0, 0, 162, "#ec8c38") +
    repeat(23, (i) =>
      move(
        Math.sin(i) * 32,
        Math.cos(i) * 26,
        i * 12,
        ring(78 + i * 2, "#ffda77", 3),
      ),
    ) +
    repeat(8, (i) =>
      move(
        Math.sin(i * 2) * 101,
        Math.cos(i * 2) * 98,
        i * 36,
        box(-19, -35, 44, 74, 17, i % 2 ? "#be3524" : "#467842") +
          path("M-8 -16L14 6M-8 0L11 19", "none", "#fcda86", 3),
      ),
    ) +
    dot(15, 10, 64, "#fff7db") +
    dot(10, 2, 35, "#ffa91d") +
    move(
      128,
      -18,
      18,
      box(-9, -242, 12, 490, 5, "#432210") +
        box(12, -242, 12, 490, 5, "#432210"),
    ),
  "du-lieu": () =>
    box(-220, -216, 440, 432, 220, "#fffaf1") +
    repeat(12, (i) =>
      box(
        i * 34 - 206,
        170 - 300 * Math.pow(Math.sin(i * 0.26), 2) - 36,
        29,
        36 + 300 * Math.pow(Math.sin(i * 0.26), 2),
        16,
        i % 3 === 0 ? "#ff622b" : "#214be4",
      ),
    ) +
    move(103, -107, 15, radial(12, box(-5, -86, 10, 83, 5, "#ffbb00"))),
  moc: () =>
    move(
      35,
      -3,
      14,
      box(-144, -182, 321, 405, 12, "#b8a68a") +
        box(-145, -192, 320, 401, 10, "#dac6a4"),
    ) +
    move(
      -19,
      -7,
      -13,
      box(-156, -188, 315, 415, 16, "#1c382b") +
        box(-149, -185, 305, 406, 14, "#fff1c5") +
        box(-158, -202, 314, 410, 11, "#2e674e") +
        box(-137, -201, 4, 408, 1, "#204737") +
        box(113, -202, 11, 409, 3, "#db9054") +
        ring(72, "#f7d79a", 3) +
        radial(14, path("M0 -61L4 -13H-4Z", "#f7d79a")) +
        box(-49, 139, 98, 5, 2, "#ebcd99"),
    ),
  lac: (bird) =>
    ring(246, "#e5ac59", 2) +
    ring(240, "#ffdb97") +
    radial(
      60,
      path("M-12.3 -235L0 -219L12.3 -235Z", "none", "#edb869", 1.5) +
        dot(0, -230, 2, "#ffe8b1"),
    ) +
    ring(214, "#d49c53", 2) +
    ring(208, "#f5d28c") +
    ring(124, "#e8b66e", 2) +
    ring(119, "#f1c57f") +
    radial(48, dot(0, -111, 2.5, "#ffdb97")) +
    ring(103, "#ffd899") +
    radial(14, path("M0 -96L14 -31H-14Z", "#ffe1a0")) +
    dot(0, 0, 36, "#ffe1a0") +
    // Only the outer group spins. Each bird keeps its own angular offset.
    `<g class="flock">${radial(6, `<path d="${bird}" fill-rule="evenodd" transform="translate(0 -162) scale(.64)" fill="#ffe3a6"/>`)}</g>`,
  net: () =>
    move(
      -60,
      -40,
      15,
      radial(14, box(-27, -202, 54, 204, 27, "#6027d8")) +
        dot(0, 0, 61, "#ffdf51"),
    ) +
    move(
      91,
      83,
      -20,
      radial(7, box(-40, -145, 80, 148, 45, "#ff492e")) +
        dot(0, 0, 45, "#371644"),
    ),
  sao: () =>
    repeat(130, (i) =>
      dot(
        Math.sin(i * 127) * 246,
        Math.cos(i * 13) * 230,
        i % 17 === 1 ? 4 : 1.4,
        "#ffe8b8",
      ),
    ) +
    dot(0, 0, 147, "url(#moon)") +
    move(
      0,
      0,
      -31,
      repeat(
        8,
        (i) =>
          `<ellipse rx="${216 + 4 * i}" ry="${52 + i * 2}" fill="none" stroke="#f8bfff" stroke-width="2" stroke-dasharray="470 540"/>`,
      ),
    ) +
    dot(167, -165, 21, "#ffc382"),
  nhip: () =>
    repeat(3, (i) =>
      move(
        (i - 1) * 50,
        (i - 1) * 107,
        -13,
        box(-181, -51, 362, 101, 23, ["#c5bcff", "#5b39de", "#20144a"][i]) +
          dot(-129, 0, 26, "#f4efff") +
          path("M-141 0L-132 10 -115 -9", "none", "#452bc2", 7) +
          box(-79, -17, 187, 13, 6, "#fff") +
          box(-79, 9, 110, 10, 5, "#fff8"),
      ),
    ),
  la: () =>
    dot(0, 0, 212, "#c9dd90") +
    move(
      0,
      -4,
      -20,
      repeat(
        7,
        (i) =>
          leaf(-18 + i * 6, i * 55 - 144, i % 2 ? "#41732e" : "#193e22") +
          move(
            0,
            i * 55 - 144,
            0,
            `<g transform="scale(-1 1)">${leaf(-11 + i * 6, 0, "#60933a")}</g>`,
          ),
      ) + box(-4, -167, 8, 399, 4, "#284920"),
    ),
  dia: () =>
    record +
    move(
      169,
      -16,
      17,
      box(-17, -192, 34, 288, 15, "#f7dcc1") +
        dot(0, -175, 33, "#7c655e") +
        box(-23, 67, 46, 81, 5, "#721e44"),
    ),
  relay: () =>
    move(
      0,
      0,
      30,
      repeat(10, (i) =>
        move(
          0,
          i * 23 - 110,
          0,
          path(
            "M0 -104L180 0 0 104 -180 0Z",
            i === 0 ? "#165949" : "#0a2c2d",
            "#86eada",
            2,
          ) + dot(127, 14, 4, "#cef470"),
        ),
      ),
    ),
};
export function coverArt(id, bird, product) {
  let body = art[id](bird);
  if (product !== undefined) {
    if (id === "nep") body = fabric(["#d7452e", "#f5c192", "#93aec0"][product]);
    if (id === "khung")
      body = body.replace(
        "url(#metal)",
        ["url(#metal)", "#484850", "#b77a47"][product],
      );
    if (id === "dia")
      body = record.replace(
        "#f64936",
        ["#f64936", "#acd7fd", "#ed9cff"][product],
      );
    if (id === "moc" && product === 1)
      body =
        path("M-85 -81V-142A85 85 0 0 1 85 -142V-81", "none", "#957f55", 24) +
        box(-172, -109, 344, 330, 18, "#d6b989") +
        move(
          0,
          50,
          0,
          radial(14, path("M0 -70L6 -15H-6Z", "#204737")) +
            dot(0, 0, 19, "#204737"),
        );
    if (id === "moc" && product === 2)
      body = body.replace("#2e674e", "#964326");
  }
  // Move parts of the illustration independently inside the SVG.
  let rules = "";
  if (product === undefined) {
    if (id === "dia")
      body = body.replace(
        "<g transform=",
        '<circle cx="32" cy="0" r="9" fill="#ffecbf"/><g transform=',
      );
    rules = motionFor(id);
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-270 -270 540 540">
    <defs>
      <linearGradient id="metal" x2="1" y2=".2"><stop stop-color="#777"/><stop offset=".35" stop-color="#fff"/><stop offset=".9" stop-color="#b5afa7"/><stop offset="1" stop-color="#777"/></linearGradient>
      <radialGradient id="lens"><stop stop-color="#131821"/><stop offset=".34" stop-color="#202435"/><stop offset=".64" stop-color="#565786"/><stop offset=".88" stop-color="#151725"/><stop offset="1" stop-color="#33424f"/></radialGradient>
      <radialGradient id="moon" cx=".26" cy=".2" r=".76"><stop stop-color="#fff7dd"/><stop offset=".24" stop-color="#dfaaee"/><stop offset=".64" stop-color="#6656d9"/><stop offset="1" stop-color="#181239"/></radialGradient>
    </defs>${rules}${body}</svg>`;
}
