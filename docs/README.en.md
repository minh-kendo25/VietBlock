<p align="center">
  <a href="https://vietblock.io.vn/studio/?lang=en"><img src="../src/assets/vietblock.svg" width="64" height="64" alt="VietBlock"></a>
</p>

<h1 align="center">VietBlock</h1>

<p align="center">
  <strong>Pick a website template you like or build a page section by section, then download it as HTML or React.</strong>
</p>

<p align="center">
  <a href="https://vietblock.io.vn/studio/?lang=en">Open VietBlock Studio</a> ·
  <a href="https://vietblock.io.vn/pages/signal/?lang=en&amp;edit=1">Try the builder</a> ·
  <a href="blocks.md">Block source</a> ·
  <a href="ai.md">MCP</a> ·
  <a href="../README.md">Tiếng Việt</a>
</p>

## VietBlock Studio

**130 website templates · 26 categories · 48 interactive blocks · 5 languages**

[Launch Studio](https://vietblock.io.vn/studio/?lang=en) · [Source and setup](../studio/) · [Classic template library](https://vietblock.io.vn/pages/?lang=en)

![VietBlock Studio gallery with topic filters and previews of Green Station, Wave 68 and Folded Landscapes](assets/screenshots/studio-gallery-en.jpg)

Each category has **five designs**. Start with a whole page or take one section from a template. Switch between Vietnamese, English, Japanese, Korean and Simplified Chinese to translate the sample content. Your own text stays as written.

### Compose a page from three sections

Start with one of **10 presets**. In **SOL / 17**, drag the time slider to watch daylight move across the room. Lock the **Body** section and shuffle the blocks to try new headers and footers while keeping the scene.

![Quick compose with the SOL / 17 daylight simulator, time slider, color palettes and section locks](assets/screenshots/studio-compose-en.jpg)

Choose from **12 headers, 24 body sections and 12 footers**. Try three layouts and six color palettes before opening the result in Studio.

### Edit and export your site

![Green Station in Studio with an interactive monitoring map, the materials library and device preview controls](assets/screenshots/studio-editor-en.jpg)

- **Edit individual layers.** Replace an image, rewrite a headline, change the page background or reorder layers. Press `Ctrl + K` to find a tool.
- **Check the motion.** Choose from 27 effects or keep a layer still. Preview your layout on desktop, tablet and mobile.
- **Keep an editable copy.** Press `Ctrl + S` to save a `.vietblock` project, then export standalone HTML or React + TypeScript source.

## VietBlock Classic

<p>
  154 page templates · 483 UI blocks · 1,449 presets
</p>

| Try it | Open in VietBlock |
| --- | --- |
| Explore an interactive page | [Pick a film and seats in the cinema demo](https://vietblock.io.vn/pages/rap/?lang=en) |
| Build an event page | [Open Signal Field](https://vietblock.io.vn/pages/signal/?lang=en&edit=1), choose **Edit text**, then use **Add block** to insert an FAQ. |
| Get a React component | [Browse the UI library](https://vietblock.io.vn/?lang=en) or [open a block’s source](blocks.md). |

Choose **Preview**, then **Export**, to download HTML or a React + TypeScript ZIP. Shared links preserve the layout. Text edits stay in your browser, so send an exported file to include your copy.

**Export → AI kit** bundles the React source with a full-page screenshot (`reference.png`), the layout (`layout.json`) and instructions (`prompt.txt`) for your coding assistant.

These demos use sample data. Connect your own services for authentication, orders and payments before going live.

## Install a block

Search [UI blocks](https://vietblock.io.vn/?lang=en) in English or Vietnamese. Choose **Download ZIP** for the preset on screen or **Install in project** for the component and its default CSS.

For example, run this command from your React project root with Node.js 22.12 or later to add the [3D film camera](https://vietblock.io.vn/?lang=en&demo=aperture-camera).

```bash
npx --yes --package https://vietblock.io.vn/downloads/vietblock-0.3.0-pilot.tgz vietblock add aperture-camera
```

Import the component and `styles.css` from `src/vietblock/aperture-camera/` or `vietblock/aperture-camera/` if the project has no `src/` folder. To include the bundled fonts, add `--with-fonts` and import `fonts.css` after `styles.css`. Running the installer again preserves edited files.

[Block source index](blocks.md) · [Codex, Claude Code and Antigravity setup](ai.md) · [Tiệm Mộc checkout demo](https://vietblock.io.vn/demo/commerce/)

<details>
<summary>Install the full library for React 18 or later</summary>

```bash
npm install https://vietblock.io.vn/downloads/viet-ui-blocks-0.4.0.tgz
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

[OrdersTable](../src/blocks/orders-table.tsx) accepts `orders` and reports status changes through `onStatusChange`. Set `motion={false}` on `ThemeFrame` to disable motion.

</details>

## Run VietBlock locally

Use Node.js 22.12 or newer to run Studio and the Classic library together.

```bash
git clone https://github.com/minh-kendo25/VietBlock.git
cd VietBlock
npm ci
npm run dev
```

Open [Studio](http://127.0.0.1:5186/studio/?lang=en), [Pages](http://127.0.0.1:5186/pages/?lang=en) or [UI blocks](http://127.0.0.1:5186/?lang=en). The builder lives in [src/pages](../src/pages/) and the components in [src/blocks](../src/blocks/).

After the first build, run `npm run studio:offline` to generate `dist/downloads/VietBlock Studio.html`. Open the file directly in Chrome or Edge.

```bash
npm run build
npm run typecheck
npm test
```

Built by [Pham Hoang Bao Minh](https://github.com/minh-kendo25) at [The Ocean Dev](https://theoceandev.com/). Code is available under the [MIT license](../LICENSE). Bundled fonts have [separate licenses](../src/assets/).
