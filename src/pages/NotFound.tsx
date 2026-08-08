import { Link } from "react-router-dom";
import { Seo } from "@/components/Seo";
import { seo } from "@/content/seo";
import { useT } from "@/i18n";
import { ui } from "@/i18n/ui";

export default function NotFound() {
  const t = useT();

  return (
    <section className="page-hero">
      <Seo title={seo.notFound.title} description={seo.notFound.description} path="/404" noindex />

      <div className="shell">
        <p className="mono ember">{t(ui.notFound.tag)}</p>
        <h1 className="page-hero__title">{t(ui.notFound.title)}</h1>
        <p className="page-hero__lede serif">{t(ui.notFound.body)}</p>
        <div className="status__more">
          <Link className="arrowlink" to="/">
            <span>{t(ui.common.backHome)}</span>
            <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
