"use client";

import Link from "next/link";
import {
  useLayoutEffect,
  useSyncExternalStore,
  type ComponentProps,
} from "react";
import { usePathname } from "next/navigation";

const subscribe = () => () => {};
const client = () => true;
const server = () => false;

function showSection(id: string) {
  const target = document.getElementById(id);
  if (!target) return;
  target.tabIndex = -1;
  target.focus({ preventScroll: true });
  target.scrollIntoView({ block: "start" });
}

export function useSectionRoute(project: boolean) {
  const path = usePathname();
  useLayoutEffect(() => {
    if (project) return;
    function align() {
      const fragment = window.location.hash.slice(1);
      if (fragment) {
        const target = document.getElementById(fragment);
        if (!target) return;
        const section = target.closest("section[id]")?.id;
        if (fragment === "home" || section) {
          window.history.replaceState(null, "", section ? "/" + section : "/");
          target.scrollIntoView();
        }
        return;
      }
      if (path !== "/")
        document.getElementById(path.slice(1))?.scrollIntoView();
      else window.scrollTo(0, 0);
    }
    const frame = requestAnimationFrame(align);
    window.addEventListener("hashchange", align);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("hashchange", align);
    };
  }, [project, path]);
}

type Props = Omit<ComponentProps<typeof Link>, "href"> & { href: string };

export default function SectionLink({ href, ...props }: Props) {
  // Keep fragment navigation available in the static HTML without JavaScript.
  const hydrated = useSyncExternalStore(subscribe, client, server);
  return (
    <Link
      {...props}
      href={hydrated || href === "/" ? href : "/#" + href.slice(1)}
      scroll={false}
      onNavigate={(event) => {
        if (!document.getElementById("home")) return;
        event.preventDefault();
        if (location.pathname + location.search + location.hash !== href)
          window.history.pushState(null, "", href);
        showSection(href.slice(1) || "home");
      }}
    />
  );
}
