const repository = "https://github.com/minh-kendo25/VietBlock";

/**
 * @param {{blockId: string, component: string, presetId?: string, theme: string, color: string, locale: "vi" | "en", demoLocale: "vi" | "en", motion: boolean}} selection
 */
export function createAiPrompt(selection) {
  const { blockId, component, presetId, theme, color, locale, demoLocale, motion } = selection;
  const source = `${repository}/blob/main/src/blocks/${blockId}.tsx`;
  const query = JSON.stringify({ id: presetId ?? blockId, locale: demoLocale });
  const options = `theme="${theme}", color="${color}", motion={${motion}}`;

  if (locale === "en") {
    return [
      `Integrate VietBlock’s ${component} (${blockId}) into my current React project.`,
      `With VietBlock MCP, call get_block with ${query}. Use read_block_file for implementation details. If MCP is unavailable, read ${source} and its imports in the VietBlock checkout, or use the standalone ZIP I provide.`,
      `Use ThemeFrame with ${options}. Use ${demoLocale === "en" ? "English" : "Vietnamese"} content and pass locale="${demoLocale}" where supported. Include the required styles.`,
      "Preserve the template’s interactions and the current project’s conventions. Keep sample data separate from production data. Run the project’s checks and show where I can try the result.",
    ].join("\n\n");
  }
  return [
    `Tích hợp mẫu ${component} (${blockId}) của VietBlock vào dự án React đang mở.`,
    `Nếu có VietBlock MCP, gọi get_block với ${query}. Dùng read_block_file để xem chi tiết mã. Nếu chưa có MCP, đọc ${source} và các file nó import trong bản clone, hoặc dùng ZIP mẫu mình cung cấp.`,
    `Dùng ThemeFrame với ${options}. Dùng nội dung ${demoLocale === "en" ? "tiếng Anh" : "tiếng Việt"} và truyền locale="${demoLocale}" nếu component hỗ trợ. Nhập CSS cần thiết.`,
    "Giữ tương tác của mẫu và quy ước của dự án đang mở. Tách dữ liệu mẫu khỏi dữ liệu thật. Chạy kiểm tra của dự án và chỉ mình chỗ xem kết quả.",
  ].join("\n\n");
}
