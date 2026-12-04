import React, { useEffect, useRef, useState } from "react";
import { createRaveRenderer } from "./rave-renderer";
import { useMotionEnabled } from "./theme-frame";

const lineup = [
  {
    name: "LUMA",
    time: "21:30",
    sound: "Acid house",
    color: "#d8ff50",
    second: "#52ffdb",
    third: "#a8ec79",
    shape: "braid",
  },
  {
    name: "NEON TIDE",
    time: "23:00",
    sound: "Melodic techno",
    color: "#ff8bec",
    second: "#b0a3ff",
    third: "#81dcff",
    shape: "tides",
  },
  {
    name: "VOID MODE",
    time: "00:30",
    sound: "Industrial",
    color: "#ff9a51",
    second: "#fff382",
    third: "#ff7685",
    shape: "shards",
  },
] as const;

type Act = (typeof lineup)[number];

function RaveSculpture({
  act,
  replay,
  preview,
}: {
  act: Act;
  replay: number;
  preview: boolean;
}) {
  const ref = useRef<HTMLCanvasElement>(null);
  const motion = useMotionEnabled();

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const renderer = createRaveRenderer(canvas);
    if (!renderer) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const palette = [act.color, act.second, act.third] as const;
    let frame = 0;
    let lastFrame = 0;
    let elapsed = 0;
    let visible = true;
    let sized = false;

    const animated = () => motion && !preview && !reduced.matches;
    const running = () => animated() && visible && !document.hidden;
    function paint() {
      if (!sized) return;
      const moving = animated();
      renderer!.draw(
        act.shape,
        palette,
        moving ? elapsed : 0,
        moving ? Math.min(1, elapsed / 1.92) : 1,
      );
      canvas!.dataset.ready = "true";
    }

    function step(now: number) {
      frame = 0;
      if (!running()) return;
      if (!lastFrame || now - lastFrame >= 28) {
        elapsed += lastFrame ? Math.min(0.06, (now - lastFrame) / 1000) : 0;
        lastFrame = now;
        paint();
      }
      frame = window.requestAnimationFrame(step);
    }

    function sync() {
      if (frame) window.cancelAnimationFrame(frame);
      frame = 0;
      lastFrame = 0;
      if (visible && !document.hidden) paint();
      if (running()) frame = window.requestAnimationFrame(step);
    }

    function resize() {
      sized = renderer!.resize();
      if (visible && !document.hidden) paint();
    }

    resize();
    sync();
    const resizeObserver =
      typeof ResizeObserver === "undefined" ? null : new ResizeObserver(resize);
    resizeObserver?.observe(canvas);
    const intersection = !preview && typeof IntersectionObserver !== "undefined"
      ? new IntersectionObserver(([entry]) => {
          visible = entry.isIntersecting;
          sync();
        })
      : null;
    intersection?.observe(canvas);
    window.addEventListener("resize", resize);
    reduced.addEventListener("change", sync);
    document.addEventListener("visibilitychange", sync);

    return () => {
      if (frame) window.cancelAnimationFrame(frame);
      resizeObserver?.disconnect();
      intersection?.disconnect();
      window.removeEventListener("resize", resize);
      reduced.removeEventListener("change", sync);
      document.removeEventListener("visibilitychange", sync);
    };
  }, [act, motion, preview, replay]);

  return (
    <div className="vb-rave-sculpture" aria-hidden="true">
      <div className="vb-rave-sculpture-orbit" />
      <canvas className="vb-rave-ribbons" ref={ref} />
      <div className="vb-rave-coil">
        <i />
        <i />
        <i />
      </div>
    </div>
  );
}

export interface RavePosterProps {
  locale?: "vi" | "en";
  preview?: boolean;
}

export function RavePoster({ locale = "vi", preview = false }: RavePosterProps) {
  const en = locale === "en";
  const [selection, setSelection] = useState({ artist: 0, replay: 0 });
  const act = lineup[selection.artist];

  return (
    <section
      className="vb-root vb-edm vb-rave-poster"
      lang={locale}
      data-shape={act.shape}
      style={
        {
          "--rave-light": act.color,
          "--rave-edge": act.second,
        } as React.CSSProperties
      }
    >
      <header className="vb-rave-top">
        <p>{en ? "Warehouse electronic night" : "Đêm nhạc điện tử trong nhà kho"}</p>
        <time dateTime="2027-06-12">12.06.27 · ĐÀ NẴNG</time>
      </header>
      <div className="vb-rave-main">
        <div className="vb-rave-type">
          <h2 lang="en">
            AFTER<span>IMAGE</span>
          </h2>
          <div className="vb-rave-set" aria-live="polite">
            <time>{act.time}</time>
            <b>{act.name}</b>
            <span>{act.sound}</span>
          </div>
        </div>
        <RaveSculpture act={act} preview={preview} replay={selection.replay} />
      </div>
      <div
        className="vb-rave-lineup"
        role="group"
        aria-label={en ? "Select an artist" : "Chọn nghệ sĩ"}
      >
        {lineup.map((artist, index) => (
          <button
            key={artist.name}
            type="button"
            aria-pressed={selection.artist === index}
            onClick={() =>
              setSelection(({ replay }) => ({ artist: index, replay: replay + 1 }))
            }
          >
            <span>{artist.name}</span>
            <time>{artist.time}</time>
          </button>
        ))}
      </div>
    </section>
  );
}
