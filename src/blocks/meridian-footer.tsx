import React from "react";
import { Pane, PaneIcon, type PaneProps } from "./liquid-frame";

export function MeridianFooter({
  locale = "vi",
  backdrop = true,
  preview = false,
}: PaneProps & { preview?: boolean }) {
  const en = locale === "en";
  const [at, select] = React.useState(0),
    [copied, copy] = React.useState(""),
    [now, tick] = React.useState(() => new Date());
  React.useEffect(() => {
    if (preview) return;
    const timer = setInterval(() => tick(new Date()), 30000);
    return () => clearInterval(timer);
  }, [preview]);
  const cities = ["Hà Nội", "Tokyo", "Paris"];
  const clock = new Intl.DateTimeFormat("en-GB", {
    timeZone: ["Asia/Ho_Chi_Minh", "Asia/Tokyo", "Europe/Paris"][at],
    hour: "2-digit",
    minute: "2-digit",
  }).format(now);
  async function contact() {
    try {
      await navigator.clipboard.writeText("hello@example.com");
      copy(en ? "Copied" : "Đã chép");
    } catch {
      copy(en ? "Select the email to copy" : "Chọn email để sao chép");
    }
  }
  return (
    <Pane
      className="vb-root vb-meridian-footer vl-shell"
      backdrop={backdrop}
      scene="dawn"
    >
      <footer className="vl-surface vl-meridian">
        <div>
          <strong>Studio 24</strong>
          <output>
            <PaneIcon name="globe" />
            {clock}
          </output>
        </div>
        <nav aria-label={en ? "Time zone" : "Múi giờ"}>
          {cities.map((c, i) => (
            <button key={c} aria-pressed={at === i} onClick={() => select(i)}>
              {c}
            </button>
          ))}
        </nav>
        <div>
          <span>hello@example.com</span>
          <button
            onClick={contact}
            aria-label={en ? "Copy email" : "Chép email"}
          >
            <PaneIcon name="copy" />
          </button>
        </div>
        {copied && <small role="status">{copied}</small>}
      </footer>
    </Pane>
  );
}
