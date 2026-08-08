import { useEffect, useRef, useState, type PointerEvent } from "react";
import { layers, stackClosing, stackLead, stackTitle } from "@/content/stack";
import { useT } from "@/i18n";

/**
 * Section 03 — the spine.
 *
 * A tall scroll track drives a sticky viewport. Layers reveal one at a time,
 * bottom of the stack upward, so the visitor discovers the breadth instead of
 * being handed a grid of logos.
 *
 * Scroll math runs in a rAF-throttled listener and writes CSS variables; React
 * only re-renders when the active index actually changes (13 times max).
 */
export function StackSpine() {
  const track = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [done, setDone] = useState(false);
  const [reduced, setReduced] = useState(false);
  const t = useT();

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setReduced(true);
      setActive(layers.length - 1);
      setDone(true);
      return;
    }

    const el = track.current;
    if (!el) return;

    let frame = 0;
    let last = -1;

    const read = () => {
      frame = 0;
      const rect = el.getBoundingClientRect();
      const span = rect.height - window.innerHeight;
      if (span <= 0) return;

      const p = Math.min(1, Math.max(0, -rect.top / span));
      stage.current?.style.setProperty("--p", p.toFixed(4));

      /* first 88% of the track walks the layers, the tail holds the statement */
      const walk = Math.min(1, p / 0.88);
      const idx = Math.min(layers.length - 1, Math.floor(walk * layers.length));
      if (idx !== last) {
        last = idx;
        setActive(idx);
      }
      setDone(p > 0.9);
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(read);
    };

    read();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const onPointer = (e: PointerEvent<HTMLDivElement>) => {
    const el = e.currentTarget;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${((e.clientX - r.left) / r.width) * 100}%`);
    el.style.setProperty("--my", `${((e.clientY - r.top) / r.height) * 100}%`);
  };

  const current = layers[active];

  return (
    <div className="spine" ref={track} data-reduced={reduced || undefined}>
      <div className="spine__stage" ref={stage}>
        <div className="shell">
          <div className="spine__grid">
            {/* ---- detail column ---- */}
            <div className="spine__detail">
              <div className="secno">
                <span className="secno__n">07</span>
                <span className="secno__t">{t(stackTitle)}</span>
              </div>

              <p className="spine__lead">{t(stackLead)}</p>

              <p className="spine__counter mono">
                <span>{String(active + 1).padStart(2, "0")}</span>
                <span className="dim"> / {String(layers.length).padStart(2, "0")}</span>
              </p>

              <h2 className="spine__name" key={current.n}>
                {t(current.name)}
              </h2>

              <p className="spine__body" key={`b-${current.n}`}>
                {t(current.body)}
              </p>

              <p className="spine__example" key={`e-${current.n}`}>
                <span className="mono spine__exampleK">→</span>
                {t(current.example)}
              </p>

              <p className="spine__sig mono">{current.sig}</p>
            </div>

            {/* ---- spine column ---- */}
            <div className="spine__list" onPointerMove={onPointer}>
              <div className="spine__glow" aria-hidden="true" />
              <ol className="spine__rows">
                {layers.map((layer, i) => (
                  <li
                    key={layer.n}
                    className="row"
                    data-state={i < active ? "past" : i === active ? "on" : "off"}
                    data-tone={layer.tone ?? "neutral"}
                  >
                    <span className="row__n mono">{layer.n}</span>
                    <span className="row__dot" aria-hidden="true" />
                    <span className="row__name">{t(layer.name)}</span>
                    <span className="row__rule" aria-hidden="true" />
                    <span className="row__sig mono">{layer.sig}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>

          <p className="spine__closing" data-on={done || undefined}>
            {t(stackClosing)}
          </p>
        </div>
      </div>
    </div>
  );
}
