/**
 * An original Đông Sơn bird motif drawn with an elongated beak, a ring eye,
 * and the straight, incised feathers of a bronze drum engraving.
 * Coordinates fit the centered viewBox -100 -43 200 86.
 * The even-odd cuts work in both SVG and Canvas.
 */
export const dongSonBirdFillRule = "evenodd" as const;

const dongSonBirdBody = [
  // Silhouette: feathered tail, double-curved neck, crest, and needle beak.
  "M-96 -9 L-49 4 Q-27 10 -11 4 Q2 0 6 -13",
  "Q9 -24 17 -27 Q22 -29 30 -27 L98 -29 L99 -26",
  "L40 -22 Q23 -20 18 -13 C13 -4 8 9 -6 15",
  "Q-28 25 -61 19 L-100 12 Z",
  "M-8 -20 L-3 -29 L0 -29 L-4 -20 L-1 -20 L4 -29 L7 -29 L3 -20",
  "L6 -20 L11 -29 L14 -29 L8 -17 L3 -15 L-9 -15 Z",
  // Ring eye, beak slit, and the long hollow line under the neck.
  "M26 -21a4.2 4.2 0 1 0 -8.4 0a4.2 4.2 0 1 0 8.4 0Z",
  "M23.4 -21a1.6 1.6 0 1 0 -3.2 0a1.6 1.6 0 1 0 3.2 0Z",
  "M30 -25L52 -25 31 -22Z",
  "M-43 12 Q-20 17 -7 9 Q6 2 12 -12 Q10 2 1 9",
  "Q-16 23 -45 15Z",
  // Repeated angled channels in the flared tail.
  "M-95 -5l28 8-1.3 2.7-28-8Z",
  "M-97 1l27 7.5-1.3 2.6-27-7.5Z",
  "M-99 7l26 7-1.1 2.5-26-7Z",
  "M-63 4l3 .8-5.2 10.8-3-.8Z",
  "M-56 6l2.8 .8-4.9 10.3-2.7-.7Z",
  "M-49 8l2.7 .7-4.6 9.8-2.6-.6Z",
  // Folded feet trailing behind the lower feathers.
  "M-71 21L-47 32Q-42 34 -38 29L-34 25-30 27-35 33Q-41 39 -50 35L-74 24Z",
  "M-77 28L-49 39Q-40 42 -35 35L-32 38Q-39 45 -50 42L-80 31Z",
].join(" ");

const dongSonBirdWings = [
  [
    // Raised fan: each square tip and horizontal band is carved separately.
    "M-39 4V-24L-48-40H-43L-34-25H-31L-39-40H-34L-25-25H-22",
    "L-30-40H-25L-15-24L-14 3Q-25 6-39 4Z",
    "M-38-20H-21V-17H-38Z",
    "M-38-14H-21V-11H-38Z",
    "M-38-8H-21V-5H-38Z",
    "M-38-2H-21V1H-38Z",
    "M-19-22H-17V2H-19Z",
  ].join(" "),
  [
    // Short opposing fan, aligned with the bands just below the body.
    "M-28 23L-12 20L-12 35L-19 43H-23L-18 35H-20L-27 43H-31",
    "L-25 35H-27L-34 43H-38L-32 33Z",
    "M-27 26L-16 24V26L-28 28Z",
    "M-30 31L-16 29V31L-31 33Z",
  ].join(" "),
] as const;

export const dongSonBirdPath = [dongSonBirdBody, ...dongSonBirdWings].join(" ");
