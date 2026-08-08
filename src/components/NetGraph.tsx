import { useEffect, useRef } from "react";
import { hardlc } from "@/content/story";
import { useT } from "@/i18n";

type Packet = { lane: 0 | 1; t: number; dir: 1 | -1; seg: 0 | 1; lost: boolean; life: number };

const X = [0.07, 0.5, 0.93];

/**
 * Section 05 — what actually happens between two machines.
 *
 * Top lane: TCP/TLS control traffic, ordered, acknowledged.
 * Bottom lane: UDP state and voice, which sometimes simply does not arrive.
 * Canvas draws lines and packets; node labels stay in the DOM so the type
 * renders crisply and is readable by assistive tech.
 */
export function NetGraph() {
  const ref = useRef<HTMLCanvasElement>(null);
  const t = useT();
  const n = hardlc.net;

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let W = 0;
    let H = 0;
    let raf = 0;
    let visible = true;
    let t0 = performance.now();
    let acc = 0;

    const packets: Packet[] = [];

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      W = Math.max(1, Math.round(rect.width));
      H = Math.max(1, Math.round(rect.height));
      canvas.width = Math.round(W * dpr);
      canvas.height = Math.round(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const laneY = (lane: 0 | 1) => H / 2 + (lane === 0 ? -1 : 1) * Math.min(38, H * 0.16);

    const spawn = () => {
      /* control traffic is sparse; state traffic is a steady tick */
      if (Math.random() < 0.34) packets.push({ lane: 0, t: 0, dir: 1, seg: 0, lost: false, life: 1 });
      packets.push({ lane: 1, t: 0, dir: 1, seg: 0, lost: Math.random() < 0.07, life: 1 });
      if (Math.random() < 0.5) packets.push({ lane: 1, t: 0, dir: -1, seg: 1, lost: false, life: 1 });
    };

    const draw = (now: number) => {
      const dt = Math.min(64, now - t0);
      t0 = now;
      ctx.clearRect(0, 0, W, H);

      const xs = X.map((x) => x * W);

      for (const lane of [0, 1] as const) {
        const y = laneY(lane);
        ctx.beginPath();
        ctx.moveTo(xs[0], y);
        ctx.lineTo(xs[2], y);
        ctx.strokeStyle = lane === 0 ? "rgba(126,156,171,0.20)" : "rgba(236,234,229,0.10)";
        ctx.setLineDash(lane === 0 ? [] : [3, 5]);
        ctx.lineWidth = 1;
        ctx.stroke();
        ctx.setLineDash([]);
      }

      for (const x of xs) {
        ctx.strokeStyle = "rgba(236,234,229,0.22)";
        ctx.beginPath();
        ctx.moveTo(x, laneY(0) - 12);
        ctx.lineTo(x, laneY(1) + 12);
        ctx.stroke();
        ctx.fillStyle = "#d0703c";
        ctx.fillRect(x - 2.5, H / 2 - 2.5, 5, 5);
      }

      acc += dt;
      if (acc > 420 && !reduced) {
        acc = 0;
        spawn();
      }

      for (let i = packets.length - 1; i >= 0; i--) {
        const p = packets[i];
        p.t += dt / (p.lane === 0 ? 2100 : 1450);

        const from = p.dir === 1 ? xs[p.seg] : xs[p.seg + 1];
        const to = p.dir === 1 ? xs[p.seg + 1] : xs[p.seg];
        const x = from + (to - from) * p.t;
        const y = laneY(p.lane);

        if (p.lost && p.t > 0.55) p.life -= dt / 260;
        if (p.life <= 0) {
          packets.splice(i, 1);
          continue;
        }

        if (p.t >= 1) {
          if (p.dir === 1 && p.seg === 0) {
            p.seg = 1;
            p.t = 0;
          } else if (p.dir === -1 && p.seg === 1) {
            p.seg = 0;
            p.t = 0;
          } else {
            packets.splice(i, 1);
            continue;
          }
        }

        const a = p.life * (p.lane === 0 ? 0.85 : 0.62);
        ctx.fillStyle = p.lane === 0 ? `rgba(126,156,171,${a})` : `rgba(236,234,229,${a * 0.9})`;
        ctx.fillRect(x - 5, y - 1.5, 10, 3);

        if (p.lost && p.t > 0.55) {
          ctx.strokeStyle = `rgba(208,112,60,${p.life * 0.8})`;
          ctx.beginPath();
          ctx.moveTo(x - 5, y - 5);
          ctx.lineTo(x + 5, y + 5);
          ctx.moveTo(x + 5, y - 5);
          ctx.lineTo(x - 5, y + 5);
          ctx.stroke();
        }
      }

      if (visible && !reduced) raf = requestAnimationFrame(draw);
      else raf = 0;
    };

    const io = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        if (visible && !raf && !reduced) {
          t0 = performance.now();
          raf = requestAnimationFrame(draw);
        }
      },
      { threshold: 0 },
    );

    const ro = new ResizeObserver(() => {
      resize();
      draw(performance.now());
    });

    resize();
    if (reduced) draw(performance.now());
    else raf = requestAnimationFrame(draw);

    io.observe(canvas);
    ro.observe(canvas);

    return () => {
      if (raf) cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
    };
  }, []);

  return (
    <div className="net">
      <div className="net__lanes mono" aria-hidden="true">
        <span className="net__lane net__lane--tcp">{t(n.laneTcp)}</span>
        <span className="net__lane net__lane--udp">{t(n.laneUdp)}</span>
      </div>

      <canvas className="net__canvas" ref={ref} role="img" aria-label={t(n.aria)} />

      <ul className="net__nodes">
        {n.nodes.map((node, i) => (
          <li key={node.k.en} style={{ left: `${X[i] * 100}%` }}>
            <b className="mono">{t(node.k)}</b>
            <span className="mono mono--plain dim">{t(node.v)}</span>
          </li>
        ))}
      </ul>

      <dl className="net__stats mono">
        {n.stats.map((s) => (
          <div key={s.k.en}>
            <dt>{t(s.k)}</dt>
            <dd>{t(s.v)}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
