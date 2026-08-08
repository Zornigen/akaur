import type { CSSProperties } from "react";
import { Link } from "react-router-dom";
import { StackSpine } from "@/components/StackSpine";
import { Transformation } from "@/components/Transformation";
import { DepthPanels } from "@/components/DepthPanels";
import { NetGraph } from "@/components/NetGraph";
import { Topology } from "@/components/Topology";
import { Chain } from "@/components/Chain";
import { LayerStack } from "@/components/LayerStack";
import { Plate } from "@/components/Plate";
import { SectionHead } from "@/components/SectionHead";
import { Seo } from "@/components/Seo";
import { Lines, Rich } from "@/components/Rich";
import { MaskLine } from "@/components/Reveal";
import { flags, live, plates, site, status } from "@/content/site";
import { seo } from "@/content/seo";
import {
  origin,
  experiments,
  omnichaos,
  hardlc,
  experience,
  chain,
  whyRebuild,
  unchaosSection,
  manifesto,
  ending,
} from "@/content/story";
import { useT } from "@/i18n";
import { ui } from "@/i18n/ui";

const delay = (ms: number) => ({ ["--rd" as string]: `${ms}ms` }) as CSSProperties;

export default function Home() {
  const t = useT();

  return (
    <>
      <Seo title={seo.home.title} description={seo.home.description} path="/" />

      {/* ================================================== HERO ========= */}
      <section className="hero" aria-labelledby="hero-title" data-era="engine">
        <div className="shell hero__grid">
          <p className="hero__name mono" data-reveal>
            {site.name}
          </p>

          <h1 className="hero__title" id="hero-title" data-reveal-mask style={delay(120)}>
            <MaskLine>{t(site.tagline)}</MaskLine>
          </h1>

          <p className="hero__sub" data-reveal style={delay(420)}>
            {t(site.taglineSub)}
          </p>

          <p className="hero__note" data-reveal style={delay(560)}>
            {t(site.heroNote)}
          </p>
        </div>

        <div className="shell hero__foot" aria-hidden="true">
          <span className="mono">{t(ui.hero.scroll)}</span>
          <span className="hero__line" />
          <span className="mono dim">{t(ui.hero.next)}</span>
        </div>
      </section>

      {/* ================================================== 01 ORIGIN ==== */}
      <section className="section" id="origin" aria-labelledby="origin-title" data-era="engine">
        <div className="shell editorial">
          <div className="editorial__rail">
            <SectionHead n={origin.n} title={origin.title} />
          </div>

          <div className="editorial__body">
            <p className="mono era" data-reveal>
              {t(origin.eyebrow)}
            </p>

            <h2 className="display" id="origin-title" data-reveal>
              <Lines>{t(origin.head)}</Lines>
            </h2>

            <div className="prose" data-reveal style={delay(90)}>
              {origin.body.map((p, i) => (
                <p key={i} className={i === 0 ? "lead" : undefined}>
                  <Rich>{t(p)}</Rich>
                </p>
              ))}
            </div>

            <ul className="taglist gap-top" data-reveal>
              {origin.tags.map((tag) => (
                <li className="tag" key={tag.en}>
                  {t(tag)}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="shell" data-reveal>
          <Plate plate={plates.seriousShot} tone="cold" />
        </div>

        <div className="shell" data-reveal>
          <blockquote className="pull pull--center">
            <Lines>{t(origin.pull)}</Lines>
          </blockquote>
        </div>
      </section>

      {/* ================================================== 02 EXPERIMENTS */}
      <section className="section" id="experiments" aria-labelledby="exp-title" data-era="lab">
        <div className="shell editorial">
          <div className="editorial__rail">
            <SectionHead n={experiments.n} title={experiments.title} />
          </div>

          <div className="editorial__body">
            <p className="mono era" data-reveal>
              {t(experiments.eyebrow)}
            </p>

            <h2 className="display" id="exp-title" data-reveal>
              <Lines>{t(experiments.head)}</Lines>
            </h2>

            <div className="prose" data-reveal>
              {experiments.body.map((p, i) => (
                <p key={i} className={i === 0 ? "lead" : undefined}>
                  <Rich>{t(p)}</Rich>
                </p>
              ))}
            </div>
          </div>
        </div>

        <div className="shell" data-reveal>
          <Plate plate={plates.asciiShot} tone="cold" />
        </div>

        <div className="shell" data-reveal>
          <DepthPanels />
        </div>

        <ul className="shell lab" data-reveal>
          {experiments.items.map((item, i) => (
            <li key={item.k} style={delay(i * 50)}>
              <span className="mono lab__k">{item.k}</span>
              <span className="lab__v">{t(item.v)}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* ================================================== 03 OMNICHAOS = */}
      <section className="section" id="omnichaos" aria-labelledby="omni-title" data-era="early">
        <div className="shell editorial">
          <div className="editorial__rail">
            <SectionHead n={omnichaos.n} title={omnichaos.title} />
          </div>

          <div className="editorial__body">
            <p className="mono era" data-reveal>
              {t(omnichaos.eyebrow)}
            </p>

            <h2 className="display" id="omni-title" data-reveal>
              <Lines>{t(omnichaos.head)}</Lines>
            </h2>

            <div className="prose" data-reveal>
              {omnichaos.body.map((p, i) => (
                <p key={i} className={i === 0 ? "lead" : undefined}>
                  <Rich>{t(p)}</Rich>
                </p>
              ))}
            </div>
          </div>
        </div>

        <div className="shell" data-reveal>
          <Plate plate={plates.omniShot} tone="warm" />
        </div>

        <div className="shell credits" data-reveal>
          <p className="mono era">{t(omnichaos.creditsLabel)}</p>
          <ul className="credits__list">
            {omnichaos.credits.map((name) => (
              <li key={name}>{name}</li>
            ))}
          </ul>
        </div>

        <div className="shell" data-reveal>
          <p className="mono era lineage__label">{t(omnichaos.chainLabel)}</p>
          <ol className="lineage">
            {omnichaos.chain.map((step, i) => (
              <li key={step.en} data-major={i % 2 === 0 || undefined} style={delay(i * 90)}>
                <span>{t(step)}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ================================================== 04 HARDLC ==== */}
      <section className="section hardlc" id="hardlc" aria-labelledby="hardlc-title" data-era="live">
        <div className="shell editorial">
          <div className="editorial__rail">
            <SectionHead n={hardlc.n} title={hardlc.title} />
          </div>

          <div className="editorial__body">
            <p className="mono era" data-reveal>
              {t(hardlc.eyebrow)}
            </p>

            <h2 className="display" id="hardlc-title" data-reveal>
              <Lines>{t(hardlc.head)}</Lines>
            </h2>

            <div className="prose" data-reveal>
              {hardlc.body.map((p, i) => (
                <p key={i} className={i === 0 ? "lead" : undefined}>
                  <Rich>{t(p)}</Rich>
                </p>
              ))}
            </div>
          </div>
        </div>

        {/* --- live readout --- */}
        <div className="shell livebar" data-reveal>
          <div className="livebar__id">
            <span className="livebar__dot" aria-hidden="true" />
            <span className="mono">{live.name}</span>
            <span className="mono dim">{t(live.what)}</span>
          </div>

          <dl className="livebar__metrics mono">
            {live.metrics.map((m) => (
              <div key={m.k.en}>
                <dt>{t(m.k)}</dt>
                <dd>{typeof m.v === "string" ? m.v : t(m.v)}</dd>
              </div>
            ))}
          </dl>

          {flags.showPublicHardLCLink && (
            <a className="arrowlink livebar__link" href={live.href} target="_blank" rel="noreferrer noopener">
              <span>{live.href.replace("https://", "")}</span>
              <span aria-hidden="true">↗</span>
            </a>
          )}
        </div>

        <div className="shell" data-reveal>
          <Plate plate={plates.hardlcShot} tone="warm" />
        </div>

        <div className="shell">
          <LayerStack />
        </div>

        <p className="shell mono era roles__label" data-reveal>
          {t(hardlc.rolesLabel)}
        </p>

        <ul className="shell taglist roles" data-reveal>
          {hardlc.roles.map((role) => (
            <li className="tag" key={role.en}>
              {t(role)}
            </li>
          ))}
        </ul>

        <div className="shell" data-reveal>
          <NetGraph />
        </div>

        <div className="shell voice" data-reveal>
          <h3 className="mono era voice__k">{t(hardlc.voiceTitle)}</h3>
          <ul className="klist voice__list">
            {hardlc.voice.map((v) => (
              <li key={v.k}>
                <span className="klist__k">{v.k}</span>
                <span className="klist__v">{t(v.v)}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="shell" data-reveal>
          <Topology />
        </div>
      </section>

      {/* ================================================== 05 EXPERIENCE  */}
      <section className="section" id="experience" aria-labelledby="ux-title" data-era="live">
        <div className="shell editorial">
          <div className="editorial__rail">
            <SectionHead n={experience.n} title={experience.title} />
          </div>

          <div className="editorial__body">
            <h2 className="display" id="ux-title" data-reveal>
              {t(experience.head)}
            </h2>
            <div className="prose" data-reveal>
              {experience.body.map((p, i) => (
                <p key={i} className={i === 0 ? "lead" : undefined}>
                  <Rich>{t(p)}</Rich>
                </p>
              ))}
            </div>
          </div>
        </div>

        <div className="shell principles" data-reveal>
          {experience.principles.map((p, i) => (
            <div className="principle" key={p.k.en} style={delay(i * 60)}>
              <span className="mono">{t(p.k)}</span>
              <p>{t(p.v)}</p>
            </div>
          ))}
        </div>

        <div className="shell" data-reveal>
          <Plate plate={plates.uiShot} tone="warm" />
        </div>
      </section>

      {/* ================================================== 06 CHAIN ===== */}
      <section className="section" id="chain" aria-labelledby="chain-title" data-era="live">
        <div className="shell editorial">
          <div className="editorial__rail">
            <SectionHead n={chain.n} title={chain.title} />
          </div>

          <div className="editorial__body">
            <h2 className="display" id="chain-title" data-reveal>
              {t(chain.head)}
            </h2>
            <div className="prose" data-reveal>
              {chain.body.map((p, i) => (
                <p key={i} className="lead">
                  <Rich>{t(p)}</Rich>
                </p>
              ))}
            </div>
          </div>
        </div>

        <div className="shell">
          <Chain />
        </div>

        <div className="shell" data-reveal>
          <blockquote className="pull pull--center">
            <Lines>{t(chain.closing)}</Lines>
          </blockquote>
        </div>
      </section>

      {/* ================================================== 07 STACK ===== */}
      <StackSpine />

      {/* ================================================== 08 WHY ======= */}
      <section className="section" id="why" aria-labelledby="why-title" data-era="bridge">
        <div className="shell editorial">
          <div className="editorial__rail">
            <SectionHead n={whyRebuild.n} title={whyRebuild.title} />
          </div>

          <div className="editorial__body">
            <h2 className="display" id="why-title" data-reveal>
              <Lines>{t(whyRebuild.head)}</Lines>
            </h2>

            <div className="prose" data-reveal>
              {whyRebuild.body.map((p, i) => (
                <p key={i} className={i === 0 ? "lead" : undefined}>
                  <Rich>{t(p)}</Rich>
                </p>
              ))}
            </div>

            <p className="legacynote" data-reveal>
              <Rich>{t(whyRebuild.legacy)}</Rich>
            </p>
          </div>
        </div>
      </section>

      <Transformation />

      {/* ================================================== 09 UNCHAOS === */}
      <section
        className="section climax"
        id="unchaos"
        aria-labelledby="unchaos-title"
        data-era="modern"
      >
        <div className="shell">
          <SectionHead n={unchaosSection.n} title={unchaosSection.title} />

          <p className="climax__eyebrow serif" data-reveal>
            {t(unchaosSection.eyebrow)}
          </p>

          <h2 className="climax__title" id="unchaos-title" data-reveal-mask>
            <MaskLine>{t(unchaosSection.head)}</MaskLine>
          </h2>

          <div className="climax__body prose" data-reveal>
            {unchaosSection.body.map((p, i) => (
              <p key={i} className={i === 0 ? "lead" : undefined}>
                <Rich>{t(p)}</Rich>
              </p>
            ))}
          </div>
        </div>

        <div className="shell" data-reveal>
          <Plate plate={plates.unchaosHero} tone="gold" />
        </div>

        <div className="shell cols" data-reveal>
          {unchaosSection.cols.map((col) => (
            <div className="cols__col" key={col.k.en}>
              <h3 className="mono era">{t(col.k)}</h3>
              <ul>
                {col.items.map((it) => (
                  <li key={it.en}>{t(it)}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="shell" data-reveal>
          <Plate plate={plates.worldShot} tone="gold" />
        </div>
      </section>

      {/* ================================================== 10 TODAY ===== */}
      <section className="section status" id="status" aria-labelledby="status-title" data-era="modern">
        <div className="shell">
          <div className="status__head">
            <SectionHead n="10" title={ui.nav.today} />
            <h2 className="status__title" id="status-title" data-reveal>
              {status.project}
            </h2>
            <p className="status__headline serif" data-reveal>
              {t(status.headline)}
            </p>
          </div>

          <div className="status__body">
            <div data-reveal>
              <Plate plate={plates.vfxShot} tone="gold" />
            </div>

            <ul className="status__board" data-reveal>
              {status.lines.map((line, i) => (
                <li key={line.k} style={delay(i * 70)}>
                  <span className="mono status__k">{line.k}</span>
                  <span className="status__v">{t(line.v)}</span>
                  <span className="mono dim status__note">{t(line.note)}</span>
                  <span className="status__pulse" aria-hidden="true" />
                </li>
              ))}
              <li className="status__window">
                <span className="mono status__k">{status.windowLabel}</span>
                <span className="status__v">{t(status.window)}</span>
                <span className="mono dim status__note">{t(status.windowNote)}</span>
              </li>
            </ul>
          </div>

          <div className="status__more" data-reveal>
            <Link className="arrowlink" to="/unchaos">
              <span>{t(ui.common.deepDive)}</span>
              <span aria-hidden="true">→</span>
            </Link>
            <Link className="arrowlink" to="/systems">
              <span>{t(ui.common.stories)}</span>
              <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>

      {/* ================================================== MANIFESTO ==== */}
      <section className="section manifesto" aria-labelledby="pos-title" data-era="modern">
        <div className="shell">
          <div className="secno" data-reveal>
            <span className="secno__n">—</span>
            <span className="secno__t" id="pos-title">
              {t(manifesto.title)}
            </span>
          </div>

          <ul className="manifesto__list">
            {manifesto.lines.map((line, i) => (
              <li key={line.en} data-reveal style={delay(i * 110)}>
                <Lines>{t(line)}</Lines>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ================================================== 11 END ======= */}
      <section className="section end" id="end" aria-labelledby="end-title" data-era="modern">
        <div className="shell">
          <SectionHead n={ending.n} title={ending.title} />

          <h2 className="end__title" id="end-title" data-reveal-mask>
            <MaskLine>{t(ending.head)}</MaskLine>
          </h2>

          <div className="end__row">
            <p className="end__note mute" data-reveal>
              {t(ending.note)}
            </p>
            <a className="end__mail" href={`mailto:${site.email}`} data-reveal>
              {site.email}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
