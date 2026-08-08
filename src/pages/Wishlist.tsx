import { Link } from "react-router-dom";
import { WishGrid } from "@/components/WishGrid";
import { Seo } from "@/components/Seo";
import { MaskLine } from "@/components/Reveal";
import { seo } from "@/content/seo";
import { wishIntro } from "@/content/wishlist";
import { site } from "@/content/site";
import { useT } from "@/i18n";
import { ui } from "@/i18n/ui";

export default function Wishlist() {
  const t = useT();

  return (
    <div className="wishpage">
      <Seo title={seo.wishlist.title} description={seo.wishlist.description} path="/wishlist" noindex />

      <section className="page-hero page-hero--wish">
        <div className="shell">
          <p className="mono ember" data-reveal>
            {t(wishIntro.eyebrow)}
          </p>

          <h1 className="page-hero__title" data-reveal-mask>
            <MaskLine>{t(wishIntro.title)}</MaskLine>
          </h1>

          <div className="wish__lines" data-reveal>
            {wishIntro.lines.map((line) => (
              <p key={line.en}>{t(line)}</p>
            ))}
          </div>

          <p className="page-hero__lede serif" data-reveal>
            {t(wishIntro.sub)}
          </p>

          <ul className="wish__rules mono" data-reveal>
            {wishIntro.rules.map((rule) => (
              <li key={rule.en}>{t(rule)}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section section--tight">
        <div className="shell">
          <WishGrid />
        </div>
      </section>

      <section className="section section--tight">
        <div className="shell wish__end">
          <p className="serif">{t(wishIntro.outro)}</p>
          <div className="status__more">
            <a className="arrowlink" href={`mailto:${site.email}`}>
              <span>{t(ui.common.tellMe)}</span>
              <span aria-hidden="true">→</span>
            </a>
            <Link className="arrowlink" to="/">
              <span>{t(ui.common.backSerious)}</span>
              <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
