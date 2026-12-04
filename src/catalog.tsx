import React, { useState, useEffect, useRef } from "react";
import { createRoot } from "react-dom/client";
import {
  OrdersTable,
  CheckoutForm,
  OrderTracker,
  InvoiceCard,
  BookingForm,
  PricingTable,
  type OrderStatus,
} from "./blocks/index";
import { Icon } from "./blocks/shared";
// @ts-ignore build-time metadata
import { blocks } from "./catalog-data.mjs";
import "./styles.css";
import "./catalog.css";
type Block = {
  id: string;
  name: string;
  component: string;
  category: string;
  tag: string;
  description: string;
  size: string;
  props: string[][];
};
type Source = { name: string; content: string };
function Demo({ id }: { id: string }) {
  const [status, setStatus] = useState<OrderStatus>("shipping");
  switch (id) {
    case "orders-table":
      return <OrdersTable />;
    case "checkout-form":
      return <CheckoutForm />;
    case "order-tracker":
      return <OrderTracker status={status} onStatusChange={setStatus} />;
    case "invoice-card":
      return <InvoiceCard />;
    case "booking-form":
      return <BookingForm />;
    case "pricing-table":
      return <PricingTable />;
    default:
      return null;
  }
}
function App() {
  const [category, setCategory] = useState("Tất cả");
  const [query, setQuery] = useState("");
  const [active, setActive] = useState<Block | null>(null);
  const [mode, setMode] = useState("preview");
  const [mobile, setMobile] = useState(false);
  const [sources, setSources] = useState<Source[]>([]);
  const [file, setFile] = useState("");
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const docs = useRef<HTMLDialogElement>(null);
  const norm = (s: string) =>
    s
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replaceAll("đ", "d");
  const visible = (blocks as Block[]).filter(
    (b) =>
      (category === "Tất cả" || b.category === category) &&
      norm(b.name + " " + b.tag + " " + b.description).includes(norm(query)),
  );
  const usage = active
    ? `import { ${active.component} } from "viet-ui-blocks";\nimport "viet-ui-blocks/styles.css";\n\nexport default function App() {\n  return <${active.component} />;\n}`
    : "";
  useEffect(() => {
    if (!active) return;
    const controller = new AbortController();
    setLoading(true);
    setError("");
    setSources([]);
    fetch(`./sources/${active.id}.json`, { signal: controller.signal })
      .then((r) => {
        if (!r.ok) throw Error();
        return r.json();
      })
      .then((data) => {
        setSources(data);
        setFile(data[0]?.name || "");
      })
      .catch((e) => {
        if (e.name !== "AbortError")
          setError("Chưa tải được mã nguồn. Hãy thử lại hoặc dùng gói ZIP.");
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });
    return () => controller.abort();
  }, [active]);
  useEffect(() => {
    if (!message) return;
    const t = setTimeout(() => setMessage(""), 3200);
    return () => clearTimeout(t);
  }, [message]);
  async function copy(text: string) {
    try {
      await navigator.clipboard.writeText(text);
      setMessage("Đã sao chép vào clipboard.");
    } catch {
      setMessage(
        "Trình duyệt chưa cho phép sao chép. Bạn có thể chọn code hoặc tải ZIP.",
      );
    }
  }
  function open(block: Block) {
    setActive(block);
    setMode("preview");
    setMobile(false);
    dialog.current?.showModal();
  }
  return (
    <>
      <header className="site-header">
        <a className="site-brand" href="./">
          <span className="site-brand-icon">
            <i />
            <i />
            <i />
            <i />
          </span>
          viet<span>blocks</span>
          <sup>v0.2</sup>
        </a>
        <nav>
          <a href="#blocks">Thư viện</a>
          <button onClick={() => docs.current?.showModal()}>
            Cách sử dụng
          </button>
          <span className="private-badge">Bản xem trước riêng tư</span>
        </nav>
      </header>
      <main className="library-main">
        <section className="library-hero">
          <div className="hero-copy">
            <span className="hero-kicker">
              <span /> THIẾT KẾ CHO SẢN PHẨM VIỆT
            </span>
            <h1>
              Giao diện đẹp.
              <br />
              <em>Mang về dùng ngay.</em>
            </h1>
            <p>
              Những khối giao diện React được chăm chút đến từng trạng thái. Xem
              thử, lấy code, tùy chỉnh thành sản phẩm của bạn.
            </p>
            <div className="hero-actions">
              <a href="#blocks" className="site-button solid">
                Khám phá các block <span className="button-count">6</span>
              </a>
              <a
                href="./downloads/viet-ui-blocks-0.2.0.tgz"
                className="site-button"
                download
              >
                <Icon name="download" />
                Tải thư viện
              </a>
            </div>
            <div className="hero-tech">
              <span>React + TypeScript</span>
              <i />
              CSS có sẵn
              <i />
              <span>MIT</span>
            </div>
          </div>
          <div className="hero-visual" aria-hidden="true">
            <div className="visual-label">
              <span>ĐƯỢC LÀM ĐỂ BẠN DÙNG TIẾP</span>
              <Icon name="code" size={16} />
            </div>
            <div className="visual-code">
              <span className="code-purple">import</span> {"{ OrdersTable }"}{" "}
              <span className="code-purple">from</span>
              <br />
              <span className="code-green">"viet-ui-blocks"</span>
              <span className="code-comment">;</span>
              <br />
              <br />
              <span className="code-comment">
                // Thêm dữ liệu của bạn. Sẵn sàng.
              </span>
              <br />
              <span className="code-purple">&lt;OrdersTable</span> orders=
              {"{orders}"}
              <br />
              &nbsp;&nbsp;onStatusChange={"{updateOrder}"}{" "}
              <span className="code-purple">/&gt;</span>
            </div>
            <div className="visual-receipt">
              <span className="visual-check">
                <Icon name="check" size={20} />
              </span>
              <div>
                <strong>Phần giao diện đã sẵn sàng.</strong>
                <p>Bạn tập trung vào sản phẩm của mình.</p>
              </div>
              <span className="receipt-tag">.tsx</span>
            </div>
          </div>
        </section>
        <div className="library-strip">
          <p>
            <strong>6</strong> block độc lập
          </p>
          <p>
            <strong>3</strong> cách lấy mã nguồn
          </p>
          <p>
            <strong>0</strong> thư viện UI phụ thuộc
          </p>
          <p>
            <span className="strip-symbol">&lt;/&gt;</span> Code mở, bạn toàn
            quyền chỉnh sửa
          </p>
        </div>
        <section id="blocks" className="block-library">
          <div className="library-heading">
            <div>
              <span className="section-kicker">THƯ VIỆN GIAO DIỆN</span>
              <h2>
                Chọn mảnh ghép bạn cần<span>.</span>
              </h2>
              <p>Mỗi block có demo thật, mã nguồn và ví dụ chạy độc lập.</p>
            </div>
            <label className="catalog-search">
              <Icon name="search" />
              <input
                aria-label="Tìm block"
                placeholder="Tìm block…"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
            </label>
          </div>
          <div className="catalog-categories" aria-label="Danh mục block">
            {["Tất cả", "Bán hàng", "Dịch vụ", "SaaS"].map((c) => (
              <button
                key={c}
                aria-pressed={category === c}
                className={category === c ? "active" : ""}
                onClick={() => setCategory(c)}
              >
                {c}
                <span>
                  {c === "Tất cả"
                    ? blocks.length
                    : blocks.filter((b: Block) => b.category === c).length}
                </span>
              </button>
            ))}
          </div>
          <div className="catalog-grid">
            {visible.map((b) => (
              <article className="catalog-card" key={b.id}>
                <div className={`card-stage stage-${b.id}`}>
                  <div className="stage-grid" />
                  <div className="mini-demo" inert aria-hidden="true">
                    <Demo id={b.id} />
                  </div>
                  <button
                    className="stage-open"
                    aria-label={`Xem ${b.name}`}
                    onClick={() => open(b)}
                  >
                    <span className="preview-hover">Mở demo tương tác</span>
                  </button>
                </div>
                <div className="catalog-card-body">
                  <div>
                    <span className="card-category">{b.category}</span>
                    <span className="card-react">React</span>
                  </div>
                  <h3>
                    <button onClick={() => open(b)}>{b.name}</button>
                  </h3>
                  <p>{b.tag}</p>
                  <div className="card-footer">
                    <span>{b.component}.tsx</span>
                    <button
                      aria-label={`Lấy code ${b.name}`}
                      onClick={() => {
                        open(b);
                        setMode("code");
                      }}
                    >
                      <Icon name="code" size={15} />
                      Lấy code
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
          {!visible.length && (
            <div className="catalog-empty">
              <Icon name="search" size={28} />
              <h3>Chưa tìm thấy block phù hợp</h3>
              <p>Thử từ khóa như đơn hàng, đặt lịch hoặc bảng giá.</p>
              <button
                className="site-button"
                onClick={() => {
                  setQuery("");
                  setCategory("Tất cả");
                }}
              >
                Xóa bộ lọc
              </button>
            </div>
          )}
        </section>
        <section className="how-section" id="usage">
          <div>
            <span className="section-kicker">
              TỪ THƯ VIỆN ĐẾN DỰ ÁN CỦA BẠN
            </span>
            <h2>
              Lấy phần bạn cần.
              <br />
              Giữ quyền làm chủ code.
            </h2>
            <p>
              Không cần lấy cả trang demo. Mỗi block có dữ liệu, props và
              callback riêng để bạn nối vào ứng dụng đang có.
            </p>
            <button
              className="site-button"
              onClick={() => docs.current?.showModal()}
            >
              Đọc hướng dẫn tích hợp
            </button>
          </div>
          <div className="how-options">
            <article>
              <span>
                <Icon name="copy" />
              </span>
              <div>
                <h3>Copy component</h3>
                <p>
                  Lấy file .tsx, shared.tsx và CSS. Sửa trực tiếp trong dự án
                  React của bạn.
                </p>
              </div>
            </article>
            <article>
              <span>
                <Icon name="download" />
              </span>
              <div>
                <h3>Tải một block</h3>
                <p>
                  Gói ZIP có component, ví dụ tích hợp và project React chạy độc
                  lập.
                </p>
              </div>
            </article>
            <article>
              <span>
                <Icon name="box" />
              </span>
              <div>
                <h3>Cài cả thư viện</h3>
                <p>
                  Tải gói .tgz, cài bằng npm rồi import đúng component cần dùng.
                </p>
              </div>
            </article>
          </div>
        </section>
        <section className="library-note">
          <Icon name="code" />
          <p>
            <strong>Giao diện đã có. Logic nghiệp vụ là của bạn.</strong> Các
            demo dùng dữ liệu mẫu; tạo đơn, xác thực, thanh toán và xác nhận
            lịch thực tế được nối qua API của ứng dụng bạn.
          </p>
          <a href="./demo/orders/">Xem dashboard đầy đủ</a>
        </section>
      </main>
      <footer className="site-footer">
        <a className="site-brand" href="./">
          viet<span>blocks</span>
        </a>
        <p>Chăm chút giao diện, để bạn xây sản phẩm.</p>
        <span>MIT · React · Made in Vietnam</span>
      </footer>
      <dialog
        className="block-dialog"
        ref={dialog}
        aria-label={active?.name || "Chi tiết block"}
      >
        {active && (
          <>
            <header className="block-dialog-head">
              <div>
                <span className="section-kicker">
                  {active.category} / {active.component}
                </span>
                <h2>{active.name}</h2>
              </div>
              <button
                className="close-button"
                aria-label="Đóng block"
                onClick={() => dialog.current?.close()}
              >
                <Icon name="close" />
              </button>
            </header>
            <p className="block-description">{active.description}</p>
            <div className="block-dialog-toolbar">
              <div className="view-tabs">
                {[
                  ["preview", "Xem thử"],
                  ["code", "Mã nguồn"],
                  ["install", "Cách sử dụng"],
                ].map(([key, label]) => (
                  <button
                    key={key}
                    aria-pressed={mode === key}
                    className={mode === key ? "active" : ""}
                    onClick={() => setMode(key)}
                  >
                    {label}
                  </button>
                ))}
              </div>
              <a
                href={`./downloads/${active.id}.zip`}
                download
                className="site-button small"
              >
                <Icon name="download" size={16} />
                Tải block .zip
              </a>
            </div>
            {mode === "preview" && (
              <>
                <div className="preview-options">
                  <span>Dữ liệu minh họa · Có thể bấm thử</span>
                  <div>
                    <button
                      aria-pressed={!mobile}
                      onClick={() => setMobile(false)}
                    >
                      Desktop
                    </button>
                    <button
                      aria-pressed={mobile}
                      onClick={() => setMobile(true)}
                    >
                      Mobile
                    </button>
                  </div>
                </div>
                <div className="block-live-stage">
                  <div className={`live-frame ${mobile ? "mobile" : ""}`}>
                    <Demo key={active.id} id={active.id} />
                  </div>
                </div>
              </>
            )}
            {mode === "code" && (
              <div className="code-section">
                {loading ? (
                  <p>Đang tải mã nguồn…</p>
                ) : error ? (
                  <p role="alert">{error}</p>
                ) : (
                  <>
                    <div className="file-tabs">
                      {sources.map((s) => (
                        <button
                          key={s.name}
                          className={file === s.name ? "active" : ""}
                          onClick={() => setFile(s.name)}
                        >
                          {s.name}
                        </button>
                      ))}
                    </div>
                    <div className="code-actions">
                      <span>File thật đi kèm gói ZIP</span>
                      <button
                        onClick={() =>
                          copy(
                            sources.find((s) => s.name === file)?.content || "",
                          )
                        }
                      >
                        <Icon name="copy" size={15} />
                        Sao chép file
                      </button>
                    </div>
                    <pre className="source-code">
                      <code>
                        {sources.find((s) => s.name === file)?.content}
                      </code>
                    </pre>
                  </>
                )}
              </div>
            )}
            {mode === "install" && (
              <div className="install-section">
                <h3>Dùng trong dự án React đang có</h3>
                <p>
                  Tải thư viện .tgz ở trang chủ, đặt trong thư mục dự án, rồi
                  chạy:
                </p>
                <CopyCode
                  text={"npm install ./viet-ui-blocks-0.2.0.tgz"}
                  copy={copy}
                />
                <CopyCode text={usage} copy={copy} />
                <h3>Hoặc tải ZIP của riêng block này</h3>
                <p>
                  Giải nén, mở terminal trong thư mục vừa tải, chạy{" "}
                  <code>npm install</code> rồi <code>npm run dev</code>. Gói có
                  project ví dụ độc lập và file README hướng dẫn copy vào dự án
                  khác.
                </p>
                <h3>Props và điểm nối dữ liệu</h3>
                <div className="props-scroll">
                  <table className="props-table">
                    <thead>
                      <tr>
                        <th>Prop</th>
                        <th>Kiểu</th>
                        <th>Công dụng</th>
                      </tr>
                    </thead>
                    <tbody>
                      {active.props.map(([name, type, description]) => (
                        <tr key={name}>
                          <td>
                            <code>{name}</code>
                          </td>
                          <td>
                            <code>{type}</code>
                          </td>
                          <td>{description}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <p className="install-note">
                  Gói riêng tư này chưa được phát hành lên npm registry. Dùng
                  tệp .tgz hoặc ZIP đã tải, không chạy “npm install
                  viet-ui-blocks” từ registry.
                </p>
              </div>
            )}
          </>
        )}
      </dialog>
      <dialog ref={docs} className="docs-dialog" aria-labelledby="docs-title">
        <header className="block-dialog-head">
          <div>
            <span className="section-kicker">BẮT ĐẦU</span>
            <h2 id="docs-title">Lấy block về dùng thế nào?</h2>
          </div>
          <button
            className="close-button"
            aria-label="Đóng hướng dẫn"
            onClick={() => docs.current?.close()}
          >
            <Icon name="close" />
          </button>
        </header>
        <div className="install-section">
          <h3>Bạn đã có dự án React?</h3>
          <p>Tải gói thư viện, đặt tệp trong dự án rồi cài:</p>
          <a
            className="site-button solid"
            href="./downloads/viet-ui-blocks-0.2.0.tgz"
            download
          >
            <Icon name="download" />
            Tải gói thư viện .tgz
          </a>
          <CopyCode
            text={"npm install ./viet-ui-blocks-0.2.0.tgz"}
            copy={copy}
          />
          <CopyCode
            text={
              'import { OrdersTable } from "viet-ui-blocks";\nimport "viet-ui-blocks/styles.css";\n\nexport default function App() {\n  return <OrdersTable />;\n}'
            }
            copy={copy}
          />
          <h3>Bạn muốn thử một block độc lập?</h3>
          <p>
            Mở block bất kỳ → Tải block .zip → giải nén →{" "}
            <code>npm install</code> → <code>npm run dev</code>. Không cần tải
            website thư viện.
          </p>
          <h3>Bạn muốn tự chỉnh code?</h3>
          <p>
            Tab “Mã nguồn” hiển thị file component thật, shared.tsx, CSS và ví
            dụ tích hợp. Các file có sẵn trong ZIP; copy vào dự án và import CSS
            một lần.
          </p>
          <p className="install-note">
            Cần Node.js 22.12+ để chạy project ví dụ. Các component cần React
            18+. CSS đã đi kèm, không bắt buộc Tailwind hoặc shadcn.
          </p>
          <a
            className="site-button"
            href="./downloads/viet-ui-blocks-source.zip"
            download
          >
            <Icon name="download" />
            Tải toàn bộ mã nguồn dự án
          </a>
          <a
            className="license-link"
            href="./LICENSE"
            target="_blank"
            rel="noreferrer"
          >
            Xem giấy phép MIT
          </a>
        </div>
      </dialog>
      {message && (
        <div className="site-toast" role="status">
          <Icon name="check" size={17} />
          {message}
        </div>
      )}
    </>
  );
}
function CopyCode({
  text,
  copy,
}: {
  text: string;
  copy: (text: string) => void;
}) {
  return (
    <div className="copy-code">
      <button aria-label="Sao chép đoạn mã" onClick={() => copy(text)}>
        <Icon name="copy" size={16} />
      </button>
      <pre>
        <code>{text}</code>
      </pre>
    </div>
  );
}
createRoot(document.getElementById("root")!).render(<App />);
