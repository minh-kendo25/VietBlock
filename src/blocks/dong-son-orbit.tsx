import React, { useEffect, useRef } from "react";
import { dongSonBirdFillRule, dongSonBirdPath } from "./dong-son-bird";
import { useMotionEnabled } from "./theme-frame";

const size = 560;
const center = size / 2;
const canvasSize = 740;
const rayCount = 14;
const rings = [73, 80, 102, 112, 121, 187, 195, 216, 225, 244, 251];
const bandTicks = angles(112);
const rimEyelets = angles(44);
const haloMarks = angles(28);
const birds = [8, 68, 128, 188, 248, 308];
const languages = {
  vi: {
    kicker: "Trống đồng Đông Sơn · 2D",
    title: "Đường bay chim Lạc",
    description: "Hạt sáng tản khỏi vành trống rồi tụ lại thành nét khắc. Đàn chim Lạc mỏ dài tiếp tục bay quanh mặt trời.",
    replay: "Phát lại tụ sáng",
    image: "Mặt trống Đông Sơn nét viền, với các vòng hoa văn và chim Lạc mỏ dài bay quanh mặt trời.",
  },
  en: {
    kicker: "Dong Son bronze drum · 2D",
    title: "Flight of the Lac birds",
    description: "Light scatters from the drum and gathers along its etched lines. Long-billed Lac birds circle the sun.",
    replay: "Replay the gathering",
    image: "Outlined Dong Son drum with rings of motifs and long-billed Lac birds circling the sun.",
  },
};

function angles(count: number) {
  return Array.from({ length: count }, (_, index) => index * 360 / count);
}

function pointAt(angle: number, radius: number) {
  const radians = angle * Math.PI / 180;
  return [Math.cos(radians) * radius, Math.sin(radians) * radius].map((value) =>
    Math.round(value * 100) / 100
  ).join(",");
}

const sunOutline = angles(rayCount * 2).map((angle, index) =>
  pointAt(angle - 90, index % 2 === 0 ? 67 : 25),
).join(" ");

function DrumEngraving() {
  return (
    <g transform="translate(280 280)" fill="none">
      <g className="vb-dong-son-orbit-rings">
        {rings.map((radius) => (
          <circle key={radius} r={radius} data-etch={radius !== 80 && radius !== 121} />
        ))}
        <circle className="vb-dong-son-orbit-hairline" r="191" strokeDasharray="1 3.3" />
        <circle className="vb-dong-son-orbit-hairline" r="117" strokeDasharray="1 3.3" />
      </g>
      <g className="vb-dong-son-orbit-ticks">
        {bandTicks.map((angle, index) => (
          <path
            key={angle}
            d={index % 4 === 0 ? "M0-200V-213" : "M0-203V-212"}
            transform={"rotate(" + angle + ")"}
            data-etch={index % 3 === 0}
          />
        ))}
      </g>
      <g className="vb-dong-son-orbit-eyelets">
        {rimEyelets.map((angle, index) => (
          <g key={angle} transform={"rotate(" + angle + ")"}>
            <circle cy="-235" r={index % 2 === 0 ? 3.25 : 2.25} data-etch="true" />
            {index % 2 === 0 && <circle className="vb-dong-son-orbit-pin" cy="-235" r=".9" />}
          </g>
        ))}
      </g>
      <g className="vb-dong-son-orbit-halo">
        {haloMarks.map((angle, index) => (
          <path
            key={angle}
            d={index % 2 === 0 ? "M0-87 3.5-91.5 0-96-3.5-91.5Z" : "M0-90V-94"}
            transform={"rotate(" + angle + ")"}
            data-etch={index % 2 === 0}
          />
        ))}
      </g>
      <g className="vb-dong-son-orbit-sun">
        <polygon points={sunOutline} data-etch="true" />
        {angles(rayCount).map((angle) => (
          <path key={angle} d="M0-23V-55" transform={"rotate(" + angle + ")"} />
        ))}
        <circle r="16" data-etch="true" />
        <circle r="5" />
      </g>
    </g>
  );
}

function DrumBirds() {
  return (
    <g className="vb-dong-son-orbit-flight">
      {birds.map((angle) => (
        <path
          key={angle}
          d={dongSonBirdPath}
          fillRule={dongSonBirdFillRule}
          transform={"rotate(" + angle + " 280 280) translate(280 125) scale(-.48 .48)"}
          data-etch="true"
        />
      ))}
    </g>
  );
}

interface Grain {
  x: number;
  y: number;
  dx: number;
  dy: number;
  drift: number;
  seed: number;
  lag: number;
  size: number;
  color: number;
}

function sampleEngraving(svg: SVGSVGElement, playing: number): Grain[] {
  const transform = svg.getCTM()?.inverse();
  if (!transform) return [];

  const paths = [...svg.querySelectorAll<SVGGeometryElement>("[data-etch='true']")].flatMap((geometry) => {
    const matrix = geometry.getCTM();
    if (!matrix) return [];
    const toDesign = transform.multiply(matrix);
    const length = geometry.getTotalLength();
    const designLength = length * Math.hypot(toDesign.a, toDesign.b);
    return [{ geometry, toDesign, length, designLength }];
  });

  const distance = paths.reduce((total, path) => total + path.designLength, 0) / 950;
  let state = 345965 + 1717 * playing;
  function random() {
    state = (1664525 * state + 1013904223) >>> 0;
    return state / 4294967296;
  }

  return paths.flatMap(({ geometry, toDesign, length, designLength }) => {
    const samples = Math.max(1, Math.round(designLength / distance));
    return Array.from({ length: samples }, (_, index) => {
      const p = geometry.getPointAtLength((index + random()) * length / samples).matrixTransform(toDesign);
      const direction = Math.atan2(p.y - center, p.x - center) + (random() - .5) * 2.7;
      const travel = 25 + Math.pow(random(), 1.4) * 147;
      return {
        x: p.x,
        y: p.y,
        dx: Math.cos(direction) * travel,
        dy: Math.sin(direction) * travel,
        drift: 4 + random() * 18,
        seed: random() * Math.PI * 2,
        lag: random() * .23,
        size: .72 + Math.pow(random(), 2) * 2.35,
        color: Math.floor(random() * 3),
      };
    });
  });
}

function smooth(value: number) {
  const t = Math.max(0, Math.min(1, value));
  return t * t * (3 - 2 * t);
}

export interface DongSonOrbitProps {
  locale?: "vi" | "en";
  preview?: boolean;
}

export function DongSonOrbit({ locale = "vi", preview = false }: DongSonOrbitProps) {
  const copy = languages[locale];
  const motion = useMotionEnabled() && !preview;
  const sectionRef = useRef<HTMLElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const replay = useRef<() => void>(() => {});

  useEffect(() => {
    const mounted = { section: sectionRef.current, svg: svgRef.current, canvas: canvasRef.current };
    if (!motion || !mounted.section || !mounted.svg || !mounted.canvas) return;
    const { section, svg, canvas } = mounted;
    const canvasContext = canvas.getContext("2d");
    if (!canvasContext) return;
    const context = canvasContext;

    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    let inView = typeof IntersectionObserver === "undefined";
    let frame = 0;
    let timer = 0;
    let playCount = 0;
    let startedAt = 0;
    let pixelScale = 1;
    let particles: Grain[] = [];
    let colors: string[] = [];
    const canPlay = () => inView && !document.hidden && !preference.matches;
    const clear = () => context.clearRect(0, 0, canvas.width, canvas.height);

    function stop() {
      window.cancelAnimationFrame(frame);
      window.clearTimeout(timer);
      section.dataset.phase = "formed";
      section.style.removeProperty("--drum-outline");
      clear();
    }

    function paint(now: number) {
      if (!startedAt) startedAt = now;
      const time = (now - startedAt) / 1000;
      if (!canPlay() || time >= 5.6) {
        stop();
        if (canPlay()) timer = window.setTimeout(play, 8500);
        return;
      }

      const phase = time < 1.5 ? "scattering" : time < 2.1 ? "drifting" : "gathering";
      if (section.dataset.phase !== phase) section.dataset.phase = phase;
      const outline = 1 - .92 * smooth(time / 1.24) + .92 * smooth((time - 3.4) / 1.5);
      section.style.setProperty("--drum-outline", outline.toFixed(2));
      const opacity = smooth(time / .55) * (1 - smooth((time - 4.38) / 1.22));

      clear();
      context.save();
      const margin = (canvasSize - size) / 2;
      context.setTransform(pixelScale, 0, 0, pixelScale, margin * pixelScale, margin * pixelScale);
      for (const grain of particles) {
        const out = smooth((time - grain.lag) / 1.24);
        const back = 1 - smooth((time - 2.05 - grain.lag * 2) / 2.49);
        const travel = out * back;
        const x = grain.x + travel * (grain.dx + Math.sin(time * 2 + grain.seed) * grain.drift);
        const y = grain.y + travel * (grain.dy + Math.cos(time * 1.4 + grain.seed) * grain.drift);
        context.fillStyle = colors[grain.color];
        context.globalAlpha = opacity * (.55 + .45 * Math.sin(grain.seed + time * 4) ** 2);
        context.fillRect(x, y, grain.size, grain.size);
      }
      context.restore();
      frame = window.requestAnimationFrame(paint);
    }

    function play() {
      if (!canPlay()) return;
      stop();
      section.dataset.phase = "scattering";
      particles = sampleEngraving(svg, playCount++);
      if (!particles.length) {
        stop();
        return;
      }

      const physical = Math.max(1, Math.min(1200, Math.round(canvas.clientWidth * Math.min(window.devicePixelRatio, 1.6))));
      if (canvas.width !== physical || canvas.height !== physical) {
        canvas.width = physical;
        canvas.height = physical;
      }
      pixelScale = physical / canvasSize;
      const computed = window.getComputedStyle(section);
      colors = [1, 2, 3].map((index) => computed.getPropertyValue("--orbit-grain-" + index).trim());
      startedAt = 0;
      frame = window.requestAnimationFrame(paint);
    }

    function onVisibilityChange() {
      stop();
      if (canPlay()) timer = window.setTimeout(play, 850);
    }

    const observer = typeof IntersectionObserver !== "undefined" ? new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      onVisibilityChange();
    }) : null;
    observer?.observe(section);
    document.addEventListener("visibilitychange", onVisibilityChange);
    preference.addEventListener("change", onVisibilityChange);
    replay.current = play;
    onVisibilityChange();

    return () => {
      stop();
      observer?.disconnect();
      document.removeEventListener("visibilitychange", onVisibilityChange);
      preference.removeEventListener("change", onVisibilityChange);
      replay.current = () => {};
    };
  }, [motion]);

  return (
    <section
      ref={sectionRef}
      className="vb-root vb-dong-son-feature vb-dong-son-feature-ink"
      lang={locale}
      data-preview={preview}
      data-orbit-motion={motion ? "on" : "off"}
      data-phase="formed"
    >
      <div className="vb-dong-son-feature-art">
        <svg
          ref={svgRef}
          className="vb-dong-son-orbit-stage"
          viewBox="0 0 560 560"
          role={preview ? undefined : "img"}
          aria-hidden={preview || undefined}
          aria-label={preview ? undefined : copy.image}
        >
          <g className="vb-dong-son-orbit-etching">
            <DrumEngraving />
            <DrumBirds />
          </g>
        </svg>
        {motion && <canvas ref={canvasRef} className="vb-dong-son-orbit-particles" aria-hidden="true" />}
      </div>
      {!preview && (
        <div className="vb-dong-son-feature-copy">
          <p className="vb-dong-son-feature-kicker">{copy.kicker}</p>
          <h2>{copy.title}</h2>
          <p>{copy.description}</p>
          {motion && (
            <button type="button" className="vb-dong-son-feature-action" onClick={() => replay.current()}>
              {copy.replay}
            </button>
          )}
        </div>
      )}
    </section>
  );
}
