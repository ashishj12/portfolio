"use client";
import { useEffect, useRef } from "react";

export default function SilkSpider() {
  const rig = useRef<SVGSVGElement>(null);
  useEffect(() => {
    const svg = rig.current;
    if (!svg) return;
    const silk = svg.querySelector("path")!;
    const bug = svg.querySelector("g")!;
    const legs = bug.querySelectorAll("g");
    const reduce = matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0,
      last = -Infinity,
      side = 1,
      previous = scrollY;
    function stop() {
      cancelAnimationFrame(frame);
      frame = 0;
      svg?.setAttribute("visibility", "hidden");
    }
    function swing(click?: MouseEvent) {
      const time = performance.now();
      if (
        reduce.matches ||
        document.hidden ||
        frame ||
        (!click && time - last < 3200)
      )
        return;
      last = time;
      const width = innerWidth,
        height = innerHeight;
      const radius = width / 2 + 50;
      const drop = Math.min(height * 0.38, width * 0.32);
      // The thread stays taut along a circular arc through both screen edges.
      const length = (radius * radius + drop * drop) / (2 * drop);
      const limit = Math.asin(radius / length);
      const top = click
        ? Math.max(60, Math.min(height - drop - 48, click.clientY - drop * 0.7))
        : height * 0.12;
      const pivot = Math.min(0, top + drop - length);
      const duration = Math.min(1850, 1150 + width * 0.42);
      side =
        click && click.clientX ? (click.clientX > width / 2 ? 1 : -1) : -side;
      svg?.setAttribute("visibility", "visible");
      function draw(now: number) {
        const t = Math.min(1, (now - time) / duration);
        const angle =
          (side * limit * Math.sin((t - 0.5) * 2.28)) / Math.sin(1.14);
        const x = width / 2 + length * Math.sin(angle),
          y = pivot + length * Math.cos(angle);
        silk.setAttribute(
          "d",
          "M" + width / 2 + " " + pivot + "L" + x + " " + y,
        );
        const scale = width < 700 ? 0.82 : 1;
        bug.setAttribute(
          "transform",
          "translate(" +
            x +
            " " +
            y +
            ") rotate(" +
            (-angle * 57.3 + side * 14 * Math.sin(t * Math.PI)) +
            ") scale(" +
            scale +
            ")",
        );
        legs.forEach((leg, i) =>
          leg.setAttribute(
            "transform",
            "rotate(" + Math.sin(t * 12 + i) * 10 + ")",
          ),
        );
        if (t < 1) frame = requestAnimationFrame(draw);
        else stop();
      }
      frame = requestAnimationFrame(draw);
    }
    function touch(event: PointerEvent) {
      if (event.isPrimary && event.pointerType === "touch") swing(event);
    }
    function scroll() {
      if (Math.abs(scrollY - previous) < 45) return;
      previous = scrollY;
      swing();
    }
    window.addEventListener("scroll", scroll, { passive: true });
    window.addEventListener("click", swing, true);
    window.addEventListener("pointerup", touch, true);
    document.addEventListener("visibilitychange", stop);
    reduce.addEventListener("change", stop);
    return () => {
      stop();
      window.removeEventListener("scroll", scroll);
      window.removeEventListener("click", swing, true);
      window.removeEventListener("pointerup", touch, true);
      document.removeEventListener("visibilitychange", stop);
      reduce.removeEventListener("change", stop);
    };
  }, []);
  return (
    <svg ref={rig} className="silk" aria-hidden="true" visibility="hidden">
      <path stroke="#a82b25" strokeWidth="1.5" />
      <g
        stroke="#191a18"
        strokeWidth="2.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {[1, -1].map((side) => (
          <g key={side}>
            <path
              transform={"scale(" + side + " 1)"}
              fill="none"
              d="M6 9 16-1 13-10M8 11 22 7 26 1M9 15 21 19 23 27M5 19 12 30 9 35"
            />
          </g>
        ))}
        <ellipse
          cy="8"
          rx="11"
          ry="12"
          fill="#191a18"
          stroke="#f2f0e9"
          strokeWidth="1.4"
        />
        <path d="M-6 5 Q0 -1 6 5" stroke="#ee5337" fill="none" />
        <ellipse
          cy="18"
          rx="14"
          ry="11"
          fill="#191a18"
          stroke="#f2f0e9"
          strokeWidth="1.4"
        />
        {[-5, 5].map((x) => (
          <circle key={x} cx={x} cy="17" r="4.7" fill="#fffdf3" stroke="none" />
        ))}
        <path d="M-4 18v1m10-1v1" strokeWidth="4" />
        <path
          d="M-2 25q2 2 4 0"
          fill="none"
          stroke="#fffdf3"
          strokeWidth="1.3"
        />
      </g>
    </svg>
  );
}
