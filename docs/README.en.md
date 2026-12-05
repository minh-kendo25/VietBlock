<p align="center">
  <img src="assets/vietblock-ribbon.png" width="960" alt="VietBlock's purple, pink, and blue 3D ribbon">
</p>

<h1 align="center">VietBlock</h1>

<p align="center">
  <strong>Reusable React UI for Vietnamese products.</strong><br>
  Try a live template, customize its look, and take the code into your project.
</p>

<p align="center">
  <a href="https://vietblock.vercel.app/?lang=en"><img src="assets/open-website-en.svg" width="142" height="34" alt="Open VietBlock website"></a>
</p>

<p align="center">
  <a href="#screenshots-and-demos">Screenshots</a>
  &nbsp;·&nbsp;
  <a href="#quick-start">Quick start</a>
  &nbsp;·&nbsp;
  <a href="ai.md">Use with AI</a>
  &nbsp;·&nbsp;
  <a href="../README.md">Tiếng Việt</a>
</p>

<p align="center"><strong>48 blocks</strong> · <strong>96 style presets</strong> · React &amp; TypeScript · MIT</p>

---

## From gallery to your React project with AI

[![The network atlas switches presets, copies an AI prompt, and runs in a separate React project](assets/network-atlas-ai-demo.gif)](assets/network-atlas-ai-demo.gif)

1. Open **Network atlas**, rotate the 3D map, and choose **Glass** and **Cyan**.
2. Go to **Use with AI**, choose **Copy prompt**, and paste it into Codex, Claude Code, or Antigravity with your React project open.
3. The agent can look up the preset through VietBlock MCP or work from the repository source. This animation illustrates querying the preset through MCP and installing and running it in a separate React project.

[Set up VietBlock MCP](ai.md) · [Network atlas source](../src/blocks/network-atlas.tsx)

## Screenshots and demos

Select any image to view it at full size. The interactive examples run in the browser with sample data.

### Homepage · Light mode

[![VietBlock's light homepage with a purple 3D ribbon](assets/screenshots/homepage.jpg)](assets/screenshots/homepage.jpg)

Switch between the ribbon, orbit, and crystal 3D scenes.

### Gallery · Dark mode

[![Dark gallery with sidebar filters and a grid of React presets](assets/screenshots/gallery-dark.jpg)](assets/screenshots/gallery-dark.jpg)

Search in Vietnamese or English and filter by category, style, and color.

### Orders table · Clean

[![Orders table with a search field, status filter, and pagination](assets/screenshots/orders.jpg)](assets/screenshots/orders.jpg)

Find an order by ID or customer name, filter by status, and page through results. [Source](../src/blocks/orders-table.tsx)

### Analytics overview · Midnight

[![Midnight dashboard with three metrics, a time range selector, and a bar chart](assets/screenshots/analytics.jpg)](assets/screenshots/analytics.jpg)

Change the time range to update the metrics and chart. [Source](../src/blocks/analytics-overview.tsx)

## Quick start

Open the [live gallery](https://vietblock.vercel.app/?lang=en) or start it locally with **Node.js 22.12+**:

```bash
git clone https://github.com/minh-kendo25/VietBlock.git
cd VietBlock
npm ci
npm run dev
```

Open [127.0.0.1:5186](http://127.0.0.1:5186). The gallery has Vietnamese and English navigation and search, light and dark themes, and interactive previews with Vietnamese sample content.

## Pick a starting point

- **EDM** — [Rave poster](../src/blocks/rave-poster.tsx), [step sequencer](../src/blocks/step-sequencer.tsx), [festival timetable](../src/blocks/festival-timetable.tsx), and [laser console](../src/blocks/laser-console.tsx).
- **Technology** — [Signal desk](../src/blocks/telemetry-console.tsx), [API workbench](../src/blocks/api-workbench.tsx), [command workspace](../src/blocks/command-workspace.tsx), and [network atlas](../src/blocks/network-atlas.tsx).
- **Vietnamese heritage** — [Dong Son bronze drum 3D](https://vietblock.vercel.app/?lang=en&demo=dong-son-drum), [Bronze drum line art with particles](https://vietblock.vercel.app/?lang=en&demo=dong-son-orbit), [Bamboo atelier](https://vietblock.vercel.app/?lang=en&demo=bamboo-atelier), and [Mekong river postcard](https://vietblock.vercel.app/?lang=en&demo=river-postcard). The illustrated bronze drum draws on the [Ngoc Lu drum](https://baotanglichsuquocgia.vn/vi/Articles/1001/73637/bao-vat-quoc-gia-trong-ngoc-lu.html).
- **Academic** — [Research reader](../src/blocks/research-reader.tsx), [learning roadmap](../src/blocks/learning-roadmap.tsx), [climate observatory](../src/blocks/climate-observatory.tsx), and [field guide](../src/blocks/field-guide.tsx).

| Build | Try |
| --- | --- |
| **Commerce** | [Orders table](../src/blocks/orders-table.tsx), [checkout](../src/blocks/checkout-form.tsx), [order tracking](../src/blocks/order-tracker.tsx), [cart](../src/blocks/cart-drawer.tsx) |
| **Landing pages** | [Split hero](../src/blocks/hero-split.tsx), [feature grid](../src/blocks/feature-grid.tsx), [pricing](../src/blocks/pricing-table.tsx), [FAQ](../src/blocks/faq-accordion.tsx) |
| **Dashboards** | [Analytics](../src/blocks/analytics-overview.tsx), [Kanban](../src/blocks/kanban-board.tsx), [activity feed](../src/blocks/activity-feed.tsx) |
| **Accounts and community** | [Sign-in](../src/blocks/login-form.tsx), [signup](../src/blocks/signup-form.tsx), [profile card](../src/blocks/profile-card.tsx), [team grid](../src/blocks/team-grid.tsx) |
| **Experiments** | [Meow Press](../src/blocks/meme-caption.tsx), [isometric desk](../src/blocks/isometric-desk.tsx), [vinyl deck](../src/blocks/vinyl-deck.tsx), [holographic pass](../src/blocks/prism-pass.tsx), [terrain postcards](../src/blocks/terrain-postcards.tsx), [material lab](../src/blocks/material-lab.tsx) |
| **Fullscreen backgrounds** | [Star atlas](../src/blocks/star-atlas.tsx), [galactic current](../src/blocks/galactic-current.tsx) |

## Use it in a React project

**One template:** Customize it in the gallery, download its ZIP, extract it, then run `npm install` and `npm run dev`. The included `App.tsx` uses your selected style and color.

**The full library:** Download `viet-ui-blocks-0.4.0.tgz` from the gallery and install it in a React 18+ project:

```bash
npm install ./viet-ui-blocks-0.4.0.tgz
```

```tsx
import { OrdersTable, ThemeFrame } from "viet-ui-blocks";
import "viet-ui-blocks/styles.css";

export default function App() {
  return (
    <ThemeFrame theme="midnight" color="violet">
      <OrdersTable />
    </ThemeFrame>
  );
}
```

`ThemeFrame` offers six styles, eight color palettes, and an optional `motion={false}` setting. Vietnamese fonts are bundled, and animations honor reduced motion. Components accept data and callbacks so you can connect your own API.

## Develop

```bash
npm run build
npm run typecheck
npm test
```

Code is [MIT licensed](../LICENSE). The bundled fonts use the [SIL Open Font License](../src/assets/fonts/).
