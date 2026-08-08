import { createHash } from "node:crypto";
import { readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react";
import siteConfig from "./site.config.json";

const ORIGIN = siteConfig.url.replace(/\/$/, "");
const ROUTES = ["/", "/unchaos", "/systems"]; // /wishlist stays out of the index
/** Every real route, index or not. Each one gets its own HTML file. */
const ALL_ROUTES = [...ROUTES, "/wishlist"];

/** Refuse to emit a CNAME for anything that is not a plain hostname. */
const HOSTNAME = /^[a-z0-9]([a-z0-9-]{0,61}[a-z0-9])?(\.[a-z0-9]([a-z0-9-]{0,61}[a-z0-9])?)+$/i;

/**
 * Content-Security-Policy, derived from the built output rather than written
 * by hand, so it cannot drift out of sync.
 *
 * GitHub Pages serves static files and gives no control over response headers,
 * so a <meta> policy is the only lever available here. It cannot express
 * frame-ancestors (ignored in meta) — that one needs a real header, which means
 * a proxy in front. Everything else it can express, it does.
 *
 * The site loads nothing from a third party; this locks that in.
 */
function cspFor(html: string): string {
  const inlineScripts = [...html.matchAll(/<script(?![^>]*\ssrc=)[^>]*>([\s\S]*?)<\/script>/gi)]
    .map((m) => m[1])
    .filter((body) => body.trim().length > 0);

  const hashes = inlineScripts
    .map((body) => `'sha256-${createHash("sha256").update(body, "utf8").digest("base64")}'`)
    .join(" ");

  return [
    "default-src 'self'",
    "base-uri 'self'",
    "object-src 'none'",
    "form-action 'none'",
    "frame-src 'none'",
    "img-src 'self' data:",
    /* build.assetsInlineLimit turns the small font subsets into data: URIs */
    "font-src 'self' data:",
    /* React writes CSS custom properties through style attributes */
    "style-src 'self' 'unsafe-inline'",
    `script-src 'self' ${hashes}`.trim(),
    "connect-src 'self'",
  ].join("; ");
}

/**
 * Everything GitHub Pages needs that Vite does not emit on its own.
 *
 * - index.html gets the real origin substituted for __SITE_URL__ and a CSP
 *   whose script hashes are computed from the final HTML
 * - every route gets its own <route>/index.html, so Pages answers a deep link
 *   with 200 instead of the 404 an SPA fallback would produce
 * - 404.html still mirrors index.html, to catch anything not in that list
 * - robots.txt + sitemap.xml are generated from the same origin
 * - .nojekyll stops Pages from swallowing files that start with an underscore
 * - CNAME is written only once a valid custom domain is configured
 */
function pagesArtifacts(): Plugin {
  return {
    name: "gh-pages-artifacts",

    transformIndexHtml(html) {
      return html.replaceAll("__SITE_URL__", ORIGIN);
    },

    closeBundle() {
      const dist = resolve(import.meta.dirname, "dist");
      const indexPath = resolve(dist, "index.html");
      const out = (name: string, body: string) => writeFileSync(resolve(dist, name), body);

      /* CSP first: 404.html has to be a copy of the finished index.html */
      const html = readFileSync(indexPath, "utf8");
      const withCsp = html.replace(
        /<meta charset="utf-8"\s*\/?>/i,
        (charset) =>
          `${charset}\n    <meta http-equiv="Content-Security-Policy" content="${cspFor(html)}" />`,
      );
      writeFileSync(indexPath, withCsp);

      /*
       * A real file per route. Without these, Pages has no rewrite rules, falls
       * through to 404.html and answers a deep link with HTTP 404 — the body is
       * right and the browser renders it, but crawlers and link unfurlers take
       * the status at its word, and these URLs are in the sitemap.
       *
       * Flat "<route>.html", not "<route>/index.html": Pages serves the former
       * at /route with a plain 200, while a directory makes it 301 to /route/,
       * costing a redirect on the exact URL the sitemap advertises.
       *
       * 404.html stays as the backstop for genuinely unknown paths.
       */
      for (const route of ALL_ROUTES) {
        if (route === "/") continue;
        out(`${route.slice(1)}.html`, withCsp);
      }
      out("404.html", withCsp);

      out(".nojekyll", "");

      out(
        "robots.txt",
        [
          "User-agent: *",
          "Allow: /",
          "Disallow: /wishlist",
          "",
          `Sitemap: ${ORIGIN}/sitemap.xml`,
          "",
        ].join("\n"),
      );

      const today = new Date().toISOString().slice(0, 10);
      out(
        "sitemap.xml",
        [
          '<?xml version="1.0" encoding="UTF-8"?>',
          '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
          ...ROUTES.map((route) =>
            [
              "  <url>",
              `    <loc>${ORIGIN}${route}</loc>`,
              `    <lastmod>${today}</lastmod>`,
              `    <priority>${route === "/" ? "1.0" : "0.7"}</priority>`,
              "  </url>",
            ].join("\n"),
          ),
          "</urlset>",
          "",
        ].join("\n"),
      );

      const domain = siteConfig.domain.trim();
      if (domain) {
        if (!HOSTNAME.test(domain)) {
          throw new Error(
            `site.config.json: "domain" must be a bare hostname like "example.com", got ${JSON.stringify(domain)}. ` +
              "Writing anything else into CNAME breaks the Pages deployment.",
          );
        }
        out("CNAME", `${domain}\n`);
      }
    },
  };
}

export default defineConfig({
  /* custom domain → served from the root. Change to "/<repo>/" for *.github.io. */
  base: "/",
  plugins: [react(), pagesArtifacts()],
  resolve: {
    alias: { "@": resolve(import.meta.dirname, "src") },
  },
  /* bind all interfaces so the dev server is reachable from other namespaces */
  server: { host: true, port: 3000, strictPort: true },
  preview: { host: true, port: 3000, strictPort: true },
  build: {
    target: "es2022",
    cssCodeSplit: false,
    assetsInlineLimit: 2048,
  },
});
