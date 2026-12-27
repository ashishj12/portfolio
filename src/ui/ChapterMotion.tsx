"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

const cues = [
  ".label",
  ".sectionTitle",
  "#work .previewFrame",
  ".thinking li",
  ".entry",
  "dl > div",
  "footer",
  ".caseBody section",
  ".flow",
];

export default function ChapterMotion() {
  const pathname = usePathname();
  const origin = useRef<{ path: string; box: DOMRect } | null>(null);
  useEffect(() => {
    function remember(event: MouseEvent) {
      if (
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      )
        return;
      const link =
        event.target instanceof Element &&
        event.target.closest<HTMLAnchorElement>("#work a[href^='/work/']");
      if (!link) return;
      const title = link.closest("article")?.querySelector("h3");
      if (title)
        origin.current = {
          path: link.pathname,
          box: title.getBoundingClientRect(),
        };
    }
    document.addEventListener("click", remember, true);
    return () => document.removeEventListener("click", remember, true);
  }, []);
  useEffect(() => {
    let flight: Animation | undefined;
    const cancel = () => flight?.cancel();
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    const frame = requestAnimationFrame(() => {
      if (!origin.current || pathname !== origin.current.path) return;
      const heading = document.querySelector<HTMLElement>(".case h1");
      if (!heading) return;
      const from = origin.current.box;
      origin.current = null;
      if (motion.matches) return;
      window.addEventListener("resize", cancel, { once: true });
      motion.addEventListener("change", cancel, { once: true });
      heading.style.animation = "none";
      const to = heading.getBoundingClientRect();
      flight = heading.animate(
        [
          {
            transform: `translate(${from.left - to.left}px,${Math.max(-to.height * 0.55, Math.min(from.top - to.top, to.height * 0.68))}px) scale(${from.height / to.height})`,
            transformOrigin: "top left",
          },
          { transform: "none", transformOrigin: "top left" },
        ],
        { duration: 560, easing: "cubic-bezier(.22,1,.36,1)" },
      );
    });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", cancel);
      motion.removeEventListener("change", cancel);
      cancel();
    };
  }, [pathname]);

  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;
    const motion = matchMedia("(prefers-reduced-motion: no-preference)");
    const targets = document.querySelectorAll(cues.join(","));
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          observer.unobserve(entry.target);
          // Leave restored scroll positions and direct anchor jumps fully readable.
          if (entry.boundingClientRect.top > innerHeight * 0.7)
            entry.target.classList.add("entering");
        }
      },
      { rootMargin: "0px 0px 32px" },
    );

    function reset() {
      observer.disconnect();
      targets.forEach((target) => target.classList.remove("entering"));
    }
    function watch() {
      reset();
      if (motion.matches) targets.forEach((target) => observer.observe(target));
    }
    watch();
    motion.addEventListener("change", watch);
    return () => {
      reset();
      motion.removeEventListener("change", watch);
    };
  }, [pathname]);
  return null;
}
