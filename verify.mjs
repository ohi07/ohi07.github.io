// Run after a static export. Only repository-local links are checked.
import { readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import assert from "node:assert/strict";
const read = (file) => readFileSync(join("out", file), "utf8");
const pages = [
  ...read("sitemap.xml").matchAll(
    /<loc>https:\/\/ohi07\.github\.io(.*?)<\/loc>/g,
  ),
].map((match) => match[1]);
assert.ok(
  pages.includes("/") &&
    pages.some((p) => p.startsWith("/projects/")) &&
    pages.some((p) => p.startsWith("/writing/")),
);
for (const path of pages) {
  const html = read(path + "index.html");
  assert.match(html, /<h1[ >]/);
  for (const [, url] of html.matchAll(/(?:href|src)="(\/[^"]*)"/g)) {
    const target = url.split(/[?#]/)[0];
    const absolute = join(
      "out",
      decodeURIComponent(target),
      target.endsWith("/") ? "index.html" : "",
    );
    assert.ok(statSync(absolute).size > 0, absolute);
  }
}
assert.ok(read("Abdur-Rahman-Ohi-CV.pdf").startsWith("%PDF-"));
console.log("Verified", pages.length, "public pages, local assets and CV.");
