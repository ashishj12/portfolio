"use client";
import { useRef, useState, type ReactNode } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";

export default function ProjectPreview({
  name,
  slug,
  flow,
  children,
}: {
  name: string;
  slug: string;
  flow: string[];
  children: ReactNode;
}) {
  const [inside, setInside] = useState(false);
  const origin = useRef<number | null>(null);
  const moved = useRef(false);
  return (
    <div className="previewFrame">
      <div className={"visual " + slug} data-inside={inside}>
        {children}
        <ol id={slug + "-flow"} className="blueprint" aria-hidden={!inside}>
          {flow.map((step, i) => (
            <li key={step}>
              <small>0{i + 1}</small>
              {step}
            </li>
          ))}
        </ol>
        <button
          type="button"
          className="inspect"
          aria-label={
            (inside ? "Show artwork for " : "Inspect system flow for ") + name
          }
          aria-expanded={inside}
          aria-controls={slug + "-flow"}
          onPointerDown={(e) => {
            if (!e.isPrimary || e.button !== 0) return;
            moved.current = false;
            origin.current = e.clientX;
            e.currentTarget.setPointerCapture(e.pointerId);
          }}
          onPointerMove={(e) => {
            const el = e.currentTarget;
            if (!e.isPrimary) return;
            const { left, top, width, height } = el.getBoundingClientRect();
            const x = e.clientX - left;
            const y = e.clientY - top;
            el.style.setProperty(
              "--x",
              Math.max(54, Math.min(width - 54, x)) + "px",
            );
            el.style.setProperty(
              "--y",
              Math.max(22, Math.min(height - 22, y)) + "px",
            );
            el.parentElement?.style.setProperty(
              "--crop-x",
              (100 * x) / width + "%",
            );
            if (origin.current === null) return;
            const dx = e.clientX - origin.current;
            if (Math.abs(dx) > 6) moved.current = true;
            if (moved.current)
              el.parentElement?.style.setProperty(
                "--reveal",
                Math.min(
                  100,
                  Math.max(0, (inside ? 100 : 0) - (100 * dx) / width),
                ) + "%",
              );
          }}
          onPointerUp={(e) => {
            if (origin.current === null) return;
            const dx = e.clientX - origin.current;
            if (Math.abs(dx) > 32) {
              moved.current = true;
              setInside(dx < 0);
            }
            origin.current = null;
            e.currentTarget.parentElement?.style.removeProperty("--reveal");
          }}
          onPointerCancel={(e) => {
            origin.current = null;
            e.currentTarget.parentElement?.style.removeProperty("--reveal");
          }}
          onClick={(e) => {
            if (!moved.current || e.detail === 0) setInside(!inside);
          }}
        >
          <span aria-hidden="true">{inside ? "Artwork" : "Inspect"}</span>
        </button>
      </div>
      <div className="plates">
        <small aria-live="polite">
          {inside ? "02 / System flow" : "01 / Overview"}
        </small>
        <button
          aria-label={"Show " + name + " overview"}
          disabled={!inside}
          onClick={() => setInside(false)}
        >
          <ArrowLeft />
        </button>
        <button
          aria-label={"Show " + name + " system flow"}
          disabled={inside}
          onClick={() => setInside(true)}
        >
          <ArrowRight />
        </button>
      </div>
    </div>
  );
}
