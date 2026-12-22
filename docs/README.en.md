<p align="center">
  <img src="../src/assets/vietblock-icon.png" width="68" height="68" alt="">
</p>

<h1 align="center">VietBlock</h1>

<p align="center">
  <strong>Reusable React UI for Vietnamese products.</strong><br>
  Try a live template, customize its look, and take the code into your project.
</p>

<p align="center">
  <a href="https://vietblock.io.vn/?lang=en"><img src="assets/open-website-en.svg" width="142" height="34" alt="Open VietBlock website"></a>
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

<p align="center"><strong>483 blocks</strong> · <strong>1449 style presets</strong> · React &amp; TypeScript · MIT</p>

---

## Page templates

[Browse 154 pages](https://vietblock.io.vn/pages/?lang=en) with Vietnamese demo content. Try [ordering a shirt](https://vietblock.io.vn/pages/nep/?lang=en), [saving a festival schedule](https://vietblock.io.vn/pages/signal/?lang=en) or [choosing a travel destination](https://vietblock.io.vn/pages/may/?lang=en).

Select a floating piece beside a template to save it, copy its prompt or download its code. Select **Customize page** to open the [builder](https://vietblock.io.vn/pages/signal/?edit=1&lang=en). Drag a piece into an empty cell or tap the piece and then the cell. Small blocks occupy one cell, wide blocks take up a full row.

Select **Edit text** once, then click a heading, paragraph, menu label or button caption to type in place with the original typography. **Enter** saves the edit, **Esc** cancels it and **Tab** moves to the next text. To edit another slide, choose **Interact**, switch slides and select **Text** again. Choose **Done** to return to the builder.

Text drafts stay in this browser. Export HTML or React source to share the edited copy with someone else.

Choose **Preview** to try the result. Share the URL to reopen the layout or select **Export** to download React source, HTML, PNG, JPG, JSON or a TXT prompt. The **AI kit** bundles React code, a reference image, layout data and a prompt. Orders, bookings and forms use sample data.

## Screenshots and demos

Select an image to open its live VietBlock demo.

### Homepage

[![VietBlock homepage with the new Lac bird logo and a purple 3D ribbon](assets/screenshots/homepage-en.jpg)](https://vietblock.io.vn/?lang=en)

### Gallery · Dark mode

[![VietBlock template cards and collection filters in dark mode](assets/screenshots/gallery-dark-en.jpg)](https://vietblock.io.vn/?lang=en#blocks)

Search in Vietnamese or English, then filter by category, style, and color.

### Bronze drum line art · 2D

<a href="https://vietblock.io.vn/?lang=en&amp;demo=dong-son-orbit">
  <picture>
    <source media="(prefers-reduced-motion: reduce)" srcset="assets/screenshots/dong-son-2d-en.jpg">
    <img src="assets/screenshots/dong-son-orbit-en.webp" alt="Lac birds circle the Dong Son drum as particles scatter and gather along the engraving">
  </picture>
</a>

Light particles scatter and gather along the engraved lines while the Lạc birds circle the drum.

### Dong Son bronze drum · 3D

[![Echoes in bronze, with text on the left and half of a bronze drum in relief on the right](assets/screenshots/dong-son-3d-en.jpg)](https://vietblock.io.vn/?lang=en&demo=dong-son-drum)

The bronze face stays front-on. Select **Sun**, **Lac birds**, or **Engraving** to highlight a motif.

## Quick start

Open the [live gallery](https://vietblock.io.vn/?lang=en) or start it locally with **Node.js 22.12+**:

```bash
git clone https://github.com/minh-kendo25/VietBlock.git
cd VietBlock
npm ci
npm run dev
```

Open [127.0.0.1:5186](http://127.0.0.1:5186). The gallery has Vietnamese and English navigation and search, light and dark themes, and interactive previews with Vietnamese sample content.

### Install any template with one command

Try the [Tiệm Mộc orders dashboard](https://vietblock.io.vn/demo/orders-install/) or go from cart to checkout and delivery tracking in the [storefront demo](https://vietblock.io.vn/demo/commerce/). Both use sample data.

All **483 templates** have an **Install in project** button on their cards. Copy the command for your template and run it from your React project folder with Node.js 22.12 or newer. This example installs the 3D film camera.

```bash
npx --yes --package https://vietblock.io.vn/downloads/vietblock-0.3.0-pilot.tgz vietblock add aperture-camera
```

Import the component and `styles.css` from `src/vietblock/<template>`, or from `vietblock/<template>` if your project has no `src` folder. Keep any installed renderers and images in that folder. Add `--with-fonts` and import `fonts.css` after `styles.css` for the bundled Vietnamese fonts. Running the command again preserves your edits. Download the ZIP to get the selected preset and a standalone example project.

## Pick a starting point

- **Latest templates** — [3D film camera](https://vietblock.io.vn/?lang=en&demo=aperture-camera), [Type in motion](https://vietblock.io.vn/?lang=en&demo=type-stage), and [Bento portfolio](https://vietblock.io.vn/?lang=en&demo=bento-portfolio).

- **EDM** — [Rave poster](../src/blocks/rave-poster.tsx), [step sequencer](../src/blocks/step-sequencer.tsx), [festival timetable](../src/blocks/festival-timetable.tsx), and [laser console](../src/blocks/laser-console.tsx).
- **Technology** — [Signal desk](../src/blocks/telemetry-console.tsx), [API workbench](../src/blocks/api-workbench.tsx), [command workspace](../src/blocks/command-workspace.tsx), and [network atlas](../src/blocks/network-atlas.tsx).
- **Christmas** — [Christmas tree](https://vietblock.io.vn/?lang=en&demo=christmas-tree) with color-changing lights and [Snowman and lantern](https://vietblock.io.vn/?lang=en&demo=snowman-lantern) with falling snow.

- **Vietnamese heritage** — [Dong Son bronze drum 3D](https://vietblock.io.vn/?lang=en&demo=dong-son-drum), [Bronze drum line art with particles](https://vietblock.io.vn/?lang=en&demo=dong-son-orbit), [Bamboo atelier](https://vietblock.io.vn/?lang=en&demo=bamboo-atelier), and [Mekong river postcard](https://vietblock.io.vn/?lang=en&demo=river-postcard). The illustrated bronze drum draws on the [Ngoc Lu drum](https://baotanglichsuquocgia.vn/vi/Articles/1001/73637/bao-vat-quoc-gia-trong-ngoc-lu.html).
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

## Use with AI

Open a template in the gallery, select **Use with AI**, and copy the prompt into Codex, Claude Code, or Antigravity. The agent can look up the exact preset through VietBlock MCP or use the repository source. [Set up VietBlock MCP](ai.md)

<details>
<summary>See the network atlas in a React project</summary>

![Previewing the glass and cyan preset, copying a prompt, and running the network atlas in a separate React project](assets/network-atlas-ai-demo.gif)

[Open the network atlas demo](https://vietblock.io.vn/?lang=en&demo=network-atlas) · [Read the source](../src/blocks/network-atlas.tsx)

</details>

## Develop

```bash
npm run build
npm run typecheck
npm test
```

Code is [MIT licensed](../LICENSE). The bundled fonts use the [SIL Open Font License](../src/assets/fonts/).
