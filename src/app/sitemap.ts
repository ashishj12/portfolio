import { projects } from "@/content/projects";
import { profile } from "@/content/profile";
export default function sitemap() {
  return [
    { url: profile.site },
    ...projects.map(({ slug }) => ({ url: profile.site + "/work/" + slug })),
  ];
}
