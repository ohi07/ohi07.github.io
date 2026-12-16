export const dynamic = "force-static";
import { posts, projects } from "./data";
export default function sitemap() {
  return [
    "",
    "research/umctta/",
    ...projects.map((p) => "projects/" + p.slug + "/"),
    ...posts.map((p) => "writing/" + p.slug + "/"),
  ].map((path) => ({ url: "https://ohi07.github.io/" + path }));
}
