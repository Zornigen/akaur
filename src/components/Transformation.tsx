import { useEffect, useRef, useState, type CSSProperties } from "react";
import { Plate } from "@/components/Plate";
import { Lines } from "@/components/Rich";
import { plates } from "@/content/site";
import { whyRebuild } from "@/content/story";
import { useT } from "@/i18n";
import { ui } from "@/i18n/ui";

const stages = whyRebuild.transitionStages;

/**
 * Last Chaos → Unchaos.
 *
 * A scroll-driven wipe between the two eras. The only thing that moves is the
 * seam, and it moves with the scroll — nothing on this section fires off a
 * stage change. Comparing the two pictures is the whole point; anything that
 * flashes at the moment the reader is comparing them works against it.
 */
export function Transformation() {
  const track = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const [i, setI] = useState(0);
  const [reduced, setReduced] = useState(false);
  const t = useT();

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setReduced(true);
      setI(stages.length - 1);
      stage.current?.style.setProperty("--w", "100%");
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
      /* hold at each end so the first and last state are readable */
      const wipe = Math.min(1, Math.max(0, (p - 0.08) / 0.84));
      stage.current?.style.setProperty("--w", `${(wipe * 100).toFixed(2)}%`);

      const idx = Math.min(stages.length - 1, Math.floor(wipe * stages.length));
      if (idx !== last) {
        last = idx;
        setI(idx);
      }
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

  const s = stages[i];

  return (
    <div className="tf" data-reduced={reduced || undefined}>
      <div className="tf__track" ref={track}>
        <div className="tf__stage" ref={stage}>
          <div className="shell tf__shell">
            <div className="tf__head">
              <p className="mono">{t(ui.transformation.title)}</p>
              <p className="mono tf__year">
                <span>{t(ui.transformation.from)}</span>
                <span className="tf__yearline" aria-hidden="true" />
                <span>{t(ui.transformation.to)}</span>
              </p>
            </div>

            <div className="tf__frame">
              <div className="tf__era tf__era--old">
                <Plate plate={plates.legacyShot} tone="cold" />
              </div>
              <div className="tf__era tf__era--new">
                <Plate plate={plates.unrealShot} tone="gold" />
              </div>
              {/*
                Deliberately inert on a stage change. The seam tracks --w and
                nothing else: anything that fires when the progress ruler ticks
                pulls the eye to the exact spot where the two pictures are being
                compared, which is the one thing this section must not do.
              */}
              <span className="tf__seam" aria-hidden="true" />
            </div>

            <div className="tf__readout">
              <div className="tf__label">
                <h3 className="tf__stagename" key={s.key}>
                  {t(s.label)}
                </h3>
                <p className="tf__note" key={`n-${s.key}`}>
                  {t(s.note)}
                </p>
              </div>

              <ul className="tf__meta" key={`m-${s.key}`}>
                {s.meta.map((m, k) => (
                  <li key={m.en} style={{ ["--rd" as string]: `${k * 55}ms` } as CSSProperties}>
                    {t(m)}
                  </li>
                ))}
              </ul>
            </div>

            <ol className="tf__ruler" aria-hidden="true">
              {stages.map((st, k) => (
                <li key={st.key} data-on={k <= i || undefined}>
                  <span className="mono">{t(st.label)}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>

      <div className="tf__closing">
        <p className="shell display">
          <Lines>{t(whyRebuild.closing)}</Lines>
        </p>
      </div>
    </div>
  );
}
