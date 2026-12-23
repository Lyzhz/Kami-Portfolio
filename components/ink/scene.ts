import { Mesh, Program, Renderer, Triangle } from "ogl";
import { fragment, MAX_DRIPS, MAX_DROPS, vertex } from "./shader";

export interface Bleed {
  /** Room around the panel for the paint to move in, in CSS pixels. */
  x: number;
  top: number;
  bottom: number;
}

interface Options {
  /** Element the canvas fills: the panel plus its bleed. */
  host: HTMLElement;
  /** Read on every resize, since it depends on the breakpoint. */
  bleed: () => Bleed;
  radius: number;
  /** Draw a single frozen frame (prefers-reduced-motion). */
  still: boolean;
}

const MAX_DPR = 1.5;
/** A frame with every lobe and a few drips out, used when motion is off. */
const STILL_TIME = 23.4;

const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));
const smooth = (a: number, b: number, v: number) => {
  const t = clamp((v - a) / (b - a), 0, 1);
  return t * t * (3 - 2 * t);
};
/** Stable pseudo-random number in [0, 1) for item i. */
const rand = (i: number, salt: number) => {
  const s = Math.sin(i * 127.1 + salt * 311.7) * 43758.5453;
  return s - Math.floor(s);
};

function readBrand(el: HTMLElement): [number, number, number] {
  const hex = getComputedStyle(el).getPropertyValue("--brand").trim();
  const n = /^#[0-9a-f]{6}$/i.test(hex) ? parseInt(hex.slice(1), 16) : 0x4f4086;
  return [(n >> 16) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255];
}

/**
 * Starts the paint and returns its cleanup, or null when the browser cannot run
 * it, in which case the plain panel underneath stays.
 */
export function createInkScene({ host, bleed, radius, still }: Options): (() => void) | null {
  const canvas = document.createElement("canvas");
  canvas.style.cssText = "position:absolute;inset:0;width:100%;height:100%;display:block";

  let renderer: Renderer;
  try {
    renderer = new Renderer({
      canvas,
      alpha: true,
      premultipliedAlpha: true,
      depth: false,
      dpr: Math.min(window.devicePixelRatio || 1, MAX_DPR),
    });
  } catch {
    return null;
  }
  if (!renderer.isWebgl2) return null;

  const { gl } = renderer;
  const drips: number[] = new Array(MAX_DRIPS * 4).fill(0);
  const drops: number[] = new Array(MAX_DROPS * 3).fill(0);
  const uniforms = {
    uSize: { value: [1, 1] },
    uCenter: { value: [0, 0] },
    uHalf: { value: [1, 1] },
    uRadius: { value: radius },
    uSwell: { value: [0, 0, 0] },
    uScale: { value: 1 },
    uTime: { value: 0 },
    uPointer: { value: [0, 0, 0] },
    uBrand: { value: readBrand(host) },
    uDrips: { value: drips },
    uDrops: { value: drops },
  };
  const program = new Program(gl, { vertex, fragment, uniforms, depthTest: false, depthWrite: false });
  if (!gl.getProgramParameter(program.program, gl.LINK_STATUS)) return null;
  const mesh = new Mesh(gl, { geometry: new Triangle(gl), program });
  host.appendChild(canvas);

  let room: Bleed = { x: 0, top: 0, bottom: 0 };
  let half = { x: 0, y: 0 };
  let scale = 1;
  let dripCount = 0;

  /** Places every drip and drop for time t; `out` is 0..1 while the paint oozes out on load. */
  function pour(t: number, out: number, sag: number) {
    let drop = 0;
    const addDrop = (x: number, y: number, r: number) => {
      if (drop >= MAX_DROPS) return;
      drops[drop * 3] = x;
      drops[drop * 3 + 1] = y;
      // Below this a drop is a speck, not paint.
      drops[drop * 3 + 2] = r > 2.4 ? r : 0;
      drop++;
    };

    for (let i = 0; i < MAX_DRIPS; i++) {
      const at = i * 4;
      if (i >= dripCount) {
        drips[at + 2] = 0;
        continue;
      }
      const slot = (i + 0.5 + (rand(i, 1) - 0.5) * 0.62) / dripCount;
      const x = (slot * 2 - 1) * (half.x - radius);
      const r = (7 + rand(i, 2) * 8) * scale;
      const reach = room.bottom * (0.34 + rand(i, 3) * 0.3);
      const rest = reach * 0.3;
      const cycle = (t / (9 + rand(i, 4) * 8) + rand(i, 5)) % 1;

      // Stretch slowly, let go of a drop, then pull back up.
      const stretch = Math.pow(smooth(0, 0.6, cycle), 1.4);
      const recoil = smooth(0.6, 0.92, cycle);
      const length = (rest + (reach - rest) * stretch * (1 - recoil)) * out * (1 + sag);
      const full = r * (0.72 + 0.28 * stretch * (1 - recoil));
      drips[at] = x;
      drips[at + 1] = half.y + Math.min(length, room.bottom - r - 4);
      drips[at + 2] = Math.max(full * out, 0.01);
      drips[at + 3] = r * 1.25;

      if (cycle > 0.6) {
        const fall = (cycle - 0.6) / 0.26;
        const from = half.y + reach * out;
        const to = half.y + room.bottom - 6;
        addDrop(x, from + (to - from) * fall * fall, r * 0.92 * (1 - smooth(0.35, 1, fall)) * out);
      }
    }

    // Beads that bud off the top and sides, hang there a moment, and sink back in.
    const beads = Math.min(MAX_DROPS - drop, 9);
    for (let i = 0; i < beads; i++) {
      const a = (rand(i, 6) + i) / beads + t * 0.004 * (i % 2 ? 1 : -1);
      // Left side, top, right side, unrolled into one line.
      const track = 2 * half.y + 2 * half.x;
      let s = (((a % 1) + 1) % 1) * (track + 2 * half.y);
      const breathe = 0.5 + 0.5 * Math.sin(t * (0.32 + rand(i, 7) * 0.3) + rand(i, 8) * 6.283);
      const side = (gap: number) => {
        const r = gap * (0.13 + rand(i, 9) * 0.11);
        return { r: r * out, off: (-r * 1.6 + breathe * (gap - r * 0.5)) * out };
      };
      if (s < 2 * half.y) {
        const { r, off } = side(room.x);
        addDrop(-half.x - off, half.y - s, r);
      } else if ((s -= 2 * half.y) < 2 * half.x) {
        const { r, off } = side(room.top);
        addDrop(-half.x + s, -half.y - off, r);
      } else {
        const { r, off } = side(room.x);
        addDrop(half.x + off, -half.y + (s - 2 * half.x), r);
      }
    }
    for (; drop < MAX_DROPS; drop++) drops[drop * 3 + 2] = 0;
  }

  function resize() {
    const width = host.clientWidth;
    const height = host.clientHeight;
    if (!width || !height) return;
    room = bleed();
    half = { x: width / 2 - room.x, y: (height - room.top - room.bottom) / 2 };
    scale = clamp(half.x / 560, 0.5, 1);
    dripCount = Math.round(clamp(half.x / 74, 4, MAX_DRIPS));
    renderer.setSize(width, height);
    // setSize writes pixel sizes; the canvas must keep following its host.
    canvas.style.width = "100%";
    canvas.style.height = "100%";
    uniforms.uSize.value = [width, height];
    uniforms.uCenter.value = [width / 2, room.top + half.y];
    uniforms.uHalf.value = [half.x, half.y];
    uniforms.uScale.value = scale;
    if (still) draw(STILL_TIME, 1, 0);
    // Resizing clears the canvas, so repaint now instead of on the next frame.
    else draw(time, out, sag);
  }

  function draw(t: number, amount: number, sag: number) {
    uniforms.uTime.value = t;
    uniforms.uSwell.value = [room.x * 0.62 * amount, room.top * 0.62 * amount, room.bottom * 0.24 * amount];
    pour(t, amount, sag);
    renderer.render({ scene: mesh });
  }

  let time = STILL_TIME;
  let out = 0;
  let age = 0;
  let last = 0;
  let frame = 0;
  let running = false;
  let visible = false;
  let scrolled = window.scrollY;
  let sag = 0;
  let slow = 0;
  const pointer = { x: 0, y: 0, tx: 0, ty: 0, on: 0, strength: 0 };

  function tick(now: number) {
    frame = requestAnimationFrame(tick);
    const gap = now - last;
    last = now;
    const dt = Math.min(gap / 1000, 0.05);
    time += dt;
    age += dt;
    // Ooze out with a small overshoot, then settle.
    const k = Math.min(age / 1.9, 1);
    out = k >= 1 ? 1 : 1 - Math.pow(1 - k, 3) * Math.cos(k * 5.2);

    // Scrolling fast makes the drips hang a little longer.
    const speed = dt > 0 ? (window.scrollY - scrolled) / dt : 0;
    scrolled = window.scrollY;
    sag += (clamp(speed / 5200, -0.35, 0.55) - sag) * Math.min(dt * 5, 1);

    const ease = Math.min(dt * 7, 1);
    pointer.x += (pointer.tx - pointer.x) * ease;
    pointer.y += (pointer.ty - pointer.y) * ease;
    pointer.strength += (pointer.on - pointer.strength) * Math.min(dt * 4, 1);
    uniforms.uPointer.value = [pointer.x, pointer.y, pointer.strength];

    draw(time, out, sag);

    // Weak GPU: trade sharpness for smoothness, once per step.
    slow = gap > 26 && gap < 200 ? slow + 1 : Math.max(0, slow - 2);
    if (slow > 45 && renderer.dpr > 0.75) {
      slow = 0;
      renderer.dpr = Math.max(0.75, renderer.dpr - 0.25);
      resize();
    }
  }

  function sync() {
    const go = visible && !document.hidden && !still;
    if (go === running) return;
    running = go;
    if (go) {
      last = performance.now();
      scrolled = window.scrollY;
      frame = requestAnimationFrame(tick);
    } else cancelAnimationFrame(frame);
  }

  const onPointer = (e: PointerEvent) => {
    if (e.pointerType === "touch" || !running) return;
    const rect = host.getBoundingClientRect();
    pointer.tx = e.clientX - rect.left - rect.width / 2;
    pointer.ty = e.clientY - rect.top - room.top - half.y;
    const inside =
      e.clientX > rect.left && e.clientX < rect.right && e.clientY > rect.top && e.clientY < rect.bottom;
    if (inside && pointer.on === 0 && pointer.strength < 0.02) {
      pointer.x = pointer.tx;
      pointer.y = pointer.ty;
    }
    pointer.on = inside ? 1 : 0;
  };
  const onLeave = () => {
    pointer.on = 0;
  };

  const sight = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    sync();
  });
  const size = new ResizeObserver(resize);

  const stop = () => {
    cancelAnimationFrame(frame);
    running = false;
    sight.disconnect();
    size.disconnect();
    document.removeEventListener("visibilitychange", sync);
    window.removeEventListener("pointermove", onPointer);
    document.documentElement.removeEventListener("pointerleave", onLeave);
    canvas.remove();
  };
  // The GPU can drop the context at any time: fall back to the plain panel.
  canvas.addEventListener("webglcontextlost", stop, { once: true });

  resize();
  size.observe(host);
  sight.observe(host);
  document.addEventListener("visibilitychange", sync);
  if (!still) {
    window.addEventListener("pointermove", onPointer, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
  }

  return () => {
    stop();
    gl.getExtension("WEBGL_lose_context")?.loseContext();
  };
}
