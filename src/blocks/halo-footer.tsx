import React from "react";
import { Pane, PaneIcon, type PaneProps } from "./liquid-frame";

export function HaloFooter({ locale = "vi", backdrop = true }: PaneProps) {
  const en = locale === "en";
  const [sent, set] = React.useState(false);
  return (
    <Pane
      className="vb-root vb-halo-footer vl-shell"
      backdrop={backdrop}
      scene="moss"
    >
      <footer className="vl-surface vl-halo">
        <div>
          <b>
            Fern<span>.</span>
          </b>
          <span>{en ? "Monthly letter" : "Thư hằng tháng"}</span>
        </div>
        {sent ? (
          <button className="vl-again" onClick={() => set(false)}>
            <span role="status">
              {en ? "Signed up · Demo" : "Đã đăng ký · Mẫu"}
            </span>
            <PaneIcon name="back" />
          </button>
        ) : (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              set(true);
            }}
          >
            <PaneIcon name="mail" />
            <input
              type="email"
              required
              placeholder="Email"
              aria-label="Email"
              autoComplete="off"
            />
            <button aria-label={en ? "Subscribe" : "Đăng ký"}>
              <PaneIcon name="arrow" />
            </button>
          </form>
        )}
        <small>
          © Fern Studio　·　
          {en ? "Demo only, no email sent" : "Bản mẫu, không gửi thư"}
        </small>
      </footer>
    </Pane>
  );
}
