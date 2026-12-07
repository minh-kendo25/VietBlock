export const installOrigin = "https://vietblock.vercel.app";
export const installVersion = "0.2.0-pilot";
export const previousInstallVersions = ["0.1.0-pilot", "0.0.0-pilot"];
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
};

export function installMetadata(id) {
  return {
    ...(installBlocks[id].demo && { demo: installBlocks[id].demo }),
    package: `./downloads/vietblock-${installVersion}.tgz`,
    registry: installRegistry,
  };
}
