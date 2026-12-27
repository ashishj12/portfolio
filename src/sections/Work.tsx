import ProjectPreview from "@/ui/ProjectPreview";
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
          Each case study covers what I built, why I chose the tools and where
          the project falls short.
        </p>
      </div>
      {projects.map((p, i) => (
        <article key={p.slug} id={p.slug} aria-labelledby={p.slug + "-name"}>
          <ProjectPreview name={p.name} slug={p.slug} flow={p.flow}>
            <ProjectArt art={p.art} />
          </ProjectPreview>
          <div className="projectCopy">
            <small>
              0{i + 1} / {p.type}
            </small>
            <h3 id={p.slug + "-name"}>
              <Link href={"/work/" + p.slug}>
                {p.name}
                <ArrowUpRight />
              </Link>
            </h3>
            <p>{p.summary}</p>
            <details className="notes">
              <summary>My contribution</summary>
              <p>{p.contribution}</p>
            </details>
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
