import { Link } from "react-router-dom";
import { Seo } from "@/components/Seo";
import { MaskLine } from "@/components/Reveal";
import { seo } from "@/content/seo";
import { stories, systemsIntro } from "@/content/systems";
import { useT } from "@/i18n";
import { ui } from "@/i18n/ui";

export default function Systems() {
  const t = useT();

  return (
    <>
      <Seo title={seo.systems.title} description={seo.systems.description} path="/systems" />

      <section className="page-hero">
        <div className="shell">
          <p className="mono ember" data-reveal>
            {t(systemsIntro.eyebrow)}
          </p>

          <h1 className="page-hero__title" data-reveal-mask>
            <MaskLine>{t(systemsIntro.title)}</MaskLine>
          </h1>

          <p className="page-hero__lede serif" data-reveal>
            {t(systemsIntro.lede)}
          </p>

          <p className="page-hero__meta mono" data-reveal>
            {t(systemsIntro.note)}
          </p>
        </div>
      </section>

      <section className="section section--tight">
        <div className="shell">
          <ol className="stories">
            {stories.map((story, i) => (
              <li key={story.title.en} data-reveal>
                <details className="story" name="story">
                  <summary className="story__summary">
                    <span className="mono story__n">{String(i + 1).padStart(2, "0")}</span>
                    <span className="story__head">
                      <span className="mono story__domain">{t(story.domain)}</span>
                      <span className="story__title h3">{t(story.title)}</span>
                      <span className="story__hook">{t(story.hook)}</span>
                    </span>
                    <span className="story__mark" aria-hidden="true" />
                  </summary>

                  <div className="story__detail">
                    <div className="prose story__prose">
                      {story.detail.map((p, i) => (
                        <p key={i}>{t(p)}</p>
                      ))}
                    </div>

                    <ul className="taglist story__stack">
                      {story.stack.map((s) => (
                        <li className="tag" key={s}>
                          {s}
                        </li>
                      ))}
                    </ul>
                  </div>
                </details>
              </li>
            ))}
          </ol>

          <div className="status__more" data-reveal>
            <Link className="arrowlink" to="/unchaos">
              <span>{t(ui.common.whatItPointsAt)}</span>
              <span aria-hidden="true">→</span>
            </Link>
            <Link className="arrowlink" to="/">
              <span>{t(ui.common.backHome)}</span>
              <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
