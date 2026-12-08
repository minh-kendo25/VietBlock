export const installOrigin = "https://vietblock.vercel.app";
export const installVersion = "0.3.0-pilot";
export const previousInstallVersions = ["0.2.0-pilot", "0.1.0-pilot", "0.0.0-pilot"];
export const installRegistry = "./registry/";

export const installBlocks = {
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
