import { useEffect, useRef } from "react";

/**
 * Site-wide backdrop.
 *
 * One fixed canvas behind every page. It draws a perspective wireframe field
 * that is a landscape at the top of the document and flattens into a flat
 * engine grid as you descend — the same gesture as the story itself. Column
 * lines fade in as the terrain flattens, and a few slow pulses travel toward
 * the viewer once you are past the hero.
 *
 * Cost control: one rAF loop for the whole site, DPR capped, geometry halved on
 * coarse pointers, loop parked when the tab is hidden, single static frame under
 * prefers-reduced-motion.
 */

/**
 * Accent drift, keyed to the eras the page scrolls through:
 * steel (someone else's engine) → pale lab → amber early web → ember
 * production → gold present day. The backdrop warms up with the story.
 */
const STOPS: [number, number, number][] = [
  [126, 156, 171],
  [163, 186, 182],
  [201, 144, 63],
  [208, 112, 60],
  [203, 167, 106],
];

function accent(p: number): [number, number, number] {
  const x = Math.min(0.9999, Math.max(0, p)) * (STOPS.length - 1);
  const i = Math.floor(x);
  const f = x - i;
  const a = STOPS[i];
  const b = STOPS[i + 1] ?? a;
  return [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f, a[2] + (b[2] - a[2]) * f];
}

const smooth = (edge0: number, edge1: number, x: number) => {
  const t = Math.min(1, Math.max(0, (x - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
};

type Pulse = { col: number; z: number; speed: number };

export function Backdrop() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const coarse = window.matchMedia("(pointer: coarse)").matches;

    const ROWS = coarse ? 22 : 34;
    const COLS = coarse ? 34 : 56;
    const LONGS = coarse ? 13 : 23;
    const LONG_SPAN = 13;

    let W = 0;
    let H = 0;
    let raf = 0;
    let t = reduced ? 30 : 0;
    let frame = 0;
    let docSpan = 1;

    /* damped pointer parallax */
    let px = 0;
    let py = 0;
    let tx = 0;
    let ty = 0;

    /* eased scroll progress so the field never snaps on fast flicks */
    let p = 0;

    const pulses: Pulse[] = Array.from({ length: coarse ? 2 : 4 }, (_, i) => ({
      col: (i * 7) % LONGS,
      z: 1 + Math.random() * 8,
      speed: 0.55 + Math.random() * 0.5,
    }));

    const measure = () => {
      docSpan = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, coarse ? 1.25 : 1.5);
      W = window.innerWidth;
      H = window.innerHeight;
      canvas.width = Math.round(W * dpr);
      canvas.height = Math.round(H * dpr);
      canvas.style.width = `${W}px`;
      canvas.style.height = `${H}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      measure();
    };

    const height = (x: number, z: number, amp: number) =>
      amp *
      (0.118 * Math.sin(x * 0.33 + t * 0.12) * Math.cos(z * 0.26 - t * 0.08) +
        0.064 * Math.sin(x * 0.12 + z * 0.19 + t * 0.055) +
        0.03 * Math.sin(x * 0.7 - z * 0.4 + t * 0.2));

    const draw = () => {
      frame++;
      if (frame % 45 === 0) measure();

      const target = Math.min(1, Math.max(0, window.scrollY / docSpan));
      p += (target - p) * (reduced ? 1 : 0.09);

      px += (tx - px) * 0.045;
      py += (ty - py) * 0.045;

      ctx.clearRect(0, 0, W, H);

      /* the landscape flattens into a grid over the first third of the page */
      const flat = smooth(0.02, 0.42, p);
      const amp = 1 - flat * 0.86;
      const gridFade = flat;
      const quiet = 1 - smooth(0, 0.28, p) * 0.26;

      const horizon = H * (0.355 + p * 0.05 + py * 0.028);
      const focal = H * 0.56;
      const camY = 1;
      const [ar, ag, ab] = accent(p);

      /* horizon bloom — the whole lighting budget of the scene */
      const cx = W * (0.5 + px * 0.1);
      const glow = ctx.createRadialGradient(cx, horizon, 0, cx, horizon, Math.max(W, H) * 0.62);
      glow.addColorStop(0, `rgba(${ar | 0},${ag | 0},${ab | 0},${0.17 * quiet})`);
      glow.addColorStop(0.4, `rgba(${ar | 0},${ag | 0},${ab | 0},${0.05 * quiet})`);
      glow.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, W, H);

      ctx.lineWidth = 1;

      const zAt = (u: number) => 1 + Math.pow(u, 1.65) * 8.6;
      const spanAt = (z: number) => ((W * 0.62) / focal) * z;
      const project = (xw: number, z: number) => {
        const scale = focal / z;
        return [
          W / 2 + xw * scale,
          horizon + (camY - height(xw, z * 2.4 + t * 0.4, amp)) * scale,
        ] as const;
      };

      /* latitudinal lines — the original terrain read */
      for (let r = 0; r < ROWS; r++) {
        const u = r / (ROWS - 1);
        const z = zAt(u);
        const half = spanAt(z);
        const depth = 1 - u;
        const alpha = (0.03 + Math.pow(depth, 1.5) * 0.125) * quiet;

        ctx.beginPath();
        for (let c = 0; c < COLS; c++) {
          const v = c / (COLS - 1);
          const xw = (v * 2 - 1) * half + px * 1.4;
          const [sx, sy] = project(xw, z);
          if (c === 0) ctx.moveTo(sx, sy);
          else ctx.lineTo(sx, sy);
        }
        ctx.strokeStyle = `rgba(214,222,228,${alpha})`;
        ctx.stroke();
      }

      /* longitudinal lines — fade in as the grid asserts itself */
      if (gridFade > 0.01) {
        for (let c = 0; c < LONGS; c++) {
          const xw = ((c / (LONGS - 1)) * 2 - 1) * LONG_SPAN + px * 1.4;
          ctx.beginPath();
          let started = false;
          for (let r = 0; r < ROWS; r += 2) {
            const z = zAt(r / (ROWS - 1));
            const [sx, sy] = project(xw, z);
            if (sx < -W || sx > W * 2) {
              started = false;
              continue;
            }
            if (!started) {
              ctx.moveTo(sx, sy);
              started = true;
            } else ctx.lineTo(sx, sy);
          }
          ctx.strokeStyle = `rgba(214,222,228,${0.05 * gridFade * quiet})`;
          ctx.stroke();
        }
      }

      /* pulses travelling toward the viewer once past the hero */
      const pulseAlpha = smooth(0.06, 0.3, p) * quiet;
      if (pulseAlpha > 0.01) {
        for (const pulse of pulses) {
          if (!reduced) {
            pulse.z -= pulse.speed * 0.016;
            if (pulse.z < 1.05) {
              pulse.z = 9.6;
              pulse.col = Math.floor(Math.random() * LONGS);
              pulse.speed = 0.55 + Math.random() * 0.5;
            }
          }
          const xw = ((pulse.col / (LONGS - 1)) * 2 - 1) * LONG_SPAN + px * 1.4;
          const [sx, sy] = project(xw, pulse.z);
          if (sx < -20 || sx > W + 20) continue;

          const fade = (1 - (pulse.z - 1) / 8.6) * pulseAlpha;
          ctx.fillStyle = `rgba(${ar | 0},${ag | 0},${ab | 0},${0.75 * fade})`;
          ctx.fillRect(sx - 1.5, sy - 1.5, 3, 3);

          const [tx2, ty2] = project(xw, Math.min(9.6, pulse.z + 0.55));
          ctx.strokeStyle = `rgba(${ar | 0},${ag | 0},${ab | 0},${0.32 * fade})`;
          ctx.beginPath();
          ctx.moveTo(sx, sy);
          ctx.lineTo(tx2, ty2);
          ctx.stroke();
        }
      }

      if (!reduced && !document.hidden) {
        t += 0.016;
        raf = requestAnimationFrame(draw);
      } else {
        raf = 0;
      }
    };

    const onPointer = (e: PointerEvent) => {
      tx = (e.clientX / window.innerWidth) * 2 - 1;
      ty = (e.clientY / window.innerHeight) * 2 - 1;
    };

    const onVisibility = () => {
      if (!document.hidden && !raf && !reduced) raf = requestAnimationFrame(draw);
    };

    resize();
    draw();

    window.addEventListener("resize", resize, { passive: true });
    document.addEventListener("visibilitychange", onVisibility);
    if (!coarse) window.addEventListener("pointermove", onPointer, { passive: true });

    /* reduced motion: no idle loop, but keep the field in sync with the page */
    let sf = 0;
    const onScrollStatic = () => {
      if (!sf) sf = requestAnimationFrame(() => ((sf = 0), draw()));
    };
    if (reduced) window.addEventListener("scroll", onScrollStatic, { passive: true });

    return () => {
      if (raf) cancelAnimationFrame(raf);
      if (sf) cancelAnimationFrame(sf);
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", onVisibility);
      window.removeEventListener("pointermove", onPointer);
      window.removeEventListener("scroll", onScrollStatic);
    };
  }, []);

  return <canvas className="backdrop" ref={ref} aria-hidden="true" />;
}
