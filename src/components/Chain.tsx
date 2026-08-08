import type { CSSProperties } from "react";
import { links } from "@/content/journey";
import { useT } from "@/i18n";

/**
 * The chain: problem → the layer it forced me into.
 *
 * Deliberately not a skills grid. The left column is what needed to exist, the
 * right column is what that cost — read top to bottom it is a career, read as a
 * list it is a stack.
 */
export function Chain() {
  const t = useT();

  return (
    <ol className="chain">
      {links.map((link, i) => (
        <li className="chain__row" key={link.n} data-reveal style={{ ["--rd" as string]: `${i * 55}ms` } as CSSProperties}>
          <span className="chain__n mono">{link.n}</span>

          <span className="chain__node" aria-hidden="true" />

          <span className="chain__need">{t(link.need)}</span>

          <span className="chain__arrow" aria-hidden="true">
            →
          </span>

          <span className="chain__led">{t(link.led)}</span>

          <ul className="chain__tags">
            {link.tags.map((tag) => (
              <li key={tag}>{tag}</li>
            ))}
          </ul>
        </li>
      ))}
    </ol>
  );
}
