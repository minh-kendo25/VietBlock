import React, { useId, useState } from "react";

const nodes = {
  sin: {
    code: "SIN-01",
    city: "Singapore",
    role: { vi: "Điểm trung chuyển", en: "Regional relay" },
    latency: 31,
    uptime: 0.9999,
    x: 50,
    y: 45,
  },
  hcm: {
    code: "HCM-02",
    city: "Hồ Chí Minh",
    role: { vi: "Máy chủ biên", en: "Edge node" },
    latency: 19,
    uptime: 0.9998,
    x: 30,
    y: 21,
  },
  bkk: {
    code: "BKK-01",
    city: "Bangkok",
    role: { vi: "Máy chủ biên", en: "Edge node" },
    latency: 25,
    uptime: 0.9997,
    x: 23,
    y: 72,
  },
  tyo: {
    code: "TYO-02",
    city: "Tokyo",
    role: { vi: "Bộ nhớ đệm", en: "Cache node" },
    latency: 44,
    uptime: 0.9996,
    x: 77,
    y: 19,
  },
  syd: {
    code: "SYD-01",
    city: "Sydney",
    role: { vi: "Sao lưu", en: "Backup node" },
    latency: 78,
    uptime: 0.9991,
    x: 79,
    y: 76,
  },
} as const;

type NodeId = keyof typeof nodes;
const nodeIds: NodeId[] = ["sin", "hcm", "bkk", "tyo", "syd"];
const relay = nodes.sin;
const branches = nodeIds.slice(1);

export interface NetworkAtlasProps {
  locale?: "vi" | "en";
}

export function NetworkAtlas({ locale = "vi" }: NetworkAtlasProps) {
  const en = locale === "en";
  const id = useId();
  const [selected, setSelected] = useState<NodeId>("sin");
  const current = nodes[selected];
  const availability = new Intl.NumberFormat(locale, {
    style: "percent",
    minimumFractionDigits: 2,
  }).format(current.uptime);

  return (
    <section
      lang={locale}
      className="vb-root vb-tech vb-network-atlas"
      aria-labelledby={id}
    >
      <header className="vb-tech-header">
        <div>
          <p className="vb-tech-kicker">
            <span />
            {en ? "Sample topology" : "Tô-pô mô phỏng"}
          </p>
          <h2 id={id}>{en ? "Network atlas" : "Bản đồ hạ tầng"}</h2>
        </div>
        <span className="vb-network-count">
          {nodeIds.length} {en ? "nodes" : "nút mạng"}
        </span>
      </header>
      <div className="vb-network-layout">
        <div
          className="vb-network-map"
          role="group"
          aria-label={en ? "Select a node" : "Chọn nút mạng"}
        >
          <i className="vb-network-orbit" aria-hidden="true" />
          {branches.map((key) => {
            const node = nodes[key];
            return (
              <i
                key={key}
                className="vb-network-link"
                data-direct={key === selected || selected === "sin"}
                data-descending={(node.x - relay.x) * (node.y - relay.y) > 0}
                aria-hidden="true"
                style={{
                  left: `${Math.min(node.x, relay.x)}%`,
                  top: `${Math.min(node.y, relay.y)}%`,
                  width: `${Math.abs(node.x - relay.x)}%`,
                  height: `${Math.abs(node.y - relay.y)}%`,
                }}
              />
            );
          })}
          {nodeIds.map((key) => {
            const node = nodes[key];
            return (
              <button
                key={key}
                className="vb-network-node"
                type="button"
                aria-label={`${node.code} · ${node.city}`}
                aria-pressed={key === selected}
                onClick={() => setSelected(key)}
                style={{ left: `${node.x}%`, top: `${node.y}%` }}
              >
                <i aria-hidden="true" />
                <span>{node.code}</span>
              </button>
            );
          })}
        </div>
        <div className="vb-network-inspector" aria-live="polite">
          <p className="vb-network-node-code">{current.code}</p>
          <h3>{current.city}</h3>
          <p>{current.role[locale]}</p>
          <dl>
            <div>
              <dt>{en ? "Latency" : "Độ trễ"}</dt>
              <dd>{current.latency} ms</dd>
            </div>
            <div>
              <dt>{en ? "Availability" : "Thời gian khả dụng"}</dt>
              <dd>{availability}</dd>
            </div>
            <div>
              <dt>{en ? "Direct links" : "Kết nối trực tiếp"}</dt>
              <dd>
                {selected === "sin"
                  ? branches.map((key) => nodes[key].code).join(" · ")
                  : relay.code}
              </dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  );
}
