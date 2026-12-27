"use client";

import { useRef, useState } from "react";
import { MoveHorizontal } from "lucide-react";

const count = 84;
const round = (n: number) => Math.round(n * 1000) / 1000;

// Project each elliptical sheet onto the page, then draw the farthest first.
function sheets(turn: number, tilt: number) {
  const a = -0.64,
    c = Math.cos(a),
    s = Math.sin(a);
  const sin = Math.sin(tilt),
    cos = Math.cos(tilt);
  return Array.from({ length: count }, (_, i) => {
    const t = (i * 2 * Math.PI) / count + turn;
    const u = Math.cos(t),
      v = Math.sin(t);
    const twist = 1.5 * t - turn;
    const p = Math.cos(twist),
      q = Math.sin(twist);
    const x = 190 * u,
      y = 190 * v * cos,
      z = 190 * v * sin;
    const matrix = [
      c * u - s * v * cos,
      s * u + c * v * cos,
      s * sin,
      -c * sin,
      c * x - s * y,
      s * x + c * y,
    ].map(round);
    return {
      i,
      z,
      transform:
        "matrix(" +
        matrix.join(" ") +
        ") rotate(" +
        round((twist * 180) / Math.PI) +
        ")",
      shade: round(Math.abs(p * 0.55 + q * 0.45)),
    };
  }).sort((a, b) => a.z - b.z);
}

export default function Orrery() {
  const [pose, setPose] = useState({ turn: 0.22, tilt: 0.76 });
  const start = useRef<{
    x: number;
    y: number;
    turn: number;
    tilt: number;
  } | null>(null);
  const dragged = useRef(false);
  const stack = sheets(pose.turn, pose.tilt);
  const plates = stack.map(({ i, transform, shade }) => (
    <ellipse
      key={i}
      transform={transform}
      rx="103"
      ry="48"
      fill={i === 9 ? "#ad2d22" : "#f2f0e9"}
      stroke={i === 9 ? "#ad2d22" : "#191a18"}
      strokeWidth={2.4 + shade * 3.6}
    />
  ));
  return (
    <button
      className="orrery"
      type="button"
      aria-label="Rotate the sculpture. Drag or use the arrow keys."
      onPointerDown={(e) => {
        if (!e.isPrimary || e.button !== 0) return;
        start.current = { x: e.clientX, y: e.clientY, ...pose };
        dragged.current = false;
        e.currentTarget.setPointerCapture(e.pointerId);
      }}
      onPointerMove={(e) => {
        if (!start.current || !e.isPrimary) return;
        const { x, y, turn, tilt } = start.current;
        const dx = e.clientX - x,
          dy = e.clientY - y;
        if (Math.abs(dx) + Math.abs(dy) < 4) return;
        dragged.current = true;
        setPose({
          turn: turn + dx * 0.008,
          tilt: Math.min(1.27, Math.max(0.2, tilt + dy * 0.005)),
        });
      }}
      onPointerUp={(e) => {
        if (e.pointerType === "touch" && e.isPrimary && !dragged.current) {
          setPose((p) => ({ ...p, turn: p.turn + 0.45 }));
        }
      }}
      onLostPointerCapture={() => {
        start.current = null;
      }}
      onClick={(e) => {
        if (
          "pointerType" in e.nativeEvent &&
          e.nativeEvent.pointerType === "touch"
        )
          return;
        if (!dragged.current || !e.detail)
          setPose((p) => ({ ...p, turn: p.turn + 0.45 }));
      }}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
          e.preventDefault();
          setPose((p) => ({
            ...p,
            turn: p.turn + (e.key === "ArrowRight" ? 0.18 : -0.18),
          }));
        }
      }}
    >
      <svg viewBox="-320 -310 640 620" aria-hidden="true">
        <defs>
          <radialGradient id="vermilion" cx=".3" cy=".24" r=".8">
            <stop stopColor="#ee5b39" />
            <stop offset=".66" stopColor="#b5291c" />
            <stop offset="1" stopColor="#66150e" />
          </radialGradient>
          <pattern
            id="engraving"
            patternUnits="userSpaceOnUse"
            width="3"
            height="3"
            patternTransform="rotate(28)"
          >
            <path d="M0 0v3" stroke="#39140d" strokeWidth=".85" />
          </pattern>
        </defs>
        <g fill="none" stroke="#191a18" strokeWidth=".75" opacity=".52">
          <circle r="280" strokeDasharray="2 6" />
          <path
            className="dial"
            d="M-314 0H314M0-305V305M-287-7V7M287-7V7M-7-287H7M-7 287H7"
          />
        </g>
        {plates.slice(0, count / 2)}
        <circle r="78" fill="url(#vermilion)" />
        <circle r="78" fill="url(#engraving)" />
        {plates.slice(count / 2)}
      </svg>
      <span>
        <MoveHorizontal size={16} /> Drag to rotate
      </span>
    </button>
  );
}
