import { profile } from "@/content/profile";
import { projects, type Project } from "@/content/projects";

const author = {
  "@type": "Person",
  "@id": profile.site + "/#ashish",
  name: profile.name,
  jobTitle: profile.specialty,
  url: profile.site,
  sameAs: [profile.github, profile.linkedin],
  knowsAbout: [
    "Java",
    "Spring Boot",
    "REST APIs",
    "Node.js",
    "Express",
    "PostgreSQL",
    "MongoDB",
  ],
};
function software(p: Project) {
  const url = profile.site + "/work/" + p.slug;
  return {
    "@type": "SoftwareSourceCode",
    "@id": url + "#source",
    url,
    name: p.name,
    description: p.summary,
    codeRepository: p.repo,
    keywords: p.stack,
    author: { "@id": author["@id"] },
  };
}
export default function StructuredData({ project }: { project?: Project }) {
  const page = project
    ? {
        "@type": "WebPage",
        name: project.name + " — " + profile.name,
        url: profile.site + "/work/" + project.slug,
        description: project.summary,
        mainEntity: software(project),
      }
    : {
        "@type": "ProfilePage",
        name: profile.name + " — " + profile.specialty,
        url: profile.site,
        description: profile.summary,
        mainEntity: { "@id": author["@id"] },
        hasPart: projects.map(software),
      };
  const data = { "@context": "https://schema.org", "@graph": [author, page] };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}
