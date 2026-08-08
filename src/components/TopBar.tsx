import { NavLink, Link } from "react-router-dom";
import { LANGS, useLang, useT } from "@/i18n";
import { ui } from "@/i18n/ui";
import { site } from "@/content/site";

const nav = [
  { to: "/unchaos", label: ui.nav.unchaos },
  { to: "/systems", label: ui.nav.systems },
  { to: "/wishlist", label: ui.nav.wishlist },
];

function LangSwitch() {
  const { lang, setLang } = useLang();
  const t = useT();

  return (
    <div className="langswitch" role="group" aria-label={t(ui.a11y.language)}>
      {LANGS.map((entry) => (
        <button
          key={entry.code}
          type="button"
          className="langswitch__btn"
          data-on={lang === entry.code || undefined}
          aria-pressed={lang === entry.code}
          onClick={() => setLang(entry.code)}
        >
          {entry.label}
        </button>
      ))}
    </div>
  );
}

export function TopBar() {
  const t = useT();

  return (
    <header className="topbar" data-stuck="false">
      <Link to="/" className="brand" aria-label={t(ui.a11y.homeLink)}>
        <span className="brand__mark" aria-hidden="true" />
        <span>{site.name}</span>
      </Link>

      <div className="topbar__right">
        <nav className="navlinks" aria-label={t(ui.a11y.sections)}>
          {nav.map((item) => (
            <NavLink key={item.to} to={item.to} className="navlink">
              {t(item.label)}
            </NavLink>
          ))}
        </nav>

        <LangSwitch />
      </div>
    </header>
  );
}
