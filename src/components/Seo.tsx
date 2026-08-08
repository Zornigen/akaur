import { useEffect } from "react";
import { useLang, useT, type L } from "@/i18n";
import { site } from "@/content/site";

function setMeta(selector: string, attr: "content" | "href", value: string) {
  const el = document.head.querySelector<HTMLMetaElement | HTMLLinkElement>(selector);
  if (el) el.setAttribute(attr, value);
}

/**
 * Per-route document metadata.
 *
 * index.html carries the static tags that link unfurlers read; this keeps the
 * live document honest as you move between routes and languages. Deliberately
 * dependency-free — a helmet library would be more machinery than four pages
 * justify.
 */
export function Seo({
  title,
  description,
  path,
  noindex,
}: {
  title: L;
  description: L;
  path: string;
  noindex?: boolean;
}) {
  const t = useT();
  const { lang } = useLang();
  const resolvedTitle = t(title);
  const resolvedDescription = t(description);

  useEffect(() => {
    const full = path === "/" ? `${site.name} — ${resolvedTitle}` : `${resolvedTitle} — ${site.name}`;
    const url = `${site.url}${path === "/" ? "/" : path}`;

    document.title = full;
    setMeta('meta[name="description"]', "content", resolvedDescription);
    setMeta('link[rel="canonical"]', "href", url);
    setMeta('meta[property="og:title"]', "content", full);
    setMeta('meta[property="og:description"]', "content", resolvedDescription);
    setMeta('meta[property="og:url"]', "content", url);
    setMeta('meta[property="og:locale"]', "content", lang === "ru" ? "ru_RU" : "en_US");
    setMeta('meta[name="twitter:title"]', "content", full);
    setMeta('meta[name="twitter:description"]', "content", resolvedDescription);

    let robots = document.head.querySelector<HTMLMetaElement>('meta[name="robots"]');
    if (!robots) {
      robots = document.createElement("meta");
      robots.name = "robots";
      document.head.appendChild(robots);
    }
    robots.content = noindex ? "noindex, follow" : "index, follow, max-image-preview:large";
  }, [resolvedTitle, resolvedDescription, path, noindex, lang]);

  return null;
}
