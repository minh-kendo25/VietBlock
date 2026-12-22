import {glassBlocks} from "./liquid-data.mjs";
export const installOrigin = "https://vietblock.io.vn";
export const installVersion = "0.3.0-pilot";
export const previousInstallVersions = ["0.2.0-pilot", "0.1.0-pilot", "0.0.0-pilot"];
export const installRegistry = "./registry/";

const sectorIds = ["lab-thuy-am-scene","lab-thuy-am-band","lab-thuy-am-log","lab-sua-bien-scene","lab-sua-bien-slots","lab-sua-bien-cart","lab-ran-song-scene","lab-ran-song-layers","lab-ran-song-goal","lab-lang-kinh-scene","lab-lang-kinh-rgb","lab-lang-kinh-dye","lab-mat-kinh-scene","lab-mat-kinh-compare","lab-mat-kinh-extras","lab-van-hoa-scene","lab-van-hoa-stack","lab-van-hoa-note","lab-nha-kinh-scene","lab-nha-kinh-plan","lab-nha-kinh-area","lab-duong-net-scene","lab-duong-net-band","lab-duong-net-log","lab-can-ho-scene","lab-can-ho-range","lab-can-ho-slots","lab-pha-le-scene","lab-pha-le-keys","lab-pha-le-beat","lab-tan-sau-scene","lab-tan-sau-cross","lab-tan-sau-mix","lab-bang-tu-scene","lab-bang-tu-loop","lab-bang-tu-stack","lab-thien-scene","lab-thien-mix","lab-thien-journal","lab-dem-em-scene","lab-dem-em-sleep","lab-dem-em-check","lab-suoi-am-scene","lab-suoi-am-cart","lab-suoi-am-slots","lab-day-dan-scene","lab-day-dan-goal","lab-day-dan-split","lab-dong-tien-scene","lab-dong-tien-balance","lab-dong-tien-bars","lab-vi-so-scene","lab-vi-so-switch","lab-vi-so-divide","lab-lua-bay-scene","lab-lua-bay-dye","lab-lua-bay-qty","lab-tui-gap-scene","lab-tui-gap-pack","lab-tui-gap-extras","lab-san-dien-scene","lab-san-dien-agenda","lab-san-dien-vote","lab-thu-nang-scene","lab-thu-nang-power","lab-thu-nang-bars","lab-nap-scene","lab-nap-speed","lab-nap-compare","lab-don-gio-scene","lab-don-gio-map","lab-don-gio-check","lab-nha-la-scene","lab-nha-la-layers","lab-nha-la-switch","lab-uom-mam-scene","lab-uom-mam-steps","lab-uom-mam-log","lab-bo-hoa-scene","lab-bo-hoa-cart","lab-bo-hoa-note","lab-xe-dien-scene","lab-xe-dien-dye","lab-xe-dien-distance","lab-xe-dap-scene","lab-xe-dap-map","lab-xe-dap-qty","lab-metro-scene","lab-metro-route","lab-metro-qty","lab-men-mau-scene","lab-men-mau-rgb","lab-men-mau-log","lab-phong-anh-scene","lab-phong-anh-route","lab-phong-anh-vote","lab-loang-scene","lab-loang-area","lab-loang-dye","lab-net-chu-scene","lab-net-chu-match","lab-net-chu-goal","lab-ngu-dieu-scene","lab-ngu-dieu-stress","lab-ngu-dieu-loop","lab-du-hoc-scene","lab-du-hoc-check","lab-du-hoc-balance","lab-cham-bong-scene","lab-cham-bong-formation","lab-cham-bong-score","lab-but-toc-scene","lab-but-toc-pace","lab-but-toc-bars","lab-lan-xanh-scene","lab-lan-xanh-laps","lab-lan-xanh-slots","lab-tren-may-scene","lab-tren-may-route","lab-tren-may-note","lab-du-luon-scene","lab-du-luon-map","lab-du-luon-extras","lab-khi-cau-scene","lab-khi-cau-stack","lab-khi-cau-cart","lab-soda-scene","lab-soda-mix","lab-soda-extras","lab-espresso-scene","lab-espresso-ratio","lab-espresso-timer","lab-nho-scene","lab-nho-map","lab-nho-tags","lab-khop-scene","lab-khop-joystick","lab-khop-stack","lab-mat-may-scene","lab-mat-may-threshold","lab-mat-may-tags","lab-drone-scene","lab-drone-distance","lab-drone-route","lab-buong-toi-scene","lab-buong-toi-wipe","lab-buong-toi-log","lab-vet-dem-scene","lab-vet-dem-kelvin","lab-vet-dem-crop","lab-ngoai-canh-scene","lab-ngoai-canh-agenda","lab-ngoai-canh-pack","lab-dong-muc-scene","lab-dong-muc-compare","lab-dong-muc-map","lab-song-uon-scene","lab-song-uon-split","lab-song-uon-layers","lab-thach-nhu-scene","lab-thach-nhu-match","lab-thach-nhu-log","lab-huong-som-scene","lab-huong-som-mix","lab-huong-som-note","lab-serum-scene","lab-serum-stack","lab-serum-compare","lab-sac-moi-scene","lab-sac-moi-dye","lab-sac-moi-cart","lab-meo-scene","lab-meo-tags","lab-meo-slots","lab-dau-chan-scene","lab-dau-chan-route","lab-dau-chan-check","lab-be-ca-scene","lab-be-ca-rgb","lab-be-ca-tank","lab-dan-tre-scene","lab-dan-tre-weave","lab-dan-tre-area","lab-son-mai-scene","lab-son-mai-layers","lab-son-mai-steps","lab-giay-do-scene","lab-giay-do-note","lab-giay-do-qty","lab-phao-scene","lab-phao-rgb","lab-phao-beat","lab-dieu-scene","lab-dieu-compass","lab-dieu-map","lab-mat-na-scene","lab-mat-na-tags","lab-mat-na-note","lab-cat-scene","lab-cat-timer","lab-cat-stack","lab-ghim-scene","lab-ghim-journal","lab-ghim-tags","lab-nhom-scene","lab-nhom-vote","lab-nhom-switch","lab-tan-bang-scene","lab-tan-bang-bars","lab-tan-bang-range","lab-tai-che-scene","lab-tai-che-match","lab-tai-che-goal","lab-khong-khi-scene","lab-khong-khi-threshold","lab-khong-khi-map","lab-xoan-scene","lab-xoan-match","lab-xoan-note","lab-neuron-scene","lab-neuron-reaction","lab-neuron-log","lab-buom-scene","lab-buom-steps","lab-buom-map","lab-parabol-scene","lab-parabol-quadratic","lab-parabol-joystick","lab-lap-phuong-scene","lab-lap-phuong-cube","lab-lap-phuong-area","lab-xac-suat-scene","lab-xac-suat-coin","lab-xac-suat-dice","lab-mi-scene","lab-mi-ratio","lab-mi-timer","lab-mat-ong-scene","lab-mat-ong-compare","lab-mat-ong-extras","lab-kem-scene","lab-kem-cart","lab-kem-vote","lab-trang-suc-scene","lab-trang-suc-dye","lab-trang-suc-note","lab-dong-ho-scene","lab-dong-ho-zone","lab-dong-ho-dye","lab-bong-ram-scene","lab-bong-ram-fit","lab-bong-ram-tags","lab-dai-den-scene","lab-dai-den-kelvin","lab-dai-den-switch","lab-rem-scene","lab-rem-agenda","lab-rem-mix","lab-vung-nhiet-scene","lab-vung-nhiet-band","lab-vung-nhiet-compass","lab-pixel-scene","lab-pixel-weave","lab-pixel-rgb","lab-nhip-tay-scene","lab-nhip-tay-beat","lab-nhip-tay-reaction","lab-tri-nho-scene","lab-tri-nho-memory","lab-tri-nho-score","cinema-bill","cinema-times","cinema-hall","snack-box","festival-screening","festival-passes","short-film-ballot","director-notes","rooftop-zones","rooftop-tickets","ticket-lettering","screening-kit","daily-feature","reader-font","reading-shelf","press-archive","news-wire","district-report","city-poll","news-alerts","magazine-cover","island-stories","print-membership","editorial-inbox","cloud-cost","region-ping","cpu-scope","host-gates","release-stream","cli-reference","issue-priority","deploy-track","wave-scope","device-switches","sensor-records","signal-quiz","billboard-headline","campaign-tone","media-format","campaign-plan","channel-share","cpm-budget","creative-vote","ad-delivery","activation-booth","promo-slots","guest-badge","prize-wallet","headphone-finish","headphone-spec","equalizer","audio-extras","focal-preview","photo-frame","lens-shelf","camera-bag","wood-grain","desk-width","desk-options","delivery-window","leaf-microscope","slide-index","leaf-layers","sample-notes","rock-strata","mineral-hardness","survey-stops","geology-cards","paper-search","citation-card","manuscript-flow","review-priority","produce-bag","market-price","pickup-clock","market-receipt","book-window","book-sample","page-marker","library-rental","sneaker-sort","shoe-dye","shoe-size","parcel-progress","sales-spark","sales-mix","sales-leaders","sales-target","visit-grid","referrer-list","conversion-path","session-log","work-capacity","workload-mix","task-rank","sprint-history","local-forecast","hourly-sun","humidity-bars","rain-watch","coast-station","wind-vane","swell-lab","tide-window","rain-days","rain-volume","reservoir-level","station-events","planet-orbit","planet-scale","planet-facts","orbit-question","mission-card","radio-link","flight-events","launch-clock","lunar-cycle","sky-bearing","stargazing-log","night-equipment","rail-route","rail-car","rail-fare","rail-pass","room-plans","resort-services","resort-day","resort-inbox","trail-profile","trail-guide","trail-load","trail-distance","street-menu","sauce-mix","kitchen-ticket","dish-poll","tea-stories","tea-timer","tea-shelf","tea-notes","cake-bundle","icing-text","bakery-slots","cake-steps"];
export const installBlocks = {
  ...Object.fromEntries(glassBlocks.map(({id,component})=>[id,{component,root:"vb-"+id,rich:true,dependencies:["liquid-frame.tsx"]}])),
  ...Object.fromEntries(sectorIds.map(id=>[id,{component:id.replace(/(^|-)(.)/g,(_,a,b)=>b.toUpperCase()),root:"vb-"+id,rich:true,...(id.startsWith("lab-") && id.endsWith("-scene") ? {dependencies:["optic-frame.tsx","theme-frame.tsx"]} : {})}])),
  "orders-table": { component: "OrdersTable", root: "vb-orders-table", demo: "./demo/orders-install/" },
  "cart-drawer": { component: "CartDrawer", root: "vb-cart", demo: "./demo/commerce/?step=cart" },
  "checkout-form": { component: "CheckoutForm", root: "vb-checkout-card", demo: "./demo/commerce/?step=checkout" },
  "order-tracker": { component: "OrderTracker", root: "vb-tracker", demo: "./demo/commerce/?step=tracking" },
  "pricing-table": { component: "PricingTable", root: "vb-pricing" },
  "login-form": { component: "LoginForm", root: "vb-login" },
  "signup-form": { component: "SignupForm", root: "vb-signup" },
  "kanban-board": { component: "KanbanBoard", root: "vb-kanban" },
  "analytics-overview": { component: "AnalyticsOverview", root: "vb-analytics" },
  "invoice-card": { component: "InvoiceCard", root: "vb-invoice" },
  "booking-form": { component: "BookingForm", root: "vb-booking" },
  "contact-form": { component: "ContactForm", root: "vb-contact" },
  "newsletter-form": { component: "NewsletterForm", root: "vb-newsletter" },
  "faq-accordion": { component: "FaqAccordion", root: "vb-faq" },
  "feature-grid": { component: "FeatureGrid", root: "vb-features" },
  "product-card": { component: "ProductCard", root: "vb-product" },
  "product-grid": { component: "ProductGrid", root: "vb-product-grid" },
  "profile-card": { component: "ProfileCard", root: "vb-profile" },
  "team-grid": { component: "TeamGrid", root: "vb-team" },
  "activity-feed": { component: "ActivityFeed", root: "vb-activity" },
  "hero-split": { component: "HeroSplit", root: "vb-hero-split", rich: true },
  "hero-centered": { component: "HeroCentered", root: "vb-hero-centered", rich: true, dependencies: ["motion-scene.tsx", "theme-frame.tsx"] },
  testimonials: { component: "Testimonials", root: "vb-testimonials", rich: true },
  "event-card": { component: "EventCard", root: "vb-event", rich: true },
  "meme-caption": { component: "MemeCaption", root: "vb-meme", rich: true, asset: "judge-whiskers.webp" },
  "isometric-desk": { component: "IsometricDesk", root: "vb-desk", rich: true },
  "vinyl-deck": { component: "VinylDeck", root: "vb-vinyl", rich: true },
  "prism-pass": { component: "PrismPass", root: "vb-pass", rich: true, dependencies: ["theme-frame.tsx"] },
  "terrain-postcards": { component: "TerrainPostcards", root: "vb-postcards", rich: true },
  "material-lab": { component: "MaterialLab", root: "vb-materials", rich: true, dependencies: ["theme-frame.tsx"] },
  "star-atlas": { component: "StarAtlas", root: "vb-cosmos-atlas", rich: true, dependencies: ["theme-frame.tsx"] },
  "galactic-current": { component: "GalacticCurrent", root: "vb-cosmos-current", rich: true, dependencies: ["galactic-renderer.ts", "theme-frame.tsx"] },
  "aperture-camera": { component: "ApertureCamera", root: "vb-aperture", rich: true, dependencies: ["theme-frame.tsx"] },
  "type-stage": { component: "TypeStage", root: "vb-type-stage", rich: true, dependencies: ["theme-frame.tsx"] },
  "bento-portfolio": { component: "BentoPortfolio", root: "vb-bento-portfolio", rich: true },
  "christmas-tree": { component: "ChristmasTree", root: "vb-christmas-tree", rich: true, dependencies: ["theme-frame.tsx"] },
  "snowman-lantern": { component: "SnowmanLantern", root: "vb-snowman", rich: true, dependencies: ["theme-frame.tsx"] },
  "dong-son-drum": { component: "DongSonDrum", root: "vb-dong-son-feature-relief", rich: true, dependencies: ["dong-son-bird.ts", "dong-son-drum-renderer.ts", "theme-frame.tsx"] },
  "dong-son-orbit": { component: "DongSonOrbit", root: "vb-dong-son-feature-ink", rich: true, dependencies: ["dong-son-bird.ts", "theme-frame.tsx"] },
  "bamboo-atelier": { component: "BambooAtelier", root: "vb-bamboo", rich: true },
  "river-postcard": { component: "RiverPostcard", root: "vb-river3d", rich: true, dependencies: ["river-scene-renderer.ts", "theme-frame.tsx"] },
  "rave-poster": { component: "RavePoster", root: "vb-rave-poster", rich: true, dependencies: ["rave-renderer.ts", "theme-frame.tsx"] },
  "step-sequencer": { component: "StepSequencer", root: "vb-sequencer", rich: true },
  "festival-timetable": { component: "FestivalTimetable", root: "vb-festival", rich: true },
  "laser-console": { component: "LaserConsole", root: "vb-laser", rich: true },
  "telemetry-console": { component: "TelemetryConsole", root: "vb-telemetry", rich: true },
  "api-workbench": { component: "ApiWorkbench", root: "vb-api-workbench", rich: true },
  "command-workspace": { component: "CommandWorkspace", root: "vb-command", rich: true },
  "network-atlas": { component: "NetworkAtlas", root: "vb-network-atlas", rich: true, dependencies: ["network-renderer.ts", "theme-frame.tsx"] },
  "research-reader": { component: "ResearchReader", root: "vb-research", rich: true },
  "learning-roadmap": { component: "LearningRoadmap", root: "vb-roadmap", rich: true },
  "climate-observatory": { component: "ClimateObservatory", root: "vb-climate", rich: true, dependencies: ["theme-frame.tsx"] },
  "lantern-river": { component: "LanternRiver", root: "vb-lantern-river", rich:true },
  "print-layers": { component: "PrintLayers", root: "vb-print-layers", rich:true },
  "tide-chart": { component: "TideChart", root: "vb-tide-chart", rich:true },
  "brew-dial": { component: "BrewDial", root: "vb-brew-dial", rich:true },
  "race-pace": { component: "RacePace", root: "vb-race-pace", rich:true },
  "wave-tuner": { component: "WaveTuner", root: "vb-wave-tuner", rich:true },
  "seat-map": { component: "SeatMap", root: "vb-seat-map", rich:true },
  "race-bib": { component: "RaceBib", root: "vb-race-bib", rich:true },
  "field-guide": { component: "FieldGuide", root: "vb-field-guide", rich: true },
};

export function installFileNames(id) {
  const { dependencies = [], asset } = installBlocks[id];
  return [`${id}.tsx`, "shared.tsx", ...dependencies, "styles.css", "LICENSE", ...(asset ? [asset] : [])];
}

export function installMetadata(id) {
  return {
    ...(installBlocks[id].demo && { demo: installBlocks[id].demo }),
    package: `./downloads/vietblock-${installVersion}.tgz`,
    registry: installRegistry,
  };
}
