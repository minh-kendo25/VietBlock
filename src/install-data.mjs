export const installOrigin = "https://vietblock.vercel.app";
export const installVersion = "0.1.0-pilot";
export const previousInstallVersion = "0.0.0-pilot";
export const installRegistry = "./registry/";

export const installBlocks = {
  "orders-table": { component: "OrdersTable", root: "vb-orders-table", demo: "./demo/orders-install/" },
  "cart-drawer": { component: "CartDrawer", root: "vb-cart", demo: "./demo/commerce/?step=cart" },
  "checkout-form": { component: "CheckoutForm", root: "vb-checkout-card", demo: "./demo/commerce/?step=checkout" },
  "order-tracker": { component: "OrderTracker", root: "vb-tracker", demo: "./demo/commerce/?step=tracking" },
};

export function installMetadata(id) {
  return {
    demo: installBlocks[id].demo,
    package: `./downloads/vietblock-${installVersion}.tgz`,
    registry: installRegistry,
  };
}
