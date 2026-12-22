import React, { useState } from "react";
export function Stage({
  children,
  mobile,
  frame,
}: {
  children: React.ReactNode;
  mobile?: boolean;
  frame: React.RefObject<HTMLDivElement | null>;
}) {
  // The editor fills its container. Only simulate a desktop when explicitly
  // previewing that layout in a smaller window.
  const [available, resize] = useState(0);
  React.useLayoutEffect(() => {
    if (mobile !== false) return;
    const element = frame.current!;
    const fit = () => {
      const w = element.clientWidth;
      if (w > 0) resize(w);
    };
    fit();
    const watcher = new ResizeObserver(fit);
    watcher.observe(element);
    return () => watcher.disconnect();
  }, [frame, mobile]);
  const desktop = mobile === false && available > 0 && available < 840;
  const scale = desktop ? available / 840 : 1;
  // Hash links inside a sample should move only its own scroll container.
  function jump(event: React.MouseEvent<HTMLDivElement>) {
    if (
      event.defaultPrevented ||
      event.metaKey ||
      event.ctrlKey ||
      event.altKey ||
      event.shiftKey ||
      !(event.target instanceof Element)
    )
      return;
    const href = event.target.closest('a[href^="#"]')?.getAttribute("href");
    if (!href || href.length < 2) return;
    const box = event.currentTarget;
    const dest = box.querySelector<HTMLElement>(
      "#" + CSS.escape(href.slice(1)),
    );
    if (!dest) return;
    event.preventDefault();
    const top =
      box.scrollTop +
      dest.getBoundingClientRect().top -
      box.getBoundingClientRect().top;
    box.scrollTo({
      top,
      behavior: matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "instant"
        : "smooth",
    });
    dest.focus({ preventScroll: true });
  }
  return (
    <div
      onClick={jump}
      ref={frame}
      className="live-window"
      data-mobile={mobile}
    >
      <div
        className="live-scale"
        style={{
          width: desktop ? 840 : "100%",
          maxWidth: mobile ? 390 : undefined,
          zoom: scale,
        }}
      >
        {children}
      </div>
    </div>
  );
}
