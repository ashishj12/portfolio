import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { projects } from "@/content/projects";
import { profile } from "@/content/profile";
import { ProjectArt } from "@/sections/Work";
import Navigation from "@/ui/Navigation";

type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}
async function lookup({ params }: Props) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) notFound();
  return project;
}
export async function generateMetadata(props: Props) {
  const p = await lookup(props);
  const title = p.name + " — " + profile.name;
  const url = "/work/" + p.slug;
  return {
    title,
    description: p.summary,
    alternates: { canonical: url },
    openGraph: {
      title,
      description: p.summary,
      url,
      images: [
        p.photo ||
          (p.slug === "geosense" ? "/observations.webp" : "/section.webp"),
      ],
    },
  };
}
export default async function CasePage(props: Props) {
  const p = await lookup(props);
  const next = projects[(projects.indexOf(p) + 1) % projects.length];
  return (
    <>
      <a className="skip" href="#main">
        Skip navigation
      </a>
      <Navigation project />
      <main className="case" id="main">
        <Link href={"/#" + p.slug} className="back">
          <ArrowLeft />
          Selected work
        </Link>
        <h1>
          {p.name}
          <span>.</span>
        </h1>
        <div className="caseHead">
          <div>
            <h2>{p.type}</h2>
            <p>{p.summary}</p>
          </div>
          <div className="links">
            {[
              [p.repo, "Repository"],
              [p.backend, "Backend"],
              [p.demo, "Live demo"],
              [p.video, "Video demo"],
            ].map(
              ([url, label]) =>
                url && (
                  <a key={url} href={url}>
                    {label}
                    <ArrowUpRight />
                  </a>
                ),
            )}
          </div>
        </div>
        <figure>
          <div className={"visual " + p.slug}>
            <ProjectArt project={p} detail />
          </div>
          <figcaption>
            {p.photo
              ? "MockMate / Web application"
              : p.slug === "geosense"
                ? "GeoSense / Saved water analysis, from the project walkthrough"
                : p.name + " / Conceptual workflow"}
          </figcaption>
        </figure>
        <div className="caseBody">
          <aside>
            <small>Technology</small>
            <p>{p.stack}</p>
          </aside>
          <div>
            {[
              ["The problem", p.challenge],
              ["My contribution", p.contribution],
              ["Engineering decisions", p.decision],
              ["Limitations", p.limitation],
            ].map(([title, text]) => (
              <section key={title}>
                <h2>{title}</h2>
                <p>{text}</p>
              </section>
            ))}
            {p.slug === "geosense" && (
              <p className="credit">
                Contains modified Copernicus Sentinel data (2025).{" "}
                <a
                  className="textLink"
                  href={p.repo + "/blob/HEAD/docs/DATA_AND_LICENSES.md"}
                >
                  Data sources and credits
                </a>
              </p>
            )}
          </div>
        </div>
        <h2>System flow</h2>
        <ol className="flow">
          {p.flow.map((name, i) => (
            <li key={name}>
              <small>0{i + 1}</small>
              {name}
            </li>
          ))}
        </ol>
        <div className="endCase">
          <Link className="back" href="/#work">
            <ArrowLeft />
            All projects
          </Link>
          <Link href={"/work/" + next.slug}>
            Next / {next.name}
            <ArrowUpRight />
          </Link>
        </div>
      </main>
    </>
  );
}
