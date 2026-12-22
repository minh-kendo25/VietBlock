<p align="center">
  <a href="https://vietblock.io.vn/pages/?lang=en"><img src="../src/assets/vietblock.svg" width="72" height="72" alt="VietBlock"></a>
</p>

<h1 align="center">VietBlock</h1>

<p align="center">
  <strong>Pick a template, arrange the blocks and export React code.</strong><br>
  154 page templates · 483 UI blocks · 1,449 presets
</p>

<p align="center">
  <a href="https://vietblock.io.vn/pages/?lang=en"><img src="assets/open-website-en.svg" width="164" height="40" alt="Browse templates"></a>
</p>

<p align="center">
  <a href="https://vietblock.io.vn/?lang=en">UI blocks</a> ·
  <a href="https://vietblock.io.vn/pages/signal/?lang=en&amp;edit=1">Builder</a> ·
  <a href="#install-a-block">Install a block</a> ·
  <a href="ai.md">MCP</a> ·
  <a href="../README.md">Tiếng Việt</a>
</p>

[![Trôi aquarium page beside its cover, visiting hours, ticket and lighting controls](assets/screenshots/page-pieces-en.jpg)](https://vietblock.io.vn/pages/lab-sua-bien/?lang=en)

**[Try Trôi](https://vietblock.io.vn/pages/lab-sua-bien/?lang=en)** — Move the **Phát quang** slider to change the glow of the jellyfish. Select the ticket block on the right to try it on its own, read the source, copy a prompt or download a ZIP.

## Start with a page

[![Templates for an aquarium, a record shop, a butterfly exhibit, a movie theater, a glass house and a prism](assets/screenshots/page-library-en.jpg)](https://vietblock.io.vn/pages/?lang=en)

VietBlock has an English and Vietnamese interface. The templates showcase Vietnamese copy, typography and local shopping flows.

- [Nếp](https://vietblock.io.vn/pages/nep/?lang=en) — Pick a shirt size, check out and track the order.
- [Signal Field](https://vietblock.io.vn/pages/signal/?lang=en) — Save a festival schedule and program a beat.
- [Rạp Đèn](https://vietblock.io.vn/pages/rap/?lang=en) — Choose a movie, showtime and seat.
- [Dấu Lạc](https://vietblock.io.vn/pages/lac/?lang=en) — Watch Lạc birds circle a Đông Sơn bronze drum.

The demos use sample data. Connect your own backend for authentication, storage and payments.

## Customize a page

[![Signal Field in the builder with a page outline, festival timetable, step sequencer and an empty slot](assets/screenshots/page-builder-en.jpg)](https://vietblock.io.vn/pages/signal/?lang=en&edit=1)

1. [Open Signal Field in the builder](https://vietblock.io.vn/pages/signal/?lang=en&edit=1) and choose **Edit text**. Click the heading and type your event name. Press `Enter` to save or `Esc` to cancel, then choose **Done**.
2. Choose **Add block**, search for “FAQ” and place it in an empty cell. Drag a numbered handle to reorder blocks. Each row has two cells.
3. Choose **Preview** to try the page, then **Export**.

**Share your work** as standalone HTML or a React and TypeScript ZIP. A link preserves the layout. Text edits stay in the current browser, so send an exported file to include your copy.

**Work with an AI assistant** by choosing **Export → AI kit**. The ZIP contains the React source, a full-page image in `reference.png`, the layout in `layout.json` and instructions in `prompt.txt`. PNG, JPG, JSON and TXT are also available separately.

## Install a block

[![Dark UI block library showing glass navigation, headers and cards](assets/screenshots/ui-blocks-en.jpg)](https://vietblock.io.vn/?lang=en)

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

<details>
<summary>Watch the animated Đông Sơn bronze drum</summary>

<a href="https://vietblock.io.vn/?lang=en&amp;demo=dong-son-orbit">
  <picture>
    <source media="(prefers-reduced-motion: reduce)" srcset="assets/screenshots/dong-son-2d-en.jpg">
    <img src="assets/screenshots/dong-son-orbit-en.webp" alt="Lạc birds circle the drum as glowing particles form the engraved patterns">
  </picture>
</a>

[2D drum](https://vietblock.io.vn/?lang=en&demo=dong-son-orbit) · [3D drum](https://vietblock.io.vn/?lang=en&demo=dong-son-drum) · [Ngọc Lũ drum reference](https://baotanglichsuquocgia.vn/vi/Articles/1001/73637/bao-vat-quoc-gia-trong-ngoc-lu.html)

</details>

## Run VietBlock locally

```bash
git clone https://github.com/minh-kendo25/VietBlock.git
cd VietBlock
npm ci
npm run dev
```

Open [Pages](http://127.0.0.1:5186/pages/?lang=en) or [UI blocks](http://127.0.0.1:5186/?lang=en). The builder lives in [src/pages](../src/pages/) and the components in [src/blocks](../src/blocks/).

```bash
npm run build
npm run typecheck
npm test
```

Built by [Pham Hoang Bao Minh](https://github.com/minh-kendo25) at [The Ocean Dev](https://theoceandev.com/). Code is available under the [MIT license](../LICENSE). Bundled fonts have [separate licenses](../src/assets/).
