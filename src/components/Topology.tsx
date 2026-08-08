import { hardlc } from "@/content/story";
import { useT } from "@/i18n";

/**
 * Section 06 — infrastructure, drawn like a command-center readout rather than
 * a cloud-vendor architecture slide.
 *
 * SVG + CSS animation only: no canvas, no per-frame JS.
 */

const VB_W = 1200;
const VB_H = 330;
const TOP = 46;
const BOT = 268;
const MID = (TOP + BOT) / 2;

export function Topology() {
  const t = useT();
  const columns = hardlc.topo.columns;
  const colX = columns.map((_, i) => 96 + i * ((VB_W - 192) / (columns.length - 1)));

  return (
    <div className="topo">
      <svg className="topo__svg" viewBox={`0 0 ${VB_W} ${VB_H}`} role="img" aria-label={t(hardlc.topo.aria)}>
        <defs>
          <pattern id="tp-grid" width="24" height="24" patternUnits="userSpaceOnUse">
            <path d="M24 0H0V24" fill="none" stroke="rgba(236,234,229,0.045)" strokeWidth="1" />
          </pattern>
        </defs>

        <rect x="0" y="0" width={VB_W} height={VB_H} fill="url(#tp-grid)" />

        <g className="topo__arcs" fill="none" stroke="rgba(126,156,171,0.13)">
          <path d={`M0 ${MID - 90} Q ${VB_W / 2} ${MID - 150} ${VB_W} ${MID - 90}`} />
          <path d={`M0 ${MID} Q ${VB_W / 2} ${MID - 60} ${VB_W} ${MID}`} />
          <path d={`M0 ${MID + 90} Q ${VB_W / 2} ${MID + 30} ${VB_W} ${MID + 90}`} />
        </g>

        <line
          x1={colX[0]}
          y1={MID}
          x2={colX[colX.length - 1]}
          y2={MID}
          stroke="rgba(236,234,229,0.2)"
          strokeWidth="1"
        />
        <line
          className="topo__flow"
          x1={colX[0]}
          y1={MID}
          x2={colX[colX.length - 1]}
          y2={MID}
          stroke="var(--ember)"
          strokeWidth="1.5"
          strokeDasharray="4 26"
        />

        {columns.map((col, i) => {
          const x = colX[i];
          const n = col.nodes.length;
          const step = (BOT - TOP) / Math.max(1, n - 1 || 1);

          return (
            <g key={col.k.en}>
              <line
                x1={x}
                y1={TOP - 14}
                x2={x}
                y2={BOT + 14}
                stroke="rgba(236,234,229,0.12)"
                strokeWidth="1"
              />
              <text className="topo__col" x={x} y={VB_H - 22} textAnchor="middle">
                {t(col.k)}
              </text>
              <rect x={x - 3.5} y={MID - 3.5} width="7" height="7" fill="var(--ember)" />

              {col.nodes.map((node, j) => {
                const y = n === 1 ? MID : TOP + j * step;
                const side = j % 2 === 0 ? -1 : 1;
                return (
                  <g
                    key={node.en}
                    className="topo__node"
                    style={{ animationDelay: `${(i * 3 + j) * 120}ms` }}
                  >
                    <line x1={x} y1={MID} x2={x} y2={y} stroke="rgba(236,234,229,0.16)" strokeWidth="1" />
                    <rect
                      x={x - 5}
                      y={y - 5}
                      width="10"
                      height="10"
                      fill="var(--ink-2)"
                      stroke="rgba(236,234,229,0.4)"
                      strokeWidth="1"
                    />
                    <text
                      className="topo__label"
                      x={x + side * 14}
                      y={y + 3.5}
                      textAnchor={side < 0 ? "end" : "start"}
                    >
                      {t(node)}
                    </text>
                  </g>
                );
              })}
            </g>
          );
        })}
      </svg>

      <ul className="topo__legend mono">
        {hardlc.topo.legend.map((entry) => (
          <li key={entry.en}>{t(entry)}</li>
        ))}
      </ul>
    </div>
  );
}
