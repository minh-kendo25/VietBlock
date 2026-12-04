export type Locale = "vi" | "en";

export const englishCategories: Readonly<Record<string, string>> = {
  "Tất cả": "All",
  Landing: "Landing pages",
  "Bán hàng": "Commerce",
  "Dịch vụ": "Services",
  "Sự kiện": "Events",
  "Biểu mẫu": "Forms",
  "Tài khoản": "Accounts",
  "Cộng đồng": "Community",
  "Thử nghiệm": "Experiments",
  "Vũ trụ": "Cosmic backgrounds",
};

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

// Keyed by block ID so translations also apply to every theme and color preset.
export const englishBlocks: Readonly<
  Record<string, readonly [string, string, string]>
> = {
  "star-atlas": [
    "Star atlas",
    "Fullscreen background · Constellations",
    "A full-screen night sky where bright stars and fine lines reveal constellations over a river of starlight.",
  ],
  "galactic-current": [
    "Galactic current",
    "Fullscreen background · Pointer-reactive stardust",
    "A viewport-filling galaxy layered with dust and light. Sweep the pointer across it to scatter particles and watch them return to orbit.",
  ],
  "meme-caption": [
    "Meow Press",
    "3D cat · Caption editor",
    "Write a reaction caption on an off-register meme print with an original 3D cat portrait.",
  ],
  "isometric-desk": [
    "Isometric desk",
    "CSS 3D room · Lighting modes",
    "Change the lighting in a small isometric workspace built from layered CSS 3D planes.",
  ],
  "vinyl-deck": [
    "Vinyl deck",
    "Spinning record · Record selection",
    "A 2.5D turntable with a tonearm and a spinning label that changes with your selected record.",
  ],
  "prism-pass": [
    "Holographic pass",
    "Directional foil · 3D ticket flip",
    "A floating exhibition pass with light that shifts with your viewing angle. Flip it to reveal the venue, gate, and seat.",
  ],
  "terrain-postcards": [
    "Terrain postcards",
    "Layered paper · Destinations",
    "Browse three stacked paper-cut landscapes inspired by Đà Lạt, Ninh Bình, and Quy Nhơn.",
  ],
  "material-lab": [
    "Material lab",
    "Self-morphing bubble · Finish swatches",
    "An iridescent bubble that continuously shifts shape as it floats. Choose a finish to see its optical effect and base color.",
  ],
  "orders-table": [
    "Order management",
    "Search · Filters · Pagination",
    "A searchable orders table with filters, pagination, and order details. Pass in orders and connect the update callbacks to your app.",
  ],
  "checkout-form": [
    "Checkout form",
    "Form · Cart summary · Callback",
    "A shipping form and cart summary with a payment preference field. Pass the submitted details to your app through onSubmit.",
  ],
  "order-tracker": [
    "Order tracking",
    "Timeline · Status",
    "A delivery timeline from order placed to delivered, including cancellations. Pass in the current status from your order or shipping API.",
  ],
  "invoice-card": [
    "Order receipt",
    "Cost breakdown · Copy ID",
    "A compact order receipt with item prices, shipping, and discounts. Users can copy the receipt ID. The receipt is for display purposes.",
  ],
  "booking-form": [
    "Service booking",
    "Appointment date · Time slots",
    "A form for choosing a service and appointment time. Send the request to your app so it can confirm availability.",
  ],
  "pricing-table": [
    "Pricing table",
    "Monthly / yearly · Plan selection",
    "A pricing table with monthly and annual billing, a featured plan, and benefit lists. Your app receives the selected plan and billing cycle.",
  ],
  "hero-split": [
    "Split hero",
    "Headline · Illustration · CTA",
    "A split landing section with an introduction and a CSS illustration.",
  ],
  "hero-centered": [
    "Centered hero",
    "Headline · App preview · CTA",
    "A centered landing section with an animated illustration for introducing a digital product.",
  ],
  "feature-grid": [
    "Feature grid",
    "Bento layout · Icons · Copy",
    "A grid of feature cards with a consistent icon style and room for descriptions.",
  ],
  testimonials: [
    "Testimonials",
    "Quotes · Quote switching",
    "A testimonial section that lets visitors switch between sample customer stories.",
  ],
  "faq-accordion": [
    "FAQ accordion",
    "Accordion · Expandable answers",
    "An FAQ built with native details and summary elements for keyboard-friendly navigation.",
  ],
  "newsletter-form": [
    "Newsletter signup",
    "Email · Callback · Submission states",
    "A compact email signup form with loading, success, and error states.",
  ],
  "contact-form": [
    "Contact form",
    "Form · Split layout",
    "A contact form alongside a short introduction. Submitted values go to your callback.",
  ],
  "login-form": [
    "Sign-in form",
    "Email · Password visibility",
    "A sign-in form with input validation and a password visibility toggle. Passwords are never stored by the component.",
  ],
  "signup-form": [
    "Account signup",
    "Profile · Email · Password",
    "An account signup UI. Your backend handles authentication and stores account information.",
  ],
  "profile-card": [
    "Profile card",
    "CSS cover · Follow action",
    "A profile card with an abstract cover and an interactive follow button.",
  ],
  "team-grid": [
    "Team grid",
    "People · Roles · Profile selection",
    "A team directory with CSS artwork for each card and sample member profiles.",
  ],
  "analytics-overview": [
    "Analytics overview",
    "Metrics · Chart · Date range",
    "Metric cards and a CSS bar chart with sample data that changes with the selected period.",
  ],
  "kanban-board": [
    "Kanban board",
    "Three columns · Status changes",
    "A task board whose cards can change columns via a status selector. Connect the move callback to your app.",
  ],
  "activity-feed": [
    "Activity feed",
    "Timeline · Mark as read",
    "A list of recent updates with unread indicators and a mark-as-read action.",
  ],
  "product-card": [
    "Featured product card",
    "CSS illustration · Colors · Cart",
    "A product card with a CSS bottle illustration, color choices, and an add-to-cart action.",
  ],
  "product-grid": [
    "Product collection",
    "Category filters · Product selection",
    "A product grid with category filters and a callback for adding products.",
  ],
  "cart-drawer": [
    "Shopping cart",
    "Quantity · Subtotal · Checkout",
    "An editable cart that calculates subtotals and passes items to your checkout flow.",
  ],
  "event-card": [
    "Event card",
    "Poster · Details · Registration",
    "An event poster and a registration button that can run in demo mode or call your app.",
  ],
};

export const englishProps: Readonly<
  Record<string, Readonly<Record<string, string>>>
> = {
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
