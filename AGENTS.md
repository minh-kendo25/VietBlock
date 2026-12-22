# VietBlock

VietBlock contains reusable React + TypeScript UI blocks. The main gallery is bilingual and each block has three curated presets.

- Use `src/catalog-data.mjs` for stable block IDs, props, and presets. Read the selected implementation under `src/blocks/` and the corresponding styles before adapting it. After a build, `dist/catalog.json` provides a bilingual index with routes and downloads.
- With VietBlock MCP connected, call `search_blocks`, then `get_block` on the chosen ID or preset. Use `read_block_file` when you need the implementation. When working in a different repository, integrate there and use VietBlock as the source.
- For the packaged library, import `viet-ui-blocks/styles.css` once and wrap the block in `ThemeFrame`. For copy-paste, prefer the standalone ZIP and keep its relative imports, CSS, and font notices. Check the actual TypeScript interface before passing props. Only pass `locale` to blocks that declare it.
- Treat demo schedules, measurements, data, and transactions as examples. Connect the consuming app's callbacks for production behavior.
- Run `npm ci`, `npm run build`, and `npm test` to check local changes. See [AI setup](docs/ai.md) for client configuration.
