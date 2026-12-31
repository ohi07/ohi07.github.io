export const dynamic = "force-static";
import { posts, projects } from "./data";
export default function sitemap() {
  return [
    "",
    "research/umctta/",
    "research/crad-kd/",
    "research/retail/",
    ...projects.map((p) => "projects/" + p.slug + "/"),
    ...posts.map((p) => "writing/" + p.slug + "/"),
  ].map((path) => ({ url: "https://ohi07.github.io/" + path }));
}
