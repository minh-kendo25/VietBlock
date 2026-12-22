import React from "react";
import { Pane, PaneIcon, type PaneProps } from "./liquid-frame";

export function PrismRail({ locale = "vi", backdrop = true }: PaneProps) {
  const en = locale === "en";
  const [tab, setTab] = React.useState(0),
    [items, add] = React.useState<string[]>([]);
  const panels = en
    ? [
        ["Shapes", "Circle", "Polygon", "Arc"],
        ["Pen", "Pencil", "Brush", "Curve"],
        ["Layers", "Mask", "Frame", "Group"],
        ["Effects", "Glow", "Shadow", "Grain"],
      ]
    : [
        ["Hình khối", "Hình tròn", "Đa giác", "Cung tròn"],
        ["Nét vẽ", "Bút chì", "Cọ vẽ", "Đường cong"],
        ["Lớp", "Mặt nạ", "Khung", "Nhóm"],
        ["Hiệu ứng", "Quầng sáng", "Bóng đổ", "Hạt màu"],
      ];
  const panel = panels[tab];
  return (
    <Pane
      className="vb-root vb-prism-rail vl-shell"
      backdrop={backdrop}
      scene="silk"
    >
      <div className="vl-tools">
        <nav
          className="vl-surface"
          style={{ "--selected": tab } as React.CSSProperties}
          aria-label={en ? "Tool palette" : "Bảng công cụ"}
        >
          <i className="vl-blob" />
          {(["shape", "node", "layer", "star"] as const).map((name, i) => (
            <button
              key={name}
              aria-label={panels[i][0]}
              aria-pressed={tab === i}
              onClick={() => setTab(i)}
            >
              <PaneIcon name={name} />
            </button>
          ))}
        </nav>
        <div className="vl-surface vl-toolpanel">
          <div>
            <strong>{panel[0]}</strong>
            {items.length > 0 && (
              <button
                aria-label={en ? "Undo" : "Hoàn tác"}
                onClick={() => add(items.slice(0, -1))}
              >
                <PaneIcon name="back" />
              </button>
            )}
          </div>
          {panel.slice(1).map((label) => (
            <button key={label} onClick={() => add([...items, label])}>
              {label}
              <PaneIcon name="plus" />
            </button>
          ))}
          {items.length > 0 && (
            <small role="status">
              {items.length}　·　{items[items.length - 1]}
            </small>
          )}
        </div>
      </div>
    </Pane>
  );
}
