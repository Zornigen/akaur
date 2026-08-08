import type { CSSProperties } from "react";
import { hardlc } from "@/content/story";
import { useT } from "@/i18n";

/**
 * HardLC as a cross-section: one product, ten layers, and the hat each layer
 * demanded. The bracket down the left side is the whole argument of the
 * section — all of this is the same product.
 */
export function LayerStack() {
  const t = useT();

  return (
    <div className="hls">
      <div className="hls__brace" aria-hidden="true">
        <span className="hls__braceLabel mono">{t(hardlc.layersLabel)}</span>
      </div>

      <ol className="hls__rows">
        {hardlc.layers.map((layer, i) => (
          <li
            className="hls__row"
            key={layer.k.en}
            data-reveal
            style={{ ["--rd" as string]: `${i * 45}ms` } as CSSProperties}
          >
            <span className="hls__i mono">{String(i).padStart(2, "0")}</span>
            <span className="hls__dot" aria-hidden="true" />
            <span className="hls__k">{t(layer.k)}</span>
            <span className="hls__v">{t(layer.v)}</span>
            <span className="hls__role mono">{t(layer.role)}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}
