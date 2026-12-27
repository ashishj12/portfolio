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

// Drive the same keyframes on browsers without scroll and view timelines.
function fallbackTimelines() {
  if (
    CSS.supports("animation-timeline: view()") &&
    CSS.supports("animation-range: entry 0% entry 100%")
  )
    return;
  const tracks: {
    element: HTMLElement | SVGElement;
    anchor: Element;
    start: number;
    end: number;
    exit: boolean;
  }[] = [];
  function track(
    selector: string,
    name: string,
    start: number,
    end: number,
    parent?: string,
  ) {
    document
      .querySelectorAll<HTMLElement | SVGElement>(selector)
      .forEach((element) => {
        const anchor = parent ? element.closest(parent) : element;
        if (!anchor) return;
        element.style.animation = name + " 1s linear both paused";
        tracks.push({ element, anchor, start, end, exit: parent === ".intro" });
      });
  }
  track(".print", "fold", 0, 0.95, ".intro");
  track(".lead", "retract", 0, 0.8, ".intro");
  track(".print svg path:first-child", "trace", 0, 0.48, ".intro");
  track(".architecture h2,.thinking h2", "assemble", 0, 1);
  track("#work .previewFrame .visual", "plate", 0, 0.8);
  track(".contact span.titleLine", "assemble", 0, 0.5, ".contact");
  track(".contact em.titleLine", "assemble", 0.14, 0.64, ".contact");
  track(".contact .closing", "conclude", 0.45, 0.95, ".contact");
  if (!tracks.length) return;
  let frame = 0;
  function update() {
    frame = 0;
    const height = innerHeight;
    const positions = tracks.map(({ anchor, start, end, exit }) => {
      const bounds = anchor.getBoundingClientRect();
      const progress = exit
        ? scrollY / height
        : (height - bounds.top) / Math.min(height, bounds.height || 1);
      return Math.min(1, Math.max(0, (progress - start) / (end - start)));
    });
    tracks.forEach(({ element }, index) => {
      const delay = -positions[index] + "s";
      if (element.style.animationDelay !== delay)
        element.style.animationDelay = delay;
    });
  }
  function schedule() {
    if (!frame) frame = requestAnimationFrame(update);
  }
  const resize = new ResizeObserver(schedule);
  resize.observe(document.body);
  window.addEventListener("scroll", schedule, { passive: true });
  window.addEventListener("resize", schedule);
  update();
  return () => {
    cancelAnimationFrame(frame);
    resize.disconnect();
    window.removeEventListener("scroll", schedule);
    window.removeEventListener("resize", schedule);
    tracks.forEach(({ element }) => element.style.removeProperty("animation"));
  };
}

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

    let dispose: (() => void) | undefined;
    function reset() {
      dispose?.();
      dispose = undefined;
      observer.disconnect();
      targets.forEach((target) => target.classList.remove("entering"));
    }
    function watch() {
      reset();
      if (motion.matches) {
        dispose = fallbackTimelines();
        targets.forEach((target) => observer.observe(target));
      }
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
