"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

const cues = [
  ".chapter > h2",
  ".label",
  ".sectionTitle",
  ".visual",
  ".thinking li",
  ".entry",
  "dl > div",
  ".closing",
  "footer",
  ".caseBody section",
  ".flow",
];

export default function ChapterMotion() {
  const pathname = usePathname();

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
