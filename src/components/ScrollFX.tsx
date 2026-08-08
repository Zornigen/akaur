import { useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";
import { useLang } from "@/i18n";

/**
 * One global observer for every [data-reveal] / [data-reveal-mask] element on
 * the page, plus the scroll hairline and the sticky-header state.
 *
 * Re-scans on route change and on language change, since switching language
 * swaps text nodes and can change element heights.
 */
export function ScrollFX() {
  const { pathname } = useLocation();
  const { lang } = useLang();
  const bar = useRef<HTMLDivElement>(null);

  /* --- reveal ---------------------------------------------------------- */
  useEffect(() => {
    const nodes = document.querySelectorAll<HTMLElement>("[data-reveal], [data-reveal-mask]");

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      nodes.forEach((el) => {
        if (el.hasAttribute("data-reveal")) el.setAttribute("data-reveal", "in");
        if (el.hasAttribute("data-reveal-mask")) el.setAttribute("data-reveal-mask", "in");
      });
      return;
    }

    const reveal = (el: HTMLElement) => {
      if (el.hasAttribute("data-reveal")) el.setAttribute("data-reveal", "in");
      if (el.hasAttribute("data-reveal-mask")) el.setAttribute("data-reveal-mask", "in");
      io.unobserve(el);
    };

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          /**
           * A fast flick can carry an element clean past the viewport between
           * two observer samples, and it would then stay hidden forever. If a
           * non-intersecting entry reports itself above the root, it has been
           * scrolled past — show it immediately rather than animating it in.
           */
          const passed = entry.boundingClientRect.bottom <= (entry.rootBounds?.top ?? 0);
          if (entry.isIntersecting || passed) reveal(entry.target as HTMLElement);
        }
      },
      { rootMargin: "0px 0px -12% 0px", threshold: 0.08 },
    );

    /* anything already above the fold on arrival (restored scroll, hash link) */
    nodes.forEach((el) => {
      if (el.getAttribute("data-reveal") === "in" || el.getAttribute("data-reveal-mask") === "in") {
        return;
      }
      if (el.getBoundingClientRect().bottom <= 0) reveal(el);
      else io.observe(el);
    });

    return () => io.disconnect();
  }, [pathname, lang]);

  /* --- progress hairline + header state --------------------------------- */
  useEffect(() => {
    const topbar = document.querySelector<HTMLElement>(".topbar");
    let frame = 0;
    let stuck = false;

    const read = () => {
      frame = 0;
      const y = window.scrollY;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      bar.current?.style.setProperty("--p", String(max > 0 ? Math.min(1, y / max) : 0));

      const next = y > 24;
      if (next !== stuck) {
        stuck = next;
        topbar?.setAttribute("data-stuck", String(next));
      }
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(read);
    };

    read();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [pathname]);

  return <div className="scrollbar" ref={bar} aria-hidden="true" />;
}

/** Routers keep scroll position between pages; a document like this should not. */
export function ScrollReset() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
  }, [pathname]);

  return null;
}
