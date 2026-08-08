import type { CSSProperties } from "react";
import { Link } from "react-router-dom";
import { Plate } from "@/components/Plate";
import { Rich, Lines } from "@/components/Rich";
import { Seo } from "@/components/Seo";
import { MaskLine } from "@/components/Reveal";
import { flags, plates, status, unchaosLinks } from "@/content/site";
import { seo } from "@/content/seo";
import { unchaos } from "@/content/unchaos";
import { useT } from "@/i18n";
import { ui } from "@/i18n/ui";

const delay = (ms: number) => ({ ["--rd" as string]: `${ms}ms` }) as CSSProperties;

export default function Unchaos() {
  const t = useT();

  return (
    <div data-era="modern">
      <Seo title={seo.unchaos.title} description={seo.unchaos.description} path="/unchaos" />

      {/* ---------------------------------------------------------- HEAD -- */}
      <section className="page-hero page-hero--gold">
        <div className="shell">
          <p className="mono gold" data-reveal>
            {t(unchaos.eyebrow)}
          </p>

          <h1 className="page-hero__title page-hero__title--gold" data-reveal-mask>
            <MaskLine>{unchaos.title}</MaskLine>
          </h1>

          <p className="page-hero__lede serif" data-reveal>
            {t(unchaos.lede)}
          </p>

          <div className="page-hero__meta mono" data-reveal>
            <span>Unreal Engine 5</span>
            <span>·</span>
            <span>Native C++</span>
            <span>·</span>
            <span>{t(status.headline)}</span>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------- PREMISE -- */}
      <section className="section section--tight">
        <div className="shell editorial">
          <div className="editorial__rail">
            <div className="secno" data-reveal>
              <span className="secno__n">01</span>
              <span className="secno__t">{t(unchaos.premiseTitle)}</span>
            </div>
          </div>
          <div className="editorial__body prose" data-reveal>
            {unchaos.body.map((p, i) => (
              <p key={i} className={i === 0 ? "lead" : undefined}>
                <Rich>{t(p)}</Rich>
              </p>
            ))}
          </div>
        </div>
      </section>

      <div className="shell" data-reveal>
        <Plate plate={plates.unchaosHero} tone="gold" />
      </div>

      {/* -------------------------------------------------------- LEDGER -- */}
      <section className="section" id="ledger">
        <div className="shell">
          <div className="secno" data-reveal>
            <span className="secno__n">02</span>
            <span className="secno__t">{t(unchaos.ledgerLabel)}</span>
          </div>

          <h2 className="display ledger__head" data-reveal>
            {t(unchaos.ledgerHead)}
          </h2>

          <div className="ledger">
            {[unchaos.ledger.keep, unchaos.ledger.change].map((side, i) => (
              <div
                className="ledger__side"
                data-side={i === 0 ? "keep" : "change"}
                key={side.k.en}
                data-reveal
                style={delay(i * 120)}
              >
                <header>
                  <h3 className="mono">{t(side.k)}</h3>
                  <p className="ledger__note">{t(side.note)}</p>
                </header>
                <ul>
                  {side.items.map((item) => (
                    <li key={item.en}>{t(item)}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* -------------------------------------------------- CARRIED OVER -- */}
      <section className="section" id="carried">
        <div className="shell editorial">
          <div className="editorial__rail">
            <div className="secno" data-reveal>
              <span className="secno__n">03</span>
              <span className="secno__t">{t(unchaos.carriedTitle)}</span>
            </div>
          </div>

          <div className="editorial__body">
            <h2 className="display" data-reveal>
              <Lines>{t(unchaos.carriedHead)}</Lines>
            </h2>
            <div className="prose" data-reveal>
              <p className="lead">{t(unchaos.carriedBody)}</p>
            </div>
          </div>
        </div>

        <div className="shell carried" data-reveal>
          {unchaos.carried.map((item, i) => (
            <div className="carried__item" key={item.k.en} style={delay(i * 90)}>
              <span className="mono era">{t(item.k)}</span>
              <p>{t(item.v)}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ------------------------------------------------------- PILLARS -- */}
      <section className="section" id="pillars">
        <div className="shell">
          <div className="secno" data-reveal>
            <span className="secno__n">04</span>
            <span className="secno__t">{t(unchaos.pillarsTitle)}</span>
          </div>
        </div>

        {unchaos.pillars.map((pillar, i) => (
          <article className="pillar" key={pillar.k.en} data-flip={i % 2 === 1 || undefined}>
            <div className="shell pillar__grid">
              <div className="pillar__text" data-reveal>
                <p className="mono era">{t(pillar.k)}</p>
                <h3 className="h2 pillar__title">{t(pillar.title)}</h3>
                <p className="pillar__body">{t(pillar.body)}</p>
                <ul className="taglist pillar__tags">
                  {pillar.tags.map((tag) => (
                    <li className="tag" key={tag}>
                      {tag}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pillar__media" data-reveal style={delay(90)}>
                <Plate plate={plates[pillar.plate]} tone="gold" />
              </div>
            </div>
          </article>
        ))}
      </section>

      {/* ------------------------------------------------------- SYSTEMS -- */}
      <section className="section section--tight" id="systems">
        <div className="shell editorial">
          <div className="editorial__rail">
            <div className="secno" data-reveal>
              <span className="secno__n">05</span>
              <span className="secno__t">{t(unchaos.systemsTitle)}</span>
            </div>
          </div>

          <div className="editorial__body editorial__body--wide">
            <ul className="klist" data-reveal>
              {unchaos.systems.map((s) => (
                <li key={s.k}>
                  <span className="klist__k">{s.k}</span>
                  <span className="klist__v">{t(s.v)}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------ TIMELINE -- */}
      <section className="section" id="timeline">
        <div className="shell">
          <div className="secno" data-reveal>
            <span className="secno__n">06</span>
            <span className="secno__t">{t(unchaos.timelineTitle)}</span>
          </div>

          <ol className="timeline">
            {unchaos.timeline.map((row, i) => (
              <li key={row.t.en} data-reveal style={delay(i * 70)}>
                <span className="mono timeline__y">{t(row.y)}</span>
                <span className="timeline__t">{t(row.t)}</span>
                <span className="timeline__d">{t(row.d)}</span>
              </li>
            ))}
          </ol>

          <blockquote className="pull pull--center" data-reveal>
            {t(unchaos.closing)}
          </blockquote>

          {flags.showPublicUnchaosLink && (
            <div className="projlinks" data-reveal>
              <p className="mono era">{t(unchaos.linksLabel)}</p>
              <ul>
                {[unchaosLinks.site, unchaosLinks.wiki].map((href) => (
                  <li key={href}>
                    <a className="arrowlink" href={href} target="_blank" rel="noreferrer noopener">
                      <span>{href.replace("https://", "")}</span>
                      <span aria-hidden="true">↗</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="status__more" data-reveal>
            <Link className="arrowlink" to="/systems">
              <span>{t(ui.common.olderHalf)}</span>
              <span aria-hidden="true">→</span>
            </Link>
            <Link className="arrowlink" to="/">
              <span>{t(ui.common.backHome)}</span>
              <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
