"use client";
import dynamic from "next/dynamic";
import { Component, useEffect, useRef, useState, type ReactNode } from "react";
import { layers } from "@/content/profile";
const Sculpture = dynamic(() => import("@/scenes/Sculpture"), { ssr: false });

class SceneBoundary extends Component<
  { children: ReactNode; onError: () => void },
  { failed: boolean }
> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  componentDidCatch() {
    this.props.onError();
  }
  render() {
    return this.state.failed ? null : this.props.children;
  }
}
function Diagram({ active }: { active: number | null }) {
  return (
    <svg
      className="staticModel"
      viewBox="0 0 520 520"
      role="img"
      aria-label="Five software layers from the interface down to external services"
    >
      {[4, 3, 2, 1, 0].map((i) => (
        <g key={i} transform={"translate(0 " + i * 80 + ")"}>
          <path
            d="M39 96 279 169 454 84v13l-175 86L39 108Z"
            fill="#878782"
            stroke="#171716"
          />
          <path
            d="M39 96 222 16 454 84 279 169Z"
            fill={
              active === i ? "#ec9184" : i % 2 === 0 ? "#eceae2" : "#81817d"
            }
            stroke="#191919"
          />
          <path
            d="M39 96 279 169 279 183 39 108Z"
            fill={i % 2 === 0 ? "#b6b4aa" : "#545451"}
          />
          <g
            transform="matrix(1 .30 -1 .47 212 32)"
            fill="none"
            stroke="#252522"
          >
            <path d="M0 0H204V136H0ZM90 0V136M0 40H205M0 88H205" />
            {Array.from({ length: 8 }, (_, j) => (
              <path
                key={j}
                d={"M" + (113 + j * 10) + " 54v64"}
                strokeWidth="3"
              />
            ))}
            <path d="M23 107h41V19h92" stroke="#a82b25" strokeWidth="6" />
          </g>
          <path d="M415 97H480" stroke="#f2f0e9" />
          <text x="489" y="102" fill="#f2f0e9" fontSize="16">
            0{i + 1}
          </text>
        </g>
      ))}
    </svg>
  );
}
export default function Architecture() {
  const [interactive, setInteractive] = useState(false);
  const model = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);
  const [ready, setReady] = useState(false);
  const [active, select] = useState<number | null>(null);
  const [preview, setPreview] = useState<number | null>(null);
  useEffect(() => {
    const element = model.current;
    if (!element) return;
    const media = matchMedia(
      "(min-width: 901px) and (prefers-reduced-motion: no-preference), (pointer: coarse) and (prefers-reduced-motion: no-preference)",
    );
    let visible = false;
    let available: boolean | undefined;
    function update() {
      if (!media.matches) {
        setEnabled(false);
        setPreview(null);
        setReady(false);
        return;
      }
      if (!visible) return;
      if (available === undefined) {
        const gl = document.createElement("canvas").getContext("webgl2");
        available = !!gl;
        gl?.getExtension("WEBGL_lose_context")?.loseContext();
      }
      setEnabled(available);
    }
    const observer = new IntersectionObserver(([entry]) => {
      setInteractive(true);
      visible = entry.isIntersecting;
      update();
    });
    observer.observe(element);
    media.addEventListener("change", update);
    return () => {
      observer.disconnect();
      media.removeEventListener("change", update);
    };
  }, []);
  function layerControls(i: number) {
    return {
      "aria-pressed": active === i,
      "aria-describedby": "layer-" + i,
      onFocus: (event: React.FocusEvent<HTMLButtonElement>) => {
        if (event.currentTarget.matches(":focus-visible")) setPreview(i);
      },
      onBlur: () => setPreview(null),
      onPointerEnter: (event: React.PointerEvent<HTMLButtonElement>) => {
        if (event.pointerType === "mouse") setPreview(i);
      },
      onPointerLeave: () => setPreview(null),
      onPointerUp: (event: React.PointerEvent<HTMLButtonElement>) => {
        if (event.pointerType === "touch" && event.isPrimary)
          select(active === i ? null : i);
      },
      onClick: (event: React.MouseEvent<HTMLButtonElement>) => {
        if (
          "pointerType" in event.nativeEvent &&
          event.nativeEvent.pointerType === "touch"
        )
          return;
        select(active === i ? null : i);
      },
    };
  }
  return (
    <section id="about" className="chapter architecture">
      <p className="label">Beneath the interface</p>
      <h2>
        What you see is only
        <br />
        <em>part of the system.</em>
      </h2>
      <div className="exhibit">
        <figure>
          <div className="model" ref={model}>
            {!ready && <Diagram active={active} />}
            {enabled && (
              <SceneBoundary onError={() => setReady(false)}>
                <Sculpture
                  section={model}
                  active={active}
                  preview={preview}
                  onPreview={setPreview}
                  select={select}
                  ready={setReady}
                />
              </SceneBoundary>
            )}
          </div>
          <figcaption>
            Fig. 01 &nbsp; / &nbsp; Conceptual software architecture
            {interactive && (
              <div
                className="layerPicker"
                role="group"
                aria-label="Inspect a layer"
              >
                {layers.map(([title], i) => (
                  <button
                    key={title}
                    type="button"
                    aria-label={title}
                    {...layerControls(i)}
                  >
                    0{i + 1}
                  </button>
                ))}
              </div>
            )}
            <span className="hint" aria-live="polite">
              {active !== null ? (
                <span key={active}>
                  <strong>{layers[active][0]}</strong> · {layers[active][1]}
                </span>
              ) : ready ? (
                "Drag to turn · Select a layer to inspect"
              ) : interactive ? (
                "Choose a layer to inspect"
              ) : null}
            </span>
          </figcaption>
        </figure>
        <ol>
          {layers.map(([title, description], i) => {
            const label = (
              <>
                <small>0{i + 1}</small>
                {title}
              </>
            );
            return (
              <li
                key={title}
                className={
                  active === i
                    ? "focused"
                    : ready && preview === i
                      ? "preview"
                      : ""
                }
              >
                <h3>
                  {interactive ? (
                    <button {...layerControls(i)}>{label}</button>
                  ) : (
                    label
                  )}
                </h3>
                <p id={"layer-" + i}>{description}</p>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
