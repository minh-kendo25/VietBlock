import React, { useId, useState } from "react";

const endpoints = [
  {
    id: "modules",
    method: "GET",
    path: "/v1/modules",
    vi: "Danh sách mô-đun",
    en: "List modules",
  },
  {
    id: "health",
    method: "GET",
    path: "/v1/health",
    vi: "Trạng thái dịch vụ",
    en: "Service health",
  },
  {
    id: "spaces",
    method: "POST",
    path: "/v1/spaces",
    vi: "Tạo không gian",
    en: "Create a space",
  },
] as const;

type Endpoint = (typeof endpoints)[number];
type ApiResult = { status: number; body: object };
const modulesResult: ApiResult = {
  status: 200,
  body: {
    data: [
      { id: "signal", version: "1.4.0", state: "ready" },
      { id: "relay", version: "2.1.0", state: "ready" },
    ],
    cursor: null,
  },
};

function simulate(endpoint: Endpoint, name: string): ApiResult {
  switch (endpoint.id) {
    case "modules":
      return modulesResult;
    case "health":
      return {
        status: 200,
        body: { status: "operational", region: "ap-southeast", latency_ms: 42 },
      };
    case "spaces":
      return name
        ? { status: 201, body: { id: "space_demo", name, state: "ready" } }
        : { status: 422, body: { error: "name_required", field: "name" } };
  }
}

export interface ApiWorkbenchProps {
  locale?: "vi" | "en";
}

export function ApiWorkbench({ locale = "vi" }: ApiWorkbenchProps) {
  const en = locale === "en";
  const titleId = useId();
  const [endpoint, setEndpoint] = useState<Endpoint>(endpoints[0]);
  const [name, setName] = useState("");
  const [result, setResult] = useState<ApiResult | null>(modulesResult);
  const [requestView, setRequestView] = useState(false);
  const post = endpoint.method === "POST";
  const request = [
    `${endpoint.method} ${endpoint.path}`,
    "Accept: application/json",
    ...(post
      ? [
          "Content-Type: application/json",
          "",
          JSON.stringify({ name: name.trim() }, null, 2),
        ]
      : []),
  ].join("\n");

  return (
    <section
      lang={locale}
      className="vb-root vb-tech vb-api-workbench"
      aria-labelledby={titleId}
    >
      <header className="vb-tech-header">
        <div>
          <p className="vb-tech-kicker">
            {en ? "Local sandbox" : "Môi trường mô phỏng"}
          </p>
          <h2 id={titleId}>{en ? "API workbench" : "Xưởng API"}</h2>
        </div>
        <span className="vb-api-version" lang="en">
          API v1
        </span>
      </header>
      <div className="vb-api-layout">
        <div
          className="vb-api-endpoints"
          role="group"
          aria-label={en ? "API endpoints" : "Điểm cuối API"}
        >
          {endpoints.map((item) => (
            <button
              key={item.id}
              type="button"
              aria-pressed={endpoint.id === item.id}
              onClick={() => {
                if (endpoint.id === item.id) return;
                setEndpoint(item);
                setResult(null);
                setRequestView(false);
              }}
            >
              <span>{item[locale]}</span>
              <code>
                <b data-post={item.method === "POST"}>{item.method}</b>{" "}
                {item.path}
              </code>
            </button>
          ))}
        </div>
        <div className="vb-api-main">
          <div className="vb-api-request-bar">
            <code>
              {endpoint.method} <strong>{endpoint.path}</strong>
            </code>
            <button
              type="button"
              className="vb-api-run"
              onClick={() => {
                setResult(simulate(endpoint, name.trim()));
                setRequestView(false);
              }}
            >
              <span aria-hidden="true">▷</span>
              {en ? "Run sample" : "Chạy mẫu"}
            </button>
          </div>
          {post && (
            <label className="vb-api-param">
              <span>{en ? "Space name" : "Tên không gian"}</span>
              <input
                type="text"
                value={name}
                onChange={(event) => setName(event.target.value)}
                maxLength={60}
              />
            </label>
          )}
          <div className="vb-api-terminal">
            <div className="vb-api-terminal-bar">
              <div
                role="group"
                aria-label={en ? "Inspect" : "Nội dung kiểm tra"}
              >
                <button
                  type="button"
                  aria-pressed={!requestView}
                  onClick={() => setRequestView(false)}
                >
                  {en ? "Response" : "Phản hồi"}
                </button>
                <button
                  type="button"
                  aria-pressed={requestView}
                  onClick={() => setRequestView(true)}
                >
                  {en ? "Request" : "Yêu cầu"}
                </button>
              </div>
              {!requestView && result && (
                <output
                  data-error={result.status >= 400}
                  aria-label={en ? "Status code" : "Mã trạng thái"}
                >
                  {result.status}
                </output>
              )}
            </div>
            {requestView || result ? (
              <pre
                tabIndex={0}
                aria-label={
                  requestView
                    ? en
                      ? "Request code"
                      : "Mã yêu cầu"
                    : en
                      ? "JSON response"
                      : "Phản hồi JSON"
                }
              >
                <code>
                  {requestView
                    ? request
                    : JSON.stringify(result?.body, null, 2)}
                </code>
              </pre>
            ) : (
              <p className="vb-api-empty">
                {en
                  ? "Run the sample to see its response."
                  : "Chạy mẫu để xem phản hồi."}
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
