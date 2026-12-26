import Link from "next/link";
import ProjectArt from "@/ui/ProjectArt";
import { ArrowUpRight } from "lucide-react";
import { projects } from "@/content/projects";

export default function Work() {
  return (
    <section id="work" className="chapter">
      <div className="sectionTitle">
        <h2>
          Selected{" "}
          <em>
            work<span>.</span>
          </em>
        </h2>
        <p>
          Four projects, from a Spring Boot migration to a tool for comparing
          satellite images.
        </p>
      </div>
      {projects.map((p, i) => (
        <article key={p.slug} id={p.slug}>
          <div className={"visual " + p.slug}>
            <ProjectArt art={p.art} />
          </div>
          <div className="projectCopy">
            <small>
              0{i + 1} / {p.type}
            </small>
            <h3>
              <Link href={"/work/" + p.slug}>
                {p.name}
                <ArrowUpRight />
              </Link>
            </h3>
            <p>{p.summary}</p>
            <div className="links">
              <Link
                href={"/work/" + p.slug}
                aria-label={"Read " + p.name + " case study"}
              >
                Case study <ArrowUpRight />
              </Link>
              <a href={p.repo} aria-label={p.name + " repository"}>
                GitHub <ArrowUpRight />
              </a>
            </div>
          </div>
        </article>
      ))}
    </section>
  );
}
