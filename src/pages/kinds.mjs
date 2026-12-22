import { sectorBlocks, sectors } from "../sectors.mjs";
// Group by the task a visitor can perform. Themes and colourways are separate.
const group = (family, id, vi, en, items) => ({
  family,
  id,
  vi,
  en,
  items: items.split(" "),
});
export const blockGroups = [
  group("ui", "headers", "Đầu trang", "Headers", "delta-header pulse-header"),
  group(
    "ui",
    "navigation",
    "Thanh menu",
    "Navigation",
    "alpine-dock prism-rail",
  ),
  group(
    "ui",
    "footers",
    "Chân trang",
    "Footers",
    "halo-footer meridian-footer",
  ),
  group(
    "ui",
    "panels",
    "Thẻ nội dung",
    "Content cards",
    "tide-forecast opal-ticket",
  ),
  ...sectors.map(([id, vi, en]) =>
    group(
      "ui",
      "sector-" + id,
      vi,
      en,
      sectorBlocks
        .filter((b) => b.sector === id && b.kind !== "scene")
        .map((b) => b.id)
        .join(" "),
    ),
  ),
  group(
    "ui",
    "landing",
    "Giới thiệu",
    "Landing",
    "hero-split hero-centered bento-portfolio feature-grid testimonials team-grid faq-accordion",
  ),
  group(
    "ui",
    "store",
    "Sản phẩm & giá",
    "Products & pricing",
    "product-grid product-card pricing-table shop",
  ),
  group(
    "ui",
    "orders",
    "Giỏ hàng & đơn",
    "Cart & orders",
    "cart-drawer checkout-form invoice-card order-tracker orders-table",
  ),
  group(
    "ui",
    "account",
    "Tài khoản",
    "Accounts",
    "login-form signup-form profile-card",
  ),
  group(
    "ui",
    "forms",
    "Biểu mẫu",
    "Forms",
    "contact-form newsletter-form booking-form",
  ),
  group(
    "ui",
    "events",
    "Sự kiện",
    "Events",
    "event-card festival-timetable prism-pass seat-map race-bib",
  ),
  group(
    "ui",
    "data",
    "Dữ liệu & công cụ",
    "Data & tools",
    "analytics-overview activity-feed kanban-board command-workspace api-workbench telemetry-console network-atlas",
  ),
  group(
    "ui",
    "calculators",
    "Đo lường",
    "Measurements",
    "race-pace brew-dial tide-chart",
  ),
  group(
    "ui",
    "study",
    "Học tập",
    "Learning",
    "research-reader learning-roadmap climate-observatory field-guide",
  ),
  group(
    "assets",
    "lab-scenes",
    "Minh họa tương tác",
    "Interactive illustrations",
    sectorBlocks
      .filter((b) => b.kind === "scene")
      .map((b) => b.id)
      .join(" "),
  ),
  group(
    "assets",
    "music",
    "Âm thanh & ánh sáng",
    "Sound & light",
    "vinyl-deck step-sequencer laser-console wave-tuner",
  ),
  group(
    "assets",
    "graphics",
    "Chữ & poster",
    "Type & posters",
    "type-stage meme-caption rave-poster print-layers",
  ),
  group(
    "assets",
    "objects",
    "Vật thể 3D",
    "3D objects",
    "aperture-camera isometric-desk material-lab",
  ),
  group(
    "assets",
    "landscape",
    "Phong cảnh",
    "Landscapes",
    "terrain-postcards bamboo-atelier river-postcard lantern-river",
  ),
  group(
    "background",
    "space",
    "Vũ trụ",
    "Space",
    "star-atlas galactic-current",
  ),
  group(
    "background",
    "heritage",
    "Đông Sơn",
    "Đông Sơn",
    "dong-son-drum dong-son-orbit",
  ),
  group(
    "background",
    "holiday",
    "Giáng sinh",
    "Christmas",
    "christmas-tree snowman-lantern",
  ),
];
const groupIndex = new Map(
  blockGroups.flatMap((g) => g.items.map((id) => [id, g])),
);
export const groupFor = (id) => groupIndex.get(id);
export const kind = (id) => groupFor(id)?.family;

// Independent from visual style and industry. "Body" also includes data and forms.
export const placements = [
  ["header", "Đầu trang", "Header"],
  ["menu", "Thanh menu", "Navigation"],
  ["body", "Thân trang", "Body"],
  ["content", "Nội dung", "Content"],
  ["form", "Biểu mẫu", "Forms"],
  ["data", "Dữ liệu", "Data"],
  ["footer", "Chân trang", "Footer"],
  ["assets", "Tương tác", "Interactive"],
  ["background", "Hình nền", "Background"],
];
const fields = new Set(
  "checkout-form booking-form newsletter-form contact-form login-form signup-form news-alerts editorial-inbox print-membership resort-inbox ticket-lettering city-poll dish-poll short-film-ballot issue-priority tea-notes guest-badge promo-slots bakery-slots delivery-window sample-notes stargazing-log icing-text signal-quiz creative-vote orbit-question paper-search".split(
    " ",
  ),
);
const metrics = new Set(
  "orders-table invoice-card order-tracker analytics-overview kanban-board activity-feed telemetry-console network-atlas tide-chart local-forecast coast-station wind-vane swell-lab tide-window hourly-sun humidity-bars rain-watch rain-days rain-volume reservoir-level station-events sales-spark sales-mix sales-leaders sales-target visit-grid referrer-list conversion-path session-log work-capacity workload-mix task-rank sprint-history cloud-cost region-ping cpu-scope sensor-records cpm-budget channel-share ad-delivery campaign-plan market-price district-report climate-observatory wave-scope parcel-progress planet-scale trail-distance trail-profile tide-forecast".split(
    " ",
  ),
);
const roleByGroup = new Map([
  ["headers", "header"],
  ["navigation", "menu"],
  ["footers", "footer"],
]);
const formSuffixes = new Set([
  "note",
  "journal",
  "log",
  "slots",
  "vote",
  "tags",
  "agenda",
  "check",
]);
const dataSuffixes = new Set([
  "bars",
  "score",
  "balance",
  "divide",
  "laps",
  "pace",
  "goal",
  "ratio",
  "area",
  "distance",
  "range",
  "threshold",
  "band",
]);

function classify(group, id) {
  if (group.family !== "ui") return group.family;
  const primary = roleByGroup.get(group.id);
  if (primary) return primary;
  const suffix = id.startsWith("lab-") ? id.split("-").at(-1) : "";
  if (fields.has(id) || formSuffixes.has(suffix)) return "form";
  if (metrics.has(id) || dataSuffixes.has(suffix)) return "data";
  return "content";
}
const placementIndex = new Map();
for (const [id, group] of groupIndex)
  placementIndex.set(id, classify(group, id));
export const placementOf = (id) => placementIndex.get(id);
export const inPlacement = (id, slot) =>
  slot === "all" ||
  (slot === "body"
    ? ["content", "data", "form"].includes(placementOf(id))
    : placementOf(id) === slot);
