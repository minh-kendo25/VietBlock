export type Locale = "vi" | "en";

export const englishColors: Readonly<Record<string, string>> = {
  emerald: "Emerald",
  indigo: "Indigo",
  rose: "Rose",
  amber: "Amber",
  cyan: "Cyan",
  violet: "Violet",
  slate: "Slate",
  lime: "Lime",
};

export const englishProps: Readonly<
  Record<string, Readonly<Record<string, string>>>
> = {
  "aperture-camera": {
    locale: "Demo language.",
    modelName: "Name printed on the camera body and displayed in the heading.",
  },
  "type-stage": {
    locale: "Demo language.",
    initialText: "Text shown when the typography playground opens.",
  },
  "bento-portfolio": {
    locale: "Demo language.",
    name: "The person or studio featured in the portfolio.",
    projects: "Projects with a title, discipline, description, and illustration style.",
  },
  "star-atlas": {
    locale: "Demo language.",
    preview: "Render a lightweight thumbnail.",
  },
  "galactic-current": {
    locale: "Demo language.",
    preview: "Render a lightweight thumbnail.",
  },
  "meme-caption": {
    locale: "Demo language.",
    defaultCaption: "Initial reaction caption.",
    onCaptionChange: "Receives the caption after an edit or a preset selection.",
  },
  "isometric-desk": {
    locale: "Demo language.",
    onSelect: "Receives the selected lighting mode.",
  },
  "vinyl-deck": {
    locale: "Demo language.",
    onSelect: "Receives the title of the selected record.",
  },
  "prism-pass": {
    locale: "Demo language.",
    eventName: "The event name printed on the front face.",
  },
  "terrain-postcards": {
    locale: "Demo language.",
    onSelect: "Receives the name of the displayed destination.",
  },
  "material-lab": {
    locale: "Demo language.",
    onSelect: "Receives the selected material's hex color.",
  },
  "orders-table": {
    orders: "Orders controlled by the parent app.",
    defaultOrders: "Initial orders for the component's local state.",
    onStatusChange:
      "Called when the user changes a status. Connect your update API here.",
    onOrderClick: "Receives the order selected for inspection.",
    pageSize: "Orders per page. Defaults to 5.",
    labels: "Customize the heading, search, status labels, and order details.",
  },
  "checkout-form": {
    items: "Cart items with unit prices and quantities.",
    shippingFee: "Displayed shipping fee in VND.",
    onSubmit: "Receives customer details and their chosen payment method.",
  },
  "order-tracker": {
    orderId: "Order ID to display.",
    status: "One of pending, processing, shipping, completed, or cancelled.",
    "customer / address": "Recipient name and address.",
    estimatedDelivery: "Delivery estimate provided by your system.",
    onStatusChange: "Optional callback that enables a demo status selector.",
  },
  "invoice-card": {
    "invoiceId / storeName": "Receipt ID and store name.",
    "customer / issuedAt": "Customer name and issue date.",
    items: "Items and their displayed prices.",
    "shippingFee / discount": "Shipping fee and discount amount.",
    paid: "Payment status supplied by your app.",
  },
  "booking-form": {
    services:
      "Services with an ID, name, duration in minutes, and price in VND.",
    timeSlots: "Times available for selection.",
    onSubmit: "Receives the service, date, time, and customer information.",
  },
  "pricing-table": {
    plans:
      "Plans with names, descriptions, monthly and yearly prices, benefits, and featured status.",
    onSelect:
      "Receives the selected plan and billing cycle for your signup flow.",
  },
};
