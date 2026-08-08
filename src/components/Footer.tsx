import { useT } from "@/i18n";
import { ui } from "@/i18n/ui";
import { site } from "@/content/site";

export function Footer() {
  const t = useT();

  return (
    <footer className="footer">
      <div className="shell footer__row">
        <p className="mono">
          {site.name} · {new Date().getFullYear()}
        </p>
        <p className="mono dim">{t(ui.footer.line)}</p>
        <p className="mono">
          <a className="link" href={`mailto:${site.email}`}>
            {site.email}
          </a>
        </p>
      </div>
    </footer>
  );
}
