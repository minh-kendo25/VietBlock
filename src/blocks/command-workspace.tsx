import React, { useId, useState } from "react";
import { Icon, normalize } from "./shared";

const commands = [
  {
    id: "deployments",
    icon: "box",
    title: { vi: "Bản triển khai", en: "Deployments" },
    summary: {
      vi: "Xem kết quả của các bản build gần đây.",
      en: "Review recent build results.",
    },
    focus: { vi: "Môi trường", en: "Environment" },
    value: "staging",
    activity: { vi: "Bản build 2.18 đã sẵn sàng", en: "Build 2.18 is ready" },
  },
  {
    id: "activity",
    icon: "calendar",
    title: { vi: "Nhật ký", en: "Activity log" },
    summary: {
      vi: "Xem những thay đổi mới nhất trong dự án.",
      en: "Review the latest changes to the project.",
    },
    focus: { vi: "Sự kiện gần đây", en: "Recent events" },
    value: "03",
    activity: {
      vi: "Đã đồng bộ cấu hình lúc 08:42",
      en: "Settings synced at 08:42",
    },
  },
  {
    id: "references",
    icon: "code",
    title: { vi: "Tài liệu API", en: "API reference" },
    summary: {
      vi: "Tra cứu điểm cuối và lược đồ dữ liệu.",
      en: "Browse endpoints and data schemas.",
    },
    focus: { vi: "Phiên bản", en: "Version" },
    value: "v2.4",
    activity: {
      vi: "Đã cập nhật lược đồ phản hồi",
      en: "Response schema updated",
    },
  },
  {
    id: "workspace",
    icon: "check",
    title: { vi: "Cấu hình dự án", en: "Project settings" },
    summary: {
      vi: "Xem chế độ hiển thị và thông tin dự án.",
      en: "Inspect project visibility and details.",
    },
    focus: { vi: "Quyền truy cập", en: "Visibility" },
    value: "Sandbox",
    activity: { vi: "Đã bật dữ liệu minh họa", en: "Sample data is enabled" },
  },
] as const;

type Command = (typeof commands)[number];

export interface CommandWorkspaceProps {
  locale?: "vi" | "en";
}

export function CommandWorkspace({ locale = "vi" }: CommandWorkspaceProps) {
  const en = locale === "en";
  const id = useId();
  const listId = `${id}-list`;
  const [query, setQuery] = useState("");
  const [cursor, setCursor] = useState(0);
  const [selected, setSelected] = useState<Command>(commands[0]);
  const input = normalize(query.trim());
  const results = commands.filter(({ id, title, summary }) =>
    normalize(`${id} ${title.vi} ${title.en} ${summary[locale]}`).includes(
      input,
    ),
  );
  const highlighted = results[cursor];

  function useKeyboard(event: React.KeyboardEvent<HTMLInputElement>) {
    if (event.nativeEvent.isComposing || !results.length) return;
    switch (event.key) {
      case "ArrowDown":
        event.preventDefault();
        setCursor((current) => (current + 1) % results.length);
        break;
      case "ArrowUp":
        event.preventDefault();
        setCursor((current) => (current - 1 + results.length) % results.length);
        break;
      case "Enter":
        event.preventDefault();
        if (highlighted) setSelected(highlighted);
        break;
    }
  }

  return (
    <section
      lang={locale}
      className="vb-root vb-tech vb-command"
      aria-labelledby={`${id}-title`}
    >
      <header className="vb-tech-header">
        <div>
          <p className="vb-tech-kicker">
            {en ? "Project navigation" : "Điều hướng dự án"}
          </p>
          <h2 id={`${id}-title`}>{en ? "Command workspace" : "Bảng lệnh"}</h2>
        </div>
      </header>
      <div className="vb-command-layout">
        <div className="vb-command-palette">
          <label className="vb-command-field">
            <Icon name="search" size={19} />
            <input
              type="text"
              role="combobox"
              inputMode="search"
              autoComplete="off"
              aria-label={en ? "Search commands" : "Tìm lệnh"}
              placeholder={en ? "Search commands…" : "Tìm lệnh…"}
              aria-controls={listId}
              aria-expanded={true}
              aria-autocomplete="list"
              aria-activedescendant={highlighted && `${id}-${highlighted.id}`}
              value={query}
              onChange={(event) => {
                setQuery(event.target.value);
                setCursor(0);
              }}
              onKeyDown={useKeyboard}
            />
          </label>
          <ul
            className="vb-command-list"
            id={listId}
            role="listbox"
            aria-label={en ? "Commands" : "Các lệnh"}
          >
            {results.map((command, index) => (
              <li
                key={command.id}
                id={`${id}-${command.id}`}
                role="option"
                aria-selected={highlighted?.id === command.id}
                onPointerDown={(event) => event.preventDefault()}
                onClick={() => {
                  setCursor(index);
                  setSelected(command);
                }}
              >
                <Icon name={command.icon} size={16} />
                <span>{command.title[locale]}</span>
                {selected.id === command.id && <Icon name="check" size={15} />}
              </li>
            ))}
          </ul>
          {!results.length && (
            <p className="vb-command-empty" role="status">
              {en ? "No matching commands." : "Không có lệnh phù hợp."}
            </p>
          )}
          <p className="vb-command-hints">
            <kbd>↑</kbd>
            <kbd>↓</kbd> {en ? "Move" : "Di chuyển"}
            <kbd>Enter</kbd> {en ? "Open" : "Mở"}
          </p>
        </div>
        <article className="vb-command-preview" aria-live="polite">
          <span className="vb-command-preview-icon" aria-hidden="true">
            <Icon name={selected.icon} size={23} />
          </span>
          <h3>{selected.title[locale]}</h3>
          <p>{selected.summary[locale]}</p>
          <dl>
            <dt>{selected.focus[locale]}</dt>
            <dd>{selected.value}</dd>
          </dl>
          <div className="vb-command-activity">
            <Icon name="check" size={15} />
            {selected.activity[locale]}
          </div>
        </article>
      </div>
    </section>
  );
}
