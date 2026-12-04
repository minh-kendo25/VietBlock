import React, { useId, useState } from "react";

const endpoints = [
  {
    id: "modules",
    method: "GET",
    path: "/v1/modules",
    vi: "Danh sách mô-đun",
    en: "List modules",
    summary: {
      vi: "Xem phiên bản và trạng thái của các mô-đun đang chạy.",
      en: "Inspect the version and state of each running module.",
    },
  },
  {
    id: "health",
    method: "GET",
    path: "/v1/health",
    vi: "Trạng thái dịch vụ",
    en: "Service health",
    summary: {
      vi: "Kiểm tra trạng thái, khu vực và độ trễ của dịch vụ.",
      en: "Inspect service availability, region, and latency.",
    },
  },
  {
    id: "spaces",
    method: "POST",
    path: "/v1/spaces",
    vi: "Tạo không gian",
    en: "Create a space",
    summary: {
      vi: "Gửi tên không gian để xem cách API kiểm tra dữ liệu.",
      en: "Supply a workspace name to try the API's validation.",
    },
  },
] as const;

type Endpoint = (typeof endpoints)[number];
type ApiResult = { status: 200 | 201 | 422; body: object };
const statusText = { 200: "OK", 201: "Created", 422: "Unprocessable Content" };
const modules = [
  { id: "signal", version: "1.4.0", state: "ready" },
  { id: "relay", version: "2.1.0", state: "ready" },
];
const modulesResult: ApiResult = {
  status: 200,
  body: {
    data: modules,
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

function payloadLines(value: object) {
  if (value !== modulesResult.body) return JSON.stringify(value, null, 2).split("\n");
  // Keep both short records visible together without changing the JSON payload.
  return [
    "{",
    '  "data": [',
    ...modules.map((record, index) => {
      const fields = Object.entries(record).map(
        ([key, field]) => JSON.stringify(key) + ": " + JSON.stringify(field),
      );
      return "    { " + fields.join(", ") + " }" + (index < modules.length - 1 ? "," : "");
    }),
    "  ],",
    '  "cursor": null',
    "}",
  ];
}

function highlightJson(line: string) {
  const parts = line.split(/("(?:\\.|[^"\\])*"|\b(?:true|false|null)\b|-?\d+(?:\.\d+)?(?:e[+-]?\d+)?)/gi);
  return parts.map((part, index) => {
    if (index % 2 === 0) return part;
    const token = !part.startsWith('"') ? "value" :
      parts[index + 1].trimStart().startsWith(":") ? "key" : "string";
    return <span key={index} data-token={token}>{part}</span>;
  });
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
  const requestLines: React.ReactNode[] = [
    <><span data-token="key">{endpoint.method}</span> {endpoint.path}</>,
    <><span data-token="key">Accept:</span> application/json</>,
    ...(post
      ? [
          <><span data-token="key">Content-Type:</span> application/json</>,
          "",
          ...payloadLines({ name: name.trim() }).map(highlightJson),
        ]
      : []),
  ];
  const lines = requestView ? requestLines : result && payloadLines(result.body).map(highlightJson);

  function runRequest() {
    setResult(simulate(endpoint, name.trim()));
    setRequestView(false);
  }

  return (
    <section
      lang={locale}
      className="vb-root vb-tech vb-api-workbench"
      aria-labelledby={titleId}
    >
      <header className="vb-api-header">
        <div className="vb-api-title">
          <span className="vb-api-mark" aria-hidden="true">{"{ }"}</span>
          <h2 id={titleId}>{en ? "API workbench" : "Xưởng API"}</h2>
        </div>
        <span className="vb-api-environment">
          {en ? "Local sandbox" : "Mô phỏng cục bộ"}
        </span>
      </header>
      <div className="vb-api-layout">
        <div
          className="vb-api-endpoints"
          role="group"
          aria-label={en ? "API endpoints" : "Endpoint API"}
        >
          <h3>{en ? "Endpoints" : "Danh sách endpoint"}</h3>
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
              <span className="vb-api-route">
                <b className="vb-api-method" data-method={item.method}>{item.method}</b>
                <code>{item.path}</code>
              </span>
            </button>
          ))}
        </div>
        <div className="vb-api-main">
          <div className="vb-api-composer">
            <div className="vb-api-request-bar">
              <div className="vb-api-address">
                <b className="vb-api-method" data-method={endpoint.method}>{endpoint.method}</b>
                <code>{endpoint.path}</code>
              </div>
              <button type="button" className="vb-api-run" onClick={runRequest}>
                <span aria-hidden="true">▶</span>
                {en ? "Run sample" : "Chạy mẫu"}
              </button>
            </div>
            <p className="vb-api-endpoint-summary">{endpoint.summary[locale]}</p>
            {post && (
              <label className="vb-api-param">
                <span>{en ? "Space name" : "Tên không gian"}</span>
                <input
                  type="text"
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  onKeyDown={(event) => {
                    if (event.key === "Enter" && !event.nativeEvent.isComposing) {
                      event.preventDefault();
                      runRequest();
                    }
                  }}
                  maxLength={60}
                />
              </label>
            )}
          </div>
          <div className="vb-api-terminal">
            <div className="vb-api-terminal-bar">
              <div
                className="vb-api-inspector"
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
                <div className="vb-api-status">
                  <output
                    data-error={result.status >= 400}
                    aria-label={en ? "Status code" : "Mã trạng thái"}
                  >
                    {result.status}
                  </output>
                  <span lang="en">{statusText[result.status]}</span>
                </div>
              )}
            </div>
            {lines ? (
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
                <code>{lines.map((line, index) => (
                  <React.Fragment key={index}>
                    <span className="vb-api-line">{line}</span>
                    {index < lines.length - 1 ? "\n" : null}
                  </React.Fragment>
                ))}</code>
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
