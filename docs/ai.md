# Dùng VietBlock với AI / Use VietBlock with AI

MCP của VietBlock chạy trên máy và đọc danh mục, props, bản phối và mã nguồn đã chọn. Dùng được khi bạn có quyền đọc repo hoặc đã tải gói mã nguồn đầy đủ. AI thực hiện tích hợp trong dự án bạn đang mở.

The local MCP server returns catalogue entries, preset examples, and selected source files. It works from a checkout you can access or the extracted full source ZIP. Your agent integrates the block into the project you're working in.

## Cài đặt / Setup

Tại thư mục VietBlock, chạy `npm ci` với Node.js 22.12 trở lên. Thay đường dẫn ví dụ bằng đường dẫn tuyệt đối tới file `scripts/mcp.mjs` trong bản clone hoặc thư mục giải nén.

From the VietBlock directory, run `npm ci` with Node.js 22.12 or newer. Replace the example path with the absolute path to `scripts/mcp.mjs` in your checkout or extracted archive.

### Codex

```powershell
codex mcp add vietblock -- node "D:/VietBlock/viet-ui-blocks/scripts/mcp.mjs"
codex mcp list
```

[Codex MCP documentation](https://developers.openai.com/codex/mcp)

### Claude Code

```powershell
claude mcp add --scope user --transport stdio vietblock -- node "D:/VietBlock/viet-ui-blocks/scripts/mcp.mjs"
claude mcp list
```

[Claude Code MCP documentation](https://code.claude.com/docs/en/mcp)

### Google Antigravity

Mở **MCP Servers → Manage MCP Servers → View raw config** trong IDE và thêm mục `vietblock` vào `mcpServers` của `mcp_config.json`. Với Antigravity CLI, dùng file cấu hình MCP của workspace hoặc cấu hình chung.

In the IDE, open **MCP Servers → Manage MCP Servers → View raw config** and add the `vietblock` entry to the existing `mcpServers` object.

```json
{
  "mcpServers": {
    "vietblock": {
      "command": "node",
      "args": ["D:/VietBlock/viet-ui-blocks/scripts/mcp.mjs"]
    }
  }
}
```

[Antigravity MCP documentation](https://antigravity.google/docs/mcp)

## Chọn mẫu / Choose a block

Trong gallery, bấm **Dùng với AI** trên thẻ mẫu để sao chép prompt của bản phối đó. Nếu muốn đổi màu hoặc phong cách, mở mẫu, chỉnh lựa chọn, vào tab **Dùng với AI** rồi bấm **Sao chép prompt**. Dán prompt vào chat của agent khi đang mở dự án React đích.

In the gallery, select **Use with AI** on a card to copy its preset prompt. To customize a template, open it, change the style or color, go to **Use with AI**, and select **Copy prompt**. Paste it into your agent with the destination React project open.

1. `search_blocks` nhận từ khóa VI/EN, danh mục và phong cách tùy chọn. Ví dụ tìm `{"category":"EDM"}` hoặc `{"query":"quan ly don hang"}`.
2. `get_block` nhận ID mẫu hoặc bản phối và trả props, đường dẫn xem thử, ZIP và đoạn React đã phối.
3. `read_block_file` trả một file được liệt kê trong mẫu, mặc định là component. Dùng `startLine` nếu kết quả có dòng tiếp theo.

> Tìm ba mẫu VietBlock hợp với trang lễ hội EDM có tông tối. Cho mình chọn trước, rồi tích hợp mẫu đã chọn vào trang hiện tại. Giữ nội dung tiếng Việt, điều chỉnh màu về đúng thương hiệu và thử trên mobile.

> Find three VietBlock options for a dark EDM festival site. Let me choose one, then integrate the selected preset into this page, match the brand palette, and check the mobile layout.

## Dùng trực tiếp từ repo / Work directly from the checkout

AI có quyền đọc repo có thể mở [AGENTS.md](../AGENTS.md), [danh mục](../src/catalog-data.mjs) và [mã React](../src/blocks/) để chọn mẫu mà không cần cấu hình MCP. Khi chạy `npm run dev`, các tài liệu máy đọc có tại `/llms.txt` và `/catalog.json`. Nếu người hoặc agent chưa có quyền repo, chia sẻ gói ZIP phù hợp hoặc cấp quyền từ GitHub.

An agent with checkout access can read the same catalogue and source directly. The built gallery serves `/llms.txt` and `/catalog.json`. Use an authorized checkout or share an appropriate source ZIP when access is limited.
