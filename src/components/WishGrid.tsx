import { useState } from "react";
import { categories, wantLabel, wishItems, type CategoryId } from "@/content/wishlist";
import { WishMark } from "@/components/WishMark";
import { useT } from "@/i18n";
import { ui } from "@/i18n/ui";

/**
 * Wishlist grid with category filtering. Client-side only — no database, no
 * server-held reservation state, because none is implemented on purpose.
 */
export function WishGrid() {
  const [filter, setFilter] = useState<CategoryId | "all">("all");
  const t = useT();

  const used = categories.filter((c) => wishItems.some((i) => i.category === c.id));
  const shown = filter === "all" ? wishItems : wishItems.filter((i) => i.category === filter);

  return (
    <>
      <div className="wish__filters" role="group" aria-label={t(ui.a11y.filterBy)}>
        <button
          type="button"
          className="chip"
          data-on={filter === "all" || undefined}
          aria-pressed={filter === "all"}
          onClick={() => setFilter("all")}
        >
          {t(ui.wish.all)} <span className="chip__n">{wishItems.length}</span>
        </button>

        {used.map((c) => (
          <button
            type="button"
            key={c.id}
            className="chip"
            data-on={filter === c.id || undefined}
            aria-pressed={filter === c.id}
            onClick={() => setFilter(c.id)}
          >
            {t(c.label)}{" "}
            <span className="chip__n">{wishItems.filter((i) => i.category === c.id).length}</span>
          </button>
        ))}
      </div>

      <ul className="wish__grid">
        {shown.map((item) => {
          const category = categories.find((c) => c.id === item.category);
          const name = t(item.name);

          return (
            <li className="wish" key={item.id} data-state={item.state}>
              <div className="wish__thumb">
                {item.image ? (
                  <img src={item.image} alt="" loading="lazy" decoding="async" />
                ) : (
                  <span className="wish__glyph" aria-hidden="true">
                    <WishMark category={item.category} />
                  </span>
                )}
                {category && <span className="wish__cat mono">{t(category.label)}</span>}
                {item.state && (
                  <span className="wish__stamp mono">
                    {item.state === "reserved" ? t(ui.wish.taken) : t(ui.wish.received)}
                  </span>
                )}
              </div>

              <div className="wish__body">
                <h3 className="wish__name">{name}</h3>
                <p className="wish__comment">{t(item.comment)}</p>
              </div>

              <div className="wish__foot">
                {/* no meter until a want level is actually set — better than inventing one */}
                {item.want ? (
                  <span className="wish__want">
                    <span className="wish__pips" aria-hidden="true">
                      {[1, 2, 3].map((p) => (
                        <span key={p} data-on={p <= item.want! || undefined} />
                      ))}
                    </span>
                    <span className="mono">{t(wantLabel[item.want])}</span>
                  </span>
                ) : (
                  <span />
                )}

                <span className="wish__price mono">{item.price ?? t(ui.wish.noPrice)}</span>
              </div>

              {item.link && !item.state && (
                <a className="wish__link" href={item.link} target="_blank" rel="noreferrer noopener">
                  <span className="mono">{t(ui.wish.openLink)}</span>
                  <span aria-hidden="true">↗</span>
                </a>
              )}
            </li>
          );
        })}
      </ul>
    </>
  );
}
