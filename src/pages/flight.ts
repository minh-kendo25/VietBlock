import { useLayoutEffect, type RefObject } from "react";

const clamp = (v: number, limit: number) =>
  Math.max(-limit, Math.min(limit, v));
const degrees = 180 / Math.PI;

// Positions are offsets from the measured grid. Only the flying layer moves.
export function useFlight(
  area: RefObject<HTMLDivElement | null>,
  signature: string,
  paused: boolean,
) {
  useLayoutEffect(() => {
    const root = area.current!;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const cards = Array.from(root.querySelectorAll<HTMLElement>(".flight")).map(
      (el) => ({
        el,
        slot: el.parentElement!,
        x: 0,
        y: 0,
        a: 0,
        vx: 0,
        vy: 0,
        spin: 0,
        homeX: 0,
        homeY: 0,
        w: 0,
        h: 0,
        fit: 1,
      }),
    );
    type Card = (typeof cards)[number];
    let frame = 0,
      last = 0,
      width = 0,
      height = 0,
      order = 1;
    let hand: null | {
      card: Card;
      id: number;
      rotating: boolean;
      dragging: boolean;
      originX: number;
      originY: number;
      grabX: number;
      grabY: number;
      angle: number;
      px: number;
      py: number;
      time: number;
      start: number;
      cx: number;
      cy: number;
    } = null;
    let ignore: HTMLElement | null = null,
      timer = 0;
    function measure() {
      width = root.clientWidth;
      height = root.clientHeight;
      for (const c of cards) {
        c.w = c.slot.offsetWidth;
        c.h = c.slot.offsetHeight;
        c.homeX = c.slot.offsetLeft + c.w / 2;
        c.homeY = c.slot.offsetTop + c.h / 2;
      }
    }
    const resize = new ResizeObserver((entries) => {
      for (const { target } of entries)
        if (target !== root) {
          const s = target as HTMLElement;
          s.style.gridRowEnd = "span " + (s.offsetHeight + 32);
        }
      measure();
    });
    resize.observe(root);
    for (const c of cards) resize.observe(c.slot);
    function draw(c: Card) {
      c.el.style.transform =
        "translate3d(" +
        c.x.toFixed(2) +
        "px," +
        c.y.toFixed(2) +
        "px,0) rotate(" +
        c.a.toFixed(2) +
        "deg) scale(" +
        c.fit +
        ")";
    }
    function confine(c: Card) {
      // Use rotated extents. A card may reach the edge, never flip away.
      const co = Math.abs(Math.cos(c.a / degrees)),
        si = Math.abs(Math.sin(c.a / degrees));
      const w = co * c.w + si * c.h,
        h = si * c.w + co * c.h;
      c.fit = Math.min(1, width / Math.max(1, w), height / Math.max(1, h));
      const rx = (w * c.fit) / 2,
        ry = (h * c.fit) / 2;
      const nx =
        clamp(c.homeX + c.x - width / 2, width / 2 - rx) + width / 2 - c.homeX;
      const ny =
        clamp(c.homeY + c.y - height / 2, height / 2 - ry) +
        height / 2 -
        c.homeY;
      if ((c.x - nx) * c.vx > 0 && Math.abs(c.x - nx) > 0.01) c.vx *= -0.56;
      if ((c.y - ny) * c.vy > 0 && Math.abs(c.y - ny) > 0.01) c.vy *= -0.56;
      c.x = nx;
      c.y = ny;
      if (Math.abs(c.a) > 90) {
        c.a = clamp(c.a, 90);
        c.spin *= -0.48;
      }
    }
    function settle(c: Card) {
      c.fit = 1;
      c.x = c.y = c.a = c.vx = c.vy = c.spin = 0;
      c.el.style.removeProperty("transform");
      c.el.style.removeProperty("z-index");
      delete c.el.dataset.flying;
    }
    function tick(now: number) {
      frame = 0;
      const dt = Math.min(0.033, (now - last) / 1000);
      last = now;
      let more = false;
      for (const c of cards) {
        if (hand?.card === c || !c.el.dataset.flying) continue;
        if (paused || reduced.matches) {
          settle(c);
          continue;
        }
        const drag = Math.exp(-4.7 * dt);
        c.vx = (c.vx - c.x * 13 * dt) * drag;
        c.vy = (c.vy - c.y * 13 * dt) * drag;
        c.spin = (c.spin - c.a * 16 * dt) * drag;
        c.x += c.vx * dt;
        c.y += c.vy * dt;
        c.a += c.spin * dt;
        confine(c);
        if (
          Math.abs(c.x) +
            Math.abs(c.y) +
            Math.abs(c.a) +
            Math.abs(c.vx) +
            Math.abs(c.vy) +
            Math.abs(c.spin) <
          0.6
        ) {
          settle(c);
          continue;
        }
        draw(c);
        more = true;
      }
      if (more) frame = requestAnimationFrame(tick);
    }
    function run() {
      if (!frame) {
        last = performance.now();
        frame = requestAnimationFrame(tick);
      }
    }
    function down(e: PointerEvent) {
      if (hand || !e.isPrimary || e.button !== 0) return;
      const target = e.target as HTMLElement;
      const card = cards.find((c) => c.el.contains(target));
      if (!card) return;
      measure();
      ignore = null;
      const rect = card.el.getBoundingClientRect();
      // A corner drag turns the card. A tap anywhere still opens the preview.
      const corner = Math.min(44, rect.width / 4, rect.height / 3);
      const rotating =
        e.clientX >= rect.right - corner && e.clientY <= rect.top + corner;
      const cx = rect.left + rect.width / 2,
        cy = rect.top + rect.height / 2;
      card.vx = card.vy = card.spin = 0;
      hand = {
        card,
        id: e.pointerId,
        rotating,
        dragging: false,
        originX: card.x,
        originY: card.y,
        grabX: e.clientX,
        grabY: e.clientY,
        angle: card.a,
        px: e.clientX,
        py: e.clientY,
        time: e.timeStamp,
        start: Math.atan2(e.clientY - cy, e.clientX - cx),
        cx,
        cy,
      };
      // Capture on the button that received the press, preserving normal clicks.
      target.closest("button")?.setPointerCapture(e.pointerId);
    }
    function move(e: PointerEvent) {
      const h = hand;
      if (!h || h.id !== e.pointerId) return;
      const dx = e.clientX - h.grabX,
        dy = e.clientY - h.grabY;
      if (!h.dragging && Math.hypot(dx, dy) < 5) return;
      const c = h.card;
      h.dragging = true;
      c.el.dataset.flying = "held";
      c.el.style.zIndex = String(++order);
      const dt = Math.max(8, e.timeStamp - h.time) / 1000;
      if (h.rotating) {
        const angle = Math.atan2(e.clientY - h.cy, e.clientX - h.cx);
        const delta = angle - h.start;
        const next = clamp(
          h.angle + Math.atan2(Math.sin(delta), Math.cos(delta)) * degrees,
          90,
        );
        c.spin = clamp((next - c.a) / dt, 320);
        c.a = next;
        h.angle = next;
        h.start = angle;
      } else {
        c.vx = clamp((e.clientX - h.px) / dt, 1550);
        c.vy = clamp((e.clientY - h.py) / dt, 1550);
        c.x = h.originX + dx;
        c.y = h.originY + dy;
        c.a = clamp(h.angle + clamp(dx * 0.065 + dy * 0.025, 14), 90);
        c.spin = clamp(c.vx * 0.11 + c.vy * 0.045, 160);
      }
      h.px = e.clientX;
      h.py = e.clientY;
      h.time = e.timeStamp;
      confine(c);
      draw(c);
    }
    function up(e: PointerEvent) {
      const h = hand;
      if (!h || h.id !== e.pointerId) return;
      hand = null;
      if (h.dragging) {
        const c = h.card;
        ignore = c.el;
        clearTimeout(timer);
        timer = window.setTimeout(() => {
          ignore = null;
        }, 420);
        if (e.type !== "pointerup" || e.timeStamp - h.time > 90)
          c.vx = c.vy = c.spin = 0;
        c.el.dataset.flying = "free";
      }
      run();
    }
    function click(e: MouseEvent) {
      if (e.detail && ignore?.contains(e.target as Node)) {
        e.preventDefault();
        e.stopPropagation();
        ignore = null;
      }
    }
    function reset() {
      hand = null;
      cards.forEach(settle);
    }
    const observer = new IntersectionObserver(([entry]) => {
      root.dataset.visible = String(entry.isIntersecting);
      if (!entry.isIntersecting) reset();
    });
    observer.observe(root);
    root.addEventListener("pointerdown", down);
    root.addEventListener("pointermove", move);
    root.addEventListener("pointerup", up);
    root.addEventListener("pointercancel", up);
    root.addEventListener("lostpointercapture", up);
    root.addEventListener("click", click, true);
    window.addEventListener("blur", reset);
    return () => {
      cancelAnimationFrame(frame);
      clearTimeout(timer);
      resize.disconnect();
      observer.disconnect();
      root.removeEventListener("pointerdown", down);
      root.removeEventListener("pointermove", move);
      root.removeEventListener("pointerup", up);
      root.removeEventListener("pointercancel", up);
      root.removeEventListener("lostpointercapture", up);
      root.removeEventListener("click", click, true);
      window.removeEventListener("blur", reset);
      reset();
    };
  }, [area, signature, paused]);
}
