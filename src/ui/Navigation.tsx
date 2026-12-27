"use client";
import SectionLink, { useSectionRoute } from "./SectionLink";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { profile } from "@/content/profile";
const chapters = ["About", "Work", "Experience", "Contact"];
const pages = ["Work", "About", "Experience", "Contact"];
export default function Navigation({ project = false }: { project?: boolean }) {
  useSectionRoute(project);
  const menu = useRef<HTMLDetailsElement>(null);
  const [active, setActive] = useState(project ? "Work" : "");
  useEffect(() => {
    const close = (e: PointerEvent) => {
      if (
        menu.current &&
        e.target instanceof Node &&
        !menu.current.contains(e.target)
      )
        menu.current.open = false;
    };
    const sections = chapters.map((title) => ({
      title,
      element: document.getElementById(title.toLowerCase()),
    }));
    function track() {
      const section = sections.findLast(
        (s) =>
          s.element &&
          s.element.getBoundingClientRect().top < innerHeight * 0.36,
      );
      setActive(
        innerHeight + scrollY >= document.documentElement.scrollHeight - 2
          ? "Contact"
          : (section?.title ?? ""),
      );
    }
    document.addEventListener("pointerdown", close);
    if (!project) {
      track();
      window.addEventListener("resize", track);
      window.addEventListener("scroll", track, { passive: true });
    }
    return () => {
      document.removeEventListener("pointerdown", close);
      window.removeEventListener("resize", track);
      window.removeEventListener("scroll", track);
    };
  }, [project]);
  const links = pages.map((title) => (
    <SectionLink
      key={title}
      data-chapter={"0" + (chapters.indexOf(title) + 1)}
      href={"/" + title.toLowerCase()}
      aria-current={active === title ? "location" : undefined}
      onClick={() => {
        if (menu.current) menu.current.open = false;
      }}
    >
      <span>{title}</span>
    </SectionLink>
  ));
  return (
    <>
      <a
        className="skip"
        href="#main"
        onClick={(event) => {
          const main = document.getElementById("main");
          if (main) {
            event.preventDefault();
            main.focus();
            main.scrollIntoView();
          }
        }}
      >
        Skip navigation
      </a>
      <header className="masthead">
        <SectionLink href="/" className="identity">
          <svg viewBox="0 0 36 32" width="34" aria-hidden="true">
            <path
              d="M0 10 21 0v7L0 17zm0 10L21 10v7L0 27zm8 6 13-6v6L8 32zM24 1l11 6v20l-11-6z"
              fill="currentColor"
            />
          </svg>
          {profile.name}
        </SectionLink>
        <span className="folio" aria-hidden="true">
          <span key={active}>0{chapters.indexOf(active) + 1}</span> / 04
        </span>
        <nav aria-label="Primary">{links}</nav>
        <a
          className="resume"
          href={profile.resume}
          target="_blank"
          rel="noopener noreferrer"
        >
          Resume <ArrowUpRight />
        </a>
        <details
          ref={menu}
          className="mobileMenu"
          onKeyDown={(e) => {
            if (e.key === "Escape") {
              e.currentTarget.open = false;
              e.currentTarget.querySelector("summary")?.focus();
            }
          }}
          onBlur={(e) => {
            if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget))
              e.currentTarget.open = false;
          }}
        >
          <summary aria-label="Navigation menu">
            <Menu />
            <X />
          </summary>
          <nav aria-label="Mobile">{links}</nav>
        </details>
      </header>
    </>
  );
}
