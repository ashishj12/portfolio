"use client";
import { useEffect, useRef, type PointerEvent } from "react";

export default function Headline() {
  const title = useRef<HTMLHeadingElement>(null);
  const release = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(release.current), []);

  function reset() {
    window.clearTimeout(release.current);
    if (title.current) delete title.current.dataset.touch;

    for (const word of title.current?.querySelectorAll<HTMLElement>(".word") ??
      []) {
      word.style.removeProperty("--lift");
      word.style.removeProperty("--tilt");
    }
  }

  function respond(event: PointerEvent<HTMLHeadingElement>) {

    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!event.isPrimary) return;

    if (event.pointerType !== "mouse") {

      window.clearTimeout(release.current);
      event.currentTarget.dataset.touch = "";
    }

    const box = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - box.left) / box.width;
    
    const y = (event.clientY - box.top) / box.height;
    event.currentTarget
      .querySelectorAll<HTMLElement>(".word")
      .forEach((word, i) => {
        const dx = x - [0.16, 0.68, 0.14, 0.59][i];
        const dy = y - (i < 2 ? 0.24 : 0.74);
        const proximity = Math.max(0, 1 - Math.hypot(dx, dy) * 1.55);
        word.style.setProperty("--lift", -0.12 * proximity + "em");
        word.style.setProperty("--tilt", -dx * proximity * 17 + "deg");
      });
  }
  return (
    <h1
      ref={title}
      onPointerMove={respond}
      onPointerDown={respond}
      onPointerUp={(e) => {
        if (e.isPrimary && e.pointerType !== "mouse")
          release.current = window.setTimeout(reset, 230);
      }}
      onPointerCancel={reset}
      onPointerLeave={(e) => {
        if (e.pointerType === "mouse") reset();
      }}
    >
      <span className="titleLine">
        <span className="word">Built</span>{" "}
        <span className="word">beneath</span>
      </span>
      <br />
      <em className="titleLine">
        <span className="word">the</span>{" "}
        <span className="word">
          surface<span>.</span>
        </span>
      </em>
    </h1>
  );
}
