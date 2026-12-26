import Image from "next/image";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { profile } from "@/content/profile";
export default function Hero() {
  return (
    <section className="intro" aria-label="Introduction">
      <div className="print" aria-hidden="true">
        <Image
          src="/section.webp"
          alt=""
          width="1800"
          height="1720"
          preload
          sizes="(max-width:760px) 96vw, (max-width:1050px) 60vw, clamp(54vw, 98vh, 62vw)"
        />
        <svg
          viewBox="0 0 900 860"
          fill="none"
          stroke="currentColor"
          strokeWidth=".65"
        >
          <path
            d="M276 366H820M323 266V575M731 20V492M212 421 895 81M461 56V157M382 110h165"
            opacity=".44"
          />
          <path
            d="M315 366h16m-8-8v16M723 163h16m-8-8v16M454 110h14m-7-7v14"
            strokeWidth="1.4"
          />
        </svg>
      </div>
      <div className="lead">
        <p className="role">
          {profile.role} <span>/</span> {profile.specialty}
        </p>
        <h1>
          <span className="titleLine">Built beneath</span>
          <br />
          <em className="titleLine">
            the surface<span>.</span>
          </em>
        </h1>
        <p className="summary">{profile.summary}</p>
        <div className="links">
          <a href="#work">
            Selected work <ArrowDown />
          </a>
          <a href={profile.resume} target="_blank" rel="noopener noreferrer">
            Resume <ArrowUpRight />
          </a>
          <a href={profile.github}>
            GitHub <ArrowUpRight />
          </a>
        </div>
      </div>
      <a href="#about" className="scroll">
        <ArrowDown />
        Scroll to explore
      </a>
    </section>
  );
}
