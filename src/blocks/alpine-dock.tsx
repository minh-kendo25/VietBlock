import React from "react";
import { Pane, PaneIcon, type PaneProps } from "./liquid-frame";

export function AlpineDock({ locale = "vi", backdrop = true }: PaneProps) {
  const en = locale === "en";
  const [active, select] = React.useState(0),
    [saved, save] = React.useState<number[]>([]),
    [list, show] = React.useState(false);
  const places = en
    ? ["Pine lake", "North ridge", "Blue valley"]
    : ["Hồ thông", "Đỉnh Bắc", "Thung xanh"];
  const added = saved.includes(active);
  return (
    <Pane
      className="vb-root vb-alpine-dock vl-shell"
      backdrop={backdrop}
      scene="lake"
    >
      {backdrop && (
        <div className="vl-journey" aria-live="polite">
          <small>0{active + 1}　/　03</small>
          <strong>{places[active]}</strong>
        </div>
      )}
      <div className="vl-dock">
        {list && (
          <div className="vl-surface vl-bookmarks">
            {!saved.length
              ? en
                ? "Save a stop with +"
                : "Bấm + để lưu điểm đến"
              : saved.map((n) => (
                  <button
                    key={n}
                    onClick={() => {
                      select(n);
                      show(false);
                    }}
                  >
                    {places[n]}
                    <PaneIcon name="arrow" />
                  </button>
                ))}
          </div>
        )}
        <nav
          className="vl-surface"
          aria-label={en ? "Explore" : "Khám phá"}
          style={
            { "--selected": list ? 2 : active ? 1 : 0 } as React.CSSProperties
          }
        >
          <i className="vl-blob" />
          <button
            aria-label={en ? "Home" : "Trang đầu"}
            aria-pressed={!list && !active}
            onClick={() => {
              select(0);
              show(false);
            }}
          >
            <PaneIcon name="home" />
          </button>
          <button
            aria-label={en ? "Next destination" : "Địa điểm kế tiếp"}
            aria-pressed={!list && active !== 0}
            onClick={() => {
              select((active + 1) % 3);
              show(false);
            }}
          >
            <PaneIcon name="lens" />
          </button>
          <button
            aria-label={en ? "Favourites" : "Yêu thích"}
            aria-expanded={list}
            aria-pressed={list}
            onClick={() => show(!list)}
          >
            <PaneIcon name="heart" />
          </button>
        </nav>
        <button
          className="vl-surface vl-add"
          aria-label={
            added
              ? en
                ? "Unsave"
                : "Bỏ lưu"
              : en
                ? "Save this stop"
                : "Lưu điểm đến"
          }
          aria-pressed={added}
          onClick={() =>
            save(added ? saved.filter((i) => i !== active) : [...saved, active])
          }
        >
          <PaneIcon name={added ? "done" : "plus"} />
        </button>
      </div>
    </Pane>
  );
}
