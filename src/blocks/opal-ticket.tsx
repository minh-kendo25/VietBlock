import React from "react";
import { Pane, PaneIcon, type PaneProps } from "./liquid-frame";

export function OpalTicket({ locale = "vi", backdrop = true }: PaneProps) {
  const en = locale === "en";
  const [details, set] = React.useState(false),
    [saved, save] = React.useState(false);
  return (
    <Pane
      className="vb-root vb-opal-ticket vl-shell"
      backdrop={backdrop}
      scene="ember"
    >
      <div className="vl-surface vl-ticket">
        <div>
          <small>LIVE　/　08.08</small>
          <button
            aria-label={en ? "Save ticket" : "Lưu vé"}
            aria-pressed={saved}
            onClick={() => save(!saved)}
          >
            <PaneIcon name={saved ? "done" : "save"} />
          </button>
        </div>
        <div key={String(details)} className="vl-pass" aria-live="polite">
          <strong>{details ? "B · 18" : "Sonata"}</strong>
          <span>
            {details
              ? en
                ? "Balcony · Row B"
                : "Ban công · Hàng B"
              : en
                ? "Chamber hall · 19:30"
                : "Phòng hòa nhạc · 19:30"}
          </span>
        </div>
        <div>
          <span className="vl-bars" />
          <button aria-expanded={details} onClick={() => set(!details)}>
            {details ? (en ? "Return" : "Trở về") : en ? "Seat" : "Chỗ ngồi"}
            <PaneIcon name={details ? "back" : "arrow"} />
          </button>
        </div>
      </div>
    </Pane>
  );
}
