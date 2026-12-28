<p align="center">
  <a href="https://vietblock.io.vn/?lang=en"><img src="../src/assets/vietblock.svg" width="64" height="64" alt="VietBlock"></a>
</p>

<h1 align="center">VietBlock</h1>

<p align="center">
  <strong>Pick a website template you like or build a page section by section, then download it as HTML or React.</strong>
</p>

<p align="center">
  <a href="https://vietblock.io.vn/?lang=en">Open VietBlock Studio</a> ·
  <a href="https://vietblock.io.vn/?lang=en&amp;tool=new">Try the builder</a> ·
  <a href="blocks.md">Block source</a> ·
  <a href="ai.md">MCP</a> ·
  <a href="../README.md">Tiếng Việt</a>
</p>

## VietBlock Studio

**130 website templates · 26 categories · 48 interactive blocks · 5 languages**

[Launch Studio](https://vietblock.io.vn/?lang=en) · [Source and setup](../studio/)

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

## React components

Studio draws on 483 blocks. [Browse the source](blocks.md) or install a component in a React project. To add the 3D film camera, run this command from your project root with Node.js 22.12 or later.

```bash
npx --yes --package https://vietblock.io.vn/downloads/vietblock-0.3.0-pilot.tgz vietblock add aperture-camera
```

Import the component and `styles.css` from `src/vietblock/aperture-camera/` or `vietblock/aperture-camera/` if the project has no `src/` folder. To include the bundled fonts, add `--with-fonts` and import `fonts.css` after `styles.css`. Running the installer again preserves edited files.

[Block source index](blocks.md) · [Codex, Claude Code and Antigravity setup](ai.md)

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

Use Node.js 22.12 or newer. Studio opens at the root URL.

```bash
git clone https://github.com/minh-kendo25/VietBlock.git
cd VietBlock
npm ci
npm run dev
```

Open [VietBlock Studio](http://127.0.0.1:5186/?lang=en) or [start with a blank page](http://127.0.0.1:5186/?lang=en&tool=new).

After the first build, run `npm run studio:offline` to generate `dist/downloads/VietBlock Studio.html`. Open the file directly in Chrome or Edge.

```bash
npm run build
npm run typecheck
npm test
```

Built by [Pham Hoang Bao Minh](https://github.com/minh-kendo25) at [The Ocean Dev](https://theoceandev.com/). Code is available under the [MIT license](../LICENSE). Bundled fonts have [separate licenses](../src/assets/).
