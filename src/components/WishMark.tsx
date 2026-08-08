import type { CategoryId } from "@/content/wishlist";

/**
 * Placeholder artwork for a wishlist card that has no photograph yet.
 *
 * Drawn rather than fetched: retailer and manufacturer renders are somebody
 * else's images, and half this list is generic kits that have no official
 * artwork at all. These are original, self-hosted (so the CSP stays strict) and
 * consistent, which beats a grid where six cards have photos and twelve do not.
 *
 * Swap any of them out per item by setting `image` in content/wishlist.ts.
 */
export function WishMark({ category }: { category: CategoryId }) {
  const common = {
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.25,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    vectorEffect: "non-scaling-stroke" as const,
  };

  switch (category) {
    /* an inline-four: cylinders, pistons at different points of the cycle,
       and a crankshaft with its journals */
    case "models":
      return (
        <svg className="wishmark" viewBox="0 0 132 84" role="presentation">
          <g {...common}>
            {[10, 42, 74, 106].map((x, i) => {
              const piston = [16, 30, 22, 36][i];
              const journal = [56, 68, 60, 70][i];
              return (
                <g key={x}>
                  <rect x={x} y="6" width="18" height="42" />
                  <rect x={x + 3} y={piston} width="12" height="9" />
                  <line x1={x + 9} y1={piston + 9} x2={x + 9} y2={journal} />
                  <circle cx={x + 9} cy={journal} r="2.5" />
                </g>
              );
            })}
            <line x1="4" y1="63" x2="128" y2="63" strokeOpacity="0.55" />
            <circle cx="66" cy="63" r="9" strokeOpacity="0.55" />
          </g>
        </svg>
      );

    /* a device with a signal fanning out of it */
    case "tech":
      return (
        <svg className="wishmark" viewBox="0 0 132 84" role="presentation">
          <g {...common}>
            <rect x="26" y="10" width="42" height="64" rx="6" />
            <line x1="38" y1="20" x2="56" y2="20" strokeOpacity="0.5" />
            <circle cx="47" cy="46" r="7" strokeOpacity="0.5" />
            {[16, 28, 40].map((r, i) => (
              <path
                key={r}
                d={`M82 ${42 - r} A ${r} ${r} 0 0 1 82 ${42 + r}`}
                strokeOpacity={0.9 - i * 0.25}
              />
            ))}
          </g>
        </svg>
      );

    /* an integrated circuit, legs and orientation notch */
    case "tools":
      return (
        <svg className="wishmark" viewBox="0 0 132 84" role="presentation">
          <g {...common}>
            <rect x="42" y="20" width="48" height="44" rx="3" />
            <path d="M58 20 a 6 6 0 0 0 12 0" strokeOpacity="0.6" />
            {[28, 39, 50, 61].map((y) => (
              <g key={y}>
                <line x1="30" y1={y} x2="42" y2={y} />
                <line x1="90" y1={y} x2="102" y2={y} />
              </g>
            ))}
            <rect x="56" y="34" width="20" height="16" strokeOpacity="0.4" />
          </g>
        </svg>
      );

    /* a cable running between two connectors */
    case "desk":
      return (
        <svg className="wishmark" viewBox="0 0 132 84" role="presentation">
          <g {...common}>
            <rect x="8" y="34" width="22" height="16" rx="8" />
            <rect x="102" y="34" width="22" height="16" rx="8" />
            <path d="M30 42 C 52 42, 52 20, 66 20 C 80 20, 80 42, 102 42" />
            <line x1="14" y1="42" x2="24" y2="42" strokeOpacity="0.5" />
            <line x1="108" y1="42" x2="118" y2="42" strokeOpacity="0.5" />
          </g>
        </svg>
      );

    /* a controller, for whenever games get used */
    case "games":
      return (
        <svg className="wishmark" viewBox="0 0 132 84" role="presentation">
          <g {...common}>
            <path d="M44 26 h44 a22 22 0 0 1 18 34 a10 10 0 0 1 -17 1 l-8 -11 h-30 l-8 11 a10 10 0 0 1 -17 -1 a22 22 0 0 1 18 -34 z" />
            <line x1="44" y1="42" x2="56" y2="42" />
            <line x1="50" y1="36" x2="50" y2="48" />
            <circle cx="82" cy="38" r="3" />
            <circle cx="90" cy="46" r="3" />
          </g>
        </svg>
      );

    /* a horizon, for experiences */
    case "experiences":
      return (
        <svg className="wishmark" viewBox="0 0 132 84" role="presentation">
          <g {...common}>
            <circle cx="66" cy="42" r="26" />
            <path d="M40 42 h52" strokeOpacity="0.55" />
            <path d="M46 30 q20 12 40 0" strokeOpacity="0.4" />
            <path d="M46 54 q20 -12 40 0" strokeOpacity="0.4" />
            <path d="M8 66 h116" strokeOpacity="0.3" />
          </g>
        </svg>
      );

    /* three diamonds — the neutral mark */
    default:
      return (
        <svg className="wishmark" viewBox="0 0 132 84" role="presentation">
          <g {...common}>
            {[
              [66, 26, 11],
              [46, 54, 8],
              [86, 54, 8],
            ].map(([cx, cy, r]) => (
              <rect
                key={`${cx}-${cy}`}
                x={cx - r}
                y={cy - r}
                width={r * 2}
                height={r * 2}
                transform={`rotate(45 ${cx} ${cy})`}
              />
            ))}
          </g>
        </svg>
      );
  }
}
