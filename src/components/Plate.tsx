import type { CSSProperties } from "react";
import { useT } from "@/i18n";
import { ui } from "@/i18n/ui";
import type { PlateData } from "@/content/site";

/**
 * Asset slot. Renders a marked, art-directed placeholder until `src` is set in
 * content/site.ts. Never substitutes stock imagery.
 */
export function Plate({
  plate,
  className,
  tone = "cold",
}: {
  plate: PlateData;
  className?: string;
  tone?: "cold" | "warm" | "gold";
}) {
  const t = useT();
  const style = { aspectRatio: plate.ratio } as CSSProperties;

  if (plate.src) {
    return (
      <figure
        className={`plate plate--filled ${className ?? ""}`}
        data-tone={tone}
        style={style}
      >
        {plate.kind === "video" ? (
          <video src={plate.src} autoPlay muted loop playsInline aria-label={t(plate.label)} />
        ) : (
          <img src={plate.src} alt={t(plate.label)} loading="lazy" decoding="async" />
        )}
        <figcaption className="plate__cap mono">{t(plate.label)}</figcaption>
      </figure>
    );
  }

  return (
    <figure
      className={`plate ${className ?? ""}`}
      data-tone={tone}
      style={style}
      role="img"
      aria-label={`${t(ui.plate.placeholder)}: ${t(plate.label)}`}
    >
      <span className="plate__tick plate__tick--tl" aria-hidden="true" />
      <span className="plate__tick plate__tick--tr" aria-hidden="true" />
      <span className="plate__tick plate__tick--bl" aria-hidden="true" />
      <span className="plate__tick plate__tick--br" aria-hidden="true" />

      <div className="plate__inner">
        <span className="plate__id mono">[{plate.id}]</span>
        <span className="plate__label">{t(plate.label)}</span>
        <span className="plate__hint mono mono--plain">{t(plate.hint)}</span>
      </div>

      <span className="plate__slot mono" aria-hidden="true">
        {t(ui.plate.awaiting)}
      </span>
    </figure>
  );
}
